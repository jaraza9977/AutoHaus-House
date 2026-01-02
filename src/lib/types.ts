export interface Furniture {
  id: string;
  name: string;
  price: number;
  category: string;
  material: string;
  color: string;
  imageId: string;
  galleryIds: string[];
  description: string;
  specs: { name: string; value: string }[];
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  condition: 'New' | 'Used';
  imageId: string;
  galleryIds: string[];
  description: string;
  specs: { name: string; value: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  avatarId: string;
}

export interface Category {
  id: string;
  name:string;
  imageId: string;
  href: string;
}
