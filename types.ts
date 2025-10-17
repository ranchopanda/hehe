
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  salePrice?: number;
  imageUrl: string;
}

export interface Category {
  id: number;
  name: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
  avatarUrl: string;
}

export interface ValueProp {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}
