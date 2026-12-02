export const SERVICES = [
  {
    id: 'comprehensive-eye-checkup',
    title: 'Comprehensive Eye Checkup',
    shortDesc:
      'Thorough clinical evaluation covering visual acuity, eye pressure, retinal health, and early detection of ocular conditions.',
    duration: '35–45 mins',
    icon: 'Eye',
    highlights: ['Visual acuity & refraction', 'Glaucoma pressure screening', 'Retinal health check'],
  },
  {
    id: 'vision-testing',
    title: 'Vision Testing',
    shortDesc:
      'Accurate near, intermediate, and distance vision assessments tailored for students, professionals, and senior patients.',
    duration: '20 mins',
    icon: 'ScanEye',
    highlights: ['Distance & reading clarity', 'Color vision screening', 'Depth perception check'],
  },
  {
    id: 'computerized-eye-testing',
    title: 'Computerized Eye Testing',
    shortDesc:
      'High-precision digital autorefractor diagnostics that measure refractive error swiftly with minimal patient discomfort.',
    duration: '15 mins',
    icon: 'MonitorCheck',
    highlights: ['Digital corneal mapping', 'Instant spherical & cylindrical read', 'Zero-guesswork accuracy'],
  },
  {
    id: 'spectacle-prescription',
    title: 'Spectacle Prescription',
    shortDesc:
      'Personalized lens power calibration with expert guidance on anti-glare, blue-cut, progressive, and high-index lenses.',
    duration: '25 mins',
    icon: 'Glasses',
    highlights: ['Single vision & bifocal', 'Digital blue-light filter', 'Custom pupillary alignment'],
  },
  {
    id: 'contact-lens-consultation',
    title: 'Contact Lens Consultation',
    shortDesc:
      'Corneal curvature fitting, trial lens evaluation, and hygiene training for daily, monthly, toric, and multifocal lenses.',
    duration: '30 mins',
    icon: 'CircleDot',
    highlights: ['Trial pair fitting', 'Breathable silicone hydrogel', 'Care & wear coaching'],
  },
  {
    id: 'eye-health-consultation',
    title: 'Eye Health Consultation',
    shortDesc:
      'Dedicated specialist guidance for dry eyes, digital eye strain, allergies, pediatric vision care, and preventive eye wellness.',
    duration: '30 mins',
    icon: 'Stethoscope',
    highlights: ['Dry-eye relief plans', 'Digital strain management', 'Preventive follow-up care'],
  },
];

export const PRODUCT_CATEGORIES = [
  'All',
  "Men's Eyeglasses",
  "Women's Eyeglasses",
  "Kids' Eyeglasses",
  'Sunglasses',
  'Premium Frames',
  'Contact Lenses',
];

