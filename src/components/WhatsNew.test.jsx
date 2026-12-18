import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import WhatsNew from './WhatsNew';

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

const renderWhatsNew = () =>
  render(
    <MemoryRouter
      initialEntries={['/']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <WhatsNew />
      <Routes>
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </MemoryRouter>
  );

describe('WhatsNew carousel', () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test('Explore Gallery navigates to the photo gallery', () => {
    const { container } = renderWhatsNew();

    expect(container.querySelector('.whats-new-section')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Slide 3' }));
    fireEvent.click(screen.getByRole('link', { name: /Explore Gallery/ }));

    expect(screen.getByTestId('current-path')).toHaveTextContent('/photo-gallery');
  });

  test('wraps seamlessly forward from last slide to first and backward from first to last without rewinding', () => {
    jest.useFakeTimers();
    const { container } = renderWhatsNew();
    const track = container.querySelector('.whats-new-track');
    const firstImg = container.querySelector('.whats-new-image img');

    expect(firstImg).not.toHaveAttribute('data-nimg');
    expect(firstImg).not.toHaveAttribute('width', '500');
    expect(firstImg).not.toHaveAttribute('height', '750');

    // Starts on real Slide 1 (track index 1 -> -100%)
    expect(track.style.transform).toBe('translate3d(-100%, 0, 0)');

    // Click Previous from Slide 1 -> moves left to clone of Slide 3 (0%), then snaps to real Slide 3 (-300%)
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    expect(track.style.transform).toBe('translate3d(-0%, 0, 0)');
    expect(screen.getByRole('button', { name: 'Slide 3' })).toHaveAttribute('aria-current', 'true');

    act(() => {
      jest.advanceTimersByTime(650);
    });
    expect(track.style.transform).toBe('translate3d(-300%, 0, 0)');
    expect(track).toHaveClass('whats-new-track--no-transition');

    // Click Next from Slide 3 -> continues forward to clone of Slide 1 (-400%), then snaps to real Slide 1 (-100%)
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(track.style.transform).toBe('translate3d(-400%, 0, 0)');
    expect(screen.getByRole('button', { name: 'Slide 1' })).toHaveAttribute('aria-current', 'true');

    act(() => {
      jest.advanceTimersByTime(650);
    });
    expect(track.style.transform).toBe('translate3d(-100%, 0, 0)');
    expect(track).toHaveClass('whats-new-track--no-transition');
  });

  test('pauses autoplay on hover and advances cleanly when unhovered', () => {
    jest.useFakeTimers();
    const { container } = renderWhatsNew();
    const slider = container.querySelector('.whats-new-slider');
    const track = container.querySelector('.whats-new-track');

    fireEvent.mouseEnter(slider);
    act(() => {
      jest.advanceTimersByTime(15000);
    });
    expect(track.style.transform).toBe('translate3d(-100%, 0, 0)');

    fireEvent.mouseLeave(slider);
    act(() => {
      jest.advanceTimersByTime(12000);
    });
    expect(track.style.transform).toBe('translate3d(-300%, 0, 0)');
  });

  test('does not auto-advance when prefers-reduced-motion is enabled', () => {
    jest.useFakeTimers();
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }));

    const { container } = renderWhatsNew();
    const track = container.querySelector('.whats-new-track');

    act(() => {
      jest.advanceTimersByTime(24000);
    });
    expect(track.style.transform).toBe('translate3d(-100%, 0, 0)');
  });
});
