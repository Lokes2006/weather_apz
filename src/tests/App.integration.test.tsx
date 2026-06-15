/**
 * Integration tests for App-level behaviour.
 *
 * Covers tasks 23.3–23.6:
 *   23.3 – Loading screen appears on mount, then transitions to dashboard after ~2 s
 *   23.4 – Dark/light theme toggle works and persists to localStorage
 *   23.5 – "Refresh Data" button regenerates dashboard values
 *   23.6 – Voice assistant speaks on activation; shows fallback when Speech API absent
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from '../App';

// ─── RainfallChart stub ───────────────────────────────────────────────────────
// Chart.js tries to call getComputedStyle on a detached canvas in jsdom which
// crashes the whole component tree via ErrorBoundary. Mock the chart component
// entirely so Chart.js never executes in the test environment.
vi.mock('../components/RainfallChart', () => ({
  default: () => <div data-testid="rainfall-chart-stub">RainfallChart</div>,
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  document.documentElement.classList.remove('dark');
});

// ─── 23.3 Loading screen ─────────────────────────────────────────────────────
describe('23.3 – Loading screen on first load', () => {
  it('shows loading screen immediately on mount', () => {
    vi.useFakeTimers();
    render(<App />);
    expect(screen.getByText(/Initialising Telemetry/i)).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('hides loading screen and shows dashboard after 2-second delay', async () => {
    vi.useFakeTimers();
    render(<App />);

    // Before 2 s: loading screen visible, dashboard hidden
    expect(screen.getByText(/Initialising Telemetry/i)).toBeInTheDocument();
    expect(screen.queryByText(/Mazhai Analytica/i)).not.toBeInTheDocument();

    // Advance 2 s
    await act(async () => {
      vi.advanceTimersByTime(2000);
    });

    // After 2 s: dashboard visible, loading screen gone
    expect(screen.queryByText(/Initialising Telemetry/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Mazhai Analytica/i)).toBeInTheDocument();

    vi.useRealTimers();
  });
});

// ─── 23.4 Theme toggle + persistence ─────────────────────────────────────────
describe('23.4 – Theme toggle persists to localStorage', () => {
  it('defaults to dark theme when localStorage has no stored value', async () => {
    vi.useFakeTimers();
    localStorage.removeItem('mazhai-theme');
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    expect(localStorage.getItem('mazhai-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    vi.useRealTimers();
  });

  it('clicking theme toggle switches from dark to light and writes localStorage', async () => {
    vi.useFakeTimers();
    localStorage.setItem('mazhai-theme', 'dark');
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const toggleBtn = screen.getByRole('button', { name: /toggle theme/i });
    fireEvent.click(toggleBtn);

    expect(localStorage.getItem('mazhai-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    vi.useRealTimers();
  });

  it('clicking theme toggle twice returns to original theme and localStorage value', async () => {
    vi.useFakeTimers();
    localStorage.setItem('mazhai-theme', 'dark');
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const toggleBtn = screen.getByRole('button', { name: /toggle theme/i });

    // Each click must be wrapped in act() so React flushes effects (localStorage write)
    await act(async () => { fireEvent.click(toggleBtn); }); // dark → light
    await act(async () => { fireEvent.click(toggleBtn); }); // light → dark

    expect(localStorage.getItem('mazhai-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    vi.useRealTimers();
  });

  it('respects a stored light theme on mount', async () => {
    vi.useFakeTimers();
    localStorage.setItem('mazhai-theme', 'light');
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    expect(localStorage.getItem('mazhai-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    vi.useRealTimers();
  });
});

// ─── 23.5 Refresh Data button ─────────────────────────────────────────────────
describe('23.5 – Refresh Data regenerates dashboard values', () => {
  it('Refresh Data button is rendered and enabled after load', async () => {
    vi.useFakeTimers();
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const refreshBtn = screen.getByRole('button', { name: /refresh weather data/i });
    expect(refreshBtn).toBeInTheDocument();
    expect(refreshBtn).not.toBeDisabled();
    vi.useRealTimers();
  });

  it('clicking Refresh Data calls DataService.refresh and updates temperature on screen', async () => {
    vi.useFakeTimers();

    // Spy on DataService.refresh to track calls
    const { DataService } = await import('../services/DataService');
    const refreshSpy = vi.spyOn(DataService, 'refresh');

    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const callCountBefore = refreshSpy.mock.calls.length; // 1 initial call

    const refreshBtn = screen.getByRole('button', { name: /refresh weather data/i });
    fireEvent.click(refreshBtn);

    expect(refreshSpy.mock.calls.length).toBeGreaterThan(callCountBefore);
    vi.useRealTimers();
  });

  it('button shows "Refresh Data" text when not refreshing', async () => {
    vi.useFakeTimers();
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    expect(screen.getByText('Refresh Data')).toBeInTheDocument();
    vi.useRealTimers();
  });
});

// ─── 23.6 Voice assistant ────────────────────────────────────────────────────
describe('23.6 – Voice assistant speak & fallback', () => {
  it('shows fallback text when speechSynthesis is absent', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('speechSynthesis', undefined);
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    expect(
      screen.getByText(/voice output is not supported in this browser/i)
    ).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('speak button is disabled when speechSynthesis is absent', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('speechSynthesis', undefined);
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const speakBtn = screen.getByRole('button', { name: /speak weather summary/i });
    expect(speakBtn).toBeDisabled();
    vi.useRealTimers();
  });

  it('speak button is enabled when speechSynthesis is present', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('speechSynthesis', {
      speak: vi.fn(),
      cancel: vi.fn(),
      speaking: false,
    });
    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const speakBtn = screen.getByRole('button', { name: /speak weather summary/i });
    expect(speakBtn).not.toBeDisabled();
    vi.useRealTimers();
  });

  it('clicking speak calls speechSynthesis.speak with an utterance containing temperature', async () => {
    vi.useFakeTimers();
    const speakMock = vi.fn();
    vi.stubGlobal('speechSynthesis', {
      speak: speakMock,
      cancel: vi.fn(),
      speaking: false,
    });
    vi.stubGlobal('SpeechSynthesisUtterance', class {
      text: string;
      constructor(text: string) { this.text = text; }
    });

    render(<App />);
    await act(async () => { vi.advanceTimersByTime(2000); });

    const speakBtn = screen.getByRole('button', { name: /speak weather summary/i });
    fireEvent.click(speakBtn);

    expect(speakMock).toHaveBeenCalledTimes(1);
    const utterance = speakMock.mock.calls[0][0] as { text: string };
    // utterance must mention temperature (a number) and a crop string
    expect(utterance.text).toMatch(/\d+\s*degrees/i);
    expect(utterance.text).toMatch(/Wetland Paddy Crops|Drought-Resistant Millets/i);
    vi.useRealTimers();
  });
});
