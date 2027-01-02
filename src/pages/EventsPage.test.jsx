import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import EventsPage from './EventsPage';

const renderEventsPage = () =>
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <EventsPage />
    </MemoryRouter>
  );

describe('EventsPage interactive sliding showcase and seasonal guide', () => {
  beforeEach(() => {
    window.innerWidth = 1280;
    Element.prototype.scrollIntoView = jest.fn();
  });

  test('renders a balanced Events page with 20 showcase cards and no Dee Jwala Toranam', () => {
    const { container } = renderEventsPage();

    expect(screen.getByRole('heading', { name: 'Events' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Dee Jwala Toranam' })).not.toBeInTheDocument();
    expect(container.querySelectorAll('.event-card-shell')).toHaveLength(20);
  });

  test('slides smoothly via next/previous controls and pagination dots', () => {
    renderEventsPage();

    const prevBtn = screen.getByRole('button', { name: 'Previous events slide' });
    const nextBtn = screen.getByRole('button', { name: 'Next events slide' });

    expect(prevBtn).toBeDisabled();
    expect(screen.getByText('01 / 07')).toBeInTheDocument();

    fireEvent.click(nextBtn);
    expect(screen.getByText('02 / 07')).toBeInTheDocument();
    expect(prevBtn).not.toBeDisabled();

    const slideFourDot = screen.getByRole('tab', { name: 'Go to slide 4 of 7' });
    fireEvent.click(slideFourDot);
    expect(screen.getByText('04 / 07')).toBeInTheDocument();

    const slideSevenDot = screen.getByRole('tab', { name: 'Go to slide 7 of 7' });
    fireEvent.click(slideSevenDot);
    expect(screen.getByText('07 / 07')).toBeInTheDocument();
    expect(nextBtn).toBeDisabled();
  });

  test('filters the seasonal calendar directory without disturbing the 20 slider cards', () => {
    const { container } = renderEventsPage();

    const winterTab = screen.getByRole('tab', { name: 'Winter & Sankranti' });
    fireEvent.click(winterTab);

    expect(winterTab).toHaveAttribute('aria-selected', 'true');
    expect(container.querySelectorAll('.events-calendar-item').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('.events-calendar-item').length).toBeLessThan(20);
    expect(container.querySelectorAll('.event-card-shell')).toHaveLength(20);
  });

  test('clicking a festival thumbnail spotlights its slide in the showcase', () => {
    renderEventsPage();

    const previewButton = screen.getByRole('button', { name: 'Spotlight Godavari Pushkaralu in slider' });
    fireEvent.click(previewButton);

    expect(screen.getByText('05 / 07')).toBeInTheDocument();
  });

  test('registers non-passive wheel listener so horizontal wheel navigation can preventDefault cleanly', () => {
    const addSpy = jest.spyOn(HTMLElement.prototype, 'addEventListener');
    const { container } = renderEventsPage();

    const viewport = container.querySelector('.events-slider-viewport');
    expect(addSpy).toHaveBeenCalledWith('wheel', expect.any(Function), { passive: false });

    const wheelEvent = new WheelEvent('wheel', { deltaX: 80, deltaY: 0, bubbles: true, cancelable: true });
    act(() => {
      viewport.dispatchEvent(wheelEvent);
    });
    expect(wheelEvent.defaultPrevented).toBe(true);
    expect(screen.getByText('02 / 07')).toBeInTheDocument();

    addSpy.mockRestore();
  });
});
