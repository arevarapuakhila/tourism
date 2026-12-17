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
  expect(screen.getByRole('heading', { level: 3, name: /Things to Experience/i })).toBeInTheDocument();

  // Click preview highlight photo under the heading to open lightbox
  const previewBtn = screen.getByRole('button', { name: /Open Papi Hills \(Papikondalu\) highlight photo 1/i });
  fireEvent.click(previewBtn);

  const dialog = screen.getByRole('dialog', { name: /Papi Hills \(Papikondalu\) full-size image/i });
  expect(dialog).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Close image/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('Maredumilli Forests uses a page-specific taller preview gallery', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/maredumilli-forests']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  expect(container.querySelector('.destination-page--maredumilli-forests')).toBeInTheDocument();
  expect(container.querySelectorAll('.dest-overview-photo-btn')).toHaveLength(3);
});

test('Papi Hills displays three balanced homepage-style nearby destination cards', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/papi-hills']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  const nearbySection = container.querySelector('.destination-nearby-section--featured-grid');
  expect(nearbySection).toBeInTheDocument();
  expect(nearbySection.querySelectorAll('.pt-photo-card-link')).toHaveLength(3);
  expect(screen.getByRole('link', { name: /Amruthadhara Waterfalls/i })).toHaveAttribute(
    'href',
    '/nearby-destination/amruthadhara-waterfalls'
  );
  expect(screen.getByRole('link', { name: /Jalatarangini Waterfalls/i })).toHaveAttribute(
    'href',
    '/nearby-destination/jalatarangini-waterfalls'
  );
  expect(screen.getByRole('link', { name: /Maredumilli Forests/i })).toHaveAttribute(
    'href',
    '/nearby-destination/maredumilli-forests'
  );
});

test('Papi Hills hospitality section filters Resorts, Homestays and Restaurants', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/papi-hills']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  expect(container.querySelector('.hospitality-premium')).toBeInTheDocument();
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(6);

  fireEvent.click(screen.getByRole('tab', { name: 'Resort' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(2);

  fireEvent.click(screen.getByRole('tab', { name: 'Homestay' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(2);

  fireEvent.click(screen.getByRole('tab', { name: 'Restaurant' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(2);

  fireEvent.click(screen.getByRole('tab', { name: 'All stays & dining' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(6);
});

test('Amruthadhara hospitality section uses only forest- and Maredumilli-area categories', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/amruthadhara-waterfalls']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  const section = container.querySelector('.hospitality-premium--forest');
  expect(section).toBeInTheDocument();
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(5);

  fireEvent.click(screen.getByRole('tab', { name: 'Resort' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(2);

  fireEvent.click(screen.getByRole('tab', { name: 'Homestay' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);

  fireEvent.click(screen.getByRole('tab', { name: 'Restaurant' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);

  fireEvent.click(screen.getByRole('tab', { name: 'Budget Stay' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 3, name: 'Maredumilli Forest Rest House' })).toBeInTheDocument();
});

test('Maredumilli Forests hospitality section uses eco-resort, bamboo hut and stay categories', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/maredumilli-forests']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  expect(container.querySelector('.hospitality-premium--eco')).toBeInTheDocument();
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(6);

  fireEvent.click(screen.getByRole('tab', { name: 'Eco Resort' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(2);

  fireEvent.click(screen.getByRole('tab', { name: 'Bamboo Hut' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);

  fireEvent.click(screen.getByRole('tab', { name: 'Homestay' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);

  fireEvent.click(screen.getByRole('tab', { name: 'Restaurant' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);

  fireEvent.click(screen.getByRole('tab', { name: 'Budget Stay' }));
  expect(container.querySelectorAll('.hospitality-premium__card')).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 3, name: 'Maredumilli Forest Rest House' })).toBeInTheDocument();
});

test('Amruthadhara Waterfalls displays three balanced homepage-style nearby destination cards', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/amruthadhara-waterfalls']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  const nearbySection = container.querySelector('.destination-nearby-section--featured-grid');
  expect(nearbySection).toBeInTheDocument();
  expect(nearbySection.querySelectorAll('.pt-photo-card-link')).toHaveLength(3);
  expect(screen.getByRole('link', { name: /Papi Hills/i })).toHaveAttribute(
    'href',
    '/nearby-destination/papi-hills'
  );
  expect(screen.getByRole('link', { name: /Jalatarangini Waterfalls/i })).toHaveAttribute(
    'href',
    '/nearby-destination/jalatarangini-waterfalls'
  );
  expect(screen.getByRole('link', { name: /Maredumilli Forests/i })).toHaveAttribute(
    'href',
    '/nearby-destination/maredumilli-forests'
  );
});

test.each(['papi-hills', 'amruthadhara-waterfalls', 'maredumilli-forests'])(
  'renders interactive butterfly banner animation for %s',
  (destinationId) => {
    const { container } = render(
      <MemoryRouter
        initialEntries={[`/destination/${destinationId}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/destination/:id" element={<DestinationDetail />} />
        </Routes>
      </MemoryRouter>
    );

    const layer = container.querySelector('.banner-butterflies-layer');
    expect(layer).toBeInTheDocument();
    expect(layer.querySelectorAll('.banner-butterfly-flight')).toHaveLength(3);
  }
);

test('does not render butterfly overlay on non-featured destination banners', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/destination/rampa-waterfalls']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );

  expect(container.querySelector('.banner-butterflies-layer')).not.toBeInTheDocument();
});
