import hotelImage from '../assets/images/memories-village-life-experience.jpg';
import roomImage from '../assets/images/eco-foest-camping.jpg';
import restaurantImage from '../assets/images/cuisine-rich-dishes.jpg';
import resortImage from '../assets/images/memories-river c-ruise.webp';
import foodImage from '../assets/images/cuisine-pesarattu.jpg';
import mamidadaAerialImage from '../assets/images/mamidada-ramalayam-aerial.jpg';

const serviceSets = {
  polavaram: {
    nearby: 'Papikondalu / Polavaram corridor',
    items: [
      { id: 'island-resort', category: 'Resort', title: 'Bamboo Eco Camp', type: 'Eco Resort', image: resortImage, description: 'Community-oriented river and forest camp near the Papikondalu corridor. Confirm permits and availability locally.', source: 'https://tourism.ap.gov.in/', location: 'Papikondalu / Pochavaram River Corridor' },
      { id: 'papi-river-resort', category: 'Resort', title: 'Godavari River Retreat', type: 'River Resort', image: resortImage, description: 'Comfortable riverfront accommodation close to Papikondalu cruise embarkation points.', source: 'https://tourism.ap.gov.in/', location: 'Pochavaram Boating Corridor' },
      { id: 'papi-homestay', category: 'Homestay', title: 'Godavari Riverside Homestay', type: 'Nature Homestay', image: hotelImage, description: 'Local riverside hospitality with regional meals and guidance for the Gandi Pochamma area.', source: 'https://tourism.ap.gov.in/', location: 'Devipatnam / Gandi Pochamma Belt' },
      { id: 'papikondalu-eco-stay', category: 'Homestay', title: 'Papikondalu Forest Homestay', type: 'Eco Homestay', image: roomImage, description: 'Community-led forest accommodation for nature, birding and agency trail visitors.', source: 'https://polavaram.ap.gov.in/tourism/', location: 'Agency Forest Corridor' },
      { id: 'papi-restaurant', category: 'Restaurant', title: 'Godavari Local Kitchen', type: 'Riverfront Dining', image: restaurantImage, description: 'Traditional Andhra and Godavari dishes, including seasonal fish and regional vegetarian meals.', source: 'https://tourism.ap.gov.in/', location: 'Pochavaram / Polavaram Corridor' },
      { id: 'papi-tribal-dining', category: 'Restaurant', title: 'Agency Andhra Dining', type: 'Local Restaurant', image: foodImage, description: 'Local restaurant-style dining for fresh Andhra meals, snacks and community specialties.', source: 'https://tourism.ap.gov.in/', location: 'Polavaram Mandal' }
    ]
  },
  rajahmundry: {
    nearby: 'Rajamahendravaram / Rajahmundry',
    items: [
      { category: 'Resort', title: 'River Bay Resorts', type: 'Resort & restaurant', image: resortImage, description: 'Riverfront rooms and dining near Gautama Ghat.', source: 'https://www.riverbay.co.in/' },
      { category: 'Hotel', title: 'Hotel Shelton Rajamahendri', type: 'Hotel', image: hotelImage, description: 'A city stay commonly used as a base for the Godavari region.', source: 'https://tourism.ap.gov.in/assets/img/Brochures/Konaseema%20Brochure.pdf' },
      { category: 'Hotel', title: 'Anand Regency', type: 'Hotel & dining', image: roomImage, description: 'A Rajamahendravaram accommodation option with in-house dining.', source: 'https://tourism.ap.gov.in/assets/img/Brochures/Konaseema%20Brochure.pdf' }
    ]
  },
  mamidada: {
    nearby: 'Gollala Mamidada & Kakinada',
    items: [
      {
        title: 'Surya Complex Rooms',
        type: 'Lodging',
        category: 'Stay',
        distance: 'Gollala Mamidada · ~0.5 km',
        image: mamidadaAerialImage,
        description: 'Practical local lodging option in Gollala Mamidada for pilgrims visiting the temple. Confirm room availability directly before arrival.',
        source: 'https://www.google.com/maps/search/?api=1&query=Surya+Complex+Rooms+Gollala+Mamidada+Andhra+Pradesh'
      },
      {
        title: 'SV Grand Restaurant',
        type: 'Family restaurant',
        category: 'Dining',
        distance: 'Gollala Mamidada · ~0.8 km',
        image: restaurantImage,
        description: 'Local dining option on Main Road, Gollala Mamidada serving Andhra meals and refreshments for visiting families.',
        source: 'https://www.google.com/maps/search/?api=1&query=SV+Grand+Restaurant+Gollala+Mamidada+Andhra+Pradesh'
      },
      {
        title: 'Grand Kakinada by GRT Hotels',
        type: 'Hotel & restaurant',
        category: 'Stay',
        distance: 'Kakinada · ~20 km',
        image: hotelImage,
        description: 'Full-service city hotel with an in-house restaurant near Kakinada Town Railway Station — a comfortable base for a day trip to Gollala Mamidada.',
        source: 'https://www.grthotels.com/grand-kakinada/'
      },
      {
        title: 'Subbayya Gari Hotel',
        type: 'Vegetarian restaurant',
        category: 'Dining',
        distance: 'Kakinada · ~20 km',
        image: restaurantImage,
        description: 'Well-known Kakinada vegetarian dining landmark famous for traditional Godavari–Andhra meals served in classic style.',
        source: 'https://en.wikipedia.org/wiki/Subbayya_Gari_Hotel'
      }
    ]
  },
  kakinada: {
    nearby: 'Kakinada',
    items: [
      { category: 'Hotel', title: 'Grand Kakinada by GRT Hotels', type: 'Hotel & restaurant', image: hotelImage, description: 'City hotel with an in-house restaurant near Kakinada Town Railway Station.', source: 'https://www.grthotels.com/grand-kakinada/' },
      { category: 'Hotel', title: 'Svenska Design Hotel', type: 'Hotel & dining', image: roomImage, description: 'A full-service hotel in the heart of Kakinada.', source: 'https://www.svenskahotels.com/KakinadaHotel' },
      { category: 'Restaurant', title: 'Subbayya Gari Hotel', type: 'Vegetarian restaurant', image: foodImage, description: 'A well-known Kakinada vegetarian dining option for Andhra cuisine.', source: 'https://en.wikipedia.org/wiki/Subbayya_Gari_Hotel' }
    ]
  },
  amalapuram: {
    nearby: 'Amalapuram / Konaseema',
    items: [
      { category: 'Guest House', title: 'New Cotton Guest House', type: 'Guest house', image: roomImage, description: 'Government guest-house accommodation in Amalapuram.', source: 'https://polavaram.ap.gov.in/temples/amalapuram/' },
      { category: 'Guest House', title: 'Panchayatraj Guest House', type: 'Guest house', image: hotelImage, description: 'A listed guest-house option for visitors staying in Amalapuram.', source: 'https://polavaram.ap.gov.in/temples/amalapuram/' },
      { category: 'Restaurant', title: 'Konaseema local dining', type: 'Restaurant area', image: foodImage, description: 'Amalapuram town is the practical dining base for Konaseema excursions.', source: 'https://konaseema.ap.gov.in/' }
    ]
  },
  annavaram: {
    nearby: 'Annavaram',
    items: [
      { category: 'Hotel', title: 'Satyadeva Residency', type: 'Hotel & restaurant', image: hotelImage, description: 'Rooms and Amaravathi vegetarian restaurant near Annavaram Devasthanam.', source: 'https://satyadevaresidency.com/' },
      { category: 'Budget Stay', title: 'Annavaram Devasthanam accommodation', type: 'Temple guest houses', image: roomImage, description: 'Official temple accommodation ranging from rooms to AC suites.', source: 'https://annavaramdevasthanam.nic.in/SideMenu/Accommodation' },
      { category: 'Restaurant', title: 'Amaravathi Vegetarian Restaurant', type: 'Vegetarian restaurant', image: restaurantImage, description: 'Vegetarian dining listed by Satyadeva Residency near the temple.', source: 'https://satyadevaresidency.com/' }
    ]
  },
  pithapuram: {
    nearby: 'Pithapuram',
    items: [
      { category: 'Hotel', title: 'Hotel Gokulam Grand', type: 'Hotel & restaurant', image: hotelImage, description: 'AC rooms and an in-house multi-cuisine restaurant open to visitors.', source: 'https://www.hotelgokulamgrand.com/' },
      { category: 'Restaurant', title: 'Gokulam Grand multi-cuisine restaurant', type: 'Restaurant', image: restaurantImage, description: 'Vegetarian and non-vegetarian meals for breakfast, lunch, and dinner.', source: 'https://www.hotelgokulamgrand.com/' },
      { category: 'Restaurant', title: 'Pithapuram town dining', type: 'Restaurant area', image: foodImage, description: 'Local food options around the temple and town centre.', source: 'https://www.hotelgokulamgrand.com/' }
    ]
  },
  forest: {
    nearby: 'Maredumilli / Rampachodavaram',
    items: [
      { id: 'vanavihari-eco-tourism', category: 'Resort', title: 'Vanavihari Eco-Tourism', type: 'Eco-Tourism Resort', image: resortImage, description: 'Forest eco-tourism stay and nature base in Maredumilli. Confirm booking and availability locally.', source: 'https://tourism.ap.gov.in/', location: 'Maredumilli, Polavaram District' },
      { id: 'jungle-star-nature-camp', category: 'Resort', title: 'Jungle Star Nature Camp', type: 'Nature Camp', image: roomImage, description: 'Nature-camp accommodation in Maredumilli. Confirm seasonal access, permits and availability.', source: 'https://tourism.ap.gov.in/', location: 'Maredumilli, Polavaram District' },
      { id: 'maredumilli-bamboo-hut-stays', category: 'Homestay', title: 'Bamboo Hut Accommodation Options', type: 'Local Bamboo Accommodation', image: resortImage, description: 'Bamboo-based accommodation may be arranged through local eco-tourism facilities. Availability requires confirmation.', source: 'https://tourism.ap.gov.in/', location: 'Maredumilli Forest and Eco-Tourism Area' },
      { category: 'Homestay', title: 'Forest-edge eco stays', type: 'Eco stay', image: hotelImage, description: 'Local eco-tourism accommodation around Maredumilli and Rampachodavaram.', source: 'https://polavaram.ap.gov.in/eco-tourism/' },
      { category: 'Restaurant', title: 'Agency-area local dining', type: 'Local food', image: foodImage, description: 'Simple local meals are available in Rampachodavaram; carry supplies for remote trails.', source: 'https://polavaram.ap.gov.in/eco-tourism/' },
      { category: 'Budget Stay', title: 'Maredumilli Forest Rest House', type: 'Forest stay', image: roomImage, description: 'A forest-area stay option; confirm availability and access before travel.', source: 'https://polavaram.ap.gov.in/tourist-place/maredumilli/' }
    ]
  },
  default: {
    nearby: 'nearest regional town',
    items: [
      { category: 'Hotel', title: 'Regional hotel options', type: 'Hotel', image: hotelImage, description: 'Use the nearest town as a base for this destination.', source: 'https://polavaram.ap.gov.in/tourism/' },
      { category: 'Restaurant', title: 'Regional dining options', type: 'Restaurant', image: restaurantImage, description: 'Find local meals and refreshments in the nearest town.', source: 'https://polavaram.ap.gov.in/tourism/' },
      { category: 'Budget Stay', title: 'Local stay options', type: 'Guest house / lodge', image: roomImage, description: 'Check current availability locally before travelling to remote areas.', source: 'https://polavaram.ap.gov.in/tourism/' }
    ]
  }
};

