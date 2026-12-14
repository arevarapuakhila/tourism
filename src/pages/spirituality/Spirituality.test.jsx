import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import Spirituality from './Spirituality';

describe('Spirituality journey page', () => {
  test('renders blended mandala backdrop section and sacred path links', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Spirituality />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByText(/Spiritual Journey/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Choose Your Path/i })).toBeInTheDocument();

    const section = container.querySelector('.spirituality-categories-section');
    expect(section).toBeInTheDocument();
    expect(section.style.backgroundImage).toBeTruthy();

    expect(screen.getByRole('link', { name: /Temples/i })).toHaveAttribute('href', '/spirituality/temples');
    expect(screen.getByRole('link', { name: /Churches/i })).toHaveAttribute('href', '/spirituality/churches');
    expect(screen.getByRole('link', { name: /Masjids/i })).toHaveAttribute('href', '/spirituality/masjids');
  });
});
