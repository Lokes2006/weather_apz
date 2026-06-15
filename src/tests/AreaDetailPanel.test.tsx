import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import AreaDetailPanel from '../components/AreaDetailPanel';
import type { ZoneWeather } from '../types/weather';

// Full set of 8 zones for allZones — first is Adyar
const allZones: ZoneWeather[] = [
  { id: 'adyar', displayName: 'Adyar', temperature: 34, rainProbability: 55, humidity: 70, windSpeed: 20, alerts: [] },
  { id: 'velachery', displayName: 'Velachery', temperature: 35, rainProbability: 60, humidity: 72, windSpeed: 22, alerts: [] },
  { id: 'tnagar', displayName: 'T. Nagar', temperature: 36, rainProbability: 40, humidity: 65, windSpeed: 18, alerts: [] },
  { id: 'annanagar', displayName: 'Anna Nagar', temperature: 33, rainProbability: 50, humidity: 68, windSpeed: 15, alerts: [] },
  { id: 'tambaram', displayName: 'Tambaram', temperature: 37, rainProbability: 45, humidity: 60, windSpeed: 25, alerts: [] },
  { id: 'guindy', displayName: 'Guindy', temperature: 38, rainProbability: 30, humidity: 58, windSpeed: 30, alerts: [] },
  { id: 'mylapore', displayName: 'Mylapore', temperature: 34, rainProbability: 65, humidity: 75, windSpeed: 12, alerts: [] },
  { id: 'sholinganallur', displayName: 'Sholinganallur', temperature: 36, rainProbability: 70, humidity: 80, windSpeed: 28, alerts: [] },
];

describe('AreaDetailPanel', () => {
  it('renders Adyar data when a valid zone is passed', () => {
    render(
      <AreaDetailPanel
        zone={allZones[0]}
        onSelectZone={vi.fn()}
        allZones={allZones}
      />
    );
    // Adyar should be selected in the dropdown
    const select = screen.getByRole('combobox', { name: /select zone/i });
    expect((select as HTMLSelectElement).value).toBe('adyar');
    // Adyar's temperature should appear
    expect(screen.getByText('34°C')).toBeInTheDocument();
  });

  it('falls back to Adyar when selectedZone id is unknown', () => {
    // Pass a zone with an id not in allZones
    const unknownZone: ZoneWeather = {
      id: 'unknown' as never,
      displayName: 'Unknown',
      temperature: 99,
      rainProbability: 99,
      humidity: 99,
      windSpeed: 99,
      alerts: [],
    };

    render(
      <AreaDetailPanel
        zone={unknownZone}
        onSelectZone={vi.fn()}
        allZones={allZones}
      />
    );

    // Should display Adyar (first zone) data — temperature 34°C
    expect(screen.getByText('34°C')).toBeInTheDocument();
    // Should NOT display the unknown zone's 99°C temperature
    expect(screen.queryByText('99°C')).not.toBeInTheDocument();
  });

  it('displays zone name in dropdown', () => {
    render(
      <AreaDetailPanel
        zone={allZones[1]}
        onSelectZone={vi.fn()}
        allZones={allZones}
      />
    );
    expect(screen.getByText('Velachery')).toBeInTheDocument();
  });

  it('shows all 8 zone options in the dropdown', () => {
    render(
      <AreaDetailPanel
        zone={allZones[0]}
        onSelectZone={vi.fn()}
        allZones={allZones}
      />
    );
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(8);
  });
});
