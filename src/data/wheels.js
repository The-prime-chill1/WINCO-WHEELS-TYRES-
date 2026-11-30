import { group } from './createProducts.js';

const range = (id, name, image, alt, applications, types) => group('wheels', id, name, image, alt, applications, types);

export const rimFields = [
  ['diameter', 'Diameter'],
  ['width', 'Width'],
  ['boltPattern', 'Bolt pattern (PCD)'],
  ['offset', 'Offset'],
  ['centreBore', 'Centre bore'],
  ['loadCapacity', 'Load capacity'],
  ['compatibility', 'Compatibility'],
];

export const wheels = [
  ...range('bicycle-motorcycle-wheels', 'Bicycle & Motorcycle Wheels', 'bicycle-wheel.webp', 'Bicycle wheel and metal spokes', ['Bicycle', 'Motorcycle'], [
    { name: 'Bicycle Wheels', applications: ['Bicycle'] },
    { name: 'Motorcycle Wheels', images: [{ src: 'motorcycle-wheel.webp', alt: 'Motorcycle wheel with a metal rim and spokes' }], applications: ['Motorcycle'] },
  ]),
  ...range('car-suv-rims', 'Car & SUV Rims', 'alloy.webp', 'New multi-spoke alloy wheel on display', ['Passenger Car', 'SUV', '4×4'], [
    { name: 'Car Alloy Rims', description: 'Explore alloy wheels for passenger cars. Share your current wheel markings, fitment requirements and preferred style when you enquire.', features: ['Alloy wheel styles', 'Fitment-based enquiries'] },
    'Steel Rims',
    { name: 'SUV Rims', images: [{ src: 'suv.webp', alt: 'Wheel fitted to an SUV' }], applications: ['SUV'] },
    { name: '4×4 Wheels', applications: ['4×4'] },
  ]),
  ...range('commercial-rims', 'Truck, Bus & Trailer Rims', 'truck-rim.webp', 'Metal wheel rims lined up on display', ['Commercial Truck', 'Bus', 'Trailer'], ['Truck Rims', 'Bus Rims', 'Trailer Rims']),
  ...range('agricultural-rims', 'Agricultural Wheels & Rims', 'tractor.webp', 'Wheel and rim on a farm tractor', ['Agriculture', 'Tractor'], ['Agricultural Rims', 'Tractor Wheels']),
  ...range('industrial-rims', 'Industrial Wheels & Rims', 'forklift.webp', 'Material-handling forklift and its wheels', ['Industrial', 'Forklift'], ['Forklift Rims', 'Industrial Wheels']),
  ...range('heavy-rims', 'Earth-Moving, OTR & Mining Rims', 'industrial-rim.webp', 'Large industrial wheel fitted to heavy equipment', ['Construction', 'Heavy Machinery', 'Mining', 'OTR'], ['Earth-Moving Rims', 'OTR Rims', 'Mining Rims', 'Multi-Piece Rims', 'Wheel Components']),
];
