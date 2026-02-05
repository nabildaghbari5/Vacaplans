import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  isSelected: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isUnavailable: boolean;
  isToday: boolean;
  price?: number;
  fullDate: Date;
}

@Component({
  selector: 'app-hotel-card',
  templateUrl: './hotel-card.component.html',
  styleUrls: ['./hotel-card.component.scss']
})
export class HotelCardComponent {
  @Input() hotel: any = {}
  @Output() voirDetail = new EventEmitter<any>();
  @Output() onCheckout = new EventEmitter<any>();

  showDetails = false;
  selectedRoom: string = 'chambre-double';
  modalRef!: NgbModalRef;

  // Propriétés du calendrier
  currentDate = new Date();
  currentYear = this.currentDate.getFullYear();
  currentMonth = this.currentDate.getMonth();
  selectedStartDate: Date | null = null;
  selectedEndDate: Date | null = null;

  weekDays = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
  monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  calendarDays: CalendarDay[] = [];

  roomTypes = [
    {
      id: 'chambre-double',
      name: 'Chambre double',
      nonRefundable: true,
      hasInfo: true,
      availability: '5 disponibles',
      availabilityClass: 'available',
      availabilityInfo: null,
      pensionType: 'Logement Petit déjeuner',
      price: '1579.16',
      note: null,
      cancellation: null
    },
    {
      id: 'chambre-triple',
      name: 'Chambre Triple Standard',
      nonRefundable: true,
      hasInfo: true,
      availability: 'Non disponibles',
      availabilityClass: 'no-available',
      availabilityInfo: 'Stop sales du 27/06/25 au 06/07/25\nMin Stay 3 nuitées requises\n1 jours rétrocession',
      pensionType: 'Demi Pension Plus',
      price: '1779.16',
      note: null,
      cancellation: null
    },
    {
      id: 'chambre-vue-mer',
      name: 'Chambre Standard Vue Mer',
      nonRefundable: true,
      hasInfo: true,
      availability: 'Sur demande',
      availabilityClass: 'on-request',
      availabilityInfo: 'Min Stay 5 nuitées requises',
      pensionType: 'Pension Complète Plus',
      price: '2079.16',
      note: 'Du 30/06/2025\nVous serez chargé de payer: 1616.942 TND',
      cancellation: null
    },
    {
      id: 'chambre-vue-mer-chausse',
      name: 'Chambre Standard Vue Mer | Red de Chaussé',
      nonRefundable: false,
      hasInfo: false,
      availability: '2 disponibles',
      availabilityClass: 'available',
      availabilityInfo: null,
      pensionType: 'Soft All Inclusive',
      price: '2579.16',
      note: null,
      cancellation: 'Annulation gratuite avant le 25-05-2025'
    }
  ];

  constructor(private modalService: NgbModal , private router:Router) { }

  ngOnInit() {
    this.generateCalendar();
  }

  get currentMonthName(): string {
    return this.monthNames[this.currentMonth];
  }

  afficherDetails(id: any): void {
  if (id != null) {
    this.router.navigate(['hebergement/détail', id]);
  } else {
    console.warn('ID de l’hôtel non valide :', id);
  }
}
  onVoirDetail(id: any) {
    this.voirDetail.emit(id);
  }

  onChekout(id: any) {
    this.onCheckout.emit(id);
  }

  toggleHotelDetails(): void {
    this.showDetails = !this.showDetails;
  }

  amenities = [
    {
      name: "3-Star Hotel",
      icon: `<i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>`
    },
    {
      name: "Free Wifi",
      icon: `<i class="bi bi-wifi"></i>`
    },
    {
      name: "Parking",
      icon: `<i class="bi bi-car-front-fill"></i>`
    },
    {
      name: "Bar",
      icon: `<i class="bi bi-cup-straw"></i>`
    },
    {
      name: "Food",
      icon: `<i class="bi bi-egg-fried"></i>`
    }
  ];


  isFavorite = false
  currentImageIndex = 0

