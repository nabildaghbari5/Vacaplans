import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FooterColumn } from 'src/app/core/layout/model/footer/footerColumn';



@Component({
  selector: 'app-footer-heading',
  templateUrl: './footer-heading.component.html',
  styleUrls: ['./footer-heading.component.scss']
})
export class FooterHeadingComponent {
 @Input() columns: FooterColumn[] = [];
  @Output() subscribe = new EventEmitter<string>();
  
  email: string = '';
  
  onSubmit() {
    if (this.email) {
      this.subscribe.emit(this.email);
      this.email = '';
    }
  }
}
