import { group } from './createProducts.js';

const range = (id, name, image, alt, applications, types) => group('equipment', id, name, image, alt, applications, types);

export const equipment = [
  ...range('tyre-changing', 'Tyre Changing Equipment', 'equipment.webp', 'Tyre service machines and tools in an empty workshop', ['Tyre Changing', 'Workshop'], [
    'Manual Tyre Changers', 'Semi-Automatic Tyre Changers', 'Automatic Tyre Changers', 'Motorcycle Tyre Changers', 'Truck Tyre Changers', 'Heavy-Duty Tyre Changers', 'OTR Tyre Changing Equipment', 'Tyre Bead Breakers', 'Hydraulic Bead Breakers', 'Tyre Levers', 'Mounting Tools', 'Demounting Tools',
  ]),
  ...range('wheel-balancing', 'Wheel Balancing Equipment', 'balancing.webp', 'Four wheels laid out for tyre and wheel service', ['Wheel Balancing', 'Workshop'], [
    'Manual Wheel Balancers', 'Digital Wheel Balancers', 'Automatic Wheel Balancers', 'Heavy-Duty Wheel Balancers', 'Truck Wheel Balancers', 'Balancing Cones', 'Balancing Adapters',
  ]),
  ...range('air-inflation', 'Air & Inflation Equipment', 'inflation.webp', 'Close-up of pressure gauges in a workshop', ['Inflation', 'Workshop'], [
    'Air Compressors', 'Tyre Inflators', 'Digital Inflators', 'Air Hoses', 'Inflation Guns', 'Pressure Gauges', 'Air Chucks', 'Inflation Cages', 'Inflation Extensions',
  ]),
  ...range('lifting', 'Lifting Equipment', 'lifting.webp', 'Vehicle raised on a workshop lift', ['Lifting', 'Workshop'], [
    'Hydraulic Jacks', 'Bottle Jacks', 'Floor Jacks', 'Trolley Jacks', 'Heavy-Duty Jacks', 'Air Jacks', 'Jack Stands', 'Wheel Dollies', 'Workshop Cranes',
  ]),
  ...range('tyre-service-tools', 'Tyre Service Tools', 'service-tools.webp', 'Socket set and metal wrenches arranged in a tool case', ['Tyre Service', 'Workshop'], [
    'Torque Wrenches', 'Impact Wrenches', 'Pneumatic Impact Guns', 'Wheel Nut Guns', 'Lug Nut Sockets', 'Torque Multipliers', 'Tyre Spreaders', 'Bead Seating Tools', 'Tyre Inspection Tools',
  ]),
  ...range('wheel-alignment', 'Wheel Alignment Equipment', 'alignment.webp', 'Vehicle and service equipment in an automotive workshop', ['Wheel Alignment', 'Workshop'], [
    'Wheel Alignment Machines', 'Alignment Turntables', 'Alignment Clamps', 'Alignment Gauges', 'Camber Gauges', 'Caster Gauges', 'Toe Gauges',
  ]),
  ...range('heavy-equipment-tools', 'Heavy Equipment Tyre Tools', 'heavy-tools.webp', 'Open tool case and power tools on a workshop bench', ['Heavy Machinery', 'OTR', 'Workshop'], [
    'Hydraulic Tyre Handlers', 'Heavy-Duty Bead Breakers', 'OTR Tyre Tools', 'Rim Removal Tools', 'Rim Handling Equipment', 'Bead Rings', 'Lock Rings', 'Side Rings', 'O-Rings', 'Heavy-Duty Wheel Handling Equipment',
  ]),
  ...range('workshop-safety', 'Workshop Safety Equipment', 'workshop.webp', 'Tyre workshop interior with tools and equipment', ['Workshop Safety', 'Workshop'], [
    'Inflation Safety Cages', 'Safety Barriers', 'Protective Gloves', 'Safety Goggles', 'Safety Boots', 'Ear Protection', 'Workshop Safety Equipment',
  ]),
];
