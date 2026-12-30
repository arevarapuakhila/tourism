import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DestinationDetail from './DestinationDetail';
import DestinationDetailPage from './DestinationDetailPage';
import NearbyDestinationDetail from './NearbyDestinationDetail';
import { destinations } from '../../data/content';
import { getHospitalityServiceById } from '../../data/destinationHospitality';
import { DESTINATION_VIDEO_MAP, getDestinationVideo } from '../../data/destinationVideos';
import {
  churchGalleryPhotos,
  masjidGalleryPhotos,
  templeGalleryPhotos
} from '../../data/spiritualityPlaces';

jest.mock('leaflet', () => ({
  divIcon: (opts) => opts,
}));

jest.mock('react-leaflet', () => {
  const container = { addEventListener: jest.fn(), removeEventListener: jest.fn() };
  return {
    MapContainer: ({ children, ...props }) => <div data-testid="leaflet-location-map" aria-label={props['aria-label']}>{children}</div>,
    TileLayer: () => null,
    Marker: ({ title }) => <div data-testid="leaflet-location-marker">{title}</div>,
    useMap: () => ({
      setView: jest.fn(),
      scrollWheelZoom: { disable: jest.fn(), enable: jest.fn() },
      getContainer: () => container,
    }),
  };
});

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

test('all 29 destination detail pages render the unified HospitalitySection with working category tabs and valid links', () => {
  destinations.forEach((dest) => {
    const { container, unmount } = render(
      <MemoryRouter
        initialEntries={[`/destination/${dest.id}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/destination/:id" element={<DestinationDetail />} />
        </Routes>
      </MemoryRouter>
    );

    const section = container.querySelector('#hospitality.hospitality-premium');
    expect(section).toBeInTheDocument();

    const allCards = section.querySelectorAll('.hospitality-premium__card');
    expect(allCards.length).toBeGreaterThanOrEqual(3);

    // Every hospitality link resolves to an existing detail record
    section.querySelectorAll('.hospitality-premium__link').forEach((link) => {
      const id = link.getAttribute('href').replace('/hospitality/', '');
      expect(getHospitalityServiceById(id)).not.toBeNull();
    });

    // Every tab filters to >= 1 card and never leaves an empty result
    const tabs = Array.from(section.querySelectorAll('[role="tab"]'));
    expect(tabs.length).toBeGreaterThanOrEqual(2);
    tabs.forEach((tab) => {
      fireEvent.click(tab);
      expect(tab).toHaveAttribute('aria-selected', 'true');
      expect(section.querySelectorAll('.hospitality-premium__card').length).toBeGreaterThan(0);
    });

    unmount();
  });
});

test('DestinationDetailPage and NearbyDestinationDetail render the same interactive HospitalitySection', () => {
  ['papi-hills', 'jalatarangini-waterfalls', 'godavari-river-gorge', 'gandi-pochamma-temple'].forEach((destId) => {
    const { container: pageContainer, unmount: unmountPage } = render(
      <MemoryRouter
        initialEntries={[`/destination-page/${destId}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/destination-page/:id" element={<DestinationDetailPage />} />
        </Routes>
      </MemoryRouter>
    );
    const pageSection = pageContainer.querySelector('#hospitality.hospitality-premium');
    expect(pageSection).toBeInTheDocument();
    expect(pageSection.querySelectorAll('.hospitality-premium__card').length).toBeGreaterThanOrEqual(3);
    const pageTabs = Array.from(pageSection.querySelectorAll('[role="tab"]'));
    fireEvent.click(pageTabs[1]);
    expect(pageSection.querySelectorAll('.hospitality-premium__card').length).toBeGreaterThan(0);
    unmountPage();

    const { container: nearbyContainer, unmount: unmountNearby } = render(
      <MemoryRouter
        initialEntries={[`/nearby-destination/${destId}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/nearby-destination/:id" element={<NearbyDestinationDetail />} />
        </Routes>
      </MemoryRouter>
    );
    const nearbySection = nearbyContainer.querySelector('#hospitality.hospitality-premium');
    expect(nearbySection).toBeInTheDocument();
    expect(nearbySection.querySelectorAll('.hospitality-premium__card').length).toBeGreaterThanOrEqual(3);
    const nearbyTabs = Array.from(nearbySection.querySelectorAll('[role="tab"]'));
    fireEvent.click(nearbyTabs[1]);
    expect(nearbySection.querySelectorAll('.hospitality-premium__card').length).toBeGreaterThan(0);
    unmountNearby();
  });
});

test('all 29 destination pages map to verified, relevant video entries without misassigned vlogs', () => {
  destinations.forEach((dest) => {
    expect(DESTINATION_VIDEO_MAP[dest.id]).toBeDefined();
    const video = getDestinationVideo(dest.id, dest.category, dest.heading);
    expect(video.title).toBeTruthy();
    expect(video.sourceLabel).toBeTruthy();
    if (video.type === 'youtube') {
      expect(video.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
    } else {
      expect(video.type).toBe('local');
      expect(video.src).toMatch(/^\/.+\.mp4$/);
    }
  });

  // River, boating, and temple pages must NOT fall back to the Maredumilli vlog (x8yHvtl6dGc)
  ['papi-hills', 'godavari-river-gorge', 'pochavaram-boating-point', 'gandi-pochamma-temple', 'sri-neelakanteswara-temple'].forEach((id) => {
    const video = getDestinationVideo(id);
    expect(video.youtubeId).not.toBe('x8yHvtl6dGc');
  });

  expect(getDestinationVideo('papi-hills').youtubeId).toBe('26VKFb1F-wY');
  expect(getDestinationVideo('pochavaram-boating-point').youtubeId).toBe('LauN2ZA3q40');
  expect(getDestinationVideo('jalatarangini-waterfalls').youtubeId).toBe('WT2vjal1-mo');
  expect(getDestinationVideo('gudisa-hill-station').youtubeId).toBe('Qtq3xuoKyh0');
  expect(getDestinationVideo('polluru-waterfalls').youtubeId).toBe('5AqDE3I6h0A');
  expect(getDestinationVideo('gandi-pochamma-temple').src).toBe('/spirit.mp4');
  expect(getDestinationVideo('sri-neelakanteswara-temple').src).toBe('/spirit.mp4');
});

test('DestinationDetailPage renders clean light video card for YouTube and local portal films', () => {
  // YouTube-backed exact destination video
  const { container: ytContainer, unmount: unmountYt } = render(
    <MemoryRouter
      initialEntries={['/destination-page/papi-hills']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination-page/:id" element={<DestinationDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
  const ytIframe = ytContainer.querySelector('.destination-video-frame iframe');
  expect(ytIframe).toHaveAttribute('src', expect.stringContaining('26VKFb1F-wY'));
  expect(screen.getByRole('link', { name: /Open on YouTube/i })).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=26VKFb1F-wY'
  );
  unmountYt();

  // Local portal MP4 film for riverfront temple
  const { container: localContainer, unmount: unmountLocal } = render(
    <MemoryRouter
      initialEntries={['/destination-page/gandi-pochamma-temple']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination-page/:id" element={<DestinationDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
  const videoEl = localContainer.querySelector('.destination-video-frame video');
  expect(videoEl).toHaveAttribute('src', '/spirit.mp4');
  expect(screen.getByRole('link', { name: /Browse All Videos/i })).toHaveAttribute('href', '/video-gallery');
  unmountLocal();
});

test.each([
  ['31', templeGalleryPhotos],
  ['church-1', churchGalleryPhotos],
  ['masjid-1', masjidGalleryPhotos]
])('spirituality detail %s shows its own photo collection and current location, not nearby destinations', (id, photos) => {
  const { container } = render(
    <MemoryRouter
      initialEntries={[`/destination-page/${id}`]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/destination-page/:id" element={<DestinationDetailPage />} />
      </Routes>
    </MemoryRouter>
  );

  const gallery = container.querySelector('.photo-gallery-scroll');
  const galleryImages = Array.from(gallery.querySelectorAll('img'));
  expect(galleryImages).toHaveLength(photos.length);
  photos.forEach(({ image }) => {
    expect(galleryImages.some((galleryImage) => galleryImage.getAttribute('src') === image)).toBe(true);
  });
  expect(screen.getByRole('region', { name: /Location details for/i })).toBeInTheDocument();
  expect(screen.queryByText('Nearby Destinations')).not.toBeInTheDocument();
});
