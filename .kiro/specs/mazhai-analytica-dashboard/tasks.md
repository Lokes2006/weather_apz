# Implementation Tasks

## Task List

- [x] 1. Project scaffold and dependencies
  - [x] 1.1 Initialise a Vite + React + TypeScript project (if not already present); confirm `package.json` has `react`, `react-dom`, `typescript`, `vite`
  - [x] 1.2 Install TailwindCSS and configure `tailwind.config.js` with `darkMode: 'class'` and Inter font
  - [x] 1.3 Install `lucide-react`, `chart.js`, `react-chartjs-2`
  - [x] 1.4 Install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `fast-check` as dev dependencies
  - [x] 1.5 Configure `vitest.config.ts` with jsdom environment and setup file importing `@testing-library/jest-dom`
  - [x] 1.6 Add Inter font import to `index.css` and set `font-family: 'Inter', sans-serif` on `body`
  - [x] 1.7 Add CSS rain animation keyframes and glassmorphism utility classes to `index.css`

- [x] 2. TypeScript types
  - [x] 2.1 Create `src/types/weather.ts` with all types: `ZoneId`, `WeatherCondition`, `AQICategory`, `AlertSeverity`, `CurrentWeather`, `HourlySlot`, `DailySlot`, `ZoneWeather`, `AQIData`, `WeatherAlert`, `RainfallPoint`, `NewsItem`, `AgricultureTip`, `DashboardData`

- [x] 3. DataService and helper utilities
  - [x] 3.1 Create `src/services/DataService.ts` — implement `DataService.refresh()` generating all mock data within realistic bounds (temp 22–40°C, humidity 45–98%, wind 5–55 km/h, AQI 20–300, rainfall 0–120 mm)
  - [x] 3.2 Implement `DataService.cropRecommendation(p)` — returns `"Wetland Paddy Crops (Rice)"` when `p > 60`, else `"Drought-Resistant Millets"`
  - [x] 3.3 Export standalone `getAQICategory(aqi: number): AQICategory` function using standard breakpoints (Good 0–50, Moderate 51–100, UHSG 101–150, Unhealthy 151–200, Very Unhealthy 201–300, Hazardous 301–500)
  - [x] 3.4 Export standalone `resolveAlertColour(severity: AlertSeverity): string` returning Tailwind colour classes (yellow for low, orange for medium, red for high)
  - [x] 3.5 Ensure `refresh()` produces exactly 24 hourly slots, 7 daily slots, 8 zone records (one per canonical ZoneId), ≥14 rainfall points, ≥5 news items, ≥5 agriculture tips
  - [x] 3.6 Ensure every `RainfallPoint` has exactly one non-null field: past dates get `historical` non-null and `predicted: null`; future dates get `predicted` non-null and `historical: null`

- [x] 4. Theme hook
  - [x] 4.1 Create `src/hooks/useTheme.ts` — reads `mazhai-theme` from localStorage on init, applies/removes `dark` class on `document.documentElement`, exposes `[theme, toggleTheme]` tuple
  - [x] 4.2 Persist theme to localStorage on every toggle

- [x] 5. ErrorBoundary component
  - [x] 5.1 Create `src/components/ErrorBoundary.tsx` as a React class component implementing `componentDidCatch`
  - [x] 5.2 Render a full-page red/rose glowing glassmorphism recovery card with title "Server Connection Offline", instruction to start Python backend on port 8000, and a "Reload Page" button that calls `window.location.reload()`

- [x] 6. LoadingScreen component
  - [x] 6.1 Create `src/components/LoadingScreen.tsx` — full-viewport overlay with a spinning `Cpu` icon (Lucide) and the text "Initialising Telemetry…"
  - [x] 6.2 Apply dark glassmorphism background matching the app theme

- [x] 7. Header component
  - [x] 7.1 Create `src/components/Header.tsx` accepting `{ theme, onThemeToggle }` props
  - [x] 7.2 Render sticky top bar with glassmorphism styling, `Cpu` icon, title "Mazhai Analytica – Chennai Weather Intelligence", "B.Sc Project Sandbox" badge, and Sun/Moon theme toggle button
  - [x] 7.3 Add `aria-label` to the theme toggle icon button; ensure minimum 44×44 px touch target

- [x] 8. HeroWeather component
  - [x] 8.1 Create `src/components/HeroWeather.tsx` accepting `{ weather, onRefresh, isRefreshing }` props
  - [x] 8.2 Display temperature (°C), humidity (%), wind speed (km/h), condition label, and a large weather condition icon (Lucide)
  - [x] 8.3 Show real-time clock updating every second via `setInterval` in a `useEffect`
  - [x] 8.4 Render "Refresh Data" button; show spinner and disable button while `isRefreshing === true`
  - [x] 8.5 Apply glassmorphism card styling

- [x] 9. HourlyForecast component
  - [x] 9.1 Create `src/components/HourlyForecast.tsx` accepting `{ hours: HourlySlot[] }` props
  - [x] 9.2 Render a horizontally scrollable row of 24 cards each showing hour label, weather icon, and temperature
  - [x] 9.3 Apply glassmorphism card styling to each card