const getLocationKey = (location = '') => {
  const normalized = location.toLowerCase();
  if (normalized.includes('rajah') || normalized.includes('rajamahend') || normalized.includes('dowleswaram') || normalized.includes('korukonda') || normalized.includes('pattiseema') || normalized.includes('kovvur') || normalized.includes('kadiyam')) return 'rajahmundry';
  if (normalized.includes('mamidada') || normalized.includes('pedapudi')) return 'mamidada';
  if (normalized.includes('kakinada') || normalized.includes('uppada') || normalized.includes('coringa') || normalized.includes('yanam') || normalized.includes('draksharamam') || normalized.includes('gollala') || normalized.includes('bikkavolu') || normalized.includes('samarlakota') || normalized.includes('muramalla')) return 'kakinada';
  if (normalized.includes('amalapuram') || normalized.includes('konaseema') || normalized.includes('antarvedi') || normalized.includes('ainavilli') || normalized.includes('dindi') || normalized.includes('mummidivaram') || normalized.includes('atreyapuram') || normalized.includes('razole') || normalized.includes('uppalaguptam') || normalized.includes('polavaramb place') || normalized.includes('kothapeta') || normalized.includes('ambajipeta') || normalized.includes('adurru')) return 'amalapuram';
  if (normalized.includes('annavaram')) return 'annavaram';
  if (normalized.includes('pithapuram') || normalized.includes('peddapuram')) return 'pithapuram';
  if (normalized.includes('maredumilli') || normalized.includes('rampachodavaram') || normalized.includes('addateegala') || normalized.includes('chinturu') || normalized.includes('mothugudem') || normalized.includes('seethapalli') || normalized.includes('sileru')) return 'forest';
  if (normalized.includes('polavaram') || normalized.includes('devipatnam') || normalized.includes('pochavaram') || normalized.includes('v.r. puram') || normalized.includes('vr puram') || normalized.includes('gandi pochamma') || normalized.includes('papikondalu') || normalized.includes('papi hills') || normalized.includes('godavari river') || normalized.includes('sokuleru')) return 'polavaram';
  return 'default';
};

