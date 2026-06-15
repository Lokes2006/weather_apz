# Design Document: Mazhai Analytica Dashboard

## Overview

Mazhai Analytica – Chennai Weather Intelligence is a single-page web application (SPA) providing a rich, simulated weather intelligence dashboard focused on the Chennai metropolitan area. All data is generated from a deterministic-but-refreshable mock data service — no real API keys or network calls are required.

The application is built with:
- **React 18 + Vite** — fast dev server and optimised production bundles
- **TypeScript** — full type safety across all components and data models
- **TailwindCSS** — utility-first styling with custom CSS for rain animation and glassmorphism
- **Lucide React** — consistent icon library
- **Chart.js + react-chartjs-2** — rainfall analytics chart
- **Web Speech API** — voice assistant via `SpeechSynthesis`

The UI uses a dark-mode-first design with glassmorphism cards, a sticky header, a CSS rain animation in dark mode, and a fully responsive layout that works from 320 px wide up to large desktop screens.

---

## Architecture

The application follows a **unidirectional data flow** pattern. A single `DataService` generates and owns all mock data. React state at the top-level `App` component distributes data downward via props. User actions (refresh, zone selection, theme toggle, voice) flow back up through callbacks or through lightweight context providers.

```mermaid
graph TD
    A[App.tsx] -->|provides theme| B[ThemeContext]
    A -->|owns weather state| C[DataService]
    C --> D[WeatherData]
    C --> E[ZoneData x8]
    C --> F[AQIData]
    C --> G[AlertsData]
    C --> H[ForecastData]
    C --> I[RainfallData]
    C --> J[NewsData]
    C --> K[CropPrediction]
    A --> L[Header]
    A --> M[HeroWeather]
    A --> N[HourlyForecast]
    A --> O[DailyForecast]
    A --> P[ZoneGrid]
    P --> Q[AreaDetailPanel]
    A --> R[AQIDashboard]
    A --> S[WeatherAlerts]
    A --> T[CropPredictor]
    A --> U[RainfallChart]
    A --> V[NewsBulletins]
    A --> W[VoiceAssistant]
```

### Key Architectural Decisions

1. **Mock-only data** — `DataService` never makes network calls. This keeps the project self-contained for the B.Sc sandbox context and allows instant, deterministic refreshes.
2. **Single source of truth** — `App` holds a single `dashboardData` state object. When `refresh()` is called, the whole object is replaced, triggering a cascade re-render that completes well within 500 ms.
3. **Theme via CSS custom properties + TailwindCSS `dark:` variant** — The `html` element toggles a `dark` class. `localStorage` persists the preference across sessions.
4. **Error Boundary wraps the whole tree** — Any unexpected render error is caught and replaced with a styled recovery card rather than a blank page.
5. **`react-chartjs-2` adapter** — Wraps Chart.js in React lifecycle correctly, avoiding canvas memory leaks.

---

## Components and Interfaces

### Component Tree

```
App
├── ErrorBoundary
│   ├── LoadingScreen          (shown for ~2 s on first mount)
│   ├── Header
│   ├── main
│   │   ├── HeroWeather
│   │   ├── HourlyForecast
│   │   ├── DailyForecast
│   │   ├── ZoneGrid
│   │   │   └── ZoneCard (×8)
│   │   ├── AreaDetailPanel
│   │   ├── AQIDashboard
│   │   ├── WeatherAlerts
│   │   ├── CropPredictor
│   │   ├── RainfallChart
│   │   └── NewsBulletins
│   └── VoiceAssistant         (fixed bottom)
```

### Component Interface Contracts

#### `<App />`

No props. Owns top-level state:
```typescript
interface AppState {
  dashboardData: DashboardData;
  selectedZone: ZoneId;
  isRefreshing: boolean;
  isLoading: boolean;        // initial 2-second splash
  theme: 'dark' | 'light';
}
```

#### `<Header />`
```typescript
interface HeaderProps {
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
}
```

