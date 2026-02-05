import { TravelSectionService } from './../../service/travelInfoSection/travel-section.service';
import { Component, OnInit } from '@angular/core';
import { TravelInfo, TravelInfoSection } from '../../model/travel-info/travelInfo';



@Component({
  selector: 'app-travel-info',
  templateUrl: './travel-info.component.html',
  styleUrls: ['./travel-info.component.scss']
})
export class TravelInfoComponent implements OnInit {
  
  travelInfoSection!:TravelInfoSection;
  travelInfoCard!:TravelInfo[];
  ngOnInit(): void {
    this.findSection();
    this.findAllCard();
  }

  constructor(private travelSectionService:TravelSectionService ){}

  findSection(){
    this.travelSectionService.findSection().subscribe({
      next:(data)=>{
        this.travelInfoSection=data;
      }
    })
  }

  findAllCard(){
    this.travelSectionService.findAllTravelInfoCard().subscribe({
      next:(data)=>{
        this.travelInfoCard = this.mapTravelCardWithImages(data);

      },
      error:(err)=>{
          console.error('Erreur lors du chargement des card', err);
      }
    })
  }

  mapTravelCardWithImages(cardList: TravelInfo[]):Array<TravelInfo> {
     return cardList.map(card => ({
        ...card,
        iconUrl:this.decodeBase64(card.icon)
     }))
}

private decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }


}