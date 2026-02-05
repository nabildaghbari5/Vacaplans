import { Component, OnInit } from '@angular/core';
import { FaqItem } from 'src/app/pages/hebergement/model/faqItem';
import { FaqItemService } from 'src/app/pages/hebergement/service/FaqItem/faq-item.service';



@Component({
  selector: 'app-hotel-faq',
  templateUrl: './hotel-faq.component.html',
  styleUrls: ['./hotel-faq.component.scss']
})
export class HotelFaqComponent implements OnInit {

  faqItems: FaqItem[] = [];
  constructor(private faqService:FaqItemService){}
  ngOnInit(): void {
   this.findAllFaq();
  }

  findAllFaq(){
    this.faqService.findAll().subscribe({
      next:(data)=>{
        this.faqItems= data;
      }
    })
  }

  toggleFaq(item: FaqItem): void {
    item.isOpen = !item.isOpen;
  }
}