export const PRODUCTS = [
  {
    id: 'prod-mens-01',
    name: 'Aurelius Titanium Rectangular',
    category: "Men's Eyeglasses",
    price: 2499,
    originalPrice: 3199,
    badge: 'Bestseller',
    image: '/images/prod-mens.jpg',
    shortDesc: 'Featherlight brushed titanium rectangular frame engineered for all-day office comfort.',
    description:
      'Crafted from corrosion-resistant beta-titanium in a refined navy finish, the Aurelius frame offers balanced weight distribution, flexible spring hinges, and compatibility with high-index prescription lenses.',
    colors: ['Midnight Navy', 'Matte Slate', 'Gunmetal'],
    specs: {
      Material: 'Beta-Titanium',
      Shape: 'Classic Rectangular',
      Weight: '14g Ultra-Light',
      LensFit: 'Single Vision / Progressive / Blue-Cut',
      Warranty: '1 Year Frame & Hinge Warranty',
    },
  },
  {
    id: 'prod-womens-02',
    name: 'Celeste Classic Sculpted Frame',
    category: "Women's Eyeglasses",
    price: 2899,
    originalPrice: 3599,
    badge: 'New Arrival',
    image: '/images/prod-womens.jpg',
    shortDesc: 'Graceful contoured obsidian acetate frame with polished silver temple rivets.',
    description:
      'Designed to complement natural facial contours, Celeste pairs hand-polished lightweight acetate rims with balanced sculpted nose bridges for effortless elegance from clinic appointments to evening outings.',
    colors: ['Obsidian Black', 'Tortoise Amber', 'Pearl Navy'],
    specs: {
      Material: 'Hand-Polished Italian Acetate',
      Shape: 'Contoured Butterfly',
      Weight: '16g',
      LensFit: 'Single Vision / Anti-Glare / Photochromic',
      Warranty: '1 Year Frame & Coating Warranty',
    },
  },
  {
    id: 'prod-kids-03',
    name: 'JuniorFlex Active Round',
    category: "Kids' Eyeglasses",
    price: 1699,
    originalPrice: 2199,
    badge: 'Kid-Safe',
    image: '/images/prod-kids.jpg',
    shortDesc: 'Bendable TR-90 memory polymer frame built for active school days and playtime.',
    description:
      'Specifically proportioned for growing faces, JuniorFlex features hypoallergenic silicone nose bridges, impact-ready hinges, and bright navy-teal styling children love wearing.',
    colors: ['Ocean Blue & Teal', 'Royal Cobalt', 'Sky Mint'],
    specs: {
      Material: 'Flexible TR-90 Polymer',
      Shape: 'Comfort Round',
      Weight: '11g Featherlight',
      LensFit: 'Impact-Resistant Polycarbonate',
      Warranty: '1 Year Kid-Proof Replacement Cover',
    },
  },
  {
    id: 'prod-sun-04',
    name: 'Solis Polarized Aviator',
    category: 'Sunglasses',
    price: 3299,
    originalPrice: 3999,
    badge: 'UV400 Polarized',
    image: '/images/prod-sunglasses.jpg',
    shortDesc: 'Glare-blocking polarized gradient lenses with crisp UV400 outdoor protection.',
    description:
      'Built for bright Indian highways and sunny afternoons, Solis eliminates harsh road and water reflections while keeping colors true. Available with or without custom prescription sun tinting.',
    colors: ['Slate Teal / Gold', 'Deep Charcoal', 'Marine Blue'],
    specs: {
      Material: 'Stainless Steel & TAC Polarized Lens',
      Protection: '100% UVA / UVB (UV400)',
      Weight: '19g',
      LensFit: 'Plano or Custom Prescription Sun',
      Warranty: '1 Year Optical & Coating Warranty',
    },
  },
  {
    id: 'prod-premium-05',
    name: 'Sovereign Rimless Minimal',
    category: 'Premium Frames',
    price: 5499,
    originalPrice: 6499,
    badge: 'Signature',
    image: '/images/prod-premium.jpg',
    shortDesc: 'Precision-milled Japanese titanium rimless eyewear for barely-there sophistication.',
    description:
      'Our flagship optical frame combines hand-finished gold titanium temples with precision drill-mount lens engineering, giving executives and discerning wearers unobstructed peripheral clarity.',
    colors: ['Brushed Gold', 'Platinum Silver', 'Deep Navy Titanium'],
    specs: {
      Material: 'Pure Japanese Titanium',
      Shape: 'Custom Rimless',
      Weight: '9g Ultralight',
      LensFit: 'High-Index 1.67 / 1.74 Aspheric',
      Warranty: '2 Years Premium Care Warranty',
    },
  },
  {
    id: 'prod-contact-06',
    name: 'AquaSight Breathable Contacts',
    category: 'Contact Lenses',
    price: 1299,
    originalPrice: 1599,
    badge: 'Doctor Recommended',
    image: '/images/prod-contacts.jpg',
    shortDesc: 'High-oxygen silicone hydrogel lenses delivering 16-hour moisture and crisp clarity.',
    description:
      'Formulated with AquaLock hydration technology to prevent dry-eye fatigue during long screen hours. Includes complimentary optometrist power verification and sterile travel case.',
    colors: ['Crystal Clear', 'Soft Hazel Tint', 'Ocean Blue Tint'],
    specs: {
      Material: 'Silicone Hydrogel (58% Water)',
      WearCycle: 'Monthly Disposable (Box of 6)',
      OxygenFlow: 'High Dk/t Breathability',
      PowerRange: '-0.50D to -10.00D & Toric',
      Warranty: 'Sealed Sterile Clinical Batch',
    },
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Quality Eye Care',
    description:
      'Every consultation is led by experienced optometrists dedicated to accurate diagnoses and long-term visual wellness.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Modern Equipment',
    description:
      'Digital autorefractors, slit-lamp biomicroscopy, and precision lensometers deliver reliable clinical measurements.',
    icon: 'Cpu',
  },
  {
    title: 'Quality Eyewear',
    description:
      'Curated durable frames and certified anti-reflective, UV-blocking, and blue-light optical lenses for every budget.',
    icon: 'Award',
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Transparent pricing, honest prescription advice, and free lifetime frame adjustments keep our patients smiling.',
    icon: 'Smile',
  },
  {
    title: 'Friendly Support',
    description:
      'Warm, unhurried guidance from checkup to frame styling, ensuring your glasses feel effortless from day one.',
    icon: 'HeartHandshake',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Slit-Lamp Clinical Suite',
    category: 'Equipment',
    caption: 'High-magnification slit-lamp biomicroscopy for thorough anterior eye health evaluation.',
    image: '/images/gallery-exam.jpg',
  },
  {
    id: 'gal-2',
    title: 'Optical Boutique Wall',
    category: 'Optical Store',
    caption: 'Over 500 curated everyday, kids, and designer eyewear frames neatly displayed.',
    image: '/images/gallery-store.jpg',
  },
  {
    id: 'gal-3',
    title: 'Precision Phoropter Diagnostics',
    category: 'Equipment',
    caption: 'Calibrated optical phoropter unit for accurate spectacle prescription measurement.',
    image: '/images/gallery-fitting.jpg',
  },
  {
    id: 'gal-4',
    title: 'Curated Eyewear Showcase',
    category: 'Eyewear',
    caption: 'Handcrafted acetate and brushed-gold frames ready for in-store trial.',
    image: '/images/gallery-frames.png',
  },
  {
    id: 'gal-5',
    title: 'Clinical Examination Room',
    category: 'Clinic Care',
    caption: 'Calm, hygienic clinical environment equipped for comprehensive eye checkups.',
    image: '/images/hero-eyecare.jpg',
  },
  {
    id: 'gal-6',
    title: 'Raushani Reception & Lounge',
    category: 'Optical Store',
    caption: 'Welcoming reception lounge designed for comfortable family visits.',
    image: '/images/about-clinic.jpg',
  },
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Ananya Verma',
    role: 'Software Engineer',
    service: 'Computerized Eye Testing & Blue-Cut Frames',
    rating: 5,
    quote:
      'The computerized checkup was quick and remarkably thorough. My new blue-light titanium glasses completely relieved my late-evening screen headaches.',
  },
  {
    id: 'test-2',
    name: 'Rajesh Kulkarni',
    role: 'School Principal',
    service: 'Comprehensive Eye Checkup',
    rating: 5,
    quote:
      'Clean clinic, modern equipment, and zero pushy sales tactics. The optometrist explained my progressive lens prescription with patience and clarity.',
  },
  {
    id: 'test-3',
    name: 'Meera Nair',
    role: 'Parent',
    service: "Kids' Eyeglasses & Vision Testing",
    rating: 5,
    quote:
      'My 8-year-old was nervous about getting glasses, but the team made him feel right at home. The flexible JuniorFlex frame fits him securely at school.',
  },
];

export const CONTACT_INFO = {
  businessName: 'Raushani Eyecare',
  tagline: 'See Clearly • Live Better',
  address: 'Shop 14, Ground Floor, Sapphire Plaza, Main Market Road, Sector 18, New Delhi – 110001',
  phone: '+91 98765 43210',
  secondaryPhone: '+91 11 4567 8910',
  email: 'care@raushanieyecare.com',
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:30 PM' },
    { day: 'Sunday', time: '11:00 AM – 5:00 PM' },
  ],
};
