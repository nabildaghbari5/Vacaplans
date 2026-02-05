export interface FooterColumn {
  title: string;
  newsletter: boolean;
  description?: string;
  links: { text: string; url: string }[];
}