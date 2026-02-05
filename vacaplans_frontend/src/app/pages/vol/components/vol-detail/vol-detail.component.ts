import { Component } from '@angular/core';
import { BookingStep } from 'src/app/shared/components/booking-steps/booking-steps.component';

@Component({
  selector: 'app-vol-detail',
  templateUrl: './vol-detail.component.html',
  styleUrls: ['./vol-detail.component.scss']
})
export class VolDetailComponent {
  currentStep: number = 1;

  steps: BookingStep[] = [
    { id: 1, title: 'Sélection du vol', isActive: true, isCompleted: true },
    { id: 2, title: 'Informations voyageurs', isActive: false, isCompleted: false },
    { id: 3, title: 'Sélection des sièges', isActive: false, isCompleted: false },
    { id: 4, title: 'Paiement', isActive: false, isCompleted: false }
  ];

  onStepChange(stepId: number) {
    this.currentStep = stepId;
  }
}
