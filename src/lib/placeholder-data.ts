import type { Furniture, Car, Testimonial, Category } from './types';

export const furnitureData: Furniture[] = [
  {
    id: '1',
    name: 'Nordic Comfort Sofa',
    price: 1299.99,
    category: 'Sofas',
    material: 'Fabric',
    color: 'Light Gray',
    imageId: 'f1-main',
    galleryIds: ['f1-g1', 'f1-g2', 'f1-g3'],
    description: 'A perfect blend of comfort and minimalist design, this sofa is the centerpiece your living room needs.',
    specs: [
      { name: 'Width', value: '220 cm' },
      { name: 'Depth', value: '95 cm' },
      { name: 'Height', value: '80 cm' },
      { name: 'Material', value: 'High-density foam, polyester fabric' },
    ],
  },
  {
    id: '2',
    name: 'Minimalist Oak Table',
    price: 799.00,
    category: 'Tables',
    material: 'Wood',
    color: 'Natural Oak',
    imageId: 'f2-main',
    galleryIds: [],
    description: 'Crafted from solid oak, this dining table combines durability with timeless style.',
    specs: [
        { name: 'Seats', value: '6-8 people' },
        { name: 'Material', value: 'Solid Oak, Matte Varnish' },
    ],
  },
  {
    id: '3',
    name: 'Velvet Accent Chair',
    price: 450.00,
    category: 'Chairs',
    material: 'Velvet',
    color: 'Royal Blue',
    imageId: 'f3-main',
    galleryIds: [],
    description: 'A statement piece that adds a pop of color and luxury to any room.',
    specs: [],
  }
];

export const carData: Car[] = [
  {
    id: 'c1',
    name: 'Aura Electric Sedan',
    brand: 'Aura',
    model: 'E-Class',
    year: 2024,
    price: 75000,
    condition: 'New',
    imageId: 'c1-main',
    galleryIds: ['c1-g1', 'c1-g2', 'c1-g3'],
    description: 'Experience the future of driving. The Aura E-Class offers unparalleled performance, range, and luxury.',
    specs: [
      { name: 'Range', value: '400 miles' },
      { name: '0-60 mph', value: '3.1 seconds' },
      { name: 'Top Speed', value: '160 mph' },
      { name: 'Drivetrain', value: 'All-Wheel Drive' },
    ],
  },
   {
    id: 'c2',
    name: 'Nomad SUV',
    brand: 'Nomad',
    model: 'X-Plorer',
    year: 2023,
    price: 48000,
    condition: 'Used',
    imageId: 'c2-main',
    galleryIds: [],
    description: 'The perfect companion for your adventures. Capable, comfortable, and reliable.',
    specs: [
        { name: 'Engine', value: '2.5L Turbo' },
        { name: 'Mileage', value: '15,000 miles' },
    ],
  },
  {
    id: 'c3',
    name: 'Retro Rider',
    brand: 'Vintage Motors',
    model: 'Cruiser',
    year: 1968,
    price: 92000,
    condition: 'Used',
    imageId: 'c3-main',
    galleryIds: [],
    description: 'A beautifully restored classic that turns heads wherever it goes. A true collector\'s item.',
    specs: [
        { name: 'Engine', value: 'V8' },
        { name: 'Transmission', value: 'Manual' },
    ],
  }
];


export const featuredCategories: Category[] = [
    {
        id: 'cat-1',
        name: 'Living Room',
        imageId: 'cat-living',
        href: '/furniture?category=Living+Room',
    },
    {
        id: 'cat-2',
        name: 'Electric Vehicles',
        imageId: 'cat-ev',
        href: '/cars?condition=New',
    },
    {
        id: 'cat-3',
        name: 'Dining Sets',
        imageId: 'cat-dining',
        href: '/furniture?category=Dining',
    },
    {
        id: 'cat-4',
        name: 'Classic Cars',
        imageId: 'cat-classic',
        href: '/cars?condition=Used',
    },
];

export const testimonialsData: Testimonial[] = [
    {
        id: 't1',
        name: 'Sarah L.',
        location: 'New York, NY',
        comment: "The quality of the furniture is outstanding. The entire process from browsing to delivery was seamless. Highly recommend!",
        avatarId: 'avatar1',
    },
    {
        id: 't2',
        name: 'Mike R.',
        location: 'Los Angeles, CA',
        comment: "Found my dream car here. The website is beautiful and easy to navigate. It feels as premium as the cars they sell.",
        avatarId: 'avatar2',
    }
];
