import { Travel } from './../../model/travel';
import { Component, EventEmitter, OnInit } from '@angular/core';
import { TravelService } from '../../service/travel.service';
import { initPage, Page } from 'src/app/shared/model/page/page';
import { Router } from '@angular/router';

@Component({
  selector: 'app-travel-list',
  templateUrl: './travel-list.component.html',
  styleUrls: ['./travel-list.component.scss']
})
export class TravelListComponent implements OnInit {

  viewMode: "list" | "grid" = "list"
  pageNumber = 0
  pageSize = 6
  onPaginationChange: EventEmitter<string> = new EventEmitter<string>();
  travelPage: Page<any> = initPage;
  travelList: Travel[] = [];
  pictureCoverUrl: string | null = null;
  travelNumber: number = 0;
  constructor(
    private travelService: TravelService,
    private router:Router
  ) { }

  ngOnInit(): void {
    this.onPaginationChange.subscribe(() => this.findAllTravel());
     this.findAllTravel();
  }

  findAllTravel() {
    this.travelService.findPage(this.pageNumber, this.pageSize).subscribe({
      next: (data) => {
        this.travelNumber = data.content.length;
        this.travelPage = data;
        this.travelList = data.content
        // Transformation de la liste 
        this.travelList = data.content.map((travel: Travel) => {
          return {
            ...travel,
            pictureCoverUrl: travel.pictureCover ? this.decodeBase64(travel.pictureCover) : null
          };
        });
        console.log(this.travelList)
      }
    })
  }

  onReserve(id:number){
     this.router.navigate(['travel/travel-detail' , id])  
  }

  decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

  onFavoriteClick(travelId:number){
    this.travelService.toggleFavorite(travelId).subscribe({
      next:(updatedTravel)=>{
        this.findAllTravel();
      },
      error:(err)=>{
        console.error('Erreur lors du changement du favori', err);
      }
    })
  } 

   
  onPageNumberChange(pageNumber: number) {
    this.pageNumber = pageNumber
    this.onPaginationChange.emit('')
  }
  onPageSizeChange(pageSize: number) {
    this.pageSize = pageSize
    this.pageNumber = 0
    this.onPaginationChange.emit('')
  }


}
