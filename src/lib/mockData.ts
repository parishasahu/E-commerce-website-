export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: string;
  color: string;
  material: string;
  occasion: string;
  gender: string;
  rating: number;
  reviews: number;
  isNewArrival: boolean;
  image: string;
  hoverImage: string;
  gallery: string[];
  description: string;
  materialDetails: string;
  care: string;
  modelInfo: {
    height: string;
    size: string;
    fit: string;
  };
  sizes: string[];
}

const defaultDetails = {
  description: 'Meticulously crafted with a focus on modern silhouettes and premium materials. This piece embodies effortless luxury, designed to transition seamlessly from day to evening with understated elegance.',
  materialDetails: 'Constructed from a premium blend of sustainably sourced materials. The fabric offers a structured yet fluid drape, ensuring both comfort and longevity.',
  care: 'Dry clean only. Iron on low heat. Do not bleach. Store in a cool, dry place away from direct sunlight.',
  modelInfo: {
    height: "5'10\" / 178 cm",
    size: "S / US 4",
    fit: "True to size. Designed for a slightly relaxed fit."
  },
  sizes: ['XS', 'S', 'M', 'L', 'XL']
};

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Structured Wool Coat',
    brand: 'Zara Studio',
    price: 399,
    category: 'Outerwear',
    color: 'Black',
    material: 'Wool',
    occasion: 'Formal',
    gender: 'Women',
    rating: 4.8,
    reviews: 124,
    isNewArrival: true,
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=1200&q=80',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1200&q=80',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=1200&q=80',
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1200&q=80'
    ],
    ...defaultDetails
  },
  {
    id: 'p2',
    name: 'Silk Blend Midi Dress',
    brand: 'COS',
    price: 250,
    originalPrice: 350,
    category: 'Dresses',
    color: 'Beige',
    material: 'Silk',
    occasion: 'Evening',
    gender: 'Women',
    rating: 4.9,
    reviews: 89,
    isNewArrival: false,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&q=80',
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&q=80'
    ],
    ...defaultDetails
  },
  {
    id: 'p3',
    name: 'Cashmere Turtleneck Sweater',
    brand: 'Acne Studios',
    price: 550,
    category: 'Knitwear',
    color: 'Grey',
    material: 'Cashmere',
    occasion: 'Casual',
    gender: 'Unisex',
    rating: 5.0,
    reviews: 210,
    isNewArrival: true,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&q=80',
      'https://images.unsplash.com/photo-1588665046206-8b2b73bc9dfc?w=1200&q=80',
      'https://images.unsplash.com/photo-1582885994829-0d3eb890b05a?w=1200&q=80'
    ],
    ...defaultDetails
  },
  {
    id: 'p4',
    name: 'Leather Crossbody Bag',
    brand: 'Farfetch Essentials',
    price: 890,
    category: 'Accessories',
    color: 'Brown',
    material: 'Leather',
    occasion: 'Everyday',
    gender: 'Women',
    rating: 4.7,
    reviews: 56,
    isNewArrival: false,
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=1200&q=80',
      'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=1200&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80'
    ],
    ...defaultDetails,
    sizes: ['ONE SIZE']
  },
  {
    id: 'p5',
    name: 'Oversized Poplin Shirt',
    brand: 'Zara Studio',
    price: 120,
    category: 'Tops',
    color: 'White',
    material: 'Cotton',
    occasion: 'Work',
    gender: 'Women',
    rating: 4.5,
    reviews: 312,
    isNewArrival: false,
    image: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=1200&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1200&q=80',
      'https://images.unsplash.com/photo-1596455607563-ad6193f76b5c?w=1200&q=80',
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=1200&q=80'
    ],
    ...defaultDetails
  },
  {
    id: 'p6',
    name: 'Pleated Wide-Leg Trousers',
    brand: 'COS',
    price: 180,
    originalPrice: 220,
    category: 'Bottoms',
    color: 'Black',
    material: 'Wool',
    occasion: 'Work',
    gender: 'Women',
    rating: 4.6,
    reviews: 145,
    isNewArrival: true,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1200&q=80',
      'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=1200&q=80',
      'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=1200&q=80',
      'https://images.unsplash.com/photo-1509631179647-0c708bd226c1?w=1200&q=80'
    ],
    ...defaultDetails
  },
  {
    id: 'p7',
    name: 'Chunky Chelsea Boots',
    brand: 'Myntra Luxe',
    price: 320,
    category: 'Shoes',
    color: 'Black',
    material: 'Leather',
    occasion: 'Everyday',
    gender: 'Unisex',
    rating: 4.8,
    reviews: 88,
    isNewArrival: false,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1200&q=80',
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=1200&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&q=80',
      'https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?w=1200&q=80'
    ],
    ...defaultDetails,
    sizes: ['38', '39', '40', '41', '42', '43']
  },
  {
    id: 'p8',
    name: 'Linen Blend Blazer',
    brand: 'Massimo Dutti',
    price: 299,
    category: 'Outerwear',
    color: 'Beige',
    material: 'Linen',
    occasion: 'Work',
    gender: 'Men',
    rating: 4.4,
    reviews: 67,
    isNewArrival: true,
    image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=1200&q=80',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80',
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&q=80'
    ],
    ...defaultDetails
  }
];

export const getTrendingSearches = () => ['Silk Dresses', 'Wool Coats', 'Cashmere', 'Oversized Shirts', 'Leather Bags'];