#### `<HeroWeather />`
```typescript
interface HeroWeatherProps {
  weather: CurrentWeather;
  onRefresh: () => void;
  isRefreshing: boolean;
}
```

#### `<HourlyForecast />`
```typescript
interface HourlyForecastProps {
  hours: HourlySlot[];   // length 24
}
```

#### `<DailyForecast />`
```typescript
interface DailyForecastProps {
  days: DailySlot[];     // length 7
}
```

#### `<ZoneGrid />`
```typescript
interface ZoneGridProps {
  zones: ZoneWeather[];
  selectedZone: ZoneId;
  onSelectZone: (id: ZoneId) => void;
}
```

#### `<AreaDetailPanel />`
```typescript
interface AreaDetailPanelProps {
  zone: ZoneWeather;
  onSelectZone: (id: ZoneId) => void;
  allZones: ZoneWeather[];
}
```

#### `<AQIDashboard />`
```typescript
interface AQIDashboardProps {
  aqi: AQIData;
}
```

#### `<WeatherAlerts />`
```typescript
interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}
```

#### `<CropPredictor />`
```typescript
interface CropPredictorProps {
  rainProbability: number;   // 0–100
}
```

#### `<RainfallChart />`
```typescript
interface RainfallChartProps {
  data: RainfallPoint[];     // length ≥ 14
}
```

#### `<NewsBulletins />`
```typescript
interface NewsBulletinsProps {
  news: NewsItem[];          // length ≥ 5
  tips: AgricultureTip[];    // length ≥ 5
}
```

#### `<VoiceAssistant />`
```typescript
interface VoiceAssistantProps {
  temperature: number;
  cropRecommendation: string;
  alerts: WeatherAlert[];
}
```

---

## Data Models

### Core Types

```typescript
// src/types/weather.ts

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
```

### DataService

```typescript
// src/services/DataService.ts

export class DataService {
  /** Returns a freshly-generated DashboardData object */
  static refresh(): DashboardData;

  /** Derive crop recommendation from rain probability */
  static cropRecommendation(rainProbability: number): string;
  // rainProbability > 60  → "Wetland Paddy Crops (Rice)"
  // rainProbability <= 60 → "Drought-Resistant Millets"
}
```

All values are generated with `Math.random()` seeded per call, within realistic Chennai meteorological ranges:
- Temperature: 22 – 40 °C
- Humidity: 45 – 98 %
- Wind: 5 – 55 km/h
- AQI: 20 – 300
- Rainfall: 0 – 120 mm per data point

### Theme Persistence

