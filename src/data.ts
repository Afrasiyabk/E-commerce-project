import { Product } from './types';

export const products: Product[] = [
  {
    id: 'elc-2094',
    name: 'Quantum Chronograph',
    sku: 'ELC-2094',
    price: 499.00,
    rating: 4.8,
    reviewsCount: 156,
    category: 'Timepieces',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAJQnmZ2IG4M-IHKfe3-xKJ6ECbTbUtExvtiri_g4fR-u86EHMCyCJ1gG1mBY8yYEbnr6gDtFt0ZcCloixNuKoVOyWGMgqVCbCd1aLO18YjfFWyKwxTP6Sxl_tuyX3r0XB_taGF0XX4Xqb5XR4GqgDHewU1n9wseqT1LBXCAmDJe2Y3NzcFVHzGyFNnb0kq13UG_CjRKgpl-DOJux13UVLlqJLj8b7hQwBxa8HU2DRMHeYL1SQu8lcrYZ3AQkFv2B5tLkO0p2i5sY',
    description: 'The Quantum Chronograph is a masterpiece of precision timekeeping. Engineered with modern dark-mode aesthetic, it features high contrast hands and absolute structural integrity. Designed for visionaries who command the future.',
    specifications: [
      'Movement: Caliber Q-90 Precision Quartz',
      'Case Diameter: 42mm Aerospace Titanium',
      'Glass: Anti-reflective Sapphire Crystal',
      'Water Resistance: 10 ATM / 100 meters'
    ],
    isNew: true,
    colorOptions: [
      { name: 'Obsidian Black', hex: '#000000' },
      { name: 'Stellar Silver', hex: '#cccccc' }
    ]
  },
  {
    id: 'aud-102x',
    name: 'Acoustic Over-Ear Studio',
    sku: 'AUD-102X',
    price: 299.00,
    rating: 4.7,
    reviewsCount: 384,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVh8JwPpxMpZwhIXJCJrXr7-QtGy1LfGqj1Bc800Wz1DqEqReyzdv8pQJ6e58-iDCbYkQIwWzUK3QIaFokVHNRRoW7JE5Ixi02E0CLenUBYCKBBQ7ZOpPVCQyFUTj4778etHQEG_j6jdIbwbLOGkXA1BrtSRnfwyhADvnQYCR9LvBf4o6WBk0Gw2GpzyJuocgdemJCAjH3Mog_4zi5GS5zSsMcVbwLr2581ALglgDkOh1l1cZmWUz29BGHHJny7CQaz-N0PR4ghxs',
    description: 'High-end, over-ear wireless studio headphones designed for supreme fidelity. Silence outside distractions with our SilenceMatrix active noise cancellation, wrapped in cloud-soft premium ear cushions.',
    specifications: [
      'Drivers: 40mm Custom Dual-Diaphragm',
      'Battery Life: Up to 40 hours wireless',
      'Connectivity: Ultra-low latency Bluetooth 5.3',
      'ANC: Hybrid Intelligent Active Noise Cancellation'
    ],
    colorOptions: [
      { name: 'Amber Glow', hex: '#F59E0B' },
      { name: 'Pro Gray', hex: '#94A3B8' }
    ]
  },
  {
    id: 'acc-5521',
    name: 'Obsidian Mesh Timepiece',
    sku: 'ACC-5521',
    price: 185.00,
    rating: 4.6,
    reviewsCount: 92,
    category: 'Timepieces',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-7zmU7oerDZWM7AKpJGl5RXJeh3cbxkdvFPDoSILtqCeC3B6NsKV4WhNiMdY5vIMkT7APPAyOPvnjgYJcIauAHXS4T4YRTEGR0jkFekiIEOKHzT6_9mQgm51RISBSgAWmyACHoAC4iM58JfpY_P46RGtdR4D7htw39Qr_bZA3s812pQn6VrhFDhaQe0kze9Nul2VMwjipVSLEVe0Wi_zjgqLiJmnWg1yVpGqQAxOrbB72PfCXeq5zagzBTgWuwlIdEPRgwba4bN8',
    description: 'Understated luxury in a micro-mesh design. Featuring an obsidian-dark dial, lightweight stainless mesh wrap and subtle golden reflections that whisper sophistication at every turn.',
    specifications: [
      'Movement: Japanese Slim Solar Quartz',
      'Case material: Surgical Grade Stainless Steel',
      'Strap: Quick-release Mesh Metal Band',
      'Profile: 6.8mm ultra-thin'
    ],
    colorOptions: [
      { name: 'Carbon Black', hex: '#111827' },
      { name: 'Gold Rim', hex: '#D97706' }
    ]
  },
  {
    id: 'fwr-880m',
    name: 'AeroGlide Stealth Trainers',
    sku: 'FWR-880M',
    price: 320.00,
    rating: 4.9,
    reviewsCount: 112,
    category: 'Fashion',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWf9oxrDl4AfLQhKEWthuStEXqhzUr0HNOW_F0kD-AjoH-a-pJootpoFw5ltuOTmWz_a_J7GaB9VrRaLJ-680s_kWq7qFt3_igKcxBTueAPdFR1AkbjMSxqkHVdsD0HmBGcLDO6_7lysYVVNMkjkxx26ZU2bjE-ZT8IpQ9HkhdW4_XGT6BmD1ICOL_ku9ebCtvCtiZCgbpVRC2Ao03E3CerMCAT_FuKvNAQENx7BK3WfWQ6HTxUvfcCb7t0jqzd6bGg0A-Y0y1VSo',
    description: 'Aerodynamic form meets architectural support. The AeroGlide Stealth Trainers feature lightweight polymer mesh, structural shock absorbers, and a golden amber rim glow pattern for nocturnal visibility.',
    specifications: [
      'Upper: Dynamic Knit Polyester Mesh',
      'Midsole: Carbon-plate PowerCore Response',
      'Sole: Solid traction rubber grip',
      'Weight: 240g lightweight spec'
    ],
    isNew: true,
    colorOptions: [
      { name: 'Dark Charcoal', hex: '#1E293B' },
      { name: 'Gold Trim', hex: '#F59E0B' }
    ]
  },
  {
    id: 'aura-anc-pro',
    name: 'Aura ANC Pro Accents',
    sku: 'AUR-ANC-PRO',
    price: 450.00,
    rating: 4.8,
    reviewsCount: 248,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAg9ecvKI0iy8VAy2DQ70f1HKW74aNzpcG3oc2WTvKjBfN0JSxEFgnqOtRsI_ZJRfdmV6qve1GhQGODHC_IrijXAftpZikpcCuJhOxGMH3fNYfBZ7O-hAUFGhdMH4xTLcBsmNf2sKMo1GLn5S7COnAuflfBuSolnZbduMeipn4NZWi73m3T-lXJ9XgTi4en8VDDnVTdkWxYmpD4tM7b9T-X5-m5bhY6YkoqortW8uF-bvpG-ZzCG0gVuCDe8JlspNL2D9SGlAdv7U',
    description: 'Experience uncompromised audio fidelity with the Aura ANC Pro Accents. Engineered with custom-tuned 40mm titanium drivers and our proprietary SilenceMatrix active noise cancellation, these headphones deliver a breathtaking soundstage while isolating you from the world. Crafted from aerospace-grade aluminum and wrapped in premium synthetic leather for enduring comfort.',
    specifications: [
      'Drivers: 40mm Titanium Custom Coated',
      'Battery Life: Up to 40 hours with ANC on',
      'Weight: 265g lightweight style',
      'Connectivity: Bluetooth 5.3, aptX Lossless profile'
    ],
    colorOptions: [
      { name: 'Midnight Amber', hex: '#0F172A' },
      { name: 'Frost White', hex: '#F8FAFC' },
      { name: 'Steel Gray', hex: '#94A3B8' }
    ]
  },
  {
    id: 'noire-tote',
    name: 'Noire Executive Tote',
    sku: 'TOTE-NOIRE-01',
    price: 1890.00,
    rating: 4.7,
    reviewsCount: 143,
    category: 'Leather Goods',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQQ67g24t2QjihRc9_b_5HAwZ9lIeboKHTQTnvyAKq2TsynUBF90JY9tqwF75Jr9V1MGCamPDLuJiAkAsDV7GDtRzKp76_9kRW8FNPn7de0e3uTi6m0dxzZpy6B3cWU-3b9NRKXWPe-rtliMJT8jBzqa_0M3gclLc2PdUFDiHUM7mQrH21or_oWJDNNMor0lDDBLSICBMtD-MUFtK5oY1ug16ee0J8LxisVeKfT0zkng7bhFln_w_2UveI3zaGogXIk61HO6g5_Dw',
    description: 'A premium black leather structured tote bag designed for the modern lifestyle. Features refined gold hardware accents that highlight its elegant, high-contrast details and multiple intuitive inner pockets.',
    specifications: [
      'Material: 100% Full Grain Florentine Leather',
      'Hardware: Polished 18K Gold Plated Brass',
      'Dimensions: 38cm x 28cm x 15cm',
      'Interior: Lined with soft microsuede lining'
    ],
    colorOptions: [
      { name: 'Classic Black', hex: '#000000' },
      { name: 'Deep Espresso', hex: '#2d1a10' }
    ]
  },
  {
    id: 'aura-earbuds',
    name: 'Aura ANC Bud Accents',
    sku: 'BUD-AUR-ANC',
    price: 450.00,
    rating: 4.8,
    reviewsCount: 187,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHuX3Dzfbk5Cwal4mGu4_G7buCVbzz_-FjLq0mF416Mm9-5nMJ3l076QR8ICPpN5VnRztu4GgA1zTl420b8Y0LZxoORHubQVUnxwwOd5jpqKGDIF96BpQ4JIJ6Lazx2Wcpy5GvlxOcr-QH4Exvfj8IQjqtpQRvB5CdFKr6yTVANtDN012rZe9DCXD7UWVfPmYXDJfZ1NnQseGk1gC-f_Q5xpv1gkcPACANjFKd1lAjXGqSs-IgfJSjpKdpNxoXup951RNb-5oa3ME',
    description: 'A pair of sleek, high-end true wireless earbuds in a matte black charging case with a thin strip of illuminated gold LED along its edge. Pristine audiophile sound packed into micro form-factor.',
    specifications: [
      'Sound: 11mm coaxial dual-driver setup',
      'ANC: 48dB Active Distraction Shield',
      'Waterproof: IPX7 moisture certified',
      'Total Playtime: 32 hours with compact charging case'
    ],
    isLimited: true,
    colorOptions: [
      { name: 'Jet Graphite', hex: '#111827' },
      { name: 'Gilded Trim', hex: '#D97706' }
    ]
  },
  {
    id: 'eclipse-band',
    name: 'Eclipse Gold Band',
    sku: 'RING-ECL-GOLD',
    price: 2100.00,
    rating: 5.0,
    reviewsCount: 65,
    category: 'Fine Jewelry',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWeR8DzJzFCE0DxKIRCT5zeQlZKSABbXqd1brSHkssR1ZfATWcqRYkUQ6kLeZzOTcT4rrGzMDeengP11KHPy2fpdEeA9wXAO1uUyriJ-Iyt4el2ulFsUeqK1uXDoq5hpW023GmiWuYBXNun9DmigXSQ77DEqnFGU_Cg8x6Q8OMZHc4B5lUHQNdO0JJasrJpQFKVS5gQW1H5YfOsR9XrypGtVCjyD9wJaSI6eVF6hJORy39nM2T4PmLrYNFa6UdSIL7F6NlZPm1yQQ',
    description: 'An exquisite minimalist gold ring featuring a futuristic geometric cut. High contrast, sharp reflective facets are spotlight-refined over dark slate stone base details, establishing pure sculptural prestige.',
    specifications: [
      'Metal: Solid 14K Yellow Gold',
      'Band width: 4.5mm faceted structure',
      'Weight: Approx 6.2g based on size',
      'Finish: High-polish architectural mirror'
    ],
    colorOptions: [
      { name: '14k Yellow Gold', hex: '#F59E0B' },
      { name: '18k rose gold', hex: '#FDA4AF' }
    ]
  },
  {
    id: 'chronos-apex',
    name: 'Chronos Apex Smartwatch',
    sku: 'WTCH-CHRN-APX',
    price: 1299.00,
    rating: 4.9,
    reviewsCount: 310,
    category: 'Timepieces',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzmKq4u2n1dSO_bnLKP9kcuiLfVLNbLfPcO88grJeZxGvUVeAUHmXeAvIoadCQ0C14j8__ak2IF-NwC4xTppDbSiYVmcDL5qRaTSPWdZXjy7tdEB_0u09Xjx5A2iplIh4s7gzaVSkYbuNh1znyAzib7280og_k6bhTrR9JTE6yGOsk_WuQii_nY_iy8983MSx01qIVY5u2NAWFnnSy7DxEW4__93CKe3okpcPhr7V6zklQrb-qXDSN2-8YZ_0YucwFOYBXuPX9ZNE',
    description: 'Ultimate tech-forward smartwatch with continuous health trackers and high definition digital watchface. Gilded with an amber glow of true luxury and a lightweight custom composite mesh bracelet.',
    specifications: [
      'Screen: 1.43" Custom MicroLED glowing dial',
      'Battery: Built-to-last 14-day flight runtime',
      'Metrics: Multi-band Heart and Blood O2 telemetry',
      'Casing: Pure carbon-core architecture'
    ],
    colorOptions: [
      { name: 'Midnight Obsidian', hex: '#000000' },
      { name: 'Stealth Blue', hex: '#1E293B' }
    ]
  },
  {
    id: 'chronos-noir',
    name: 'Chronograph Noir Watch',
    sku: 'WTCH-CHRN-NOR',
    price: 450.00,
    rating: 4.8,
    reviewsCount: 204,
    category: 'Timepieces',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIvXV1Mov7xNTzeWTKZ6uS0DvAMQwENjs_LFrYCOReIbbKkAJHPQsANsh7NOH_KzoQkuo6Tx9BwgMr0esUe3uhx9EesKdXwwnXnaF97RrkUlmYSrpYLorVQMxzofqwBjo7eV7bxACqtCeEmtVjbb1oMG10YCF2gFDfZLiQRC6VAX5Lw5iwtkXTZHSptJGZlMpMxPzXnYrFlBKdy9ZofFD0xSZ-6tTErVw7Gxmp5wtqyCT2__czqtCVTEyTYxzkJ8wRjS0Sr-g6le0',
    description: 'Understated noir aesthetic timepiece built with surgical grade steel. High contrast gold numerals and glow hands create a striking night visibility inside a minimalist luxury watch case.',
    specifications: [
      'Movement: Swiss Precision quartz caliber',
      'Crystal: Hardened mineral glass outer shell',
      'Strap: Premium stitched matte calfskin leather',
      'Sizing: Minimalist 40mm body profile'
    ],
    colorOptions: [
      { name: 'Nero Black', hex: '#111827' },
      { name: 'Midnight Blue', hex: '#1E3A8A' }
    ]
  },
  {
    id: 'fsh-coat',
    name: 'Imperial Cashmere Trench',
    sku: 'FSH-COAT-IMPR',
    price: 1150.00,
    rating: 4.9,
    reviewsCount: 42,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600',
    description: 'Wrap yourself in the ultimate tactile luxury. Tailored from single-origin Italian goat cashmere, this double-breasted trench features custom horn buttons, deep amber stitching, and a silk-sateen inner lining that adapts perfectly to the body.',
    specifications: [
      'Material: 100% Single-origin Italian Cashmere',
      'Lining: Signature mulberry silk-sateen',
      'Hardware: Hand-carved organic horn buttons',
      'Fit: Modern structured draping'
    ],
    isNew: true,
    colorOptions: [
      { name: 'Camel Gold', hex: '#C5A059' },
      { name: 'Pure Obsidian', hex: '#0B0F17' }
    ]
  },
  {
    id: 'fsh-gown',
    name: 'Obsidian Silk Evening Vestment',
    sku: 'FSH-GWN-SILK',
    price: 2400.00,
    rating: 5.0,
    reviewsCount: 18,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    description: 'A masterpiece of contemporary draping. Crafted from heavy mulberry silk crepe, with symmetric clean lines, invisible hand-stitched hem, and a structural interior bodice that flatters with absolute architectural poise.',
    specifications: [
      'Material: 100% Heavy Mulberry Silk Crepe',
      'Interior: Integral floating silk bustier',
      'Fastener: Invisible center back Zip closure',
      'Hem: High-end bespoke hand-rolled edges'
    ],
    isLimited: true,
    colorOptions: [
      { name: 'Nox Black', hex: '#0A0A0E' },
      { name: 'Aurelian Glimmer', hex: '#DFBA73' }
    ]
  },
  {
    id: 'sho-loaf',
    name: 'Gilded Velvet Smoking Loafers',
    sku: 'SHO-LOAF-GLD',
    price: 650.00,
    rating: 4.8,
    reviewsCount: 56,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=600',
    description: 'Made exclusively for leisure. These hand-welted evening loafers feature premium midnight velvet with high-contrast golden leaf monogram embroidery, complete with customized memory-foam calfskin inner bases.',
    specifications: [
      'Upper: Double-density imperial velvet fabric',
      'Embroidery: Custom metallic golden leaf threadwork',
      'Sole: Hand-welted full leather sole with rubber insert',
      'Insole: Fully lined soft Italian calfskin'
    ],
    colorOptions: [
      { name: 'Midnight Onyx', hex: '#05070A' },
      { name: 'Royal Crimson', hex: '#5B0E1B' }
    ]
  },
  {
    id: 'sho-boot',
    name: 'Regal Leather Chelsea Boots',
    sku: 'SHO-BOOT-RGL',
    price: 890.00,
    rating: 4.7,
    reviewsCount: 74,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=600',
    description: 'Pristine Italian grain calf leather, barrel-aged and tanned organically with oak barks. Engineered with high-strength triple-elastic side panels and fully hand-stitched Vibram lug soles.',
    specifications: [
      'Outer: Full-grain Tuscan calfskin leather',
      'Welt: Secure 360-degree storm-welted composite',
      'Outsole: Light weight genuine Vibram rubber grip',
      'Heel: Structured stacked leather board (3cm)'
    ],
    isNew: true,
    colorOptions: [
      { name: 'Oak Tan', hex: '#633B18' },
      { name: 'Stealth Matte', hex: '#000000' }
    ]
  },
  {
    id: 'bty-oud',
    name: 'Amber Oud Imperial Extrait',
    sku: 'BTY-OUD-EX',
    price: 380.00,
    rating: 4.9,
    reviewsCount: 120,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600',
    description: 'A deep, hypnotic olfactory experience. Top notes of wild ambergris and fresh damask rose give way to a heavy dark core of rare aged Cambodian agarwood (oud), ending on sweet dry vanilla orchid pods and warm tobacco leaves.',
    specifications: [
      'Concentration: Extrait de Parfum (32% oil yield)',
      'Sillage: Dominant, premium high longevity',
      'Key Notes: Cambodian Oud, Ambergris, Dry Tobacco Leaf',
      'Flacon: Heavy hand-polished glass with solid brass collar'
    ],
    isNew: true,
    colorOptions: [
      { name: 'Amber Glow', hex: '#D97706' }
    ]
  },
  {
    id: 'bty-polish',
    name: 'Activated Charcoal Renewal Polish',
    sku: 'BTY-PLSH-RC',
    price: 95.00,
    rating: 4.6,
    reviewsCount: 38,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=600',
    description: 'Reclaim radiant skin texture. Formulated with ultra-fine activated bamboo charcoal grains, high-concentration organic tea tree essence, and volcanogenic minerals to gently oxygenate and dramatically polish pores.',
    specifications: [
      'Volume: 120ml frosted premium container',
      'Main Actives: Volcanic Fine Quartz, Bamboo Charcoal Dust',
      'Skin Types: Safe for normal, oily, and hybrid textures',
      'Scent: Refreshing herbal eucalyptus peel'
    ],
    colorOptions: [
      { name: 'Charcoal Noir', hex: '#1E293B' }
    ]
  },
  {
    id: 'fsh-scarf',
    name: 'Aurelia Silk Twill Scarf',
    sku: 'FSH-SCRF-ARL',
    price: 420.00,
    rating: 4.7,
    reviewsCount: 29,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600',
    description: 'Intricately patterned hand-rolled silk twill scarf. Features a customized hand-drawn astrological and lunar map theme rendered in deep navy indigo and rich shimmering golden accents.',
    specifications: [
      'Weave: 100% Organic Silk Twill (18mm gauge)',
      'Edges: Hand-stitched rolled couture signature',
      'Dimensions: 90cm x 90cm perfect square',
      'Care: Dry Clean Only recommended'
    ],
    colorOptions: [
      { name: 'Constellation Indigo', hex: '#1E1B4B' },
      { name: 'Elysian Rose', hex: '#F43F5E' }
    ]
  },
  {
    id: 'lth-duffle',
    name: 'Sovereign Calf Leather Duffle',
    sku: 'LTH-DFL-SVRG',
    price: 1450.00,
    rating: 4.9,
    reviewsCount: 88,
    category: 'Leather Goods',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    description: 'Bespoke high-end carryall for weeklong journeys. Crafted of heavy full-grain Tuscan calf leather, featuring dual-comfort handles, full-length double brass zippers, and a dedicated padded capsule for delicate electronic devices.',
    specifications: [
      'Body: Full-Grain Vegetable Tanned Tuscan Cowhide',
      'Hardware: Hand-aged solid brass buckles & feet',
      'Pockets: Integral device slip + wet compartment',
      'Capacity: 45L high-density storage capacity'
    ],
    isLimited: true,
    colorOptions: [
      { name: 'Heritage Tan', hex: '#78350F' },
      { name: 'Obsidian Noir', hex: '#020617' }
    ]
  },
  {
    id: 'jw-chevron',
    name: 'Vanguard Diamond Chevron Band',
    sku: 'JW-RNG-CHV',
    price: 3200.00,
    rating: 5.0,
    reviewsCount: 33,
    category: 'Fine Jewelry',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: 'A beautiful geometric modern dip. Precision set with 0.85 carats of ethically-sourced collections-grade brilliant baguette cut diamonds along a sleek sculpted solid platinum setting.',
    specifications: [
      'Setting: Solid Platinum 950 high polish',
      'Stone Spec: 0.85ct F-G color, VVS1 clarity baguette diamonds',
      'Band profile: 3.2mm structural tapered crown',
      'Style: Modern stacking alignment concept'
    ],
    isNew: true,
    colorOptions: [
      { name: 'Solid Platinum', hex: '#E2E8F0' },
      { name: '18k Yellow Gold', hex: '#EAB308' }
    ]
  },
  {
    id: 'bty-lip',
    name: 'Prestige Velvet Crimson Pigment',
    sku: 'BTY-LIP-PRST',
    price: 75.00,
    rating: 4.8,
    reviewsCount: 92,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=600',
    description: 'Define your expression. A luxurious, long-wearing velvet liquid lip pigment infused with intensive moisture-locking factors, delivering an unforgettable rich crimson hue that stays seamlessly in place.',
    specifications: [
      'Finish: Velvet matte suede texture',
      'Longevity: Up to 12 hours featherproof endurance',
      'Active Ingredients: Hydrating jojoba oil & Vitamin E',
      'Ethical: Cruelty-free certified vegan formula'
    ],
    colorOptions: [
      { name: 'Crimson Noire', hex: '#881337' },
      { name: 'Rose Nude', hex: '#BE185D' }
    ]
  }
];

