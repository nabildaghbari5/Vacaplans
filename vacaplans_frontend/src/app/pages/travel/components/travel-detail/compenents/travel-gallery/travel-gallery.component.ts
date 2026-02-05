import { Component, Input, OnInit } from '@angular/core';
import { Media } from '../model/media';

@Component({
  selector: 'app-travel-gallery',
  templateUrl: './travel-gallery.component.html',
  styleUrls: ['./travel-gallery.component.scss']
})
export class TravelGalleryComponent implements OnInit {
  
  @Input() medias: Media[] = [];

  ngOnInit(): void {
  }
}