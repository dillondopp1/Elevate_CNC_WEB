/**
 * The Elevate CNC product lineup — the ONLY machines the site sells.
 *
 * Single source of truth for:
 *   - /machines (cards + comparison table)
 *   - /machines/[slug] (detail pages)
 *   - the homepage packages + quote form
 *   - the Dwight sales chat (netlify/functions/chat.mjs)
 *
 * Prices are owner-set sale prices (match the Elevate CNC Router Comparison
 * sheet, 2026-11-04). Change a price here and every page + Dwight follow.
 * Specs use imperial units with metric in brackets.
 */

// Lead time runs from payment; payment in full is due at order (no deposit).
export const LEAD_TIME = 'About 12 weeks from payment';
export const WARRANTY = '12-month warranty';
export const FINANCING = 'Financing available through our lending partners';

// Freight is quoted by distance from Idaho. Owner-set, 2026-11-06.
// Idaho and outside-the-lower-48 destinations have NO owner-given figure: they are
// "quoted separately" and must never fall back to a zone price.
export const FREIGHT_ZONES = [
  { id: 'adjacent', label: 'Bordering Idaho (WA, OR, NV, UT, WY, MT)', price: 1500 },
  { id: 'middle',   label: 'Middle of the country',                    price: 2000 },
  { id: 'east',     label: 'East coast',                               price: 2500 },
];
export const TRAINING = {
  included: 'One day of on-site training with an Elevate CNC technician',
  scheduling: 'Normally scheduled within 60 days of delivery',
  extraDayPrice: 1000,
};
export const PRICE_VALID_DAYS = 30;
export const PAYMENT_TERMS = 'Payment in full is due at order';
// Day counts from the owner's Terms and Conditions of Sale.
export const SALE_TERMS = {
  cancelAfterDays: 180,       // not shipped within this many days of payment: buyer may cancel in writing, full refund
  freightDamageReportDays: 5, // freight damage must be reported within this many days; owner files the carrier claim
  acceptanceDays: 10,         // acceptance = end of training, or this many days after delivery, absent a written defect report
  forkExtensionFt: 6,         // recommended minimum fork extension length
};
// Normal wear items and exclusions from the owner's warranty terms.
export const WARRANTY_WEAR_ITEMS = ['cutting tools', 'collets', 'belts', 'filters', 'bellows', 'gaskets', 'spoilboards'];
// Damage causes excluded from the warranty, per Terms and Conditions of Sale sec. 10.
export const WARRANTY_EXCLUDED_CAUSES = [
  'collisions or crashes',
  'improper programming or operation',
  'neglect or lack of maintenance',
  'power surges or incorrect supply power',
  'unauthorized modifications',
];
// Per the owner's invoice and Terms and Conditions of Sale.
export const COMPANY_ADDRESS = {
  name: 'Elevate CNC LLC',
  street: '154 E Center St',
  city: 'Shelley',
  state: 'ID',
  zip: '83274',
};

export const AI_ASSISTANT =
  'Every Elevate CNC machine is sold with AI assistant capability. It helps you customize and write programs and diagnoses the machine in real time.';

