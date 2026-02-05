import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
 
  title = 'hot';
  path:string='';

  constructor(
    private router:Router
  ){

  }
   ngOnInit(): void {
    this.router.events.subscribe(()=>{
      this.path=this.router.url;
    })
  }

  isLoginPage():boolean{
    return this.path === '/login'
  }
}
