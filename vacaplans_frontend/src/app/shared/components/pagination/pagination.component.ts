import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { Page } from '../../model/page/page';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent implements OnInit, OnChanges {
  
  @Input() pageNumber!: number;   // Numéro de page courant (0-based)
  @Input() pageSize!: number;     // Nombre d'éléments par page
  @Input() page!: Page<any>;      // Objet Page Spring Boot

  @Output() onPageNumberChange = new EventEmitter<number>();
  @Output() onPageSizeChange = new EventEmitter<number>();

  visiblePages: number[] = [];
  maxVisiblePages = 5; // nombre max de boutons de pages visibles

  ngOnInit() {
    this.updateVisiblePages();
  }

  ngOnChanges(changes: any) {
    if (changes.pageNumber || changes.page) {
      this.updateVisiblePages();
    }
  }

  get totalPages(): number {
    return this.page ? this.page.totalPages : 0;
  }

  get canGoPrevious(): boolean {
    return this.pageNumber > 0;
  }

  get canGoNext(): boolean {
    return this.page && !this.page.last;
  }

  get showFirstEllipsis(): boolean {
    return this.visiblePages.length > 0 && this.visiblePages[0] > 1;
  }

  get showLastEllipsis(): boolean {
    return this.visiblePages.length > 0 && this.visiblePages[this.visiblePages.length - 1] < this.totalPages;
  }

  get showFirstLast(): boolean {
    return this.totalPages > this.maxVisiblePages;
  }

  get showPrevNext(): boolean {
    return this.totalPages > 1;
  }

  updateVisiblePages() {
    if (!this.totalPages) return;

    const currentPage = this.pageNumber + 1; // passage à base 1
    let startPage = Math.max(1, currentPage - Math.floor(this.maxVisiblePages / 2));
    let endPage = startPage + this.maxVisiblePages - 1;

    if (endPage > this.totalPages) {
      endPage = this.totalPages;
      startPage = Math.max(1, endPage - this.maxVisiblePages + 1);
    }

    this.visiblePages = [];
    for (let i = startPage; i <= endPage; i++) {
      this.visiblePages.push(i);
    }
  }

  goToFirst() {
    if (!this.canGoPrevious) return;
    this.onPageNumberChange.emit(0);
  }

  goToLast() {
    if (!this.canGoNext) return;
    this.onPageNumberChange.emit(this.totalPages - 1);
  }

  goToNext() {
    if (!this.canGoNext) return;
    this.onPageNumberChange.emit(this.pageNumber + 1);
  }

  goToPrevious() {
    if (!this.canGoPrevious) return;
    this.onPageNumberChange.emit(this.pageNumber - 1);
  }

  goToPage(page: number) {
    this.onPageNumberChange.emit(page - 1); // conversion en index 0-based
  }
}