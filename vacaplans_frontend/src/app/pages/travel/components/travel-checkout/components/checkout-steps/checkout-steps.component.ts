import { Component, OnInit } from '@angular/core';
import { SingleRoom } from 'src/app/pages/travel/model/singleRoom';
import { TravelService } from 'src/app/pages/travel/service/travel.service';

interface RoomOption {
  value: string;
  label: string;
}

interface AgeOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-checkout-steps',
  templateUrl: './checkout-steps.component.html',
  styleUrls: ['./checkout-steps.component.scss']
})
export class CheckoutStepsComponent implements OnInit {

  selectedMethod: string = 'card';

  // Room selection options
  roomOptions: RoomOption[] = [
    { value: '', label: 'sélectionner une chambre' },
    { value: '1', label: '1 chambre' },
    { value: '2', label: '2 chambres' },
    { value: '3', label: '3 chambres' }
  ];

  singleRoomOptions: RoomOption[] = [
    { value: '', label: 'sélectionner une chambre' },
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' }
  ];

  ageOptions: AgeOption[] = [
    { value: 'plus12', label: '+ 12 ans' },
    { value: '6-12', label: '6-12 ans' },
    { value: '2-6', label: '2-6 ans' },
    { value: 'moins2', label: '< 2 ans' }
  ];

  // Form data
  formData = {
    doubleRoom: '',
    singleRoom: '',
    tripleRoom: '',
    singleRooms: [] as SingleRoom[], // tableau dynamique
    clientInfo: {
      nom: '',
      prenom: '',
      telephone: '',
      adresse: ''
    }
  };

  constructor(private travelService: TravelService) { };

 ngOnInit(): void {
    // init minimale pour voir au moins 1 personne (adapte selon ton flux)
    if (this.formData.singleRooms.length === 0) {
      this.formData.singleRooms.push({ name: '', age: '' });
    }
    this.onChange();
  }

  onChange(): void {
    this.travelService.updateSingleRooms(this.formData.singleRooms);
  }

    // optionnel: si tu choisis un nombre de chambres single quelque part
  setSingleRoomCount(count: number | string) {
    const n = Number(count) || 0;
    while (this.formData.singleRooms.length < n) {
      this.formData.singleRooms.push({ name: '', age: '' });
    }
    while (this.formData.singleRooms.length > n) {
      this.formData.singleRooms.pop();
    }
    this.onChange();
  }

  // getter
  get numberOfSingleRooms(): number {
    return parseInt(this.formData.singleRoom) || 0;
  }

  // Quand l'utilisateur change le nombre de chambres, on ajuste le tableau
  updateSingleRooms(): void {
    const count = this.numberOfSingleRooms;

    // Ajuster la taille du tableau selon le nombre choisi
    this.formData.singleRooms = Array.from({ length: count }, (_, i) => {
      return this.formData.singleRooms[i] || { name: '', age: 'plus12' };
    });
  }

  onSubmit(): void {
    console.log('Form submitted:', this.formData);
  }
}