  toggleFavorite(): void {
    this.isFavorite = !this.isFavorite
  }

  nextImage(): void {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.hotel.images.length
  }

  prevImage(): void {
    this.currentImageIndex = (this.currentImageIndex - 1 + this.hotel.images.length) % this.hotel.images.length
  }

  setCurrentImage(index: number): void {
    this.currentImageIndex = index
  }

  openCalanderModal(content: any): void {
    this.modalRef = this.modalService.open(content, {
      centered: true,
      backdrop: 'static',
      keyboard: true,
      size: 'lg'
    });
    this.generateCalendar();
  }

  closeCalendarModal(): void {
    this.modalRef?.close();
  }

  previousMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
  }

  generateCalendar(): void {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
    const startDate = new Date(firstDay);

    // Ajuster au lundi de la semaine
    const dayOfWeek = firstDay.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    startDate.setDate(firstDay.getDate() + mondayOffset);

    this.calendarDays = [];
    const today = new Date();

    // Générer 42 jours (6 semaines)
    for (let i = 0; i < 42; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);

      const day: CalendarDay = {
        date: currentDate.getDate(),
        isCurrentMonth: currentDate.getMonth() === this.currentMonth,
        isSelected: this.isDateSelected(currentDate),
        isRangeStart: this.isRangeStart(currentDate),
        isRangeEnd: this.isRangeEnd(currentDate),
        isInRange: this.isInRange(currentDate),
        isUnavailable: this.isDateUnavailable(currentDate),
        isToday: this.isSameDate(currentDate, today),
        price: this.getDatePrice(currentDate),
        fullDate: new Date(currentDate)
      };

      this.calendarDays.push(day);
    }
  }

  selectDate(day: CalendarDay): void {
    if (day.isUnavailable || !day.isCurrentMonth) return;

    if (!this.selectedStartDate || (this.selectedStartDate && this.selectedEndDate)) {
      // Nouvelle sélection
      this.selectedStartDate = new Date(day.fullDate);
      this.selectedEndDate = null;
    } else if (day.fullDate < this.selectedStartDate) {
      // Date antérieure à la date de début
      this.selectedStartDate = new Date(day.fullDate);
    } else {
      // Date de fin
      this.selectedEndDate = new Date(day.fullDate);
    }

    this.generateCalendar();
  }

  private isDateSelected(date: Date): boolean {
    return !!(
      (this.selectedStartDate && this.isSameDate(date, this.selectedStartDate)) ||
      (this.selectedEndDate && this.isSameDate(date, this.selectedEndDate))
    );
  }

  private isRangeStart(date: Date): boolean {
    return !!(this.selectedStartDate && this.isSameDate(date, this.selectedStartDate));
  }

  private isRangeEnd(date: Date): boolean {
    return !!(this.selectedEndDate && this.isSameDate(date, this.selectedEndDate));
  }


  private isInRange(date: Date): boolean {
    if (!this.selectedStartDate || !this.selectedEndDate) return false;
    return date > this.selectedStartDate && date < this.selectedEndDate;
  }

  private isDateUnavailable(date: Date): boolean {
    // Exemple : dates indisponibles (vous pouvez adapter selon vos données)
    const unavailableDates = [19, 20, 21, 22, 23]; // Jours du mois
    return unavailableDates.includes(date.getDate()) &&
      date.getMonth() === this.currentMonth;
  }

  private getDatePrice(date: Date): number | undefined {
    if (date.getMonth() !== this.currentMonth) return undefined;
    // Prix exemple - vous pouvez adapter selon vos données
    return 123;
  }

  private isSameDate(date1: Date, date2: Date): boolean {
    return date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate();
  }

  confirmDates(): void {
    if (this.selectedStartDate && this.selectedEndDate) {
      console.log('Dates sélectionnées:', {
        debut: this.selectedStartDate,
        fin: this.selectedEndDate
      });
    }
    this.closeCalendarModal();
  }
}