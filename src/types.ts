export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: 'Timepieces' | 'Leather Goods' | 'Fine Jewelry' | 'Accessories' | 'Electronics' | 'Fashion' | 'Home' | 'Beauty' | 'Sports' | 'Books';
  image: string;
  description: string;
  specifications: string[];
  isNew?: boolean;
  isLimited?: boolean;
  colorOptions?: { name: string; hex: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  deliveryMethodId: 'standard' | 'express' | 'overnight';
}

export interface PaymentDetails {
  cardNumber: string;
  expiry: string;
  cvv: string;
  nameOnCard: string;
  billingSameAsShipping: boolean;
}
