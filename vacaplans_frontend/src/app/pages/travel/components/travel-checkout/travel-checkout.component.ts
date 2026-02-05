import { Travel } from './../../model/travel';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TravelService } from '../../service/travel.service';
import { catchError, filter, map, of, Subject, switchMap, takeUntil } from 'rxjs';
import { Media } from '../travel-detail/compenents/model/media';

@Component({
  selector: 'app-travel-checkout',
  templateUrl: './travel-checkout.component.html',
  styleUrls: ['./travel-checkout.component.scss']
})
export class TravelCheckoutComponent implements OnInit  {
   travelId!:number;
   travel!:Travel;
   media!:Media[];
   private destroy$ = new Subject<void>();
  constructor(
    private route:ActivatedRoute,
    private travelService:TravelService
  ){}

 ngOnInit(): void {
    this.route.paramMap.pipe(
      // Récupérer l'id 
     map(params => Number(params.get('id'))),
     filter(id => !isNaN(id)), //ignore si pas valide 
     //charger directement le travel
      switchMap(id =>{
        this.travelId = id ;
        return this.travelService.findById(id).pipe(
          catchError(err =>{
             console.error('Erreur lors du chargement du voyages ID=${id}', err);
             return of(null);// retourn un observable vide pour éviter un crash
          })
        );
      }),
      takeUntil(this.destroy$)
    ).subscribe(travel=>{
      if(travel){
        this.travel=travel
        this.media = travel.medias.map((media:Media)=> media.url ? this.decodeBase64(media.url): null); 
        console.log(this.travel)
      }
    });
  } 

  decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

  finalizeReservation(total:number){
    console.log('finaliszeer le paiement' , total)
    
  }
}
