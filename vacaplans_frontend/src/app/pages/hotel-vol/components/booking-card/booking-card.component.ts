import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

export interface HotelRoom {
  name: string;
  nights: number;
  totalPrice: number;
}

export interface HotelInfo {
  name: string;
  address: string;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  description?: string;
  amenities?: string[];
}

export interface BookingInfo {
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: number;
  guests?: number;
}

export interface PricingInfo {
  roomType: string;
  averagePricePerNight: number;
  rooms: HotelRoom[];
  taxesAndFees: number;
  cityTax: number;
  currency?: string;
  discounts?: Array<{
    name: string;
    amount: number;
  }>;
}

export interface HotelBooking {
  id?: string;
  hotel: HotelInfo;
  booking: BookingInfo;
  pricing: PricingInfo;
  status?: 'pending' | 'confirmed' | 'cancelled';
  bookingDate?: Date;
}

@Component({
  selector: 'app-booking-card',
  templateUrl: './booking-card.component.html',
  styleUrls: ['./booking-card.component.scss']
})
export class BookingCardComponent implements OnInit, OnDestroy {
  @Input() bookingData: HotelBooking = this.getDefaultBookingData();
  @Input() showActions: boolean = false;
  @Input() isEditable: boolean = false;
  @Input() showFullDetails: boolean = true;

  private destroy$ = new Subject<void>();
  
  // États du composant
  isLoading: boolean = false;
  imageLoadError: boolean = false;
  expandedSections: { [key: string]: boolean } = {
    hotelDetails: false,
    pricingBreakdown: false
  };

  constructor() {}

  ngOnInit(): void {
    this.validateBookingData();
    this.preloadImage();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Données par défaut pour le composant
   */
  private getDefaultBookingData(): HotelBooking {
    return {
      id: 'booking-001',
      hotel: {
        name: 'Hôtel du Parc',
        address: '96 Rue Gabriel Peri, Montrouge, France',
        rating: 4.96,
        reviewsCount: 672,
        imageUrl: '/assets/images/hotel-room.jpg',
        description: 'Un hôtel élégant au cœur de Montrouge',
        amenities: ['WiFi gratuit', 'Petit-déjeuner', 'Parking', 'Climatisation']
      },
      booking: {
        checkIn: '5 Mai',
        checkOut: '14 juin',
        nights: 6,
        rooms: 2,
        guests: 4
      },
      pricing: {
        roomType: 'Chambre Double',
        averagePricePerNight: 143.77,
        currency: 'EUR',
        rooms: [
          { name: 'Chambre 1', nights: 6, totalPrice: 754.01 },
          { name: 'Chambre 2', nights: 6, totalPrice: 754.01 }
        ],
        taxesAndFees: 150.80,
        cityTax: 66.36,
        discounts: []
      },
      status: 'confirmed',
      bookingDate: new Date()
    };
  }

  /**
   * Calcule le prix total de la réservation
   */
  get totalPrice(): number {
    const roomsTotal = this.bookingData.pricing.rooms.reduce(
      (sum, room) => sum + room.totalPrice, 
      0
    );
    const discountsTotal = this.bookingData.pricing.discounts?.reduce(
      (sum, discount) => sum + discount.amount, 
      0
    ) || 0;
    
    return roomsTotal + 
           this.bookingData.pricing.taxesAndFees + 
           this.bookingData.pricing.cityTax - 
           discountsTotal;
  }

  /**
   * Retourne la plage de dates formatée
   */
  get dateRange(): string {
    return `${this.bookingData.booking.checkIn} - ${this.bookingData.booking.checkOut}`;
  }

  /**
   * Retourne les détails de réservation formatés
   */
  get bookingDetails(): string {
    const nights = this.bookingData.booking.nights;
    const rooms = this.bookingData.booking.rooms;
    const guests = this.bookingData.booking.guests;
    
    let details = `${nights} nuit${nights > 1 ? 's' : ''}, ${rooms} chambre${rooms > 1 ? 's' : ''}`;
    
    if (guests) {
      details += `, ${guests} voyageur${guests > 1 ? 's' : ''}`;
    }
    
    return details;
  }

  /**
   * Retourne le prix total des chambres
   */
  get roomsSubtotal(): number {
    return this.bookingData.pricing.rooms.reduce(
      (sum, room) => sum + room.totalPrice, 
      0
    );
  }

  /**
   * Retourne le total des remises
   */
  get totalDiscounts(): number {
    return this.bookingData.pricing.discounts?.reduce(
      (sum, discount) => sum + discount.amount, 
      0
    ) || 0;
  }

  /**
   * Retourne les étoiles pour l'affichage du rating
   */
  get ratingStars(): Array<{ filled: boolean }> {
    const stars = [];
    const rating = this.bookingData.hotel.rating;
    
    for (let i = 1; i <= 5; i++) {
      stars.push({ filled: i <= Math.floor(rating) });
    }
    
    return stars;
  }

  /**
   * Formate le prix avec la devise
   */
  formatPrice(price: number): string {
    const currency = this.bookingData.pricing.currency || 'EUR';
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  }

  /**
   * Gère l'erreur de chargement d'image
   */
  onImageError(): void {
    this.imageLoadError = true;
    this.bookingData.hotel.imageUrl = '/assets/images/hotel-placeholder.jpg';
  }

  /**
   * Précharge l'image de l'hôtel
   */
  private preloadImage(): void {
    if (this.bookingData.hotel.imageUrl) {
      const img = new Image();
      img.onload = () => {
        this.imageLoadError = false;
      };
      img.onerror = () => {
        this.onImageError();
      };
      img.src = this.bookingData.hotel.imageUrl;
    }
  }

  /**
   * Valide les données de réservation
   */
  private validateBookingData(): void {
    if (!this.bookingData) {
      console.warn('Aucune donnée de réservation fournie, utilisation des données par défaut');
      this.bookingData = this.getDefaultBookingData();
      return;
    }

    // Validation des données obligatoires
    if (!this.bookingData.hotel?.name) {
      console.error('Le nom de l\'hôtel est requis');
    }

    if (!this.bookingData.pricing?.rooms?.length) {
      console.error('Au moins une chambre doit être spécifiée');
    }

    if (this.bookingData.booking?.nights <= 0) {
      console.error('Le nombre de nuits doit être supérieur à 0');
    }
  }

  /**
   * Bascule l'état d'expansion d'une section
   */
  toggleSection(sectionName: string): void {
    this.expandedSections[sectionName] = !this.expandedSections[sectionName];
  }

  /**
   * Vérifie si une section est étendue
   */
  isSectionExpanded(sectionName: string): boolean {
    return this.expandedSections[sectionName] || false;
  }

  /**
   * Actions du composant
   */
  onEditBooking(): void {
    console.log('Modifier la réservation:', this.bookingData.id);
    // Logique pour éditer la réservation
  }

  onCancelBooking(): void {
    console.log('Annuler la réservation:', this.bookingData.id);
    // Logique pour annuler la réservation
  }

  onConfirmBooking(): void {
    console.log('Confirmer la réservation:', this.bookingData.id);
    // Logique pour confirmer la réservation
  }

  onShareBooking(): void {
    console.log('Partager la réservation:', this.bookingData.id);
    // Logique pour partager la réservation
  }

  onPrintBooking(): void {
    console.log('Imprimer la réservation:', this.bookingData.id);
    window.print();
  }

  /**
   * Méthodes utilitaires
   */
  
  /**
   * Retourne la classe CSS pour le statut de réservation
   */
  getStatusClass(): string {
    switch (this.bookingData.status) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-unknown';
    }
  }

