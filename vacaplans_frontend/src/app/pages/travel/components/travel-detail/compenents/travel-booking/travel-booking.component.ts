import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { Travel } from 'src/app/pages/travel/model/travel';

@Component({
  selector: 'app-travel-booking',
  templateUrl: './travel-booking.component.html',
  styleUrls: ['./travel-booking.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush // 🔥 optimisation perf
})
export class TravelBookingComponent implements OnInit{
  @Input({required:true}) travel!:Travel



  ngOnInit(): void {
    if (!this.travel) {
      console.warn('⚠️ TravelBookingComponent: travel input is missing!');
    }
  }


}
