import { Component, Input, OnInit } from '@angular/core';
import { TravelArticle } from '../model/travelArticle';

@Component({
  selector: 'app-travel-presentation',
  templateUrl: './travel-presentation.component.html',
  styleUrls: ['./travel-presentation.component.scss']
})
export class TravelPresentationComponent implements OnInit {
  @Input() article!: TravelArticle;

  ngOnInit(): void {
    // Parse highlightsJson dès la réception
    if (this.article?.paragraphs) {
      this.article.paragraphs = this.article.paragraphs.map(p => ({
        ...p,
        highlights: this.parseJson(p.highlightsJson)
      }));
    }
  }

  highlightText(text: string, highlights?: string[]): string {
    if (!text) return '';
    const words = highlights || [];
    let result = text;

    words.forEach(word => {
      const regex = new RegExp(`(${this.escapeRegExp(word)})`, 'gi');
      result = result.replace(regex, `<span class="highlight">$1</span>`);
    });

    return result;
  }
  private parseJson(jsonStr: string): string[] {
    try {
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error('Invalid JSON:', jsonStr, e);
      return [];
    }
  }

  private escapeRegExp(string: string): string {
    // Échapper les caractères spéciaux dans les mots clés pour RegExp
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}