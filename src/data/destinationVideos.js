import { churchVideos, masjidVideos, templeVideos } from './spiritualityPlaces';

// Verified video catalog for all Polavaram destination webpages.
// Every YouTube ID below was verified against its actual video title and region.
// Riverfront temples without a dedicated verified YouTube ID use the portal's
// local sacred-heritage film (/spirit.mp4) rather than an unrelated vlog.

export const VERIFIED_VIDEO_CATALOG = {
  papikondaluCruise: {
    type: 'youtube',
    youtubeId: '26VKFb1F-wY',
    title: 'Papikondalu — Scenic Godavari River Cruise',
    description:
      'Visual tour along the Godavari River gorge through the forested hills of Papikondalu (Papi Hills).',
    sourceLabel: 'YouTube · Papikondalu Cruise',
    badge: 'Destination Video',
    isExactMatch: true
  },
  pochavaramCruiseGuide: {
    type: 'youtube',
    youtubeId: 'LauN2ZA3q40',
    title: 'Papikondalu Boat Journey — Route & Tour Details',
    description:
      'Complete boat journey overview covering embarkation, scenic river bends, and visitor tips for the Papikondalu corridor.',
    sourceLabel: 'YouTube · River Cruise Guide',
    badge: 'Corridor Guide',
    isExactMatch: true
  },
  jalataranginiCascade: {
    type: 'youtube',
    youtubeId: 'WT2vjal1-mo',
    title: 'Jalatarangini Water Cascade — Maredumilli',
    description:
      'Scenic view of the multi-tiered Jalatarangini waterfall cascading through the forests near Maredumilli.',
    sourceLabel: 'YouTube · Jalatarangini Falls',
    badge: 'Destination Video',
    isExactMatch: true
  },
  gudisaDumpavalsaRoute: {
    type: 'youtube',
    youtubeId: 'Qtq3xuoKyh0',
    title: 'Maredumilli to Gudisa & Dumpavalsa Waterfalls',
    description:
      'Scenic ghat trail and viewpoint footage covering Dumpavalsa Waterfalls and the high-altitude Gudisa hill range.',
    sourceLabel: 'YouTube · Gudisa Trail',
    badge: 'Destination Video',
    isExactMatch: true
  },
  polluruMothugudemSileru: {
    type: 'youtube',
    youtubeId: '5AqDE3I6h0A',
    title: 'Polluru & Mothugudem Waterfalls — Sileru Belt',
    description:
      'Waterfall and forest valley footage spanning Polluru Waterfalls, Mothugudem, and the Sileru valley region.',
    sourceLabel: 'YouTube · Sileru & Polluru',
    badge: 'Destination Video',
    isExactMatch: true
  },
  mothugudemChinturuPreview: {
    type: 'youtube',
    youtubeId: 'V68Fbgy8Zyc',
    title: 'Polluru, Mothugudem & Sileru Agency Belt Preview',
    description:
      'Short scenic preview highlighting waterfalls and dense forested valleys across the Chinturu–Mothugudem belt.',
    sourceLabel: 'YouTube · Regional Preview',
    badge: 'Regional Circuit Film',
    isExactMatch: false
  },
  maredumilliBridgeEco: {
    type: 'youtube',
    youtubeId: 'PdRq6ybxnpA',
    title: 'Maredumilli Eco-Tourism, Wooden Bridge & Tribal Heritage',
    description:
      'Tour of Maredumilli eco-tourism trails, forest bridge scenery, and local agency culture.',
    sourceLabel: 'YouTube · Eco-Tourism Tour',
    badge: 'Destination Video',
    isExactMatch: true
  },
  maredumilliAerialWaterfalls: {
    type: 'youtube',
    youtubeId: 'mGWv6dpM7Xc',
    title: 'Maredumilli Waterfalls & Hills — Aerial View',
    description:
      'Aerial panorama of dense Eastern Ghats hills, forest streams, and cascading waterfalls across the Maredumilli–Rampachodavaram belt.',
    sourceLabel: 'YouTube · Aerial Showcase',
    badge: 'Regional Aerial Film',
    isExactMatch: false
  },
  maredumilliDiaries: {
    type: 'youtube',
    youtubeId: 'x8yHvtl6dGc',
    title: 'Maredumilli Forest Circuit & Viewpoints Guide',
    description:
      'Comprehensive travel overview covering Maredumilli forests, viewpoints, ghat roads, and nearby nature stops.',
    sourceLabel: 'YouTube · Circuit Guide',
    badge: 'Regional Circuit Film',
    isExactMatch: false
  },
  polavaramPattiseemaGuide: {
    type: 'youtube',
    youtubeId: 'Y_qgOOOb29U',
    title: 'Polavaram–Pattiseema Corridor Tour Guide',
    description:
      'Approach guide showcasing the Godavari riverfront and visitor corridor around Polavaram and Pattiseema.',
    sourceLabel: 'YouTube · Corridor Guide',
    badge: 'Corridor Guide',
    isExactMatch: false
  },
  mamidadaRamalayamTour: {
    type: 'youtube',
    youtubeId: 'kHiU3uz_K98',
    title: 'Gollala Mamidada Sri Kodanda Rama Temple — Full Tour',
    description:
      'History, darshan, and architectural tour of Mamidada Ramalayam in Gollala Mamidada.',
    sourceLabel: 'YouTube · Temple Tour',
    badge: 'Destination Video',
    isExactMatch: true
  },
  annavaramTempleGuide: {
    type: 'youtube',
    youtubeId: 'dmWs9GBzNFo',
    title: 'Sri Satyanarayana Swamy Temple — Annavaram',
    description:
      'Detailed visual tour of Annavaram Temple rituals, architecture, and hill shrine surroundings.',
    sourceLabel: 'YouTube · Temple Tour',
    badge: 'Destination Video',
    isExactMatch: true
  },
  sacredRiverfrontFilm: {
    type: 'local',
    src: '/spirit.mp4',
    title: 'Sacred Temples & Godavari Riverfront Shrines',
    description:
      'Polavaram Tourism portal film highlighting tranquil riverfront shrines and sacred heritage along the Godavari corridor.',
    sourceLabel: 'Polavaram Tourism · Portal Film',
    badge: 'Portal Film',
    isExactMatch: false
  },
  godavariRiverFilm: {
    type: 'local',
    src: '/godavari.mp4',
    title: 'Godavari Gorge & River Cruise Film',
    description:
      'Polavaram Tourism portal film capturing the winding Godavari River and Eastern Ghats landscape.',
    sourceLabel: 'Polavaram Tourism · Portal Film',
    badge: 'Portal Film',
    isExactMatch: false
  },
  forestExperienceFilm: {
    type: 'local',
    src: '/experience.mp4',
    title: 'Maredumilli Forests & Village Life Film',
    description:
      'Polavaram Tourism portal film exploring lush forest canopies, eco-trails, and community hospitality.',
    sourceLabel: 'Polavaram Tourism · Portal Film',
    badge: 'Portal Film',
    isExactMatch: false
  }
};

