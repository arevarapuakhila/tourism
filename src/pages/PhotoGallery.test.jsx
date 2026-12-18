import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import PhotoGallery from './PhotoGallery';

describe('PhotoGallery', () => {
  test('keeps the fixed feature layout and opens photos in the lightbox', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <PhotoGallery />
      </MemoryRouter>
    );

    const featuredCard = screen.getByRole('button', { name: 'Open Papi Hills photo' });
    const wideCard = screen.getByRole('button', { name: 'Open Maredumilli Forests photo' });

    expect(featuredCard).toHaveClass('photo-gallery-page-card--featured');
    expect(wideCard).toHaveClass('photo-gallery-page-card--wide');
    expect(screen.queryByRole('button', { name: 'Feature Peddapuram Beach' })).not.toBeInTheDocument();

    fireEvent.click(featuredCard);
    expect(screen.getByRole('dialog', { name: 'Papi Hills' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
