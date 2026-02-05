import { Component, OnDestroy, OnInit } from '@angular/core';
import { Hero } from '../../model/hero/hero';
import { HeroService } from '../../service/hero/hero.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit , OnDestroy  {

  heroes: Hero[]=[];
  activeIndex: number = 0;
  isPaused: boolean = false;
  private intervalId: any;

  constructor( 
    private heroService: HeroService,
  ) {}
   
  ngOnInit(): void {
    this.getAllHero();  
    this.startAutoSlide();

  }

  startAutoSlide(): void {
    this.intervalId = setInterval(() => {
      if (!this.isPaused && this.heroes.length > 0) {
        this.activeIndex = (this.activeIndex + 1) % this.heroes.length;
      }
    }, 3000); // toutes les 3 secondes
  }

  togglePause(): void {
    this.isPaused = !this.isPaused;
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  
  getAllHero(): void {
    this.heroService.getAllPlanner().subscribe({
      next: (data) => {
        this.heroes = this.mapDestinationsWithImages(data);
        console.log(data)
      },
      error: (err) => {
        console.error('Erreur lors du chargement des destinations', err);
      }
    });
  }
  
  private mapDestinationsWithImages(hero: Hero[]): Hero[] {
    return hero.map(hero => ({
      ...hero,
      imageUrl: this.decodeBase64(hero.image)
    }));
  }


  private decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

}