export const getDestinationHospitality = (location) => {
  const key = getLocationKey(location);
  const serviceSet = serviceSets[key] || serviceSets.default;
  const items = serviceSet.items.map((item, index) => ({
    ...item,
    id: item.id || `${key}-hospitality-${index}`,
    location: item.location || serviceSet.nearby,
    mapQuery: `${item.title}, ${item.location || serviceSet.nearby}`
  }));
  return {
    nearby: serviceSet.nearby,
    categories: [...new Set(items.map((item) => item.category).filter(Boolean))],
    items
  };
};

export const getHospitalityServiceById = (id) => {
  const destinationSpecificAliases = {
    'island-resort': {
      title: 'Bamboo Eco Camp',
      type: 'Eco camp',
      image: resortImage,
      description: 'Community-oriented river and forest camp near the Papikondalu corridor. Confirm permits and availability locally.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Papikondalu / Polavaram corridor',
      mapQuery: 'Bamboo Eco Camp, Papikondalu, Andhra Pradesh'
    },
    'river-retreat': {
      title: 'River Retreat',
      type: 'Resort & restaurant',
      image: resortImage,
      description: 'Godavari riverfront accommodation and dining base for guided Papikondalu excursions.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Godavari river corridor',
      mapQuery: 'Godavari River Retreat, Polavaram, Andhra Pradesh'
    },
    'papi-river-resort': {
      title: 'Godavari River Retreat',
      type: 'River Resort',
      image: resortImage,
      description: 'Comfortable riverfront accommodation close to Papikondalu cruise embarkation points.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Pochavaram Boating Corridor',
      mapQuery: 'Godavari River Retreat, Pochavaram, Andhra Pradesh'
    },
    'papi-homestay': {
      title: 'Godavari Riverside Homestay',
      type: 'Nature Homestay',
      image: hotelImage,
      description: 'Local riverside hospitality with regional meals and guidance for the Gandi Pochamma area.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Devipatnam / Gandi Pochamma Belt',
      mapQuery: 'Godavari Riverside Homestay, Devipatnam, Andhra Pradesh'
    },
    'papikondalu-eco-stay': {
      title: 'Papikondalu Forest Homestay',
      type: 'Eco Homestay',
      image: roomImage,
      description: 'Community-led forest accommodation for nature, birding and agency trail visitors.',
      source: 'https://polavaram.ap.gov.in/tourism/',
      location: 'Agency Forest Corridor',
      mapQuery: 'Papikondalu Forest Homestay, Polavaram District, Andhra Pradesh'
    },
    'papi-restaurant': {
      title: 'Godavari Local Kitchen',
      type: 'Riverfront Dining',
      image: restaurantImage,
      description: 'Traditional Andhra and Godavari dishes, including seasonal fish and regional vegetarian meals.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Pochavaram / Polavaram Corridor',
      mapQuery: 'Godavari Local Kitchen, Pochavaram, Andhra Pradesh'
    },
    'papi-tribal-dining': {
      title: 'Agency Andhra Dining',
      type: 'Local Restaurant',
      image: foodImage,
      description: 'Local restaurant-style dining for fresh Andhra meals, snacks and community specialties.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Polavaram Mandal',
      mapQuery: 'Agency Andhra Dining, Polavaram Mandal, Andhra Pradesh'
    },
    'nature-valley-resort': {
      title: 'Maredumilli Forest Eco Stay',
      type: 'Forest stay',
      image: roomImage,
      description: 'Forest-edge eco accommodation near Maredumilli, with access to nearby nature and waterfall trails.',
      source: 'https://polavaram.ap.gov.in/tourism/',
      location: 'Maredumilli / Rampachodavaram',
      mapQuery: 'Maredumilli Forest Eco Stay, Andhra Pradesh'
    },
    'vanavihari-eco-tourism': {
      title: 'Vanavihari Eco-Tourism',
      type: 'Eco-Tourism Resort',
      image: resortImage,
      description: 'Forest eco-tourism stay and nature base in Maredumilli. Confirm booking and availability locally.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli, Polavaram District',
      mapQuery: 'Vanavihari Eco-Tourism, Maredumilli, Andhra Pradesh'
    },
    'jungle-star-nature-camp': {
      title: 'Jungle Star Nature Camp',
      type: 'Nature Camp',
      image: roomImage,
      description: 'Nature-camp accommodation in Maredumilli. Confirm seasonal access, permits and availability.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli, Polavaram District',
      mapQuery: 'Jungle Star Nature Camp, Maredumilli, Andhra Pradesh'
    },
    'maredumilli-forest-edge-stays': {
      title: 'Forest-Edge Eco Stays',
      type: 'Forest-Edge Homestay',
      image: roomImage,
      description: 'Local forest-edge accommodation options near Maredumilli and Rampachodavaram.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli and Rampachodavaram',
      mapQuery: 'Forest-edge eco stays, Maredumilli, Andhra Pradesh'
    },
    'maredumilli-agency-local-dining': {
      title: 'Local Dining in Maredumilli',
      type: 'Local Dining',
      image: foodImage,
      description: 'Simple local meals available in Maredumilli and Rampachodavaram.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli and Rampachodavaram',
      mapQuery: 'Local restaurants, Maredumilli, Andhra Pradesh'
    },
    'maredumilli-forest-rest-house': {
      title: 'Maredumilli Forest Rest House',
      type: 'Forest Rest House',
      image: roomImage,
      description: 'Budget forest-area stay option. Confirm availability and access in advance.',
      source: 'https://polavaram.ap.gov.in/tourist-place/maredumilli/',
      location: 'Maredumilli, Polavaram District',
      mapQuery: 'Maredumilli Forest Rest House, Andhra Pradesh'
    },
    'maredumilli-bamboo-hut-stays': {
      title: 'Bamboo Hut Accommodation Options',
      type: 'Local Bamboo Accommodation',
      image: resortImage,
      description: 'Bamboo-based accommodation may be arranged through local eco-tourism facilities. Availability requires confirmation.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli Forest and Eco-Tourism Area',
      mapQuery: 'Bamboo accommodation, Maredumilli, Andhra Pradesh'
    },
    'maredumilli-forest-homestays': {
      title: 'Forest-Edge Homestay Options',
      type: 'Forest Homestay',
      image: hotelImage,
      description: 'Local forest-edge homestay options around Maredumilli. Confirm individual property availability locally.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli and Rampachodavaram',
      mapQuery: 'Homestays, Maredumilli, Andhra Pradesh'
    },
    'maredumilli-local-dining': {
      title: 'Local Dining in Maredumilli',
      type: 'Local Dining',
      image: foodImage,
      description: 'Simple Andhra and local meals available in Maredumilli and Rampachodavaram.',
      source: 'https://tourism.ap.gov.in/',
      location: 'Maredumilli and Rampachodavaram',
      mapQuery: 'Local restaurants, Maredumilli, Andhra Pradesh'
    }
  };
  if (destinationSpecificAliases[id]) {
    return {
      ...destinationSpecificAliases[id],
      id
    };
  }
  for (const key of Object.keys(serviceSets)) {
    const hospitality = getDestinationHospitality(serviceSets[key].nearby);
    const service = hospitality.items.find((item) => item.id === id);
    if (service) return service;
  }
  return null;
};
