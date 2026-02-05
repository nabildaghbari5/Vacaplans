import { Component } from '@angular/core';
interface Region {
  name: string;
  code: string;
}

interface Language {
  name: string;
  code: string;
}

interface Currency {
  name: string;
  code: string;
  symbol: string;
}
  

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.scss']
})
export class TopNavComponent   {
 currency = 'EUR';
  isSearchOpen = false;
  isMobileMenuOpen = false;
  isSettingsModalOpen = false;

  selectedRegion = 'Deutschland';
  selectedLanguage = 'English';
  selectedCurrency = 'EUR €';

  regions: Region[] = [
    { name: 'Deutschland', code: 'DE' },
    { name: 'France', code: 'FR' },
    { name: 'España', code: 'ES' },
    { name: 'Italia', code: 'IT' },
    { name: 'United Kingdom', code: 'UK' },
    { name: 'United States', code: 'US' }
  ];

  languages: Language[] = [
    { name: 'English', code: 'en' },
    { name: 'Français', code: 'fr' },
    { name: 'Deutsch', code: 'de' },
    { name: 'Español', code: 'es' },
    { name: 'Italiano', code: 'it' }
  ];

  currencies: Currency[] = [
    { name: 'Euro', code: 'EUR', symbol: '€' },
    { name: 'US Dollar', code: 'USD', symbol: '$' },
    { name: 'British Pound', code: 'GBP', symbol: '£' },
    { name: 'Swiss Franc', code: 'CHF', symbol: 'CHF' }
  ];

  toggleSearch() {
    this.isSearchOpen = !this.isSearchOpen;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  openSettingsModal() {
    this.isSettingsModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeSettingsModal() {
    this.isSettingsModalOpen = false;
    document.body.style.overflow = '';
  }

  saveSettings() {
    this.closeSettingsModal();
  }
}
