import { group } from './createProducts.js';

const range = (id, name, image, alt, applications, types) => group('accessories', id, name, image, alt, applications, types);

export const accessories = [
  ...range('inner-tubes', 'Inner Tubes', 'tube.webp', 'Bicycle wheel with its valve stem and spokes visible', ['Tyre Repair', 'Workshop'], [
    'Bicycle Tubes', 'Motorcycle Tubes', 'Car Tubes', 'Truck Tubes', 'Agricultural Tubes', 'Industrial Tubes', 'OTR Tubes',
  ].map((name) => ({ name, applications: ['Tyre Repair', 'Workshop', name.replace(' Tubes', '')] }))),
  ...range('tyre-repair', 'Tyre Repair Materials', 'repair.webp', 'Workbench with a kit of automotive repair tools', ['Tyre Repair', 'Workshop'], [
    'Puncture Repair Kits', 'Tyre Patches', 'Radial Patches', 'Tube Patches', 'Repair Plugs', 'Tyre Repair Strings', 'Vulcanizing Patches', 'Rubber Cement', 'Vulcanizing Solutions', 'Repair Compounds',
  ]),
  ...range('valves', 'Valves', 'valves.webp', 'Metal tyre valve on a vehicle rim', ['Inflation', 'Workshop'], [
    'Tubeless Valves', 'Tube Valves', 'Valve Stems', 'Valve Cores', 'Valve Caps', 'Valve Extensions', 'Truck Valves', 'OTR Valve Assemblies', 'Valve Adaptors',
  ]),
  ...range('wheel-accessories', 'Wheel Accessories', 'wheel-accessories.webp', 'Sockets and tools arranged in a case', ['Wheel Service', 'Workshop'], [
    'Wheel Nuts', 'Lug Nuts', 'Wheel Bolts', 'Wheel Studs', 'Washers', 'Wheel Spacers', 'Centre Caps', 'Hub-Centric Rings', 'Rim Locks', 'Bead Locks', 'Wheel Balancing Weights', 'Adhesive Wheel Weights', 'Clip-On Wheel Weights',
  ]),
  ...range('other-accessories', 'Other Accessories', 'accessories.webp', 'Valve cap fitted to a vehicle wheel', ['Tyre Maintenance', 'Workshop'], [
    'Tyre Covers', 'Wheel Covers', 'Tyre Pressure Monitoring Systems (TPMS)', 'Tyre Pressure Gauges', 'Tread Depth Gauges', 'Tyre Cleaning Products', 'Tyre Shine', 'Bead Lubricants', 'Tyre Mounting Lubricants',
  ]),
];
