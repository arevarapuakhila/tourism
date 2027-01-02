import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import TourismGuideCharacter, { GUIDE_POSES } from './TourismGuideCharacter';

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

const renderGuide = (initialEntry = '/') =>
  render(
    <MotionConfig reducedMotion="never">
      <MemoryRouter
        initialEntries={[initialEntry]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="*" element={<CurrentPath />} />
        </Routes>
        <TourismGuideCharacter />
      </MemoryRouter>
    </MotionConfig>
  );

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('TourismGuideCharacter', () => {
  test('renders fixed character initially in welcoming wave pose with blink layer', () => {
    const { container } = renderGuide();

    const trigger = screen.getByRole('button', { name: /Open Polavaram Tourism Guide/i });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveClass('tgc-trigger--wave');
    expect(container.querySelector('.tgc-img--base')).toHaveAttribute(
      'alt',
      'Polavaram Tourism otter guide — Welcome'
    );
    expect(container.querySelector('.tgc-img--blink')).toBeInTheDocument();
  });

  test('rotates automatically through all four expressions at rest', async () => {
    jest.useFakeTimers();
    const { container } = renderGuide();

    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--wave');

    act(() => { jest.advanceTimersByTime(6500); });
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--point');

    act(() => { jest.advanceTimersByTime(6500); });
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--map');

    act(() => { jest.advanceTimersByTime(6500); });
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--celebrate');
    expect(container.querySelector('.tgc-celebrate-sparkles')).toBeInTheDocument();
    // Active celebrate frame has happy closed eyes and no separate blink overlay
    const celebrateFrame = container.querySelector('.tgc-frame:not([inert])');
    expect(celebrateFrame.querySelector('.tgc-img--blink')).not.toBeInTheDocument();
    expect(celebrateFrame.querySelector('.tgc-img--base')).toHaveAttribute(
      'alt',
      'Polavaram Tourism otter guide — Yay!'
    );

    act(() => { jest.advanceTimersByTime(6500); });
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--wave');
  });

  test('performs natural randomized eye blinking and returns eyes open', () => {
    jest.useFakeTimers();
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const { container } = renderGuide();

    const blinkImg = () => container.querySelector('.tgc-img--blink');
    expect(blinkImg()).not.toHaveClass('is-visible');

    // BLINK_MIN_MS (2600) + 0.5 * (5400 - 2600) = 4000ms
    act(() => { jest.advanceTimersByTime(4000); });
    expect(blinkImg()).toHaveClass('is-visible');

    act(() => { jest.advanceTimersByTime(150); });
    expect(blinkImg()).not.toHaveClass('is-visible');
  });

  test('opens assistant panel on click with celebrate reaction, supports pose switcher, and returns to welcome on close', async () => {
    jest.useFakeTimers();
    const { container } = renderGuide();

    const trigger = screen.getByRole('button', { name: /Open Polavaram Tourism Guide/i });
    fireEvent.click(trigger);

    expect(screen.getByRole('dialog', { name: /Godavari Guide/i })).toBeInTheDocument();
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--celebrate');

    // Returns smoothly to resting welcome pose after celebration reaction
    act(() => { jest.advanceTimersByTime(1750); });
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--wave');

    // Interactive pose switcher works for every expression
    GUIDE_POSES.forEach((pose) => {
      const btn = screen.getByRole('button', { name: pose.label });
      fireEvent.click(btn);
      expect(btn).toHaveAttribute('aria-pressed', 'true');
      expect(container.querySelector('.tgc-trigger')).toHaveClass(`tgc-trigger--${pose.id}`);
    });

    // Escape closes panel (marking exiting element inert during AnimatePresence fade-out) and restores resting wave pose
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    const dialogAfterClose = screen.queryByRole('dialog');
    expect(dialogAfterClose === null || dialogAfterClose.hasAttribute('inert')).toBe(true);
    expect(container.querySelector('.tgc-trigger')).toHaveClass('tgc-trigger--wave');
  });

  test('shortcut links navigate to real Polavaram routes and close the panel', async () => {
    renderGuide();

    const trigger = screen.getByRole('button', { name: /Open Polavaram Tourism Guide/i });
    fireEvent.click(trigger);

    const expectedLinks = [
      ['Destinations', '/destinations'],
      ['Attractions', '/where-to-go'],
      ['Hospitality & Stays', '/hospitality'],
      ['Tour Guides', '/all-tour-guides'],
      ['Travel Info', '/how-to-reach'],
      ['Interactive Map', '/polavaram-map'],
      ['Plan Your Trip', '/plan-trip']
    ];

    for (const [label, path] of expectedLinks) {
      if (trigger.getAttribute('aria-expanded') !== 'true') {
        fireEvent.click(trigger);
      }
      const link = screen.getByRole('link', { name: new RegExp(label, 'i') });
      expect(link).toHaveAttribute('href', path);
      fireEvent.click(link);
      expect(screen.getByTestId('current-path')).toHaveTextContent(path);
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    }
  }, 15000);

  test('minimizes to compact restore pill and restores back cleanly', () => {
    renderGuide();

    fireEvent.click(screen.getByRole('button', { name: /Minimize guide character/i }));
    expect(screen.queryByRole('button', { name: /Open Polavaram Tourism Guide/i })).not.toBeInTheDocument();

    const restoreBtn = screen.getByRole('button', { name: /Show Polavaram Tourism Guide/i });
    expect(restoreBtn).toBeInTheDocument();
    fireEvent.click(restoreBtn);

    expect(screen.getByRole('button', { name: /Open Polavaram Tourism Guide/i })).toBeInTheDocument();
  });
});
