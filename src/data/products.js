export const productsData = [
  // --- ULTRASONIC CLEANING ---
  {
    id: 'novatec-v8-cleaning',
    slug: 'novatec-v8-cleaning',
    name: 'V8-Series Multi-Stage Cleaning Line',
    category: 'ultrasonic-cleaning',
    brand: 'Novatec S.r.l',
    image: '/assets/images/novatec.png',
    brief: 'Automated modular systems for high-precision aqueous cleaning applications.',
    features: [
      'Multi-stage ultrasonic processing',
      'Advanced centrifugation drying',
      'Programmable logic control (PLC)',
      'Stainless steel 316L construction',
      'Eco-friendly water filtration system'
    ],
    benefits: [
      'Eliminates microscopic contaminants',
      'Reduces chemical waste by up to 40%',
      'Consistent, repeatable cleaning quality',
      'Compatible with medical & aerospace standards'
    ],
    specifications: [
      { label: 'Oscillation Frequency', value: '25 kHz - 120 kHz' },
      { label: 'Tank Volume', value: '50L - 1000L' },
      { label: 'Control System', value: 'Siemens PLC / HMI' },
      { label: 'Drying Method', value: 'Hot Air / Vacuum / Centrifugal' }
    ]
  },
  {
    id: 'novatec-mt-bench',
    slug: 'novatec-mt-bench',
    name: 'MT-Series Benchtop Ultrasonic Cleaner',
    category: 'ultrasonic-cleaning',
    brand: 'Novatec S.r.l',
    image: '/assets/images/novatec.png',
    brief: 'Compact, powerful ultrasonic tanks designed for laboratory and small component cleaning.',
    features: [
      'Integrated heating system',
      'Digital timer and temperature control',
      'Degassing function for optimized cleaning',
      'Heavy-duty stainless steel build'
    ],
    benefits: [
      'Occupies minimal floor space',
      'Ideal for surgical tools and jewelry',
      'Easy to operate and maintain'
    ],
    specifications: [
      { label: 'Power Input', value: '230V / 50Hz' },
      { label: 'Tank Capacity', value: '3L - 25L' },
      { label: 'Max Temperature', value: '80°C' },
      { label: 'Ultrasonic Power', value: '150W - 600W' }
    ]
  },
  {
    id: 'novatec-modula-xl',
    slug: 'novatec-modula-xl',
    name: 'Modula System XL Industrial Line',
    category: 'ultrasonic-cleaning',
    brand: 'Novatec S.r.l',
    image: '/assets/images/industries_served.png',
    brief: 'Large-scale automated cleaning lines for heavy industrial components and automotive parts.',
    features: [
      'Robotic basket handling system',
      'Multi-frequency ultrasonic tanks',
      'Oil separation and skimming modules',
      'Integrated vacuum drying stage'
    ],
    benefits: [
      'Handles payloads up to 500kg',
      'Fully customizable process flow',
      'Significant reduction in labor costs'
    ],
    specifications: [
      { label: 'Payload Capacity', value: '100kg - 500kg per basket' },
      { label: 'Throughput', value: 'Up to 15 baskets/hour' },
      { label: 'Water Consumption', value: 'Optimized closed-loop' }
    ]
  },

  // --- VACUUM COATING ---
  {
    id: 'huasheng-pvd-coat',
    slug: 'huasheng-pvd-coat',
    name: 'Multi-Arc Ion PVD Coating System',
    category: 'vacuum-coating',
    brand: 'Guangdong Huasheng',
    image: '/assets/images/huasheng.png',
    brief: 'State-of-the-art vacuum coating for decorative and functional hard coatings.',
    features: [
      'High-speed ion source deposition',
      'Automatic gas control system',
      'Twin-frequency pulse bias power supply',
      'Real-time temperature monitoring'
    ],
    benefits: [
      'Superior hardness and wear resistance',
      'Exceptional adhesion to substrates',
      'Brilliant decorative finishes (Gold, Rose Gold, Black)'
    ],
    specifications: [
      { label: 'Chamber size', value: 'Ø1200mm x H1500mm' },
      { label: 'Ultimate Vacuum', value: '5.0 x 10⁻⁴ Pa' },
      { label: 'Coating Materials', value: 'Ti, Cr, Zr, Al, Si' }
    ]
  },
  {
    id: 'huasheng-pecvd-pro',
    slug: 'huasheng-pecvd-pro',
    name: 'PECVD Optical Thin Film Coater',
    category: 'vacuum-coating',
    brand: 'Guangdong Huasheng',
    image: '/assets/images/huasheng.png',
    brief: 'Plasma enhanced chemical vapor deposition system for high-end optical filters and anti-reflective coatings.',
    features: [
      'RF and DC sputtering options',
      'Precise film thickness monitoring',
      'Cryogenic pump vacuum system',
      'Class 10,000 cleanroom compatible'
    ],
    benefits: [
      'Outstanding optical clarity',
      'Environmentally stable coatings',
      'High production yields'
    ],
    specifications: [
      { label: 'Deposition Rate', value: '0.1 - 2.0 nm/s' },
      { label: 'Uniformity', value: '< ±1.5%' },
      { label: 'Gas Channels', value: '8 MFC controlled lines' }
    ]
  },
  {
    id: 'huasheng-dlc-master',
    slug: 'huasheng-dlc-master',
    name: 'DLC-Series Hardness Coating System',
    category: 'vacuum-coating',
    brand: 'Guangdong Huasheng',
    image: '/assets/images/industries_served.png',
    brief: 'Specialized system for Diamond-Like Carbon coatings, providing ultra-low friction and high hardness.',
    features: [
      'Hybrid Arc/Sputtering technology',
      'Advanced pulse bias control',
      'Automated load-lock system',
      'In-situ surface activation'
    ],
    benefits: [
      'Friction coefficient < 0.1',
      'Vickers hardness up to 3000 HV',
      'Excellent biocompatibility'
    ],
    specifications: [
      { label: 'Cycle Time', value: '4 - 8 hours' },
      { label: 'Effective Load Diameter', value: '800mm' },
      { label: 'Max Load Height', value: '1000mm' }
    ]
  },

  // --- VACUUM FURNACES ---
  {
    id: 'bmi-v5-furnace',
    slug: 'bmi-v5-furnace',
    name: 'V5-Series Horizontal Vacuum Furnace',
    category: 'vacuum-furnaces',
    brand: 'Fours Industriels B.M.I.',
    image: '/assets/images/bmi.png',
    brief: 'High-performance vacuum furnace for quenching and tempering cycles.',
    features: [
      'Variable-speed gas quenching system',
      'Uniform heating elements distribution',
      'Advanced data logging for certifications',
      'Double-wall water-cooled design'
    ],
    benefits: [
      'Precision hardening without oxidation',
      'Minimal metallurgical distortion',
      'Fast cooling cycles for higher throughput'
    ],
    specifications: [
      { label: 'Max Temperature', value: '1450°C' },
      { label: 'Cooling Pressure', value: '2 bar to 20 bar' },
      { label: 'Usable Volume', value: '450L x 450L x 600L' }
    ]
  },
  {
    id: 'bmi-b54-series',
    slug: 'bmi-b54-series',
    name: 'B54 Bottom-Loading Vacuum Furnace',
    category: 'vacuum-furnaces',
    brand: 'Fours Industriels B.M.I.',
    image: '/assets/images/bmi.png',
    brief: 'Vertical bottom-loading system designed for large and heavy components requiring vertical quenching.',
    features: [
      'Hydraulic elevator loading system',
      '360-degree gas injection for uniform cooling',
      'Multiple control zones for precision heating',
      'Full SCADA integration'
    ],
    benefits: [
      'Ideal for turbine blades and aerospace shafts',
      'Easy loading of heavy assemblies',
      'Superior temperature uniformity (TUS)'
    ],
    specifications: [
      { label: 'Max Load Weight', value: '2000kg' },
      { label: 'Usable Diameter', value: 'Ø1200mm' },
      { label: 'Usable Height', value: '1800mm' }
    ]
  },
  {
    id: 'bmi-v6-titan',
    slug: 'bmi-v6-titan',
    name: 'V6-Titan Heavy Duty Furnace',
    category: 'vacuum-furnaces',
    brand: 'Fours Industriels B.M.I.',
    image: '/assets/images/bmi.png',
    brief: 'Extra-large horizontal furnace for massive production batches and large die-casting molds.',
    features: [
      'Reinforced graphite heating chamber',
      'High-velocity 40-bar gas quenching',
      'Dual-vacuum pumping system',
      'Predictive maintenance alerts'
    ],
    benefits: [
      'Extreme throughput for high-volume factories',
      'Capable of processing large engine components',
      'Exceptional thermal stability'
    ],
    specifications: [
      { label: 'Usable Length', value: '2500mm' },
      { label: 'Quenching Power', value: '500 kW FAN' },
      { label: 'Ultimate Vacuum', value: '10⁻⁵ mbar' }
    ]
  },

  // --- SURFACE TREATMENT ---
  {
    id: 'novatec-surface-prep',
    slug: 'novatec-surface-prep',
    name: 'Modular Surface Pre-treatment Unit',
    category: 'surface-treatment',
    brand: 'Novatec S.r.l',
    image: '/assets/images/novatec.png',
    brief: 'Specialized pre-treatment modular units for PVD and coating prep.',
    features: [
      'Precision spray impingement',
      'Chemical activation station',
      'Automatic dosing control',
      'Closed-loop water recycling'
    ],
    benefits: [
      'Ensures perfect coating adhesion',
      'Standardized surface quality',
      'Reduced process cycle time'
    ],
    specifications: [
      { label: 'Process type', value: 'Aqueous immersion / Spray' },
      { label: 'Materials handled', value: 'Steel, Aluminum, Glass, Ceramic' }
    ]
  },
  {
    id: 'novatec-phos-line',
    slug: 'novatec-phos-line',
    name: 'Automatic Phosphating Line',
    category: 'surface-treatment',
    brand: 'Novatec S.r.l',
    image: '/assets/images/industries_served.png',
    brief: 'Turnkey automated lines for Zinc and Manganese phosphating of fastener and automotive parts.',
    features: [
      'PLC-controlled dip cycles',
      'Automatic titration and chemical dosing',
      'High-efficiency heat exchangers',
      'Integrated effluent treatment'
    ],
    benefits: [
      'Superior corrosion protection',
      'Uniform coating thickness',
      'Environmentally compliant operations'
    ],
    specifications: [
      { label: 'Heating Method', value: 'Electric / Gas / Steam' },
      { label: 'Tank Construction', value: 'Reinforced Polypropylene / SS' },
      { label: 'Production capacity', value: '2 - 5 tons/day' }
    ]
  },
  {
    id: 'novatec-spray-tunnel',
    slug: 'novatec-spray-tunnel',
    name: 'Continuous Tunnel Spray Station',
    category: 'surface-treatment',
    brand: 'Novatec S.r.l',
    image: '/assets/images/novatec.png',
    brief: 'In-line continuous spray cleaning and treatment tunnel for conveyor-based production.',
    features: [
      'Adjustable nozzle arrays',
      'Vapor extraction system',
      'Stainless steel belt conveyor',
      'Multi-stage filtration'
    ],
    benefits: [
      'Seamless integration with production lines',
      'High-speed throughput',
      'Constant process parameters'
    ],
    specifications: [
      { label: 'Belt Width', value: '600mm - 1200mm' },
      { label: 'Speed Range', value: '0.5 - 5 m/min' },
      { label: 'Spray Pressure', value: '2 - 5 bar' }
    ]
  },

  // --- HEAT TREATMENT ---
  {
    id: 'bmi-precision-tempering',
    slug: 'bmi-precision-tempering',
    name: 'Precision Vacuum Tempering Unit',
    category: 'heat-treatment',
    brand: 'Fours Industriels B.M.I.',
    image: '/assets/images/heat_treatment.png',
    brief: 'Dedicated vacuum furnace for high-precision tempering and stress relieving under controlled atmosphere.',
    features: [
      'High-precision gas convection heating',
      'Oxygen-free vacuum atmosphere',
      'Rapid cooling with neutral gas',
      'Digital process recording'
    ],
    benefits: [
      'Eliminates surface discoloration',
      'Precise hardness control',
      'Repeatable metallurgical results'
    ],
    specifications: [
      { label: 'Temperature Range', value: '150°C - 750°C' },
      { label: 'Temp Uniformity', value: '< ±3°C' },
      { label: 'Atmosphere', value: 'Nitrogen / Argon / Vacuum' }
    ]
  },
  {
    id: 'bmi-nitro-line',
    slug: 'bmi-nitro-line',
    name: 'Low Pressure Nitriding Line',
    category: 'heat-treatment',
    brand: 'Fours Industriels B.M.I.',
    image: '/assets/images/heat_treatment.png',
    brief: 'Advanced thermochemical treatment system for nitriding and nitrocarburizing at low pressure (VLOG).',
    features: [
      'Precision ammonia crack monitoring',
      'Homogeneous gas distribution',
      'Automated layer thickness control',
      'Clean process with minimal environmental impact'
    ],
    benefits: [
      'Significant increase in fatigue strength',
      'Excellent wear and seizure resistance',
      'Minimal dimensional change'
    ],
    specifications: [
      { label: 'Process Pressure', value: '10 - 200 mbar' },
      { label: 'Effective Height', value: '1200mm' },
      { label: 'Effective Diameter', value: 'Ø900mm' }
    ]
  },
  {
    id: 'bmi-brazing-center',
    slug: 'bmi-brazing-center',
    name: 'High Vacuum Brazing Center',
    category: 'heat-treatment',
    brand: 'Fours Industriels B.M.I.',
    image: '/assets/images/heat_treatment.png',
    brief: 'Ultra-high vacuum system designed for brazing of heat exchangers and medical assemblies.',
    features: [
      'Diffusion pump for high vacuum levels',
      'Graphite or Metallic heating elements',
      'Specific cycles for various filler metals',
      'Nadcap compliant data management'
    ],
    benefits: [
      'Flux-free clean brazing',
      'High-strength joint integrity',
      'No oxidation or cleaning required post-process'
    ],
    specifications: [
      { label: 'Ultimate Vacuum', value: '10⁻⁶ mbar' },
      { label: 'Max Load Size', value: '600x600x900 mm' },
      { label: 'Cooling Method', value: 'Circulated Cooling Gas' }
    ]
  }
];

export const getProductBySlug = (slug) => productsData.find(p => p.slug === slug);
export const getProductsByCategory = (cat) => productsData.filter(p => p.category === cat);
export const getAllCategories = () => [
  { id: 'ultrasonic-cleaning', title: 'Ultrasonic Cleaning Systems', count: getProductsByCategory('ultrasonic-cleaning').length, image: '/assets/images/novatec.png' },
  { id: 'surface-treatment', title: 'Surface Treatment Systems', count: getProductsByCategory('surface-treatment').length, image: '/assets/images/industries_served.png' },
  { id: 'vacuum-coating', title: 'Vacuum Coating (PVD/PECVD/DLC)', count: getProductsByCategory('vacuum-coating').length, image: '/assets/images/huasheng.png' },
  { id: 'vacuum-furnaces', title: 'Vacuum Furnaces', count: getProductsByCategory('vacuum-furnaces').length, image: '/assets/images/bmi.png' },
  { id: 'heat-treatment', title: 'Heat Treatment Systems', count: getProductsByCategory('heat-treatment').length, image: '/assets/images/heat_treatment.png' }
];
