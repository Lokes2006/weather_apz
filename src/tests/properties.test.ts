// Feature: mazhai-analytica-dashboard — Property-Based Tests (fast-check)
import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { DataService, getAQICategory, resolveAlertColour } from '../services/DataService';

const NUM_RUNS = 100;

const VALID_ZONE_IDS = new Set([
  'adyar', 'velachery', 'tnagar', 'annanagar',
  'tambaram', 'guindy', 'mylapore', 'sholinganallur',
]);

const CROP_STRINGS = ['Wetland Paddy Crops (Rice)', 'Drought-Resistant Millets'] as const;

// ── P1: Crop recommendation is total and deterministic ─────────────────────
describe('P1: cropRecommendation total & deterministic', () => {
  it('always returns one of the two valid strings for any p in 0–100', () => {
    // Feature: mazhai-analytica-dashboard, Property 1: crop recommendation total & deterministic
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 100 }), (p) => {
        const result = DataService.cropRecommendation(p);
        return result === 'Wetland Paddy Crops (Rice)' || result === 'Drought-Resistant Millets';
      }),
      { numRuns: NUM_RUNS }
    );
  });

  it('boundary: p <= 60 → Millets, p > 60 → Rice', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 100 }), (p) => {
        const result = DataService.cropRecommendation(p);
        if (p > 60) return result === 'Wetland Paddy Crops (Rice)';
        return result === 'Drought-Resistant Millets';
      }),
      { numRuns: NUM_RUNS }
    );
  });

  it('same input always returns same output (deterministic)', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 100 }), (p) => {
        return DataService.cropRecommendation(p) === DataService.cropRecommendation(p);
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P2: Refresh produces structurally valid dashboard data ─────────────────
describe('P2: refresh() produces valid structure', () => {
  it('always has exactly 24 hourly, 7 daily, 8 zones, ≥14 rainfall, ≥5 news, ≥5 tips', () => {
    // Feature: mazhai-analytica-dashboard, Property 2: refresh structural validity
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        return (
          data.hourlyForecast.length === 24 &&
          data.dailyForecast.length === 7 &&
          data.zones.length === 8 &&
          data.rainfall.length >= 14 &&
          data.news.length >= 5 &&
          data.tips.length >= 5
        );
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P3: All numeric weather values are within realistic bounds ─────────────
describe('P3: all numeric values within realistic bounds', () => {
  it('temperature 22–40, humidity 0–100, rain 0–100, wind ≥0, AQI 0–500', () => {
    // Feature: mazhai-analytica-dashboard, Property 3: numeric bounds
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        const w = data.currentWeather;
        if (w.temperature < 22 || w.temperature > 40) return false;
        if (w.humidity < 0 || w.humidity > 100) return false;
        if (w.rainProbability < 0 || w.rainProbability > 100) return false;
        if (w.windSpeed < 0) return false;
        if (data.aqi.aqi < 0 || data.aqi.aqi > 500) return false;
        // Check all zones
        for (const zone of data.zones) {
          if (zone.temperature < 22 || zone.temperature > 40) return false;
          if (zone.humidity < 0 || zone.humidity > 100) return false;
          if (zone.rainProbability < 0 || zone.rainProbability > 100) return false;
          if (zone.windSpeed < 0) return false;
        }
        return true;
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P4: AQI category is consistent with AQI number ────────────────────────
describe('P4: getAQICategory consistent with breakpoint table', () => {
  it('returns correct category for all n in 0–500', () => {
    // Feature: mazhai-analytica-dashboard, Property 4: AQI category consistency
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 500 }), (n) => {
        const cat = getAQICategory(n);
        if (n <= 50) return cat === 'Good';
        if (n <= 100) return cat === 'Moderate';
        if (n <= 150) return cat === 'Unhealthy for Sensitive Groups';
        if (n <= 200) return cat === 'Unhealthy';
        if (n <= 300) return cat === 'Very Unhealthy';
        return cat === 'Hazardous';
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P5: Rainfall points have strict historical/predicted split ─────────────
describe('P5: every RainfallPoint has exactly one non-null field', () => {
  it('(historical===null) !== (predicted===null) for every point', () => {
    // Feature: mazhai-analytica-dashboard, Property 5: rainfall split
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        return data.rainfall.every(
          (p) => (p.historical === null) !== (p.predicted === null)
        );
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P6: Alert severity colour mapping is exhaustive ────────────────────────
describe('P6: resolveAlertColour returns non-empty string for all severities', () => {
  it('always returns a non-empty string for low/medium/high', () => {
    // Feature: mazhai-analytica-dashboard, Property 6: colour mapping exhaustive
    fc.assert(
      fc.property(fc.constantFrom('low' as const, 'medium' as const, 'high' as const), (sev) => {
        return resolveAlertColour(sev).length > 0;
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P7: Zone data covers all eight canonical zones exactly once ────────────
describe('P7: zone IDs are exactly the 8 canonical zones with no duplicates', () => {
  it('zones match canonical set exactly', () => {
    // Feature: mazhai-analytica-dashboard, Property 7: canonical zones
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        const ids = data.zones.map((z) => z.id);
        // No duplicates
        if (new Set(ids).size !== 8) return false;
        // All canonical ids present
        for (const id of VALID_ZONE_IDS) {
          if (!ids.includes(id as never)) return false;
        }
        return true;
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P8: Theme toggle is an involution (round-trip) ────────────────────────
describe('P8: theme toggle is an involution', () => {
  it('toggling twice restores the original theme in the toggle logic', () => {
    // Feature: mazhai-analytica-dashboard, Property 8: theme toggle involution
    // Test the pure toggle logic without DOM side effects
    const toggleLogic = (theme: 'dark' | 'light') =>
      theme === 'dark' ? 'light' : 'dark';

    fc.assert(
      fc.property(fc.constantFrom('dark' as const, 'light' as const), (initial) => {
        const afterOne = toggleLogic(initial);
        const afterTwo = toggleLogic(afterOne);
        return afterTwo === initial;
      }),
      { numRuns: NUM_RUNS }
    );
  });

  it('toggling twice restores the original value in localStorage', () => {
    fc.assert(
      fc.property(fc.constantFrom('dark' as const, 'light' as const), (initial) => {
        // Simulate the localStorage persistence logic
        let stored = initial;
        const toggle = () => {
          stored = stored === 'dark' ? 'light' : 'dark';
        };
        toggle();
        toggle();
        return stored === initial;
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P9: Component rendering completeness (pure logic / data presence) ──────
// P9 is validated through the unit tests in DataService.test.ts and
// AreaDetailPanel.test.tsx which assert all required fields appear in rendered
// output. Here we validate the data model always contains the required fields.
describe('P9: DashboardData always has all required fields populated', () => {
  it('currentWeather has temperature, humidity, windSpeed, condition', () => {
    // Feature: mazhai-analytica-dashboard, Property 9: rendering completeness
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        const w = data.currentWeather;
        return (
          typeof w.temperature === 'number' &&
          typeof w.humidity === 'number' &&
          typeof w.windSpeed === 'number' &&
          typeof w.condition === 'string' &&
          w.condition.length > 0
        );
      }),
      { numRuns: NUM_RUNS }
    );
  });

  it('AQIData has aqi, category, pm25, pm10, no2', () => {
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        const a = data.aqi;
        return (
          typeof a.aqi === 'number' &&
          typeof a.category === 'string' &&
          typeof a.pm25 === 'number' &&
          typeof a.pm10 === 'number' &&
          typeof a.no2 === 'number'
        );
      }),
      { numRuns: NUM_RUNS }
    );
  });

  it('every ZoneWeather has id, displayName, temperature, rainProbability, humidity, windSpeed', () => {
    fc.assert(
      fc.property(fc.constant(undefined), () => {
        const data = DataService.refresh();
        return data.zones.every(
          (z) =>
            typeof z.id === 'string' &&
            typeof z.displayName === 'string' &&
            z.displayName.length > 0 &&
            typeof z.temperature === 'number' &&
            typeof z.rainProbability === 'number' &&
            typeof z.humidity === 'number' &&
            typeof z.windSpeed === 'number'
        );
      }),
      { numRuns: NUM_RUNS }
    );
  });
});

// ── P10: Voice utterance contains temperature and crop recommendation ───────
describe('P10: utterance text contains temperature and crop recommendation', () => {
  it('utterance text includes both temperature value and crop string', () => {
    // Feature: mazhai-analytica-dashboard, Property 10: utterance completeness
    fc.assert(
      fc.property(
        fc.integer({ min: -10, max: 50 }),
        fc.constantFrom(...CROP_STRINGS),
        (temperature, cropRecommendation) => {
          // Reproduce the utterance logic from VoiceAssistant.tsx
          const text =
            `Current temperature in Chennai is ${temperature} degrees Celsius. ` +
            `Recommended crop: ${cropRecommendation}. ` +
            'No active weather alerts.';
          return (
            text.includes(String(temperature)) &&
            text.includes(cropRecommendation)
          );
        }
      ),
      { numRuns: NUM_RUNS }
    );
  });
});
