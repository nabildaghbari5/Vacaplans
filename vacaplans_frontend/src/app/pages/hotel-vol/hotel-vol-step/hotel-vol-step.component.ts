import { Component } from '@angular/core';
import { BookingStep } from 'src/app/shared/components/booking-steps/booking-steps.component';

@Component({
  selector: 'app-hotel-vol-step',
  templateUrl: './hotel-vol-step.component.html',
  styleUrls: ['./hotel-vol-step.component.scss']
})
export class HotelVolStepComponent {
 currentStep: number = 1;

  steps: BookingStep[] = [
    { id: 1, title: 'Choisissez votre hébergement', isActive: true, isCompleted: true },
    { id: 2, title: 'Choisissez votre chambre', isActive: false, isCompleted: false },
    { id: 3, title: 'Choisissez votre vol', isActive: false, isCompleted: false },
    { id: 4, title: 'Personnalisez votre Vol + Hôtel', isActive: false, isCompleted: false }
  ];

  onStepChange(stepId: number) {
    this.currentStep = stepId;
  }
}
