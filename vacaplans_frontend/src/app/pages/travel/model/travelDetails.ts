// models/travel-details.model.ts
export interface TravelDetails {
  id: number; // identifiant du voyage
  inclus: string[]; // inclus dans le prix
  nonInclus: string[]; // non inclus
  excursions: Excursion[]; // excursions avec prix
  volPlan: FlightPlan[]; // plan du vol
  notes: string[]; // notes importantes
}


export interface Excursion {
  name: string;   // ex: "Bursa telesiege"
  price: number;  // ex: 120
  currency: string; // ex: "DT"
}

export interface FlightPlan {
  fromCity: string;  // ex: "TUN"
  toCity: string;    // ex: "IST"
  departure: string; // ex: "11:45"
  arrival: string;   // ex: "16:35"
}