export const DESTINATION_VIDEO_MAP = {
  // Rivers & Papikondalu Gorge
  'papi-hills': VERIFIED_VIDEO_CATALOG.papikondaluCruise,
  'godavari-river-gorge': VERIFIED_VIDEO_CATALOG.papikondaluCruise,
  'pochavaram-boating-point': VERIFIED_VIDEO_CATALOG.pochavaramCruiseGuide,

  // Waterfalls
  'amruthadhara-waterfalls': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'jalatarangini-waterfalls': VERIFIED_VIDEO_CATALOG.jalataranginiCascade,
  'rampa-waterfalls': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'swarnadhara-waterfalls': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'valasa-waterfalls': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'dumpavalsa-waterfalls': VERIFIED_VIDEO_CATALOG.gudisaDumpavalsaRoute,
  'rakota-waterfalls': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'polluru-waterfalls': VERIFIED_VIDEO_CATALOG.polluruMothugudemSileru,

  // Forests & Eco-Tourism
  'maredumilli-forests': VERIFIED_VIDEO_CATALOG.maredumilliDiaries,
  'maredumilli-eco-tourism-area': VERIFIED_VIDEO_CATALOG.maredumilliBridgeEco,
  'jungle-star-nature-camp': VERIFIED_VIDEO_CATALOG.maredumilliBridgeEco,
  'rampachodavaram-forest': VERIFIED_VIDEO_CATALOG.maredumilliDiaries,
  'addateegala-forest': VERIFIED_VIDEO_CATALOG.maredumilliDiaries,
  'chinturu-forest-region': VERIFIED_VIDEO_CATALOG.mothugudemChinturuPreview,
  'mothugudem-forest-region': VERIFIED_VIDEO_CATALOG.polluruMothugudemSileru,
  'valamuru-forest-area': VERIFIED_VIDEO_CATALOG.maredumilliDiaries,

  // Hills & Viewpoints
  'gudisa-hill-station': VERIFIED_VIDEO_CATALOG.gudisaDumpavalsaRoute,
  'chavadikota-viewpoint': VERIFIED_VIDEO_CATALOG.maredumilliDiaries,
  'manyam-viewpoint': VERIFIED_VIDEO_CATALOG.maredumilliDiaries,
  'sokuleru-vagu-viewpoint': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  pinjarakonda: VERIFIED_VIDEO_CATALOG.maredumilliDiaries,

  // Reservoirs & Water Bodies
  'bhupathipalem-reservoir': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'seethapalli-vagu': VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  'sileru-river': VERIFIED_VIDEO_CATALOG.polluruMothugudemSileru,

  // Temples & Sacred Shrines
  'gandi-pochamma-temple': VERIFIED_VIDEO_CATALOG.sacredRiverfrontFilm,
  'sri-neelakanteswara-temple': VERIFIED_VIDEO_CATALOG.sacredRiverfrontFilm,
  '34': VERIFIED_VIDEO_CATALOG.mamidadaRamalayamTour
};

