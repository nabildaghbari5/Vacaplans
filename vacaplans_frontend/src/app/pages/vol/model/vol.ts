export interface Vol {
  airlineLogo: string;
  airlineName: string;
  departureTime: string;
  departureCity: string;
  arrivalTime: string;
  arrivalCity: string;
  duration: string;
  price: number;
  features: {
    icon: string;
    count: number;
  }[];
}