  /**
   * Retourne le libellé du statut de réservation
   */
  getStatusLabel(): string {
    switch (this.bookingData.status) {
      case 'confirmed':
        return 'Confirmée';
      case 'pending':
        return 'En attente';
      case 'cancelled':
        return 'Annulée';
      default:
        return 'Inconnu';
    }
  }

  /**
   * Calcule le nombre de jours jusqu'au check-in
   */
  getDaysUntilCheckIn(): number {
    // Cette méthode nécessiterait une date complète pour le check-in
    // Pour l'instant, retourne une valeur par défaut
    return 30;
  }

  /**
   * Vérifie si la réservation peut être modifiée
   */
  canModifyBooking(): boolean {
    return this.bookingData.status === 'pending' || 
           this.bookingData.status === 'confirmed';
  }

  /**
   * Vérifie si la réservation peut être annulée
   */
  canCancelBooking(): boolean {
    return this.bookingData.status !== 'cancelled' && 
           this.getDaysUntilCheckIn() > 1;
  }

  /**
   * Retourne les informations de contact de l'hôtel
   */
  getHotelContactInfo(): { phone?: string; email?: string; website?: string } {
    // Ces informations pourraient être ajoutées à l'interface HotelInfo
    return {
      phone: '+33 1 23 45 67 89',
      email: 'contact@hotelduparc.fr',
      website: 'www.hotelduparc.fr'
    };
  }

  /**
   * Méthode pour tracker les éléments dans *ngFor
   */
  trackByRoomName(index: number, room: HotelRoom): string {
    return room.name;
  }

  trackByDiscountName(index: number, discount: { name: string; amount: number }): string {
    return discount.name;
  }
}