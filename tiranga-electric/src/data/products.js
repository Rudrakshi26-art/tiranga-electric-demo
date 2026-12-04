import { IMG } from './site.js';
const P = IMG + 'product/product_detail/';
const yes = true;
const no = false;

/* Every value below is copied from the live product pages on tirangaelectric.com.
   Typos on the old site (DIMESNTIONS, HIGHT, TRIPPLE, Batery) are corrected. */
function make(o) {
  const quick = [
    ['Tyre', 'Tubeless'],
    ['Motor', '250 watt'],
    ['Speed', '25 kmph'],
    ['Battery type', 'VRLA / Lithium ion'],
    ['Battery voltage', o.voltage.toLowerCase()],
    ['Battery capacity', o.capacity],
    ['Keyless entry', 'Yes'],
    ['Registration required', 'No'],
    ['License required', 'No'],
  ];
  const specs = [
    { title: 'Electric', rows: [
      ['Battery type', 'Lead acid / Lithium ion'],
      ['Battery voltage', o.voltage],
      ['Battery current', o.capacity.toUpperCase()],
      ['Charger', '3A / 5A / 6A'],
      ['Drive type', 'Hub motor'],
      ['Motor power', '<250W'],
      ['Speed', '<25 km/hr'],
      ['Controller type', 'Smart'],
      ['Motor type', 'BLDC'],
      ['Low battery indicator', yes],
      ['Headlight', 'LED'],
      ['Tail light', 'LED'],
      ['Failure indication', o.failure],
    ]},
    { title: 'Commercial', rows: [
      ['Charging time', '4-5 hr / 6-8 hr'],
      ['Estimated range', o.range],
      ['Load carrying capacity', o.load],
    ]},
    { title: 'Tyres', rows: [
      ['Tyre type', 'Tubeless'],
      ['Tyre size', '100/10-90'],
      ['Wheel type', 'Alloy'],
    ]},
    { title: 'Suspension', rows: [
      ['Front suspension', 'Telescopic'],
      ['Rear suspension', o.rearSusp],
    ]},
    { title: 'Brakes', rows: [
      ['Front brake', o.frontBrake],
      ['Rear brake', o.rearBrake],
    ]},
    { title: 'Features and safety', rows: [
      ['Anti-theft alarm', yes],
      ['Side stand sensor', o.sideStand],
      ['Display', 'Digital'],
      ['Charging at home', [['Lithium', yes], ['Lead acid', no]]],
      ['Reverse drive', yes],
      ['Electric ABS', yes],
      ['Regenerative controller', yes],
      ['Emergency switch', yes],
    ]},
    { title: 'Dimensions', rows: [
      ['Length', o.dim[0]], ['Width', o.dim[1]], ['Height', o.dim[2]],
      ['Ground clearance', o.dim[3]], ['Kerb weight', '60 kg'],
      ['Under seat storage', o.storage],
    ]},
  ];
  return { ...o, quick, specs };
}

const cargoDim = ['1950 mm', '840 mm', '1020 mm', '150 mm'];
const cityDim = ['1880 mm', '700 mm', '1120 mm', '172 mm'];

