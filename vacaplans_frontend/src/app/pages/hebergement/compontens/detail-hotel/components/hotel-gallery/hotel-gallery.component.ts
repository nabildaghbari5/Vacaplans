import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-hotel-gallery',
  templateUrl: './hotel-gallery.component.html',
  styleUrls: ['./hotel-gallery.component.scss']
})
export class HotelGalleryComponent  implements OnInit {

  @Input() images: any[] = [];

  ngOnInit(): void {
  }

}
