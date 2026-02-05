import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { API_CONFIG, ApiConfig } from 'src/app/shared/service/BaseService/apiConfig';
import { BaseService } from 'src/app/shared/service/BaseService/base.service';

@Injectable({
  providedIn: 'root'
})
export class FaqItemService extends BaseService<any> {

    constructor(http: HttpClient, @Inject(API_CONFIG) config: ApiConfig) {
      super(http, config);
      this.setPath('/faqItem'); 
    }
  
}