- [x] 10. DailyForecast component
  - [x] 10.1 Create `src/components/DailyForecast.tsx` accepting `{ days: DailySlot[] }` props
  - [x] 10.2 Render 7 day cards each showing day name, weather icon, high temp, and low temp
  - [x] 10.3 Apply glassmorphism card styling

- [x] 11. ZoneGrid and ZoneCard components
  - [x] 11.1 Create `src/components/ZoneCard.tsx` — displays zone name, weather icon, temperature, rain probability; highlights when selected
  - [x] 11.2 Create `src/components/ZoneGrid.tsx` accepting `{ zones, selectedZone, onSelectZone }` props
  - [x] 11.3 Render responsive grid (4 columns desktop → 2 columns tablet → 1 column mobile)
  - [x] 11.4 Ensure minimum 44×44 px touch target on each zone card; add `aria-pressed` for selected state

- [x] 12. AQIDashboard component
  - [x] 12.1 Create `src/components/AQIDashboard.tsx` accepting `{ aqi: AQIData }` props
  - [x] 12.2 Display numerical AQI value and descriptive category label
  - [x] 12.3 Render PM2.5, PM10, and NO₂ try aindividual readings
  - [x] 12.4 Render colour-coded severity bar (green → yellow → orange → red) using the AQI value
  - [x] 12.5 Apply glassmorphism card styling

- [x] 13. WeatherAlerts component
  - [x] 13.1 Create `src/components/WeatherAlerts.tsx` accepting `{ alerts: WeatherAlert[] }` props
  - [x] 13.2 Render each alert with severity icon, title, and description; use `resolveAlertColour` for colour coding
  - [x] 13.3 Display "No active alerts" message when alerts array is empty
  - [x] 13.4 Add `role="alert"` to the container for screen reader announcements
  - [x] 13.5 Apply glassmorphism card styling

- [x] 14. CropPredictor component
  - [x] 14.1 Create `src/components/CropPredictor.tsx` accepting `{ rainProbability: number }` props
  - [x] 14.2 Call `DataService.cropRecommendation(rainProbability)` to get recommendation string
  - [x] 14.3 Display rain probability value, crop recommendation, supporting rationale text, and a crop icon
  - [x] 14.4 Apply glassmorphism card styling

- [x] 15. AreaDetailPanel component
  - [x] 15.1 Create `src/components/AreaDetailPanel.tsx` accepting `{ zone, onSelectZone, allZones }` props
  - [x] 15.2 Render zone selector dropdown listing all 8 zones; update displayed data on selection change
  - [x] 15.3 Display detailed cards: rain probability, temperature, humidity, wind speed, zone-specific alerts
  - [x] 15.4 Default to Adyar if selected zone is unknown
  - [x] 15.5 Apply glassmorphism card styling

- [x] 16. RainfallChart component
  - [x] 16.1 Create `src/components/RainfallChart.tsx` accepting `{ data: RainfallPoint[] }` props
  - [x] 16.2 Register required Chart.js components (`CategoryScale`, `LinearScale`, `BarElement`, `LineElement`, `PointElement`, `Legend`, `Tooltip`)
  - [x] 16.3 Render a Chart.js bar/line combo chart via `react-chartjs-2` with historical data (cyan bars) and predicted data (dashed blue line)
  - [x] 16.4 Label x-axis with dates and y-axis with "Rainfall (mm)"; include legend
  - [x] 16.5 Set `responsive: true` and `maintainAspectRatio: false` for responsive resize
  - [x] 16.6 Apply glassmorphism container styling

- [x] 17. NewsBulletins component
  - [x] 17.1 Create `src/components/NewsBulletins.tsx` accepting `{ news: NewsItem[], tips: AgricultureTip[] }` props
  - [x] 17.2 Render "Weather News" sub-section: scrollable list of ≥5 items each with headline, summary, and timestamp
  - [x] 17.3 Render "Agriculture Tips" sub-section: scrollable list of ≥5 items each with title and description
  - [x] 17.4 Apply glassmorphism card styling to each sub-section

- [x] 18. VoiceAssistant component
  - [x] 18.1 Create `src/components/VoiceAssistant.tsx` accepting `{ temperature, cropRecommendation, alerts }` props
  - [x] 18.2 Check `'speechSynthesis' in window`; if absent, show "Voice output is not supported in this browser" and disable button
  - [x] 18.3 On activation, construct a `SpeechSynthesisUtterance` containing temperature, crop recommendation, and active alert titles; call `window.speechSynthesis.speak()`
  - [x] 18.4 Show animated waveform/pulsing icon while `speechSynthesis.speaking === true`
  - [x] 18.5 Fix card to bottom of viewport; ensure it is collapsible on mobile to avoid obscuring content
  - [x] 18.6 Apply glassmorphism card styling; add `aria-label` to speak button

