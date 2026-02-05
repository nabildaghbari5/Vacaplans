import { Component, Input } from '@angular/core';
import { FooterBottom } from 'src/app/core/layout/model/footer/footer';

@Component({
  selector: 'app-footer-bottom',
  templateUrl: './footer-bottom.component.html',
  styleUrls: ['./footer-bottom.component.scss']
})
export class FooterBottomComponent {
  @Input() footerBottom!:FooterBottom
  currentYear: number = new Date().getFullYear();

  get isLoading():boolean{
    return !this.footerBottom;
  }
}
 