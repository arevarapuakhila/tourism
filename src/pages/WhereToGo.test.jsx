import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import WhereToGo from './WhereToGo';

test('WhereToGo renders sunrise mountain backdrop and preserves content and /destinations link', () => {
  const { container } = render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <WhereToGo />
    </MemoryRouter>
  );

  const bgImage = container.querySelector('.where-to-go-feature__image');
  expect(bgImage).toBeInTheDocument();
  expect(bgImage.getAttribute('src')).toContain('where-to-go-sunrise-bg');
  expect(screen.getByRole('heading', { level: 1, name: 'Explore Destinations' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Explore More/i })).toHaveAttribute('href', '/destinations');
});
