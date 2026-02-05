import { Component } from '@angular/core';

interface Tour {
  badge: string
  badgeType: "default" | "sale"
  image: string
  imageAlt: string
  rating: number
  reviews: number
  title: string
  duration: string
  guests: string
  price: number
  isFavorite: boolean
}

@Component({
  selector: 'app-tours-grid',
  templateUrl: './tours-grid.component.html',
  styleUrls: ['./tours-grid.component.scss']
})
export class ToursGridComponent {
  tours: Tour[] = [
    {
      badge: "Top Rated",
      badgeType: "default",
      image: "assets/images/tourisme.jpg",
      imageAlt: "California Sunset",
      rating: 4.96,
      reviews: 672,
      title: "California Sunset/Twilight Boat Cruise",
      duration: "2 days 3 nights",
      guests: "4-6 guest",
      price: 48.25,
      isFavorite: false,
    },
    {
      badge: "Best Sale",
      badgeType: "default",
      image: "assets/images/tourisme.jpg",
      imageAlt: "NYC Food Tour",
      rating: 4.96,
      reviews: 672,
      title: "NYC: Food Tastings and Culture Tour",
      duration: "3 days 3 nights",
      guests: "4-6 guest",
      price: 17.32,
      isFavorite: false,
    },
    {
      badge: "25% Off",
      badgeType: "sale",
      image: "assets/images/tourisme.jpg",
      imageAlt: "Grand Canyon",
      rating: 4.96,
      reviews: 672,
      title: "Grand Canyon Horseshoe Bend 2 days",
      duration: "7 days 6 nights",
      guests: "4-6 guest",
      price: 15.63,
      isFavorite: false,
    },
    {
      badge: "Top Rated",
      badgeType: "default",
      image: "assets/images/tourisme.jpg",
      imageAlt: "Singapore Skylines",
      rating: 4.96,
      reviews: 672,
      title: "Singapore Skylines: Urban Exploration",
      duration: "2 days 3 nights",
      guests: "4-6 guest",
      price: 48.25,
      isFavorite: false,
    },
  ]
  toggleFavorite(index: number): void {
    this.tours[index].isFavorite = !this.tours[index].isFavorite
  }
    prevSlide(): void {
    console.log("Previous slide")
    // Implémentation de la navigation précédente
  }
   nextSlide(): void {
    console.log("Next slide")
    // Implémentation de la navigation suivante
  }
}
