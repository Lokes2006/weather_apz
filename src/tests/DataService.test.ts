import { describe, it, expect } from 'vitest';
import { DataService, getAQICategory, resolveAlertColour } from '../services/DataService';

// ── cropRecommendation boundary tests ────────────────────────────────────────
describe('DataService.cropRecommendation', () => {
  it('p=0  → Drought-Resistant Millets', () => {
    expect(DataService.cropRecommendation(0)).toBe('Drought-Resistant Millets');
  });

  it('p=60 → Drought-Resistant Millets (boundary, not strictly > 60)', () => {
    expect(DataService.cropRecommendation(60)).toBe('Drought-Resistant Millets');
  });

  it('p=61 → Wetland Paddy Crops (Rice) (first value strictly > 60)', () => {
    expect(DataService.cropRecommendation(61)).toBe('Wetland Paddy Crops (Rice)');
  });

  it('p=100 → Wetland Paddy Crops (Rice)', () => {
    expect(DataService.cropRecommendation(100)).toBe('Wetland Paddy Crops (Rice)');
  });
});

// ── refresh() structural validity ────────────────────────────────────────────
describe('DataService.refresh()', () => {
  const data = DataService.refresh();

  it('returns exactly 24 hourly slots', () => {
    expect(data.hourlyForecast).toHaveLength(24);
  });

  it('returns exactly 7 daily slots', () => {
    expect(data.dailyForecast).toHaveLength(7);
  });

  it('returns exactly 8 zone records', () => {
    expect(data.zones).toHaveLength(8);
  });

  it('returns at least 14 rainfall points', () => {
    expect(data.rainfall.length).toBeGreaterThanOrEqual(14);
  });

  it('returns at least 5 news items', () => {
    expect(data.news.length).toBeGreaterThanOrEqual(5);
  });

  it('returns at least 5 agriculture tips', () => {
    expect(data.tips.length).toBeGreaterThanOrEqual(5);
  });

  it('currentWeather has required fields', () => {
    const w = data.currentWeather;
    expect(typeof w.temperature).toBe('number');
    expect(typeof w.humidity).toBe('number');
    expect(typeof w.windSpeed).toBe('number');
    expect(typeof w.condition).toBe('string');
    expect(typeof w.rainProbability).toBe('number');
  });
});

// ── getAQICategory breakpoint tests ──────────────────────────────────────────
describe('getAQICategory', () => {
  it('0  → Good', () => expect(getAQICategory(0)).toBe('Good'));
  it('50 → Good', () => expect(getAQICategory(50)).toBe('Good'));
  it('51 → Moderate', () => expect(getAQICategory(51)).toBe('Moderate'));
  it('100 → Moderate', () => expect(getAQICategory(100)).toBe('Moderate'));
  it('101 → Unhealthy for Sensitive Groups', () => expect(getAQICategory(101)).toBe('Unhealthy for Sensitive Groups'));
  it('150 → Unhealthy for Sensitive Groups', () => expect(getAQICategory(150)).toBe('Unhealthy for Sensitive Groups'));
  it('151 → Unhealthy', () => expect(getAQICategory(151)).toBe('Unhealthy'));
  it('200 → Unhealthy', () => expect(getAQICategory(200)).toBe('Unhealthy'));
  it('201 → Very Unhealthy', () => expect(getAQICategory(201)).toBe('Very Unhealthy'));
  it('300 → Very Unhealthy', () => expect(getAQICategory(300)).toBe('Very Unhealthy'));
  it('301 → Hazardous', () => expect(getAQICategory(301)).toBe('Hazardous'));
  it('500 → Hazardous', () => expect(getAQICategory(500)).toBe('Hazardous'));
});

// ── resolveAlertColour tests ──────────────────────────────────────────────────
describe('resolveAlertColour', () => {
  it('low → returns non-empty string containing "yellow"', () => {
    const result = resolveAlertColour('low');
    expect(result.length).toBeGreaterThan(0);
    expect(result).toContain('yellow');
  });

  it('medium → returns non-empty string containing "orange"', () => {
    const result = resolveAlertColour('medium');
    expect(result.length).toBeGreaterThan(0);
    expect(result).toContain('orange');
  });

  it('high → returns non-empty string containing "red"', () => {
    const result = resolveAlertColour('high');
    expect(result.length).toBeGreaterThan(0);
    expect(result).toContain('red');
  });
});