export const PRODUCTS = [
  {
    slug: 'trailhead',
    line: 'TRAILHEAD',
    name: 'Elevate Trailhead ATC',
    shortName: 'Trailhead ATC',
    tier: 'Compact ATC Router',
    badge: 'BEST VALUE',
    cls: 'badge-entry',
    flag: 'New · Best Value',
    image: '/images/machines/trailhead.jpg',
    video: '/videos/trailhead-tool-change.mp4',
    tagline: '4x8 CNC Router with 8-Tool Automatic Tool Change',
    intro:
      'A full 4x8 router with an 8-tool ER25 automatic tool changer that needs no air compressor, automatic tool height measuring and Centroid CNC12 control. Assembled by our shop. One price, tool changer included.',
    bestFor: 'Small shops and serious hobbyists who want automatic tool change without a production-machine price.',
    // Owner-set 2026-12-14: lead time is "call for availability", flat $600 freight,
    // remote tech support (no on-site training day), 220 V single-phase.
    leadTime: 'Call for availability',
    freightFlat: 600,
    support: 'Remote tech support included',
    voltage: '220 V single-phase, 30 A breaker',
    highlights: [
      '8-tool ER25 automatic tool changer, no air compressor needed',
      'Automatic tool height measuring',
      '4 HP spindle [3 kW]',
      'Rigid aluminum extrusion frame, linear rails on all axes',
      'Rack & pinion X/Y · ball screw Z',
      'Centroid CNC12 control + Elevate AI Assistant',
    ],
    keySpecs: [
      { label: 'Spindle', value: '4 HP [3 kW]' },
      { label: 'Tool Change', value: 'Automatic, 8 tools' },
      { label: 'Air Needed', value: 'None' },
      { label: 'Control', value: 'Centroid CNC12' },
    ],
    sizes: [
      { size: '4 ft x 8 ft', sku: 'ECN-TRAIL-ATC8-48', price: 11400, area: '49.5 x 98.75 in' },
    ],
    addOns: [],
    specs: [
      { heading: 'Spindle & Tooling', items: [
        '4 HP spindle [3 kW]',
        'ER25 automatic tool change unit, 8 tool bays',
        'Non-pneumatic tool changer: no air compressor needed',
        'Automatic tool height measuring',
        'ER25 collet system',
      ] },
      { heading: 'Motion', items: [
        'Rigid aluminum extrusion frame + gantry',
        'Precision linear rails, all axes',
        'Rack & pinion X/Y, precision ball screw Z',
        'High-torque stepper motors + digital drivers',
        'Up to 500 in/min rapid · up to 250 in/min cutting',
        '8 in Z travel [203 mm], minus spoilboard',
      ] },
      { heading: 'Size', items: [
        '49.5 x 98.75 in working area [1260 x 2508 mm]',
        'Footprint 115.5 x 67 in',
        'Assembled by our shop',
      ] },
      { heading: 'Control & Power', items: [
        'Centroid CNC12 control',
        'Elevate AI Assistant: programming help + real-time diagnostics',
        '220 V single-phase, 30 A breaker',
        'Remote tech support included',
        '12-month warranty',
      ] },
    ],
    compare: {
      Spindle: '4 HP [3 kW]',
      'Tool Change': 'Automatic, 8 tools (no air)',
      'Drive Motors': 'Stepper',
      'Table & Vacuum': 'Spoilboard table',
      'Dust & Bed Clearing': null,
      'Z Travel': '8 in',
      Speed: '500 in/min rapid',
      Control: 'Centroid CNC12',
      'PC & Screen': null,
    },
  },
  {
    slug: 'base-camp',
    line: 'BASECAMP',
    name: 'Elevate Base Camp',
    shortName: 'Base Camp',
    tier: 'Standard Router',
    badge: 'ENTRY',
    cls: 'badge-entry',
    image: '/images/machines/base-camp.jpg',
    photo: true,
    video: '/videos/factory/aluminum.mp4',
    videoPoster: '/videos/factory/aluminum.jpg',
    videoCaption: 'Factory test: pocketing aluminum plate.',
    tagline: 'Standard CNC Router with Vacuum Hold-Down',
    intro:
      'A straightforward, all-steel CNC router with a vacuum table, two vacuum pumps, auto lube, a tool sensor and Centroid CNC12 control. Load a bit, clamp with vacuum, and cut.',
    bestFor: 'Signs, carving, engraving and general cutting in wood, acrylic and aluminum.',
    highlights: [
      '4 HP air-cooled spindle [3 kW]',
      'Manual tool change',
      'Stepper motor drives',
      'Vacuum table + two 3 HP vacuum pumps',
      '7.9 in Z travel · auto lube · tool sensor',
      'Centroid CNC12 control',
    ],
    keySpecs: [
      { label: 'Spindle', value: '4 HP [3 kW]' },
      { label: 'Tool Change', value: 'Manual' },
      { label: 'Vacuum', value: 'Two 3 HP pumps' },
      { label: 'Control', value: 'Centroid CNC12' },
    ],
    sizes: [
      { size: '4 ft x 8 ft', sku: 'ECR-BC-48', price: 18400, area: '51 x 98 in' },
      { size: '5 ft x 10 ft', sku: 'ECR-BC-510', price: 23400, area: '59 x 118 in' },
      { size: '6.5 ft x 10 ft', sku: 'ECR-BC-610', price: 27400, area: '79 x 118 in' },
    ],
    addOns: [],
    specs: [
      { heading: 'Spindle & Tooling', items: [
        '4 HP air-cooled spindle [3 kW]',
        '4 HP spindle drive (VFD) [3 kW]',
        'Manual tool change',
        'Tool length sensor',
        'Router bits + accessory box included',
      ] },
      { heading: 'Motion', items: [
        'Stepper motor drives',
        'Helical rack & pinion X/Y, ball screw Z',
        'Precision square linear rails',
        '984 in/min max travel [25 m/min]',
        '7.9 in Z travel [200 mm]',
        'All-steel construction',
        'Automatic lubrication',
      ] },
      { heading: 'Table & Hold-Down', items: [
        'Vacuum table',
        'Two 3 HP vacuum pumps, 6 HP total [2 x 2.2 kW]',
      ] },
      { heading: 'Control & Power', items: [
        'Centroid CNC12 control',
        'Elevate AI Assistant: programming help + real-time diagnostics',
        'Working voltage customized to your shop',
        '12-month warranty',
      ] },
    ],
    compare: {
      Spindle: '4 HP [3 kW]',
      'Tool Change': 'Manual',
      'Drive Motors': 'Stepper',
      'Table & Vacuum': 'Vacuum table, two 3 HP pumps',
      'Dust & Bed Clearing': null,
      'Z Travel': '7.9 in',
      Speed: '984 in/min travel',
      Control: 'Centroid CNC12',
      'PC & Screen': null,
    },
  },
  {
    slug: 'ridge',
    line: 'RIDGE',
    name: 'Elevate Ridge ATC-8',
    shortName: 'Ridge ATC-8',
    tier: 'Automatic Tool Change',
    badge: 'RECOMMENDED',
    cls: 'badge-mid',
    recommended: true,
    image: '/images/machines/ridge.jpg',
    photo: true,
    video: '/videos/factory/atc-nesting.mp4',
    videoPoster: '/videos/factory/atc-nesting.jpg',
    videoCaption: 'Factory test: linear tool changer cutting sheet goods.',
    tagline: '8-Tool Automatic Tool Change CNC Router',
    intro:
      'An 8-position automatic tool changer, a 10 HP ATC spindle, servo motors and a hybrid vacuum + T-slot table. Run V-bit, end mill and engraving work in one job without stopping to swap tools.',
    bestFor: 'Cabinet and sign shops running jobs that need several tools per part.',
    upgradeLine: 'Step up from Base Camp: automatic 8-tool changer, 2.5x the spindle power, servo motors, a 10 HP vacuum pump, pop-up stops and a built-in PC + screen.',
    highlights: [
      '10 HP HQD air-cooled ATC spindle [7.5 kW]',
      '8-position automatic tool rack',
      '2 HP Leadshine servo motors · 10 HP Fuling VFD',
      'Hybrid vacuum + T-slot table, 10 HP vacuum pump',
      'Pneumatic pop-up material stops',
      '10.2 in Z travel · auto lube · tool sensor',
      'Centroid CNC12 control · integrated PC + screen',
    ],
    keySpecs: [
      { label: 'Spindle', value: '10 HP ATC [7.5 kW]' },
      { label: 'Tool Change', value: 'Automatic, 8 tools' },
      { label: 'Motors', value: '2 HP servo' },
      { label: 'Control', value: 'Centroid CNC12' },
    ],
    sizes: [
      { size: '4 ft x 8 ft', sku: 'ECR-RG8-48', price: 26400, area: '51 x 98 in' },
      { size: '5 ft x 10 ft', sku: 'ECR-RG8-510', price: 29400, area: '59 x 118 in' },
      { size: '6.5 ft x 10 ft', sku: 'ECR-RG8-610', price: 33400, area: '79 x 118 in' },
    ],
    addOns: [],
    specs: [
      { heading: 'Spindle & Tooling', items: [
        '10 HP HQD air-cooled ATC spindle [7.5 kW]',
        '10 HP Fuling spindle drive (VFD) [7.5 kW]',
        'Automatic tool change, 8-position rack',
        'Tool length sensor',
        'Router bits + accessory box included',
      ] },
      { heading: 'Motion', items: [
        '2 HP Leadshine servo motors [1500 W]',
        'German 1.5-module helical rack & pinion X/Y',
        'TBI ball screw Z',
        '25 mm square linear rails, X/Y/Z',
        '2,362 in/min rapid [60 m/min] · 1,575 in/min working [40 m/min]',
        '10.2 in Z travel [260 mm]',
        'Heavy-duty structure',
        'Automatic lubrication',
      ] },
      { heading: 'Table & Hold-Down', items: [
        'Hybrid vacuum + T-slot table',
        '10 HP vacuum pump [7.5 kW]',
        'Pneumatic pop-up material alignment pins',
      ] },
      { heading: 'Control & Power', items: [
        'Centroid CNC12 control',
        'Integrated PC + screen included',
        'Elevate AI Assistant: programming help + real-time diagnostics',
        'Working voltage customized to your shop',
        '12-month warranty',
      ] },
    ],
    compare: {
      Spindle: '10 HP ATC [7.5 kW]',
      'Tool Change': 'Automatic, 8 tools',
      'Drive Motors': '2 HP servo',
      'Table & Vacuum': 'Hybrid vacuum + T-slot, 10 HP pump',
      'Dust & Bed Clearing': null,
      'Z Travel': '10.2 in',
      Speed: '2,362 in/min rapid',
      Control: 'Centroid CNC12',
      'PC & Screen': 'Integrated PC + screen',
    },
  },
  {
    slug: 'summit',
    line: 'SUMMIT',
    name: 'Elevate Summit NX-12',
    shortName: 'Summit NX-12',
    tier: 'ATC Nesting',
    badge: 'PRODUCTION',
    cls: 'badge-pro',
    image: '/images/machines/summit.jpg',
    photo: true,
    video: '/videos/factory/atc-nesting.mp4',
    videoPoster: '/videos/factory/atc-nesting.jpg',
    videoCaption: 'Factory test: ATC nesting on a vacuum table.',
    tagline: '12-Tool ATC Nesting CNC Router',
    intro:
      'A production nesting machine with a 12 HP ATC spindle, a 12-position tool rack that rides with the gantry, a dust collector and a bed-clearing vacuum system on a heavy-duty steel gantry.',
    bestFor: 'Production cabinet nesting and door milling.',
    upgradeLine: '+$6,000 over Ridge adds: bigger 12 HP spindle, dust collector, bed-clearing vacuum and 4 more tools.',
    highlights: [
      '12 HP HQD air-cooled ATC spindle [9 kW]',
      '12-position tool rack that rides with the gantry',
      '10 HP vacuum pump + 7.4 HP 3-bag dust collector',
      'Bed-clearing vacuum system',
      'Heavy-duty steel gantry · 2 HP servo motors',
      'Pop-up stops · auto lube · tool sensor',
      'Centroid CNC12 control · integrated PC + screen',
    ],
    keySpecs: [
      { label: 'Spindle', value: '12 HP ATC [9 kW]' },
      { label: 'Tool Change', value: 'Automatic, 12 tools' },
      { label: 'Dust', value: '7.4 HP collector' },
      { label: 'Control', value: 'Centroid CNC12' },
    ],
    sizes: [
      { size: '4 ft x 8 ft', sku: 'ECR-SM12-48', price: 32400, area: '51 x 98 in' },
      { size: '5 ft x 10 ft', sku: 'ECR-SM12-510', price: 35400, area: '59 x 118 in' },
      { size: '6.5 ft x 10 ft', sku: 'ECR-SM12-610', price: 39400, area: '79 x 118 in' },
    ],
    addOns: [
      { name: '9-spindle vertical drill bank (5 + 4)', price: 3000, note: 'For shelf-pin and boring holes' },
    ],
    specs: [
      { heading: 'Spindle & Tooling', items: [
        '12 HP HQD air-cooled ATC spindle [9 kW]',
        '15 HP Fuling spindle drive (VFD) [11 kW]',
        'Automatic tool change, 12-position rack (rides with gantry)',
        'Tool length sensor',
        'Optional 9-spindle drill bank (5 + 4): +$3,000',
        'Router bits + accessory box included',
      ] },
      { heading: 'Motion', items: [
        '2 HP Leadshine servo motors [1500 W]',
        'German 1.5-module helical rack & pinion X/Y',
        'TBI ball screw Z',
        '25 mm square linear rails, X/Y/Z',
        '2,559 in/min rapid [65 m/min] · 1,575 in/min working [40 m/min]',
        '10.2 in Z travel [260 mm]',
        'Heavy-duty structure with steel crossbeam',
        'Automatic lubrication',
      ] },
      { heading: 'Table, Hold-Down & Dust', items: [
        'Hybrid vacuum + T-slot table',
        '10 HP vacuum pump [7.5 kW]',
        '7.4 HP three-bag dust collector [5.5 kW]',
        'Bed-clearing vacuum system',
        'Pneumatic pop-up material alignment pins',
      ] },
      { heading: 'Control & Power', items: [
        'Centroid CNC12 control',
        'Integrated PC + screen included',
        'Elevate AI Assistant: programming help + real-time diagnostics',
        'Working voltage customized to your shop',
        '12-month warranty',
      ] },
    ],
    compare: {
      Spindle: '12 HP ATC [9 kW]',
      'Tool Change': 'Automatic, 12 tools',
      'Drive Motors': '2 HP servo',
      'Table & Vacuum': 'Hybrid vacuum + T-slot, 10 HP pump',
      'Dust & Bed Clearing': '7.4 HP dust collector + bed-clearing vacuum',
      'Z Travel': '10.2 in',
      Speed: '2,559 in/min rapid',
      Control: 'Centroid CNC12',
      'PC & Screen': 'Integrated PC + screen',
    },
  },
];

