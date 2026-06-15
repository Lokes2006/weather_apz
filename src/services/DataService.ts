import type {
  DashboardData,
  CurrentWeather,
  HourlySlot,
  DailySlot,
  ZoneWeather,
  ZoneId,
  AQIData,
  AQICategory,
  AlertSeverity,
  WeatherAlert,
  RainfallPoint,
  NewsItem,
  AgricultureTip,
  WeatherCondition,
} from '../types/weather';

// ---------------------------------------------------------------------------
// Utility helpers
// ---------------------------------------------------------------------------

/** Returns a random integer in [min, max] inclusive. */
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Returns a random float in [min, max). */
function randFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/** Picks a random element from an array. */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const CONDITIONS: WeatherCondition[] = [
  'Sunny',
  'Partly Cloudy',
  'Cloudy',
  'Rainy',
  'Thunderstorm',
  'Foggy',
];

// ---------------------------------------------------------------------------
// Standalone exports (3.3 & 3.4)
// ---------------------------------------------------------------------------

/**
 * Returns the AQI category for a given AQI number using standard breakpoints.
 *
 * Breakpoints:
 *   0–50    → 'Good'
 *   51–100  → 'Moderate'
 *   101–150 → 'Unhealthy for Sensitive Groups'
 *   151–200 → 'Unhealthy'
 *   201–300 → 'Very Unhealthy'
 *   301–500 → 'Hazardous'
 */