```typescript
// src/hooks/useTheme.ts
export function useTheme(): [Theme, () => void];
// Reads/writes 'mazhai-theme' key in localStorage
// Applies/removes 'dark' class on document.documentElement
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Crop recommendation is total and deterministic

*For any* rain probability value in the range 0–100, `DataService.cropRecommendation(p)` SHALL return exactly one of the two valid strings ("Wetland Paddy Crops (Rice)" or "Drought-Resistant Millets"), and SHALL return the same string for the same input on every call. Specifically: any value > 60 maps to "Wetland Paddy Crops (Rice)" and any value ≤ 60 maps to "Drought-Resistant Millets".

**Validates: Requirements 11**

---

### Property 2: Refresh produces structurally valid dashboard data

*For any* call to `DataService.refresh()`, the returned `DashboardData` object SHALL contain exactly 24 hourly slots, exactly 7 daily slots, exactly 8 zone records (one per canonical `ZoneId`), at least 14 rainfall data points, at least 5 news items, and at least 5 agriculture tips.

**Validates: Requirements 6, 7, 8, 13, 14, 17**

---

### Property 3: All numeric weather values are within realistic bounds

*For any* `DashboardData` produced by `DataService.refresh()`, every temperature value SHALL be between 22 °C and 40 °C, every humidity value between 0 % and 100 %, every rain probability between 0 and 100 (inclusive), every wind speed ≥ 0 km/h, and the AQI between 0 and 500.

**Validates: Requirements 5, 8, 9, 12**

---

### Property 4: AQI category is consistent with AQI number

*For any* integer in the range 0–500, the AQI category resolver SHALL return the category whose breakpoint range contains that number, using the standard table: Good (0–50), Moderate (51–100), Unhealthy for Sensitive Groups (101–150), Unhealthy (151–200), Very Unhealthy (201–300), Hazardous (301–500). This property must hold both for the standalone `getAQICategory` function and for every `AQIData` object returned by `DataService.refresh()`.

**Validates: Requirements 9**

---

### Property 5: Rainfall data points have a strict historical/predicted split

*For any* `RainfallPoint[]` produced by `DataService.refresh()`, every point SHALL have exactly one non-null field between `historical` and `predicted` — i.e. `(historical === null) !== (predicted === null)` for every element. No point may be both null or both non-null.

**Validates: Requirements 13**

---

### Property 6: Alert severity colour mapping is exhaustive

*For any* `AlertSeverity` value drawn from the set `{'low', 'medium', 'high'}`, the colour-class resolver used by `WeatherAlerts` SHALL return a non-empty string. No valid severity value may be left unmapped.

**Validates: Requirements 10**

---

### Property 7: Zone data covers all eight canonical zones exactly once

*For any* `DashboardData` produced by `DataService.refresh()`, the `zones` array SHALL contain exactly one entry for each of the eight canonical zone IDs (adyar, velachery, tnagar, annanagar, tambaram, guindy, mylapore, sholinganallur) with no duplicates and no missing entries.

**Validates: Requirements 8**

---

### Property 8: Theme toggle is an involution (round-trip)

*For any* initial theme value ('dark' or 'light'), calling the toggle function twice SHALL restore the theme to its original value — in both the React state and the `localStorage` entry. Toggling is its own inverse.

**Validates: Requirements 3**

---

### Property 9: Component rendering completeness for any valid data

*For any* valid `CurrentWeather` passed to `HeroWeather`, all fields (temperature, humidity, wind speed, condition) SHALL appear in the rendered output. *For any* valid `AQIData` passed to `AQIDashboard`, the AQI number, category, PM2.5, PM10, and NO₂ values SHALL all appear. *For any* valid `ZoneWeather` passed to `AreaDetailPanel`, the rain probability, temperature, humidity, wind speed, and zone name SHALL all appear.

**Validates: Requirements 5, 9, 12**

---

### Property 10: Voice utterance contains temperature and crop recommendation

*For any* temperature value and crop recommendation string, when the voice assistant's speak function is triggered, the `SpeechSynthesisUtterance` text SHALL contain both the temperature value and the crop recommendation string.

**Validates: Requirements 15**

---

## Error Handling

### Error Boundary

`ErrorBoundary` is a class component wrapping the entire application tree. On `componentDidCatch`, it renders a glassmorphism recovery card with a red/rose colour scheme:

```
┌──────────────────────────────────────┐
│  🔴 Server Connection Offline         │
│  An unexpected error occurred.        │
│  [Reload Page]                        │
└──────────────────────────────────────┘
```

The "Reload Page" button calls `window.location.reload()`.

### Voice Assistant Fallback

Before constructing a `SpeechSynthesisUtterance`, the component checks `'speechSynthesis' in window`. If absent, the voice button is replaced with a muted "Voice not supported in this browser" message. No error is thrown.

### Refresh Race Condition Guard

The "Refresh Data" button is disabled and shows a spinner while `isRefreshing === true`. The `handleRefresh` callback sets `isRefreshing = true`, calls `DataService.refresh()`, updates state, then sets `isRefreshing = false`. Because `DataService.refresh()` is synchronous (pure mock), the entire cycle completes in a single event-loop tick, and the 500 ms requirement is trivially met. `isRefreshing` is exposed so tests can assert the guard.

### Invalid Zone Selection

If `selectedZone` somehow has a value not present in the zones array (e.g. stale localStorage), `AreaDetailPanel` falls back to the first zone in the array (Adyar). A guard in the `onSelectZone` handler ignores unknown IDs.

---

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

Focus on specific examples, edge cases, and pure logic functions:

| Test area | What to verify |
|---|---|
| `DataService.refresh()` | Returns structurally valid `DashboardData` |
| `DataService.cropRecommendation` | Boundary: p=60 → Millets; p=61 → Rice; p=0 → Millets; p=100 → Rice |
| `AQI category resolver` | Each breakpoint boundary maps to correct category string |
| `WeatherAlerts` colour resolver | All three severity values produce non-empty strings |
| `ErrorBoundary` | Renders recovery card when child throws |
| `VoiceAssistant` | Renders fallback text when `speechSynthesis` absent from `window` |
| `Header` theme toggle | Clicking toggle fires `onThemeToggle` callback |
| `AreaDetailPanel` fallback | Renders Adyar card when selectedZone is unknown |

### Property-Based Tests (fast-check)

The feature has well-defined pure functions and data generators making it a good fit for property-based testing. Use **fast-check** (TypeScript-native PBT library) with a minimum of **100 iterations per property**.

Each test is tagged with a comment in this format:
```
// Feature: mazhai-analytica-dashboard, Property N: <property_text>
```

| Property | fast-check generator | Assertion |
|---|---|---|
| P1: Crop recommendation total & deterministic | `fc.integer({min:0, max:100})` | Returns one of two known strings; boundary at 60/61; same input = same output |
| P2: Refresh produces valid structure | `fc.constant(undefined)` (call refresh 100 times) | Counts: 24 hourly, 7 daily, 8 zones, ≥14 rainfall, ≥5 news/tips |
| P3: All numeric values within bounds | `fc.constant(undefined)` (call refresh 100 times) | All numeric fields within stated ranges |
| P4: AQI category consistent with number | `fc.integer({min:0, max:500})` | `getAQICategory(n)` matches breakpoint table for all n in 0–500 |
| P5: Rainfall historical/predicted split | `fc.constant(undefined)` (call refresh 100 times) | Every point: `(historical===null) !== (predicted===null)` |
| P6: Alert severity colour mapping exhaustive | `fc.constantFrom('low','medium','high')` | `resolveAlertColour(sev).length > 0` for all three severities |
| P7: Zone data covers all eight canonical zones | `fc.constant(undefined)` (call refresh 100 times) | Zone IDs exactly match canonical set, no duplicates |
| P8: Theme toggle is an involution | `fc.constantFrom('dark','light')` | Toggle twice → same theme in state and localStorage |
| P9: Component rendering completeness | `fc.record({...})` for CurrentWeather / AQIData / ZoneWeather | All required fields present in rendered output |
| P10: Voice utterance contains key data | `fc.integer({min:-10, max:50})`, `fc.constantFrom(...)` | Utterance text includes temperature and crop string |

### Integration / Smoke Tests

- **Theme persistence**: Toggle theme, reload page, assert `html.classList` contains correct class and `localStorage` key has correct value.
- **Refresh re-renders within 500 ms**: Simulate click on "Refresh Data", measure time until state update propagates (use `vi.useFakeTimers` or `performance.now`).
- **Voice assistant E2E**: Mock `window.speechSynthesis`, click speak button, assert `speechSynthesis.speak` was called with utterance containing temperature and crop text.
- **Loading screen**: On mount, assert LoadingScreen is visible for the first ~2 s, then hidden.

### Accessibility

- All interactive elements meet 44×44 px minimum touch target (verified via computed style checks).
- `aria-label` attributes on icon-only buttons (theme toggle, refresh, voice).
- `role="alert"` on `WeatherAlerts` container for screen reader announcements.