export const COMPARE_ROWS = [
  'Spindle', 'Tool Change', 'Drive Motors', 'Table & Vacuum', 'Dust & Bed Clearing',
  'Z Travel', 'Speed', 'Control', 'PC & Screen',
];

export const fmtPrice = (n) => '$' + Number(n).toLocaleString('en-US');
export const minPrice = (p) => Math.min(...p.sizes.map(s => s.price));
export const maxPrice = (p) => Math.max(...p.sizes.map(s => s.price));
export const leadTimeOf = (p) => p.leadTime || LEAD_TIME;
export const productBySlug = (slug) => PRODUCTS.find(p => p.slug === slug) || null;

/** Flat SKU list (one row per size, plus add-ons) for the Dwight sales chat. */
export function chatCatalog() {
  const rows = [];
  for (const p of PRODUCTS) {
    const desc = [
      `${p.name} — ${p.tagline}.`,
      p.intro,
      `Best for: ${p.bestFor}`,
      ...p.specs.map(s => `${s.heading}: ${s.items.join('; ')}`),
      p.addOns.length ? `Add-ons: ${p.addOns.map(a => `${a.name} +$${a.price.toLocaleString()}`).join('; ')}` : '',
      `Lead time: ${p.leadTime || LEAD_TIME}. ${WARRANTY}. ${FINANCING} (do not quote rates or monthly payments).`,
      p.freightFlat ? `Freight: flat ${'$'}${p.freightFlat.toLocaleString()} anywhere we ship. ${p.support}. No on-site training day. Power: ${p.voltage}.` : '',
    ].filter(Boolean).join('\n');
    for (const s of p.sizes) {
      rows.push({ name: `${p.name} ${s.size} (${s.area} working area)`, sku: s.sku, price: s.price, line: p.line, description: desc });
    }
  }
  return rows;
}
