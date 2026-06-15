import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import VoiceAssistant from '../components/VoiceAssistant';

const defaultProps = {
  temperature: 32,
  cropRecommendation: 'Drought-Resistant Millets',
  alerts: [],
};

describe('VoiceAssistant', () => {
  describe('when speechSynthesis is NOT available', () => {
    beforeEach(() => {
      // Remove speechSynthesis from window
      vi.stubGlobal('speechSynthesis', undefined);
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it('renders fallback message when speechSynthesis is absent', () => {
      render(<VoiceAssistant {...defaultProps} />);
      expect(
        screen.getByText(/voice output is not supported in this browser/i)
      ).toBeInTheDocument();
    });

    it('speak button is disabled when speechSynthesis is absent', () => {
      render(<VoiceAssistant {...defaultProps} />);
      const btn = screen.getByRole('button', { name: /speak weather summary/i });
      expect(btn).toBeDisabled();
    });
  });

  describe('when speechSynthesis IS available', () => {
    beforeEach(() => {
      vi.stubGlobal('speechSynthesis', {
        speak: vi.fn(),
        cancel: vi.fn(),
        speaking: false,
      });
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it('renders speak button when speechSynthesis is present', () => {
      render(<VoiceAssistant {...defaultProps} />);
      const btn = screen.getByRole('button', { name: /speak weather summary/i });
      expect(btn).not.toBeDisabled();
    });
  });
});