- [x] 19. App component and layout wiring
  - [x] 19.1 Update `src/App.tsx` to own `dashboardData`, `selectedZone`, `isRefreshing`, `isLoading`, and `theme` state
  - [x] 19.2 On mount: set `isLoading = true`, call `DataService.refresh()`, after 2-second delay set `isLoading = false`
  - [x] 19.3 Wrap entire tree in `<ErrorBoundary>`; show `<LoadingScreen>` while `isLoading === true`
  - [x] 19.4 Wire `handleRefresh` callback: set `isRefreshing = true` → call `DataService.refresh()` → update state → set `isRefreshing = false`
  - [x] 19.5 Pass correct props to all 14 components in the documented layout order (Header, HeroWeather, HourlyForecast, DailyForecast, ZoneGrid, AreaDetailPanel, AQIDashboard, WeatherAlerts, CropPredictor, RainfallChart, NewsBulletins, VoiceAssistant)
  - [x] 19.6 Apply deep gradient background in dark mode; light slate gradient in light mode; CSS rain animation overlay in dark mode only
  - [x] 19.7 Ensure main content area has bottom padding to prevent VoiceAssistant fixed card from overlapping content

- [x] 20. Responsive layout polish
  - [x] 20.1 Verify all multi-column sections collapse to single/two-column layout below 768 px viewport width
  - [x] 20.2 Verify all touch targets (buttons, zone cards, toggles, selectors) are at minimum 44×44 CSS pixels
  - [x] 20.3 Test VoiceAssistant card does not obscure content on 320 px wide viewport; implement collapse toggle if needed

- [x] 21. Unit tests
  - [x] 21.1 Write `src/tests/DataService.test.ts` — test `cropRecommendation` boundaries (p=0, p=60, p=61, p=100) and `refresh()` structural validity
  - [x] 21.2 Write AQI category resolver tests for each breakpoint boundary
  - [x] 21.3 Write `resolveAlertColour` tests for all three severity values
  - [x] 21.4 Write `ErrorBoundary.test.tsx` — assert recovery card renders when a child component throws
  - [x] 21.5 Write `VoiceAssistant.test.tsx` — assert fallback message renders when `window.speechSynthesis` is absent
  - [x] 21.6 Write `Header.test.tsx` — assert `onThemeToggle` callback fires on toggle button click
  - [x] 21.7 Write `AreaDetailPanel.test.tsx` — assert Adyar data renders when `selectedZone` is an unknown ID

- [x] 22. Property-based tests (fast-check)
  - [x] 22.1 Create `src/tests/properties.test.ts`; import `fc` from `fast-check`; set `numRuns: 100` for all properties
  - [x] 22.2 P1 — `fc.integer({min:0, max:100})` → `cropRecommendation(p)` returns one of two valid strings; boundary at 60/61; same input always returns same output
  - [x] 22.3 P2 — call `DataService.refresh()` 100 times → each result has exactly 24 hourly, 7 daily, 8 zones, ≥14 rainfall, ≥5 news, ≥5 tips
  - [x] 22.4 P3 — call `DataService.refresh()` 100 times → all numeric fields within stated bounds (temp 22–40, humidity 0–100, rain 0–100, wind ≥0, AQI 0–500)
  - [x] 22.5 P4 — `fc.integer({min:0, max:500})` → `getAQICategory(n)` returns correct category per breakpoint table
  - [x] 22.6 P5 — call `DataService.refresh()` 100 times → every `RainfallPoint` satisfies `(historical===null) !== (predicted===null)`
  - [x] 22.7 P6 — `fc.constantFrom('low','medium','high')` → `resolveAlertColour(sev).length > 0` for all severities
  - [x] 22.8 P7 — call `DataService.refresh()` 100 times → zone IDs exactly equal canonical set `{adyar, velachery, tnagar, annanagar, tambaram, guindy, mylapore, sholinganallur}` with no duplicates
  - [x] 22.9 P8 — `fc.constantFrom('dark','light')` → toggle twice restores original theme in state and localStorage
  - [x] 22.10 P9 — `fc.record({...})` for CurrentWeather/AQIData/ZoneWeather → all required fields appear in rendered output of HeroWeather, AQIDashboard, AreaDetailPanel
  - [x] 22.11 P10 — `fc.integer({min:-10, max:50})` × `fc.constantFrom(cropStrings)` → utterance text contains both temperature and crop recommendation string

- [x] 23. Final verification
  - [x] 23.1 Run `npm run build` and confirm zero TypeScript errors and zero build errors
  - [x] 23.2 Run `npx vitest --run` and confirm all unit and property-based tests pass
  - [x] 23.3 Manually verify loading screen appears for ~2 s on first load, then transitions to dashboard
  - [x] 23.4 Manually verify dark/light theme toggle works and persists across page reload
  - [x] 23.5 Manually verify "Refresh Data" regenerates all dashboard values
  - [x] 23.6 Manually verify voice assistant speaks on activation (Chrome/Edge) and shows fallback on unsupported browsers
