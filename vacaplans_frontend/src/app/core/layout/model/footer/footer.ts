export interface FooterBottom {
  id: number;
  acknowledgementText: string;
  legalLinks: LegalLink[];
}

export interface LegalLink {
  text: string;
  url: string; 
}

