export type ZoneId =
  | 'adyar' | 'velachery' | 'tnagar' | 'annanagar'
  | 'tambaram' | 'guindy' | 'mylapore' | 'sholinganallur';

export type WeatherCondition =
  | 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rainy' | 'Thunderstorm' | 'Foggy';

export type AQICategory =
  | 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups'
  | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';

export type AlertSeverity = 'low' | 'medium' | 'high';

export interface CurrentWeather {
  temperature: number;       // °C, integer
  humidity: number;          // %, 0–100
  windSpeed: number;         // km/h
  condition: WeatherCondition;
  rainProbability: number;   // 0–100
  timestamp: Date;
}

export interface HourlySlot {
  hour: number;              // 0–23
  temperature: number;       // °C
  condition: WeatherCondition;
}

export interface DailySlot {
  dayName: string;           // e.g. "Mon"
  condition: WeatherCondition;
  highTemp: number;          // °C
  lowTemp: number;           // °C
}

export interface ZoneWeather {
  id: ZoneId;
  displayName: string;
  temperature: number;       // °C
  rainProbability: number;   // 0–100
  humidity: number;          // %
  windSpeed: number;         // km/h
  alerts: string[];          // zone-specific short alert strings
}

export interface AQIData {
  aqi: number;               // 0–500
  category: AQICategory;
  pm25: number;              // µg/m³
  pm10: number;              // µg/m³
  no2: number;               // µg/m³
}

export interface WeatherAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
}

export interface RainfallPoint {
  label: string;             // date string, e.g. "Jun 01"
  historical: number | null; // mm — null for future dates
  predicted: number | null;  // mm — null for past dates
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  timestamp: string;         // ISO 8601 string
}

export interface AgricultureTip {
  id: string;
  title: string;
  description: string;
}

export interface DashboardData {
  currentWeather: CurrentWeather;
  hourlyForecast: HourlySlot[];        // 24 items
  dailyForecast: DailySlot[];          // 7 items
  zones: ZoneWeather[];                // 8 items
  aqi: AQIData;
  alerts: WeatherAlert[];
  rainfall: RainfallPoint[];           // ≥ 14 items
  news: NewsItem[];                    // ≥ 5 items
  tips: AgricultureTip[];              // ≥ 5 items
}
