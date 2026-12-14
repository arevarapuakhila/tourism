import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import HowToReach from './HowToReach';

test('HowToReach renders responsive transport cards and centered valid YouTube video', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <HowToReach />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { level: 1, name: /How to Reach/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Back to Plan Trip/i })).toHaveAttribute('href', '/plan-trip');

  // All 4 transport modes render
  ['By Air', 'By Train', 'By Road', 'By Bus'].forEach((title) => {
    expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
  });

  // Centered video uses verified live YouTube embed (not broken X0Lg9E0Z0kA)
  const iframe = screen.getByTitle('How to Reach Polavaram');
  expect(iframe).toHaveAttribute('src', expect.stringContaining('a-qUweS6-1I'));
  expect(iframe.getAttribute('src')).not.toContain('X0Lg9E0Z0kA');
  expect(screen.getByRole('link', { name: /Open video on YouTube/i })).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=a-qUweS6-1I'
  );
});