export function getAQICategory(aqi: number): AQICategory {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

/**
 * Returns Tailwind CSS colour classes for a given alert severity.
 *
 *   'low'    → yellow classes
 *   'medium' → orange classes
 *   'high'   → red classes
 */
export function resolveAlertColour(severity: AlertSeverity): string {
  switch (severity) {
    case 'low':
      return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10';
    case 'medium':
      return 'text-orange-400 border-orange-400/30 bg-orange-400/10';
    case 'high':
      return 'text-red-400 border-red-400/30 bg-red-400/10';
  }
}

// ---------------------------------------------------------------------------
// Zone metadata
// ---------------------------------------------------------------------------

const ZONE_META: { id: ZoneId; displayName: string }[] = [
  { id: 'adyar', displayName: 'Adyar' },
  { id: 'velachery', displayName: 'Velachery' },
  { id: 'tnagar', displayName: 'T. Nagar' },
  { id: 'annanagar', displayName: 'Anna Nagar' },
  { id: 'tambaram', displayName: 'Tambaram' },
  { id: 'guindy', displayName: 'Guindy' },
  { id: 'mylapore', displayName: 'Mylapore' },
  { id: 'sholinganallur', displayName: 'Sholinganallur' },
];

// ---------------------------------------------------------------------------
// Static content pools
// ---------------------------------------------------------------------------

const ZONE_ALERT_POOL: string[] = [
  'Heavy rain expected',
  'Strong winds advisory',
  'Fog warning in effect',
  'Heat wave alert',
  'Thunderstorm watch',
  'Flash flood watch',
  'Air quality degraded',
  'High humidity advisory',
];

const NEWS_POOL: Omit<NewsItem, 'id' | 'timestamp'>[] = [
  {
    headline: 'Northeast monsoon brings relief to Chennai',
    summary:
      'The northeast monsoon has arrived ahead of schedule, bringing much-needed relief to the city with moderate to heavy showers expected over the next 48 hours.',
  },
  {
    headline: 'IMD issues orange alert for coastal Chennai districts',
    summary:
      'The India Meteorological Department has issued an orange alert for coastal districts, warning of gusty winds up to 50 km/h and rough sea conditions.',
  },
  {
    headline: 'Chembarambakkam reservoir reaches 90% capacity',
    summary:
      "Sustained rainfall in the Chembarambakkam catchment area has pushed the reservoir to 90% of its full capacity, easing Chennai's drinking water concerns.",
  },
  {
    headline: 'Record rainfall in Mylapore: streets waterlogged',
    summary:
      'Mylapore recorded 95 mm of rainfall in a single day, causing waterlogging on several arterial roads. The Corporation has deployed pumping equipment.',
  },
  {
    headline: 'Cyclone watch lifted; Chennai expected to remain cloudy',
    summary:
      'The low-pressure system in the Bay of Bengal has weakened, and the cyclone watch has been lifted. The city is expected to see overcast skies with intermittent showers.',
  },
  {
    headline: 'Heat-island effect worsening in northern Chennai suburbs',
    summary:
      'A new study highlights rising urban temperatures in Anna Nagar and surrounding areas, calling for more green cover and stricter building heat norms.',
  },
  {
    headline: 'Tambaram records lowest temperature of the season',
    summary:
      'Tambaram recorded a minimum temperature of 22°C overnight, the lowest this season. Residents are advised to carry light woolens during early morning commutes.',
  },
];

const TIPS_POOL: Omit<AgricultureTip, 'id'>[] = [
  {
    title: 'Prepare paddy nurseries',
    description:
      'With the northeast monsoon onset, farmers in the Cauvery delta should prepare paddy nursery beds and ensure drainage channels are clear of debris.',
  },
  {
    title: 'Groundnut harvest window',
    description:
      'Dry spells between monsoon episodes are ideal for groundnut harvesting. Monitor weather forecasts daily and aim to complete harvesting before the next rain cycle.',
  },
  {
    title: 'Protect maize from wind damage',
    description:
      'Stake tall maize varieties to prevent lodging during strong wind events. Apply potassium-rich fertilizers to strengthen stalk tissue before heavy rain periods.',
  },
  {
    title: 'Irrigate banana plantations carefully',
    description:
      'Banana crops are sensitive to waterlogging. Ensure ridges are raised and furrow irrigation is employed to prevent root rot during high-rainfall months.',
  },
  {
    title: 'Apply organic mulch to vegetable beds',
    description:
      'A 5–8 cm layer of paddy straw mulch conserves soil moisture, moderates soil temperature, and suppresses weed growth during the onset of the dry season.',
  },
  {
    title: 'Millet cultivation opportunity in rain-shadow zones',
    description:
      'Farmers in rain-shadow districts should sow finger millet or pearl millet, which require less water and can withstand short dry spells effectively.',
  },
  {
    title: 'Integrated pest management post-monsoon',
    description:
      'Post-monsoon moisture creates favourable conditions for fungal diseases. Apply copper-based fungicides and monitor crops for blast, blight, and rust infections.',
  },
];

// ---------------------------------------------------------------------------
// DataService class
// ---------------------------------------------------------------------------

export class DataService {
  /**
   * Returns a fresh DashboardData object with all mock data within realistic
   * Chennai meteorological bounds.
   */
  static refresh(): DashboardData {
    const now = new Date();

    // ----- Current weather --------------------------------------------------
    const temperature = randInt(22, 40);
    const humidity = randInt(45, 98);
    const windSpeed = randInt(5, 55);
    const rainProbability = randInt(0, 100);
    const condition = pick(CONDITIONS);

    const currentWeather: CurrentWeather = {
      temperature,
      humidity,
      windSpeed,
      condition,
      rainProbability,
      timestamp: now,
    };

    // ----- Hourly forecast (24 slots) --------------------------------------
    const hourlyForecast: HourlySlot[] = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      temperature: randInt(22, 40),
      condition: pick(CONDITIONS),
    }));

    // ----- Daily forecast (7 slots) ----------------------------------------
    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayDow = now.getDay();

    const dailyForecast: DailySlot[] = Array.from({ length: 7 }, (_, i) => {
      const dayIndex = (todayDow + i) % 7;
      const high = randInt(28, 40);
      const low = randInt(22, high); // low is always ≤ high
      return {
        dayName: DAY_NAMES[dayIndex],
        condition: pick(CONDITIONS),
        highTemp: high,
        lowTemp: low,
      };
    });

    // ----- Zone data (8 zones) ---------------------------------------------
    const zones: ZoneWeather[] = ZONE_META.map(({ id, displayName }) => {
      const alertCount = randInt(0, 2);
      const alerts: string[] = [];
      const alertPool = [...ZONE_ALERT_POOL];
      for (let i = 0; i < alertCount && alertPool.length > 0; i++) {
        const idx = Math.floor(Math.random() * alertPool.length);
        alerts.push(alertPool.splice(idx, 1)[0]);
      }
      return {
        id,
        displayName,
        temperature: randInt(22, 40),
        rainProbability: randInt(0, 100),
        humidity: randInt(45, 98),
        windSpeed: randInt(5, 55),
        alerts,
      };
    });

    // ----- AQI data --------------------------------------------------------
    const aqiValue = randInt(20, 300);
    const aqi: AQIData = {
      aqi: aqiValue,
      category: getAQICategory(aqiValue),
      pm25: Math.round(randFloat(5, 150) * 10) / 10,
      pm10: Math.round(randFloat(10, 250) * 10) / 10,
      no2: Math.round(randFloat(10, 120) * 10) / 10,
    };

    // ----- Weather alerts --------------------------------------------------
    const ALERT_TEMPLATES: Omit<WeatherAlert, 'id'>[] = [
      {
        severity: 'high',
        title: 'Heavy Rainfall Warning',
        description:
          'Extremely heavy rainfall expected in Chennai and surrounding districts. Residents are advised to avoid low-lying areas and stay indoors.',
      },
      {
        severity: 'medium',
        title: 'Strong Wind Advisory',
        description:
          'Wind speeds of 40–55 km/h are expected along the coast. Fishermen are advised not to venture into the sea.',
      },
      {
        severity: 'low',
        title: 'Dense Fog Notice',
        description:
          'Dense fog is expected during early morning hours (0400–0800 IST), reducing visibility. Drive with fog lamps and maintain safe distances.',
      },
      {
        severity: 'medium',
        title: 'Urban Flooding Watch',
        description:
          'Low-lying areas in Velachery and Tambaram may experience waterlogging due to anticipated 60–80 mm of rainfall over the next 24 hours.',
      },
      {
        severity: 'low',
        title: 'Heat Advisory',
        description:
          'Daytime temperatures are expected to touch 40°C. Stay hydrated, avoid direct sun between 11:00–16:00 IST, and check on elderly neighbours.',
      },
    ];

    const alerts: WeatherAlert[] = ALERT_TEMPLATES.map((tpl, i) => ({
      id: `alert-${i + 1}`,
      ...tpl,
    }));

    // ----- Rainfall data (≥14 points, ±7 days from today) ------------------
    // Generate 15 points: days -7 to +7 (inclusive) = 15 days
    const rainfall: RainfallPoint[] = [];
    const MONTH_ABBR = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];

    // today at midnight for comparison (strip time)
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    for (let offset = -7; offset <= 7; offset++) {
      const date = new Date(todayMidnight.getTime() + offset * 86400000);
      const month = MONTH_ABBR[date.getMonth()];
      const day = String(date.getDate()).padStart(2, '0');
      const label = `${month} ${day}`;
      const mm = randInt(0, 120);

      // Past dates → historical; today and future → predicted
      if (offset < 0) {
        rainfall.push({ label, historical: mm, predicted: null });
      } else {
        rainfall.push({ label, historical: null, predicted: mm });
      }
    }

    // ----- News items (≥5) -------------------------------------------------
    const news: NewsItem[] = NEWS_POOL.slice(0, 7).map((item, i) => {
      const hoursAgo = randInt(0, 72);
      const ts = new Date(now.getTime() - hoursAgo * 3600000);
      return {
        id: `news-${i + 1}`,
        headline: item.headline,
        summary: item.summary,
        timestamp: ts.toISOString(),
      };
    });

    // ----- Agriculture tips (≥5) -------------------------------------------
    const tips: AgricultureTip[] = TIPS_POOL.slice(0, 7).map((tip, i) => ({
      id: `tip-${i + 1}`,
      title: tip.title,
      description: tip.description,
    }));

    return {
      currentWeather,
      hourlyForecast,
      dailyForecast,
      zones,
      aqi,
      alerts,
      rainfall,
      news,
      tips,
    };
  }

  /**
   * Derives a crop recommendation from the rain probability.
   *
   * - rainProbability > 60  → "Wetland Paddy Crops (Rice)"
   * - rainProbability ≤ 60  → "Drought-Resistant Millets"
   */
  static cropRecommendation(rainProbability: number): string {
    return rainProbability > 60
      ? 'Wetland Paddy Crops (Rice)'
      : 'Drought-Resistant Millets';
  }
}
