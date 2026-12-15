import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import EventsPage from './EventsPage';

test('renders a balanced Events page without the redundant Dee Jwala Toranam card', () => {
  const { container } = render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <EventsPage />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: 'Events' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Dee Jwala Toranam' })).not.toBeInTheDocument();
  expect(container.querySelectorAll('.event-card-shell')).toHaveLength(20);
});
