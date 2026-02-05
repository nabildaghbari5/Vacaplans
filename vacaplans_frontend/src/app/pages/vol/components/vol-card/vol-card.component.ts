import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-vol-card',
  templateUrl: './vol-card.component.html',
  styleUrls: ['./vol-card.component.scss']
})
export class VolCardComponent {
  @Input() vol: any;

  showAllerDetails = false;
  showRetourDetails = false; 
  showBaggageModal = false;
  modalRef!: NgbModalRef;
  constructor( 
    private route:Router ,
    private modalService: NgbModal) {}
  toggleDetails(type: 'aller' | 'retour') {
    if (type === 'aller') {
      this.showAllerDetails = !this.showAllerDetails;
    } else {
      this.showRetourDetails = !this.showRetourDetails;
    }
  }



   openBaggageModal(content: any): void {
    this.modalRef = this.modalService.open(content, {
      centered: true,
      backdrop: 'static', // empêche la fermeture en cliquant à l’extérieur
      keyboard: true       // autorise ESC pour fermer
    });
  }

  closeModal(): void {
    this.modalRef?.close();
  }

  detail(){
   this.route.navigate(['/vol/detail']); 
  }
}
  