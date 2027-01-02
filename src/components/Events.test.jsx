import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Events from './Events';

describe('Events calendar section', () => {
  const renderEvents = () => render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Events />
    </MemoryRouter>
  );

  test('renders Event Calendar heading with year range below it and subtitle underneath', () => {
    renderEvents();

    const currentYear = new Date().getFullYear();
    expect(screen.getByRole('heading', { name: 'Event Calendar' })).toBeInTheDocument();
    expect(screen.getByText(`${currentYear}–${currentYear + 1}`)).toBeInTheDocument();
    expect(
      screen.getByText(/Explore the festivals and celebrations taking place throughout the year\./i)
    ).toBeInTheDocument();
  });

  test('supports selecting event dates and toggling autoplay', () => {
    renderEvents();

    const dateButtons = screen.getByRole('group', { name: /Select an event date/i }).querySelectorAll('button');
    expect(dateButtons.length).toBeGreaterThan(1);
    expect(dateButtons[0]).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(dateButtons[1]);
    expect(dateButtons[1]).toHaveAttribute('aria-pressed', 'true');

    const toggle = screen.getByRole('button', { name: /Pause events|Play events/i });
    const initialPressed = toggle.getAttribute('aria-pressed');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-pressed')).not.toBe(initialPressed);
  });
});
