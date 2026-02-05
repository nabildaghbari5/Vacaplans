export interface Hotel {
  id: number;
  name: string;
  rating: number;
  reviews: number;
  location: string;
  description: string;
  images: string[];
  amenities: {
    name: string;
    icon: string;
  }[];
  nights: string;
  dates: string;
  price: number;
  total: number;
  isFavorite: boolean;
  currentImageIndex: number;
}
