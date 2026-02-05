import { Component, OnInit } from '@angular/core';
import { SeatRow } from '../../model/seatRow';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { SelectedSeat } from '../../model/selectedSeat';
import { Seat } from '../../model/seat';

@Component({
  selector: 'app-seat-selection-step',
  templateUrl: './seat-selection-step.component.html',
  styleUrls: ['./seat-selection-step.component.scss']
})
export class SeatSelectionStepComponent implements OnInit {
  seatRows: SeatRow[] = [];
  modalRef!: NgbModalRef;
  selectedSeatInfo: SelectedSeat | null = null;
  
  selectedSeats: SelectedSeat[] = [
    {
      passenger: 'Makrem Elleuze',
      seat: '10E',
      price: 16.85
    },
    {
      passenger: 'Karim Meftouhi',
      seat: '10F',
      price: 16.85
    }
  ];

  constructor(private modalService: NgbModal) {}

  ngOnInit() {
    this.initializeSeatMap();
  }

  openVerificationSiegeModal(content: any, seatInfo: SelectedSeat): void {
    this.selectedSeatInfo = { ...seatInfo }; // Copie pour éviter la modification directe
    this.modalRef = this.modalService.open(content, {
      centered: true,
    
      backdrop: 'static',
      keyboard: false
    });
  }

  closeModal(): void {
    this.modalRef?.close();
    this.selectedSeatInfo = null;
  }

  confirmSeat(): void {
    if (this.selectedSeatInfo) {
      // Mettre à jour les informations du siège dans la liste
      const index = this.selectedSeats.findIndex(seat => seat.seat === this.selectedSeatInfo!.seat);
      if (index !== -1) {
        this.selectedSeats[index] = { ...this.selectedSeatInfo };
      }
    }
    this.closeModal();
  }

  changeSeat(): void {
    // Logique pour changer de siège - fermer le modal et permettre une nouvelle sélection
    this.closeModal();
    // Ici vous pourriez ajouter une logique pour mettre en évidence les sièges disponibles
  }

  initializeSeatMap() {
    const letters = ['A', 'B', 'C', '', 'D', 'E', 'F'];
    
    for (let i = 8; i <= 18; i++) {
      const seats: Seat[] = letters.map(letter => ({
        letter,
        status: this.getInitialSeatStatus(i, letter)
      }));
      
      this.seatRows.push({
        number: i,
        seats
      });
    }
  }

  private getInitialSeatStatus(row: number, letter: string): 'available' | 'unavailable' | 'selected' | 'standard' {
    if (letter === '') return 'unavailable';
    if (row === 10 && (letter === 'E' || letter === 'F')) return 'selected';
    if (row === 11 || row === 12) return 'unavailable';
    if (row >= 14 && row <= 18) return 'standard';
    return 'available';
  }

  selectSeat(rowNumber: number, seat: Seat) {
    if (seat.status === 'unavailable') return;
    
    const previousStatus = seat.status;
    seat.status = seat.status === 'selected' ? (previousStatus === 'standard' ? 'standard' : 'available') : 'selected';
    
    // Update selected seats list
    const seatNumber = `${rowNumber}${seat.letter}`;
    if (seat.status === 'selected') {
      this.selectedSeats.push({
        passenger: 'Nouveau passager',
        seat: seatNumber,
        price: 16.85
      });
    } else {
      this.selectedSeats = this.selectedSeats.filter(s => s.seat !== seatNumber);
    }
  }

  removeSeat(index: number) {
    const seatToRemove = this.selectedSeats[index];
    
    // Trouver le siège dans la grille et le désélectionner
    this.seatRows.forEach(row => {
      row.seats.forEach(seat => {
        if (`${row.number}${seat.letter}` === seatToRemove.seat) {
          seat.status = 'available';
        }
      });
    });
    
    // Supprimer de la liste
    this.selectedSeats.splice(index, 1);
  }
}