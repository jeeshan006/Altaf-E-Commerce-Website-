export interface Product {
  id: number;
  name: string;
  category: 'men' | 'women' | 'kids';
  type: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  description: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  featured?: boolean;
  rating: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic White Cotton Shirt',
    category: 'men',
    type: 'Shirts',
    price: 599,
    originalPrice: 1199,
    image: 'https://images.pexels.com/photos/2112648/pexels-photo-2112648.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2112648/pexels-photo-2112648.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2896853/pexels-photo-2896853.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Premium cotton shirt with classic fit. Perfect for both casual and formal occasions.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black'],
    inStock: true,
    featured: true,
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Slim Fit Denim Jeans',
    category: 'men',
    type: 'Jeans',
    price: 899,
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Modern slim fit jeans made from premium denim. Comfortable and stylish.',
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
    inStock: true,
    featured: true,
    rating: 4.7,
  },
  {
    id: 3,
    name: 'Casual Crew Neck T-Shirt',
    category: 'men',
    type: 'T-Shirts',
    price: 599,
    originalPrice: 999,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Soft cotton t-shirt perfect for everyday wear. Available in multiple colors.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Gray', 'White', 'Black'],
    inStock: true,
    rating: 4.3,
  },
  {
    id: 4,
    name: 'Elegant Floral Summer Dress',
    category: 'women',
    type: 'Dresses',
    price: 1199,
    image: 'https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Beautiful floral dress perfect for summer days. Lightweight and breathable fabric.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Floral Blue', 'Floral Pink', 'Floral Yellow'],
    inStock: true,
    featured: true,
    rating: 4.8,
  },
  {
    id: 5,
    name: 'High-Waisted Skinny Jeans',
    category: 'women',
    type: 'Jeans',
    price: 699,
    originalPrice: 1099,
    image: 'https://images.pexels.com/photos/1895943/pexels-photo-1895943.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1895943/pexels-photo-1895943.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Flattering high-waisted jeans with stretch for comfort. Perfect fit guaranteed.',
    sizes: ['24', '26', '28', '30', '32'],
    colors: ['Dark Blue', 'Black', 'Light Blue'],
    inStock: true,
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Silk Blend Blouse',
    category: 'women',
    type: 'Tops',
    price: 399,
    image: 'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Luxurious silk blend blouse perfect for work or evening wear.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Blush', 'Navy'],
    inStock: true,
    featured: true,
    rating: 4.5,
  },
  {
    id: 7,
    name: 'Knit Sweater Cardigan',
    category: 'women',
    type: 'Sweaters',
    price: 799,
    image: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Cozy knit cardigan perfect for layering. Soft and warm.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Gray', 'Burgundy'],
    inStock: true,
    rating: 4.4,
  },
  {
    id: 8,
    name: 'Boys Graphic Print T-Shirt',
    category: 'kids',
    type: 'T-Shirts',
    price: 399,
    image: 'https://images.pexels.com/photos/1620788/pexels-photo-1620788.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1620788/pexels-photo-1620788.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Fun graphic t-shirt for boys. Comfortable cotton fabric.',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'],
    colors: ['Blue', 'Red', 'Green'],
    inStock: true,
    featured: true,
    rating: 4.6,
  },
  {
    id: 9,
    name: 'Girls Tutu Dress',
    category: 'kids',
    type: 'Dresses',
    price: 499,
    originalPrice: 999,
    image: 'https://images.pexels.com/photos/1648376/pexels-photo-1648376.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1648376/pexels-photo-1648376.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Adorable tutu dress perfect for special occasions. Soft and comfortable.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    colors: ['Pink', 'Lavender', 'White'],
    inStock: true,
    rating: 4.9,
  },
  {
    id: 10,
    name: 'Kids Denim Jacket',
    category: 'kids',
    type: 'Jackets',
    price: 999,
    image: 'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Classic denim jacket for kids. Durable and stylish.',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    colors: ['Light Blue', 'Dark Blue'],
    inStock: true,
    rating: 4.5,
  },
  {
    id: 11,
    name: 'Leather Jacket',
    category: 'men',
    type: 'Jackets',
    price: 1999.99,
    originalPrice: 2499,
    image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Premium leather jacket with modern styling. A timeless piece.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown'],
    inStock: true,
    featured: true,
    rating: 4.9,
  },
  {
    id: 12,
    name: 'Formal Blazer',
    category: 'men',
    type: 'Blazers',
    price: 1599,
    image: 'https://images.pexels.com/photos/2182981/pexels-photo-2182981.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2182981/pexels-photo-2182981.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Sophisticated blazer perfect for business meetings and formal events.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Charcoal', 'Black'],
    inStock: true,
    rating: 4.7,
  },
  {
    id: 13,
    name: 'Maxi Flowy Dress',
    category: 'women',
    type: 'Dresses',
    price: 999,
    image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Elegant maxi dress with flowy silhouette. Perfect for any occasion.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Red', 'Navy', 'Emerald'],
    inStock: true,
    rating: 4.6,
  },
  {
    id: 14,
    name: 'Athletic Leggings',
    category: 'women',
    type: 'Activewear',
    price: 899,
    originalPrice: 1599.99,
    image: 'https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'High-performance leggings with moisture-wicking fabric. Perfect for workouts.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Charcoal'],
    inStock: true,
    rating: 4.8,
  },
  {
    id: 15,
    name: 'Kids Hoodie',
    category: 'kids',
    type: 'Hoodies',
    price: 799,
    image: 'https://images.pexels.com/photos/1620771/pexels-photo-1620771.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1620771/pexels-photo-1620771.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Comfortable hoodie for kids. Soft fleece interior.',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'],
    colors: ['Gray', 'Navy', 'Black'],
    inStock: true,
    rating: 4.7,
  },
  {
    id: 16,
    name: 'Kids Cargo Shorts',
    category: 'kids',
    type: 'Shorts',
    price: 499,
    image: 'https://images.pexels.com/photos/1620789/pexels-photo-1620789.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1620789/pexels-photo-1620789.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Practical cargo shorts with multiple pockets. Great for active kids.',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    colors: ['Khaki', 'Navy', 'Olive'],
    inStock: true,
    rating: 4.4,
  },
  {
    id: 17,
    name: 'Polo Shirt',
    category: 'men',
    type: 'Shirts',
    price: 699,
    image: 'https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Classic polo shirt with timeless design. Perfect for smart casual wear.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Navy', 'Red', 'Black'],
    inStock: true,
    rating: 4.5,
  },
  {
    id: 18,
    name: 'Casual Chinos',
    category: 'men',
    type: 'Pants',
    price: 1599,
    image: 'https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description: 'Versatile chino pants suitable for any occasion. Comfortable fit.',
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Beige', 'Navy', 'Olive', 'Gray'],
    inStock: true,
    rating: 4.6,
  },
];

export const getProductById = (id: number): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter((product) => product.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.featured);
};
