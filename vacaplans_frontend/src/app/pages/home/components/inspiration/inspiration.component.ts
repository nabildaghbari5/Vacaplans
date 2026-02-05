import { Component, OnInit } from "@angular/core"
import { Travel } from "src/app/pages/travel/model/travel";
import { TravelService } from "src/app/pages/travel/service/travel.service";

interface Category {
  name: string
  component: string
}

@Component({
  selector: "app-inspiration",
  templateUrl: "./inspiration.component.html",
  styleUrls: ["./inspiration.component.scss"],
})
export class InspirationComponent implements OnInit {
  favoritesTravel: any[] = [];
  activeTabId = 'voyage';
  categories: Category[] = [
    { name: "Idées de voyage", component: "voyage" },
    { name: "Aventure en plein air", component: "aventure" },
    { name: "Manger et boire", component: "food" },
    { name: "Bien-être", component: "wellness" },
  ];
  constructor(private travelService: TravelService) { }
  ngOnInit(): void {
   this.findFavoritesTravel();
  }

  findFavoritesTravel() {
    this.travelService.findFavoritesTravel().subscribe({
      next: (favoritesTravel) => {
         this.favoritesTravel=favoritesTravel.map((travel)=>{
           return{
            ...travel,
            pictureCoverUrl:travel.pictureCover? this.decodeBase64(travel.pictureCover):null
           }
         });
      },
      error:(err)=>{
        console.log("Error du chargement du liste de travel favorie");
      }
    })
  }

   decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

  setActiveCategory(index: number): void {
    this.categories = this.categories.map((cat, i) => ({
      ...cat,
      active: i === index,
    }))
  }






}
