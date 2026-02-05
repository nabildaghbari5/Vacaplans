import { Component, ViewChild, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Travel } from '../../model/travel';
import { TravelService } from '../../service/travel.service';
import { catchError, filter, map, of, Subject, switchMap, takeUntil } from 'rxjs';
import { Media } from './compenents/model/media';
import { Programs } from './compenents/model/programs';
import { TravelArticle } from './compenents/model/travelArticle';

@Component({
  selector: 'app-travel-detail',
  templateUrl: './travel-detail.component.html',
  styleUrls: ['./travel-detail.component.scss']
})
export class TravelDetailComponent implements OnInit , OnDestroy{
  @ViewChild('presentationSection') presentationSection!: ElementRef;
  @ViewChild('tarifsSection') tarifsSection!: ElementRef;
  @ViewChild('programmeSection') programmeSection!: ElementRef;
  travelId!:number;
  travel!:any;
  media!:Media[];
  mediaUrl!:string;
  program!:Programs[];
  article!:TravelArticle
  private destroy$ = new Subject<void>();
  constructor(
    private route:ActivatedRoute,
    private router:Router,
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
        this.article=travel.article
        this.program=travel.programs
        this.media = travel.medias.map((media:Media)=> media.url ? this.decodeBase64(media.url): null); 
        console.log(this.travel)
      }
    });
  } 

  decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

   ngOnDestroy(): void {
    //Nettoyage mémoire 
     this.destroy$.next();
     this.destroy$.complete
  }

  onReserve(travelId:number){
    this.router.navigate(['travel/checkout' , travelId])
  }
 

  activeSection: string = 'presentation';
  scrollToSection(section: string) {   
    this.activeSection = section;

    const sectionMap: { [key: string]: ElementRef } = {
      presentation: this.presentationSection,
      tarifs: this.tarifsSection,
      programme: this.programmeSection
    };

    const target = sectionMap[section];
    if (target) {
      target.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
