export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: 'haircut-women',
    name: 'Women Haircuts',
    category: 'Haircut',
    description: 'Professional precision cutting with or without styling.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'haircut-men',
    name: 'Men Haircuts',
    category: 'Haircut',
    description: 'Modern and classic cuts for a sharp, clean look.',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'haircut-children',
    name: 'Children Haircuts',
    category: 'Haircut',
    description: 'Gentle and fun haircuts for our youngest clients.',
    image: 'https://images.unsplash.com/photo-1519701548185-ee2913074424?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'softening-keratin',
    name: 'Softening / Keratin Treatments',
    category: 'Treatment',
    description: 'Smooth, frizz-free hair with our premium keratin options.',
    image: 'https://images.unsplash.com/photo-1522337660859-02f6ca25027a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'hair-dye',
    name: 'Hair Dye (Matrix & L\'Oréal)',
    category: 'Color',
    description: 'Expert coloring using world-class brands for vibrant results.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'balayage',
    name: 'Balayage / Glazed / Aluminum',
    category: 'Color',
    description: 'Exquisite hand-painted highlights for a natural, sunkissed look.',
    image: 'https://images.unsplash.com/photo-1492162300535-32bd909ccf7a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'extensions',
    name: 'Extensions',
    category: 'Enhancement',
    description: 'Add volume and length with high-quality hair extensions.',
    image: 'https://images.unsplash.com/photo-1620331311520-246422ff83f9?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'hairstyles',
    name: 'Special Hairstyles',
    category: 'Styling',
    description: 'Elegant updos and styling for weddings and special events.',
    image: 'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'texture-relaxants',
    name: 'Texture & Hair Relaxants',
    category: 'Treatment',
    description: 'Professional texture management for all hair types.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Joyce Mujkic',
    review: 'The attention to detail here is unmatched. I left feeling like a new person! Best salon in Atlanta.',
    rating: 5,
  },
  {
    name: 'Alejandra Castillo',
    review: 'Johana is a true artist. My balayage looks incredibly natural and the staff is wonderful.',
    rating: 5,
  },
  {
    name: 'Brayan Marin',
    review: 'Professional service and a great atmosphere. I highly recommend for anyone looking for a premium cut.',
    rating: 5,
  },
];

export const BUSINESS_HOURS = [
  { day: 'Monday', hours: '10am – 7pm' },
  { day: 'Tuesday', hours: '10am – 7pm' },
  { day: 'Wednesday', hours: '10am – 7pm' },
  { day: 'Thursday', hours: '10am – 7pm' },
  { day: 'Friday', hours: '10am – 7pm' },
  { day: 'Saturday', hours: '10am – 7pm' },
  { day: 'Sunday', hours: 'Closed' },
];
