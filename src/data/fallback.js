// Fallback demo data for when APIs fail or keys are missing

// Simulated ISS orbit data (ISS orbits ~90 min, ~7.66 km/s = ~27600 km/h)
let simLat = 20.0;
let simLon = 0.0;
let simTimestamp = Date.now();

export function getSimulatedIssPosition() {
  // Advance position slightly to simulate orbit
  simLon += 2.5;
  if (simLon > 180) simLon -= 360;
  simLat += Math.sin(simLon * Math.PI / 180) * 0.3;
  if (simLat > 51.6) simLat = 51.6;
  if (simLat < -51.6) simLat = -51.6;
  simTimestamp = Date.now();

  return {
    iss_position: {
      latitude: simLat.toFixed(4),
      longitude: simLon.toFixed(4),
    },
    timestamp: Math.floor(simTimestamp / 1000),
    message: 'success',
  };
}

export const fallbackAstros = {
  message: 'success',
  number: 10,
  people: [
    { name: 'Sunita Williams', craft: 'ISS' },
    { name: 'Butch Wilmore', craft: 'ISS' },
    { name: 'Don Pettit', craft: 'ISS' },
    { name: 'Alexey Ovchinin', craft: 'ISS' },
    { name: 'Ivan Vagner', craft: 'ISS' },
    { name: 'Kirill Peskov', craft: 'ISS' },
    { name: 'Neil Armstrong', craft: 'ISS' },
    { name: 'Buzz Aldrin', craft: 'ISS' },
    { name: 'Yuri Gagarin', craft: 'ISS' },
    { name: 'Kalpana Chawla', craft: 'ISS' },
  ],
};

export const demoNews = [
  {
    source: { id: 'nasa', name: 'NASA' },
    author: 'NASA Science Team',
    title: 'James Webb Telescope Discovers Ancient Galaxy Formation',
    description: 'The James Webb Space Telescope has captured stunning images of galaxy formation just 300 million years after the Big Bang, challenging our understanding of early universe evolution.',
    url: 'https://www.nasa.gov',
    urlToImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    content: 'Scientists are amazed by the clarity...',
  },
  {
    source: { id: 'esa', name: 'ESA' },
    author: 'European Space Agency',
    title: 'New Exoplanet Found in Habitable Zone of Nearby Star',
    description: 'ESA astronomers have identified an Earth-like exoplanet orbiting within the habitable zone of Proxima Centauri, raising hopes for potential life signatures.',
    url: 'https://www.esa.int',
    urlToImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    content: 'The exoplanet shows promising atmospheric...',
  },
  {
    source: { id: 'spacex', name: 'SpaceX' },
    author: 'Elon Musk',
    title: 'Starship Successfully Completes Orbital Refueling Test',
    description: 'SpaceX achieves a major milestone in Mars mission preparation as Starship demonstrates successful cryogenic propellant transfer in orbit for the first time.',
    url: 'https://www.spacex.com',
    urlToImage: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    content: 'This breakthrough enables longer missions...',
  },
  {
    source: { id: 'nasa', name: 'NASA' },
    author: 'Dr. Sarah Chen',
    title: 'Mars Perseverance Rover Finds Organic Compounds',
    description: 'NASA Perseverance rover has detected complex organic molecules in Jezero Crater, providing the strongest evidence yet of ancient microbial life on Mars.',
    url: 'https://www.nasa.gov',
    urlToImage: 'https://images.unsplash.com/photo-1614728853913-1e2203d9d73e?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    content: 'The samples contain carbon-based molecules...',
  },
  {
    source: { id: 'techcrunch', name: 'TechCrunch' },
    author: 'Jane Smith',
    title: 'Quantum Computing Breakthrough Achieves 1000 Qubits',
    description: 'A major leap in quantum computing has been achieved with a 1000-qubit processor that demonstrates error correction at scale for the first time.',
    url: 'https://techcrunch.com',
    urlToImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 18000000).toISOString(),
    content: 'The new processor architecture...',
  },
  {
    source: { id: 'bbc', name: 'BBC Science' },
    author: 'David Attenborough',
    title: 'Oceanographers Discover Deepest Hydrothermal Vent',
    description: 'A team of oceanographers has mapped the deepest known hydrothermal vent system, revealing ecosystems thriving at extreme depths in the Pacific.',
    url: 'https://www.bbc.com',
    urlToImage: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 21600000).toISOString(),
    content: 'The vent system hosts unique species...',
  },
  {
    source: { id: 'nature', name: 'Nature' },
    author: 'Dr. Alan Turing II',
    title: 'AI Model Predicts Protein Structures with 99% Accuracy',
    description: 'A revolutionary AI system has achieved near-perfect accuracy in predicting protein folding patterns, potentially accelerating drug discovery by decades.',
    url: 'https://www.nature.com',
    urlToImage: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 25200000).toISOString(),
    content: 'The deep learning architecture...',
  },
  {
    source: { id: 'spacex', name: 'SpaceX' },
    author: 'Gwynne Shotwell',
    title: 'Starlink Reaches 2 Million Active Subscribers Globally',
    description: 'SpaceX satellite internet constellation now serves 2 million customers worldwide, bringing high-speed connectivity to remote and underserved regions.',
    url: 'https://www.spacex.com',
    urlToImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 28800000).toISOString(),
    content: 'The constellation now comprises...',
  },
  {
    source: { id: 'nasa', name: 'NASA' },
    author: 'Bill Nelson',
    title: 'Artemis Program Announces First Woman on Moon Timeline',
    description: 'NASA confirms the Artemis III mission timeline, setting the stage for the first woman and person of color to walk on the lunar surface by 2026.',
    url: 'https://www.nasa.gov',
    urlToImage: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 32400000).toISOString(),
    content: 'The mission will utilize the new...',
  },
  {
    source: { id: 'esa', name: 'ESA' },
    author: 'Josef Aschbacher',
    title: 'European Solar Orbiter Captures Highest Resolution Sun Images',
    description: 'ESA Solar Orbiter has transmitted the highest-resolution images of the Sun ever captured, revealing fine magnetic structures never seen before.',
    url: 'https://www.esa.int',
    urlToImage: 'https://images.unsplash.com/photo-1532978379173-523e16f371f2?w=400&h=200&fit=crop',
    publishedAt: new Date(Date.now() - 36000000).toISOString(),
    content: 'The images show coronal loops...',
  },
];
