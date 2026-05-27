export interface Feedback {
  id: string;
  customerName: string;
  rating: number;
  content: string;
  productName?: string;
  createdAt: string;
}
