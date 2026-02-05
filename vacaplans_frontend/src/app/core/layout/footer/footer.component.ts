import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { catchError, of, take, tap } from 'rxjs';
import { FooterBottom } from '../model/footer/footer';
import { FooterColumn } from '../model/footer/footerColumn';
import { FooterService } from '../service/footer/footer.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  footerBottom!: FooterBottom;
  newsletterForm: FormGroup;
  currentYear: number = new Date().getFullYear();

  footerColumns:FooterColumn[]=[];


  // Méthode pour gérer l'inscription à la newsletter
  onSubscribe(email: string) {
    console.log('Inscription à la newsletter avec l\'email:', email);
    // Logique pour l'inscription à la newsletter
  }

  constructor(
    private fb: FormBuilder,
    private footerService: FooterService
  ) {
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }
  ngOnInit(): void {
    this.findFooterBottom();
    this.findFooterColumns();
  }
 
 findFooterColumns():void{
   this.footerService.findFooterColumns().pipe(
    take(1),
    tap((data) =>{
      this.footerColumns=data;
      console.log("Chargement du donners " ,this.footerColumns)
    }),
    catchError((error)=>{
      return of(null);
    })
   ).subscribe();
 }
  findFooterBottom(): void { 
    this.footerService.findFooterBottem().pipe(
      take(1), // se désabonne après la première réponse
      tap((data) => {
        this.footerBottom = data;
        console.log(this.footerBottom)
      }),
      catchError((err) => {
        console.error('Erreur lors du chargement du footerBottom :', err);
        // si tu utilises ngx-toastr :
        return of(null); // éviter le crash du flux
      })
    ).subscribe();
  }

  onNewsletterSubmit(email: string) {
    if (email) {
      console.log('Newsletter subscription:', email);
      // Logique d'inscription à la newsletter
    }
  }

  onSubmit(): void {
    if (this.newsletterForm.valid) {
      console.log('Email soumis:', this.newsletterForm.value.email);
      // Ici, vous pouvez ajouter la logique pour envoyer l'email à votre API
      this.newsletterForm.reset();
    }
  }
}