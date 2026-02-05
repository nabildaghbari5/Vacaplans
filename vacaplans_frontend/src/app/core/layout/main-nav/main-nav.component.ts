import { Component, OnInit, HostListener } from '@angular/core';
import { MenuService } from '../service/menu/menu.service';

interface NavItem {
  label: string;
  link: string;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; link: string }[];
  isDropdownOpen?: boolean;
}

@Component({
  selector: 'app-main-nav',
  templateUrl: './main-nav.component.html',
  styleUrls: ['./main-nav.component.scss']
})
export class MainNavComponent implements OnInit {
  navMenu?: any;
  isMobileMenuOpen = false;
  isLoading: boolean = true;      // Pour le spinner
  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
  this.isLoading = true;

  this.menuService.findMenu().subscribe({
    next: (menus) => {
      if (menus.length > 0) {
        this.navMenu = menus[0];

        if (this.navMenu.navItems) {
          this.navMenu.navItems.forEach((item: NavItem) => {
            item.isDropdownOpen = false;
          });
        }
      } 
      this.isLoading = false;
    },
    error: (err) => {
      console.error('Erreur lors du chargement du menu :', err);
      this.isLoading = true;
    }
  });
}


  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    // Empêcher le scroll du body quand le menu est ouvert
    if (this.isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
    
    // Fermer tous les dropdowns
    if (this.navMenu?.navItems) {
      this.navMenu.navItems.forEach((item: NavItem) => {
        item.isDropdownOpen = false;
      });
    }
  }

  onNavLinkClick(item: NavItem): void {
    if (item.hasDropdown) {
      // Toggle dropdown sur mobile
      if (window.innerWidth <= 992) {
        item.isDropdownOpen = !item.isDropdownOpen;
      }
    } else {
      // Fermer le menu mobile si c'est un lien normal
      this.closeMobileMenu();
    }
  }

  // Fermer le menu mobile si on redimensionne vers desktop
  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    if (event.target.innerWidth > 992 && this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }

  // Fermer le menu mobile avec la touche Escape
  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }
}