// shared/components/booking-steps/booking-steps.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface BookingStep {
  id: number;
  title: string;
  isActive: boolean;
  isCompleted: boolean;
}

@Component({
  selector: 'app-booking-steps',
  templateUrl: './booking-steps.component.html',
  styleUrls: ['./booking-steps.component.scss']
})
export class BookingStepsComponent {
  @Input() steps: BookingStep[] = [];
  @Input() isVol!: boolean;
  @Output() stepChange = new EventEmitter<number>();

  goToStep(stepId: number): void {
    this.steps.forEach(step => {
      step.isActive = step.id === stepId;
      step.isCompleted = step.id < stepId;
    });
    this.stepChange.emit(stepId);
  }
}
