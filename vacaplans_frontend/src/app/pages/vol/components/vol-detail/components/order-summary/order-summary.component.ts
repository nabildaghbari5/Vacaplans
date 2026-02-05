import { Component, Input, OnInit } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-order-summary',
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.scss']
})
export class OrderSummaryComponent implements OnInit {
  @Input() flightDetails: any;
  @Input() baggage: any;
  @Input() prices: any;
  modalRef!: NgbModalRef;

  // Données du voyageur (à remplacer par les vraies données de votre application)
  userEmail: string = 'm.ellouze@bewisetech.fr';
  phoneNumber: string = '+33 123456789';
  passengerName: string = 'Makrem Ellouze';
  passportNumber: string = 'A123456';

  constructor(private modalService: NgbModal) {}

  ngOnInit(): void {}

  openBaggageModal(content: any): void {
    this.modalRef = this.modalService.open(content, {
      centered: true,
      backdrop: 'static', // empêche la fermeture en cliquant à l'extérieur
      keyboard: true       // autorise ESC pour fermer
    });
  }

  openVerificationModal(content: any): void {
    this.modalService.open(content, {
      centered: true,
      size: 'lg',
      backdrop: 'static',
      keyboard: false
    });
  }

  closeModal(): void {
    this.modalRef?.close();
    this.modalService.dismissAll();
  }

  continueToPayment(): void {
    this.closeModal();
    // Ajoutez ici la logique pour rediriger vers le paiement
  }
}