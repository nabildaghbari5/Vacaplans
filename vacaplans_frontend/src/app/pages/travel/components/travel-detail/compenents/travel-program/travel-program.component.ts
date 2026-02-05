import { Component, Input } from '@angular/core';
import { FaqItem } from 'src/app/pages/hebergement/model/faqItem';
import { Programs } from '../model/programs';

@Component({
  selector: 'app-travel-program',
  templateUrl: './travel-program.component.html',
  styleUrls: ['./travel-program.component.scss']
})
export class TravelProgramComponent {
  @Input() program!:Programs[]; 

  toggleFaq(item: Programs): void {
    item.isOpen = !item.isOpen;
  }
}
