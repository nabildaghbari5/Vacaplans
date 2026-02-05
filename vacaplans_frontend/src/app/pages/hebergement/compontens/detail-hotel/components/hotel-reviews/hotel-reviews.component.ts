import { Component, OnInit } from '@angular/core';

interface Review {
  author: string;
  date: string;
  rating: number;
  content: string;
  avatar: string;
}

@Component({
  selector: 'app-hotel-reviews',
  templateUrl: './hotel-reviews.component.html',
  styleUrls: ['./hotel-reviews.component.scss']
})
export class HotelReviewsComponent implements OnInit {
  averageRating = 4.5;
  totalReviews = 614;
  ratingText = 'Très bien';

  reviews: Review[] = [
    {
      author: 'Demo',
      date: '30 Mars 2025',
      rating: 4.7,
      content: 'Etiam sit amet ex pharetra, venenatis ante vehicula, gravida sapien. Fusce eleifend vulputate nibh, non cursus augue placerat pellentesque. Sed venenatis risus nec felis mollis.',
      avatar: 'assets/images/avatar.jpg'
    },
    {
      author: 'Demo',
      date: '30 Mars 2025',
      rating: 4.7,
      content: 'Etiam sit amet ex pharetra, venenatis ante vehicula, gravida sapien. Fusce eleifend vulputate nibh, non cursus augue placerat pellentesque. Sed venenatis risus nec felis mollis.',
      avatar: 'assets/images/avatar.jpg'
    }
  ];

  ratingCategories = [
    { name: 'Propreté', rating: 5 },
    { name: 'Personnel et service', rating: 5 },
    { name: 'Hébergement', rating: 5 },
    { name: 'Écoresponsabilité', rating: 5 },
    { name: 'Services et équipements', rating: 5 },
    { name: 'Emplacement', rating: 5 }
  ];

  ngOnInit(): void {}

  onSubmitReview(event: Event): void {
    event.preventDefault();
    // Implement review submission logic here
  }
}