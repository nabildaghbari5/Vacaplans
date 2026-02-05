import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Travel } from 'src/app/pages/travel/model/travel';
interface Departure {
  id: string;
  label: string;
}

interface Pack {
  id: string;
  label: string;
}

interface PricingItem {
  type: string;
  price: string;
}
@Component({
  selector: 'app-travel-tarifs',
  templateUrl: './travel-tarifs.component.html',
  styleUrls: ['./travel-tarifs.component.scss']
})
export class TravelTarifsComponent {
  selectedOption!: string ;
  selectedPack: string = 'mays-royal';
  @Output() reserve= new EventEmitter();
  @Input() travel!:Travel;
  

  packs: Pack[] = [
    { id: 'akyeldiz', label: 'AKYELDIZ 3* - Fatih' },
    { id: 'hermanos', label: 'HERMANOS 3 * - Fatih' },
    { id: 'mays-royal', label: 'MAYS ROYAL ÇETİN 4 * - Fatih' },
    { id: 'crestium', label: 'Crestium Privee Spa Taxim 4 *' },
    { id: 'nova-plaza', label: 'NOVA PLAZA CRYSTAL 4 * - Taksim' }
  ];

  pricing: PricingItem[] = [
    { type: 'Adulte en chambre single', price: '3850.000 €' },
    { type: 'Adulte en chambre double', price: '2690.000 €' },
    { type: 'Adulte en chambre triple', price: '2674.000 €' },
    { type: 'Enfant entre 2.00 et 6.00 dans la chambre des parents', price: '1450.000 €' },
    { type: 'Enfant entre 2.00 et 6.00 dans la chambre separer', price: 'Sur demande' },
    { type: 'Tarif bébé', price: 'Sur demande' }
  ];


  constructor(private route:Router){

  }

  onDepartureChange(departureId: string): void {
    //this.selectedDeparture = departureId;
  }

  onPackChange(packId: string): void {
    this.selectedPack = packId;
  }

  onReserve(travelId:number): void {
    this.reserve.emit(travelId);
  }

  getSelectedPackLabel(): string {
    const selectedPack = this.packs.find(pack => pack.id === this.selectedPack);
    return selectedPack ? selectedPack.label : '';
  }

 // Méthode pour déterminer si toute la ligne doit être colorée
  shouldFullColorRow(index: number): boolean {
    // Colorer entièrement les lignes aux indices 0, 2, 4 (lignes 1, 3, 5)
    return index === 1 || index === 3 || index === 5;
  }
}