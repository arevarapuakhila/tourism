import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DestinationDetail from './DestinationDetail';
import { destinations } from '../../data/content';

test('All destinations have local, non-placeholder gallery and hospitality images', () => {
  destinations.forEach((dest) => {
    expect(dest.image).toBeTruthy();
    expect(dest.gallery.length).toBeGreaterThan(0);
    dest.gallery.forEach((url) => {
      expect(url).not.toContain('placehold.co');
      expect(url).not.toContain('images.unsplash.com');
    });
    (dest.hospitalityServices?.items || []).forEach((item) => {
      expect(item.image).toBeTruthy();
      expect(item.image).not.toContain('placehold.co');
      expect(item.image).not.toContain('images.unsplash.com');
    });
  });
});

test('DestinationDetail renders balanced Quick Info, preview photos, and opens gallery lightbox on click', () => {
  render(
    <MemoryRouter
      initialEntries={['/destination/papi-hills']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { level: 1, name: /Papi Hills \(Papikondalu\)/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: /Visitor Quick Information/i })).toBeInTheDocument();
  expect(screen.getByText(/October to February/i)).toBeInTheDocument();

  // Click preview highlight photo under the heading to open lightbox
  const previewBtn = screen.getByRole('button', { name: /Open Papi Hills \(Papikondalu\) highlight photo 1/i });
  fireEvent.click(previewBtn);

  const dialog = screen.getByRole('dialog', { name: /Papi Hills \(Papikondalu\) full-size image/i });
  expect(dialog).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Close image/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