export const PRODUCTS = [
  make({
    slug: 'vajra', name: 'Vajra', layout: 'cargo', accent: '#E8761A',
    tagline: 'Built to carry. 250 kg load capacity on a 60V platform.',
    banner: P + 'vajra_product_banner.jpg',
    images: [1, 2, 3].map((n) => P + `vajra${n}.jpg`),
    highlights: [['250 kg', 'Load capacity'], ['45-60 km', 'Estimated range'], ['4-5 hr', 'Charging (lithium)']],
    voltage: '60V', capacity: '28Ah', range: '45-60 km', load: '250 kg',
    rearSusp: 'Triple spring', frontBrake: 'Disc', rearBrake: 'Disc',
    failure: no, sideStand: no, dim: cargoDim, storage: 'N/A',
  }),
  make({
    slug: 'vajra-pro', name: 'Vajra Pro', layout: 'cargo', accent: '#C95A0C',
    tagline: 'The Vajra platform with a choice of 28Ah, 30Ah or 40Ah batteries.',
    banner: P + 'vajra_product_banner.jpg',
    images: [1, 2, 3, 4].map((n) => P + `vajra${n}.jpg`),
    highlights: [['250 kg', 'Load capacity'], ['40Ah', 'Largest battery option'], ['45-60 km', 'Estimated range']],
    voltage: '60V', capacity: '28Ah / 30Ah / 40Ah', range: '45-60 km', load: '250 kg',
    rearSusp: 'Triple spring', frontBrake: 'Disc', rearBrake: 'Disc',
    failure: no, sideStand: no, dim: cargoDim, storage: 'N/A',
  }),
  make({
    slug: 'vajra-with-basket', name: 'Vajra Neo', layout: 'cargo', accent: '#B8860B',
    tagline: 'Vajra with a front basket for everyday loads. 250 kg capacity.',
    banner: P + 'vajra_basket_banner.jpg',
    images: [1, 2, 3].map((n) => P + `vajra_basket${n}.jpg`),
    highlights: [['250 kg', 'Load capacity'], ['40Ah', 'Largest battery option'], ['45-60 km', 'Estimated range']],
    voltage: '60V', capacity: '28Ah / 30Ah / 40Ah', range: '45-60 km', load: '250 kg',
    rearSusp: 'Triple spring', frontBrake: 'Disc', rearBrake: 'Disc',
    failure: no, sideStand: no, dim: cargoDim, storage: 'N/A',
  }),
  make({
    slug: 'nandi', name: 'Nandi', layout: 'commuter', accent: '#138808', reviews: '324 reviews',
    tagline: 'A city scooter with 50-80 km range and 11 litres of under-seat storage.',
    banner: P + 'banner.jpg',
    images: [1, 2, 3, 4].map((n) => P + `nandi${n}.png`),
    highlights: [['50-80 km', 'Estimated range'], ['11 L', 'Under seat storage'], ['175 kg', 'Load capacity']],
    voltage: '48V / 60V', capacity: '28Ah', range: '50-80 km', load: '175 kg',
    rearSusp: 'Spring', frontBrake: 'Drum', rearBrake: 'Drum',
    failure: yes, sideStand: yes, dim: cityDim, storage: '11 litres',
  }),
  make({
    slug: 'vyom', name: 'Vyom', layout: 'sport', accent: '#1D5FA8',
    tagline: 'Front disc brake, 50-80 km range and 11 litres of under-seat storage.',
    banner: P + 'banner.jpg',
    images: [1, 2, 3, 4].map((n) => P + `vyom${n}.png`),
    highlights: [['Disc', 'Front brake'], ['50-80 km', 'Estimated range'], ['11 L', 'Under seat storage']],
    voltage: '48V / 60V', capacity: '28Ah', range: '50-80 km', load: '175 kg',
    rearSusp: 'Spring', frontBrake: 'Disc', rearBrake: 'Drum',
    failure: yes, sideStand: yes, dim: cityDim, storage: '11 litres',
  }),
  make({
    slug: 'epic', name: 'Epic', layout: 'commuter', accent: '#0E7C86', reviews: '324 reviews',
    tagline: 'Up to 40Ah battery options, 50-80 km range and 11 litres of storage.',
    banner: P + 'banner.jpg',
    images: [1, 2, 3].map((n) => P + `Epic_${n}.jpg`),
    highlights: [['40Ah', 'Largest battery option'], ['50-80 km', 'Estimated range'], ['11 L', 'Under seat storage']],
    voltage: '48V / 60V', capacity: '28Ah / 30Ah / 40Ah', range: '50-80 km', load: '175 kg',
    rearSusp: 'Spring', frontBrake: 'Drum', rearBrake: 'Drum',
    failure: yes, sideStand: yes, dim: cityDim, storage: '11 litres',
  }),
];

export const FEATURED = ['vajra', 'nandi', 'vyom'];
export const bySlug = (s) => PRODUCTS.find((p) => p.slug === s);
