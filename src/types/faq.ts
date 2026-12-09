export interface Faq {
  question: string;
  answer: string | [before: string, emphasis: string, after: string];
}
