import { TravelDetails } from "./travelDetails";
import { TravelOption } from "./travelOption";

export interface Travel {
  id:number;
  destination: string;
  location: string; 
  duration: string;
  price: number;
  favorite: boolean;
  pictureCover?: string; // Base64 reçu du backend
  pictureCoverUrl?: string; // Pour l’affichage côté front
  travelOptions: TravelOption[];
  travelDetails:TravelDetails
}