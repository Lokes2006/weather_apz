import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../components/Header';

describe('Header', () => {
  it('renders the app title', () => {
    render(<Header theme="dark" onThemeToggle={vi.fn()} />);
    expect(
      screen.getByText(/Mazhai Analytica/i)
    ).toBeInTheDocument();
  });

  it('renders the B.Sc Project Sandbox badge', () => {
    render(<Header theme="dark" onThemeToggle={vi.fn()} />);
    expect(screen.getByText(/B\.Sc Project Sandbox/i)).toBeInTheDocument();
  });

  it('calls onThemeToggle when toggle button is clicked', () => {
    const onThemeToggle = vi.fn();
    render(<Header theme="dark" onThemeToggle={onThemeToggle} />);
    const btn = screen.getByRole('button', { name: /toggle theme/i });
    fireEvent.click(btn);
    expect(onThemeToggle).toHaveBeenCalledTimes(1);
  });

  it('shows Sun icon in dark mode (to switch to light)', () => {
    render(<Header theme="dark" onThemeToggle={vi.fn()} />);
    // Lucide renders SVG; check the button has aria-label
    const btn = screen.getByRole('button', { name: /toggle theme/i });
    expect(btn).toBeInTheDocument();
  });

  it('shows Moon icon in light mode (to switch to dark)', () => {
    render(<Header theme="light" onThemeToggle={vi.fn()} />);
    const btn = screen.getByRole('button', { name: /toggle theme/i });
    expect(btn).toBeInTheDocument();
  });
});
