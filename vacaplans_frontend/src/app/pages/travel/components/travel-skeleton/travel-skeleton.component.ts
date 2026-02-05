import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-travel-skeleton',
  templateUrl: './travel-skeleton.component.html',
  styleUrls: ['./travel-skeleton.component.scss']
})
export class TravelSkeletonComponent {
  @Input() count: number = 6;

  get skeletonArray(): number[] {
    return Array.from({ length: this.count }, (_, i) => i);
  }
}