export const bundleOffers = [
  {
    id: 'aura-stand',
    name: 'Aura Charging Stand',
    type: 'Bundle Offer',
    price: 120.00,
    description: 'Precision machined aluminum stand with integrated wireless charging base.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBfHA1fzi8-IiUhRk-Y--E71dZGVKoRkdbKZZXYFm0VUcwcf21yjqasl1j2VvGSJu2hR4N37Kk3Zq45sXMAsSEyKfRG8cebtWzjjs0M9KUcGcAcD_erkspcNqPJ14hmKbAvvzcHJ0BRqo1zesycyMXxzLObplXqB20KwMPrSxr75Ux-1E4viGGNg7OKaWFBsLG8GabQcn63clB9YZibQ6BPSTxjAuXCvW7zBqNO4nbxS0iM06qZXwrpyA0FgDmnCQHGIJ1NDHbxZ8'
  },
  {
    id: 'leather-earpads',
    name: 'Pro Leather Ear Pads',
    type: 'Accessory',
    price: 45.00,
    description: 'Highlighting touch texture and tailored soft grains for all-day comfort.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm8DP_cUTEdklCl54bGGtcEz0S13_WofR6QfAuA-27OcU9pJVY2pjCu-mVljFJpz-2KEe63hth9F6j3Yzrp2uK4f0BqnWD5pm7CJOzLiqqIWUpw8st6XW0sE3wJbCZN1bnxQ9xtUTsdaVTMyGNpXju6TE7fE9tsKZ4siwaPPxDJ8Loxo1yg8kAB5XOV2iEcI3SCxeeFy-tsJVsgqjR15HTYPfu4OfxZTOY1BZ--zxhcBSwSY0Llqf168R5By4D5bNI5Kbe8D5xONw'
  },
  {
    id: 'audiophile-cable',
    name: 'Audiophile Braided Cable',
    type: 'Accessory',
    price: 80.00,
    description: 'Machined aluminum connection with ultimate high fidelity braided strands.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx-8GCJj7_BCxOyuxmFFXvcr8KDIs0l94DU6F-JeS1zW9WyUZ3wOZ7kjZP6kqt1KW_FYAfClAFelLeLUjqbq2emqWm3EPnAkQYC3u0iI1dpt2vird76_2q9hKDrbrFHf6GJJfec8HOtRZs0kawe42TxBer8E6UTQgi9UdEtxAcmz89a95-4aIfbfqwVfDInREAJmSWxBRJaHa-DE3qESwRmyQ4mres-4k03X6Th4TSXCs1EHIDbF-UU0No4IN5Piwf7F8Q5DJFUUY'
  },
  {
    id: 'armored-case',
    name: 'Armored Travel Case',
    type: 'Accessory',
    price: 65.00,
    description: 'Stealth carbon textures and reinforced hardshell buffer against heavy weather.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrY0CtgkPOSgBpe4yKyuozOy_p6-Ew5HTHsL-zeBEH8QdwVc9_4iGL6qO3iq5Ti_-5L9-4zwkB4YJk-bk2eM6nhxREEerGR5h6zyFupLoPfohgyG-WJD-HW2BImCaToq8Dnu1C-xHssJg1m0iNe6PstjBEmIpM1r9_SsZIDoasrM0Ge280qDXHTeOKqOfzRVeSDt0vE558m0XanPFWvHfF4mq3qJR6uXxBv6k8tXD7ltmzgwVyv4zhl9Ec4o92Vg1CxDiQgN0Dbw'
  }
];