const CATEGORY_VIDEO_FALLBACKS = {
  waterfalls: VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  forests: VERIFIED_VIDEO_CATALOG.maredumilliDiaries,
  hills: VERIFIED_VIDEO_CATALOG.gudisaDumpavalsaRoute,
  reservoirs: VERIFIED_VIDEO_CATALOG.maredumilliAerialWaterfalls,
  rivers: VERIFIED_VIDEO_CATALOG.papikondaluCruise,
  'river islands': VERIFIED_VIDEO_CATALOG.papikondaluCruise,
  temples: VERIFIED_VIDEO_CATALOG.sacredRiverfrontFilm,
  spirituality: VERIFIED_VIDEO_CATALOG.sacredRiverfrontFilm,
  heritage: VERIFIED_VIDEO_CATALOG.sacredRiverfrontFilm,
  wildlife: VERIFIED_VIDEO_CATALOG.forestExperienceFilm,
  villages: VERIFIED_VIDEO_CATALOG.forestExperienceFilm,
  parks: VERIFIED_VIDEO_CATALOG.forestExperienceFilm,
  nature: VERIFIED_VIDEO_CATALOG.maredumilliDiaries
};

const spiritualityVideoLists = {
  temple: templeVideos,
  church: churchVideos,
  masjid: masjidVideos
};

export const getDestinationVideo = (id, category = '', title = '', spiritualityType = '') => {
  const spiritualityVideo = spiritualityVideoLists[spiritualityType]?.[0];
  if (spiritualityVideo) {
    return {
      type: 'youtube',
      youtubeId: spiritualityVideo.youtubeId,
      title: spiritualityVideo.title,
      description: spiritualityVideo.description,
      sourceLabel: spiritualityVideo.source,
      badge: spiritualityVideo.tag,
      isExactMatch: true
    };
  }

  if (DESTINATION_VIDEO_MAP[id]) {
    return DESTINATION_VIDEO_MAP[id];
  }

  const normalizedTitle = (title || '').toLowerCase();
  if (normalizedTitle.includes('annavaram')) {
    return VERIFIED_VIDEO_CATALOG.annavaramTempleGuide;
  }
  if (normalizedTitle.includes('mamidada')) {
    return VERIFIED_VIDEO_CATALOG.mamidadaRamalayamTour;
  }
  if (normalizedTitle.includes('papi') || normalizedTitle.includes('godavari')) {
    return VERIFIED_VIDEO_CATALOG.papikondaluCruise;
  }

  const normalizedCategory = (category || '').toLowerCase();
  return CATEGORY_VIDEO_FALLBACKS[normalizedCategory] || VERIFIED_VIDEO_CATALOG.polavaramPattiseemaGuide;
};
