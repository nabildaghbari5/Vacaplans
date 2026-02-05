export interface TravelArticle {
  title: string;
  subtitle: string;
  paragraphs: Paragraph[];

}

export interface Paragraph {
  htmlContent: string; 
  highlightsJson: string;      // c’est bien une string JSON
  highlights?: string[];       // ajouté pour stocker le tableau parsé
}  