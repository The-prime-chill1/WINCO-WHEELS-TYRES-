import { group, tyre as t } from './createProducts.js';

const range = (id, name, image, alt, applications, types) => group('tyres', id, name, image, alt, applications, types);

export const tyres = [
  ...range('bicycle', 'Bicycle Tyres', 'bicycle.webp', 'Close-up of a bicycle tyre and spokes', ['Bicycle'], [
    t('Road Bicycle Tyres', ['700×25C', '700×28C', '700×32C'], ['Bicycle', 'Road Bike']),
    t('Mountain Bicycle Tyres', ['24×2.0', '26×1.95', '26×2.10', '27.5×2.25', '29×2.25'], ['Bicycle', 'Mountain Bike'], 'Explore tyre sizes for mountain bikes. Check the sidewall marking and frame clearance before asking about options.', ['Knobbly tread styles', 'Common mountain bike wheel sizes']),
    t('BMX Tyres', ['20×2.125', '20×2.25'], ['Bicycle', 'BMX']),
    t('Hybrid Bicycle Tyres', ['26×1.95', '700×35C', '700×38C'], ['Bicycle', 'Hybrid Bike']),
    t('Folding Bicycle Tyres', ['16×1.75', '20×1.75'], ['Bicycle', 'Folding Bike']),
    t('Bicycle Inner Tubes', ['12×1.75', '16×1.75', '20×2.125', '24×2.0', '26×1.95', '27.5×2.25', '29×2.25']),
  ]),
  ...range('motorcycle', 'Motorcycle Tyres', 'motorcycle.webp', 'Motorcycle tyres displayed on racks', ['Motorcycle'], [
    t('Front Motorcycle Tyres', ['2.50-17', '2.75-17', '80/90-17', '90/90-17']),
    t('Rear Motorcycle Tyres', ['2.75-17', '100/80-17', '120/70-17']),
    t('Scooter Tyres', ['90/90-10', '100/90-10', '120/70-12'], ['Motorcycle', 'Scooter']),
    t('Motorcycle Touring Tyres', ['110/80-19', '150/70-17', '180/55-17']),
    t('Off-Road Motorcycle Tyres', ['80/100-21', '100/100-18', '110/90-19'], ['Motorcycle', 'Dirt Bike']),
    t('Motorcycle Racing Tyres', ['120/70-17', '180/55-17', '190/55-17']),
  ]),
  ...range('tricycle', 'Tricycle / Keke Tyres', 'tricycle.webp', 'Small tyres lined up on a storage shelf', ['Tricycle', 'Keke'], [
    t('Passenger Tricycle Tyres', ['4.00-8', '4.00-10']),
    t('Commercial Tricycle Tyres', ['4.00-8', '4.00-12']),
    t('Heavy-Duty Tricycle Tyres', ['4.00-12', '4.50-12']),
  ]),
  ...range('passenger-car', 'Passenger Car Tyres', 'passenger.webp', 'Passenger vehicle tyre with visible tread and sidewall', ['Passenger Car'], [
    t('Standard Passenger Tyres', ['165/65 R13', '175/65 R14', '185/65 R15', '195/65 R15', '205/55 R16', '215/55 R17'], null, 'Explore sizes for daily driving. Use the tyre sidewall or vehicle placard to identify the size, then ask WINCO about load and speed requirements.'),
    t('Performance Tyres', ['205/55 R16', '215/55 R17', '225/45 R18']),
    t('Touring Tyres', ['185/65 R15', '195/65 R15', '205/55 R16', '215/55 R17'], null, 'Explore common sizes for passenger car touring tyres. Ask WINCO about options for your wheel size and driving conditions.', ['Road touring applications', 'Size-based enquiries']),
    t('Run-Flat Tyres', ['205/55 R16', '225/45 R18']),
    t('All-Season Tyres', ['185/65 R15', '195/65 R15', '205/55 R16', '215/55 R17']),
    t('Summer Tyres', ['175/65 R14', '205/55 R16', '225/45 R18']),
    t('Winter Tyres', ['195/65 R15', '205/55 R16', '225/45 R18']),
  ]),
  ...range('suv-4x4', 'SUV / 4×4 Tyres', 'suv.webp', 'SUV wheel with a deep sidewall', ['SUV', '4×4'], [
    t('Highway Terrain (HT) Tyres', ['215/65 R16', '225/65 R17', '235/65 R17', '265/65 R17']),
    t('All Terrain (AT) Tyres', ['235/65 R17', '265/65 R17', '265/70 R17', '285/70 R17'], null, 'Explore sizes for 4×4s used on paved roads and unsealed surfaces. Ask WINCO about tread options and vehicle requirements.', ['Mixed-surface applications', '4×4 size enquiries']),
    t('Mud Terrain (MT) Tyres', ['265/70 R17', '285/70 R17', '315/70 R17']),
    t('Rugged Terrain (RT) Tyres', ['265/70 R17', '285/70 R17', '315/70 R17']),
    t('Off-Road 4×4 Tyres', ['265/70 R17', '285/70 R17', '315/70 R17']),
  ]),
  ...range('van-pickup', 'Van / Pickup Tyres', 'pickup.webp', 'Close-up of a road tyre and its sidewall', ['Van', 'Pickup', 'Light Commercial Vehicle'], [
    t('Light Commercial Tyres', ['185 R14C', '195/70 R15C', '215/65 R16C']),
    t('Pickup Tyres', ['225/70 R15', '245/70 R16', '265/65 R17'], ['Pickup']),
    t('Delivery Van Tyres', ['195/70 R15C', '215/65 R16C', '235/65 R16C'], ['Van', 'Delivery Van']),
    t('Heavy-Duty Van Tyres', ['215/75 R16C', '225/75 R16C', '235/65 R16C'], ['Van']),
  ]),
  ...range('truck-bus', 'Truck & Bus Tyres', 'truck.webp', 'Close-up of deep grooves on a heavy-duty tyre', ['Truck', 'Commercial Truck', 'Bus', 'Fleet'], [
    t('Steer Tyres', ['8.25 R16', '295/80 R22.5', '315/80 R22.5', '385/65 R22.5']),
    t('Drive Tyres', ['9.00 R20', '10.00 R20', '11.00 R20', '12.00 R20', '315/80 R22.5']),
    t('Trailer Tyres', ['295/80 R22.5', '385/65 R22.5'], ['Truck', 'Commercial Truck', 'Trailer']),
    t('All-Position Truck Tyres', ['8.25 R16', '11.00 R20', '12.00 R20', '295/80 R22.5', '315/80 R22.5'], null, 'Explore heavy-vehicle tyre sizes and discuss wheel position, load requirements and operating routes with WINCO.', ['Commercial transport applications', 'Axle-position enquiries']),
    t('Long-Haul Truck Tyres', ['295/80 R22.5', '315/80 R22.5']),
    t('Regional Transport Tyres', ['11.00 R20', '12.00 R20', '295/80 R22.5', '315/80 R22.5']),
  ]),
  ...range('agricultural', 'Agricultural Tyres', 'tractor.webp', 'Agricultural tractor and its wheels in a field', ['Agriculture'], [
    t('Tractor Front Tyres', ['6.00-16', '7.50-16', '12.4-24', '13.6-24'], ['Agriculture', 'Tractor']),
    t('Tractor Rear Tyres', ['14.9-24', '16.9-28', '18.4-30', '18.4-34', '20.8-38'], ['Agriculture', 'Tractor']),
    t('Harvester Tyres', ['18.4-30', '23.1-26', '30.5-32'], ['Agriculture', 'Harvester']),
    t('Implement Tyres', ['7.60-15', '10.0/75-15.3', '11.5/80-15.3'], ['Agriculture', 'Farm Implement']),
    t('Agricultural Trailer Tyres', ['10.0/75-15.3', '11.5/80-15.3'], ['Agriculture', 'Trailer']),
    t('Sprayer Tyres', ['12.4-38', '12.4-42', '380/90 R46'], ['Agriculture', 'Sprayer']),
  ]),
  ...range('industrial-forklift', 'Industrial & Forklift Tyres', 'forklift.webp', 'Forklift with compact industrial tyres', ['Industrial', 'Material Handling'], [
    t('Pneumatic Forklift Tyres', ['6.00-9', '7.00-12', '8.25-15'], ['Industrial', 'Forklift']),
    t('Solid Forklift Tyres', ['6.00-9', '7.00-12', '28×9-15'], ['Industrial', 'Forklift']),
    t('Cushion Tyres', ['16×5×10.5', '18×7×12.125'], ['Industrial', 'Forklift']),
    t('Industrial Tyres', ['7.00-12', '8.25-15', '12.00-20']),
    t('Telehandler Tyres', ['12.5-18', '14.00-24', '17.5 R25'], ['Industrial', 'Telehandler']),
    t('Port Equipment Tyres', ['12.00 R24', '16.00 R25', '18.00 R25'], ['Industrial', 'Port Equipment']),
  ]),
  ...range('earth-moving', 'Earth-Moving & Construction Tyres', 'loader.webp', 'Rows of heavy-duty tyres with deep construction tread', ['Construction', 'Earth-Moving', 'Heavy Machinery'], [
    {
      ...t('Wheel Loader Tyres', ['17.5 R25', '20.5 R25', '23.5 R25', '26.5 R25', '29.5 R25', '30.5 R25'], ['Construction', 'Earth-Moving', 'Heavy Machinery', 'Wheel Loader'], 'Explore wheel loader tyre sizes. Include your equipment model, operating surface and current tyre markings when you enquire.', ['Off-the-road applications', 'Wheel loader size enquiries']),
      images: [
        { src: 'loader.webp', alt: 'Rows of heavy-duty tyres with deep construction tread' },
        { src: 'loader-site.webp', alt: 'Wheel loader with off-the-road tyres on a worksite' },
      ],
    },
    t('Grader Tyres', ['14.00 R24', '17.5 R25'], ['Construction', 'Earth-Moving', 'Grader']),
    t('Bulldozer Tyres', ['23.5 R25', '26.5 R25', '29.5 R25'], ['Construction', 'Earth-Moving', 'Wheel Dozer', 'Bulldozer']),
    t('Backhoe Loader Tyres', ['12.5-18', '16.9-24', '19.5L-24'], ['Construction', 'Earth-Moving', 'Backhoe Loader']),
    t('Excavator Tyres', ['10.00-20', '11.00-20', '12.00-20'], ['Construction', 'Earth-Moving', 'Wheeled Excavator']),
    t('Articulated Dump Truck Tyres', ['23.5 R25', '26.5 R25', '29.5 R25'], ['Construction', 'Earth-Moving', 'Articulated Dump Truck']),
    t('Rigid Dump Truck Tyres', ['33.25 R29', '27.00 R49', '40.00 R57'], ['Construction', 'Earth-Moving', 'Rigid Dump Truck']),
    t('Scraper Tyres', ['29.5 R25', '33.25 R29'], ['Construction', 'Earth-Moving', 'Scraper']),
    t('Construction Machinery Tyres', ['17.5 R25', '23.5 R25', '30.5 R25']),
  ]),
  ...range('mining-otr', 'Mining / OTR Tyres', 'mining.webp', 'Large off-the-road wheel on a mining haul truck', ['Mining', 'OTR', 'Quarrying', 'Heavy Machinery'], [
    t('Open-Pit Mining Tyres', ['27.00 R49', '30.00 R51', '33.00 R51', '36.00 R51'], ['Mining', 'OTR', 'Open-Pit Mining']),
    t('Giant Mining Tyres', ['40.00 R57', '46/90 R57', '59/80 R63'], ['Mining', 'OTR', 'Haul Truck']),
    t('Underground Mining Tyres', ['17.5 R25', '26.5 R25', '29.5 R25'], ['Mining', 'OTR', 'Underground Mining']),
    t('Heavy-Duty OTR Tyres', ['27.00 R49', '30.00 R51', '36.00 R51', '40.00 R57', '46/90 R57']),
  ]),
];
