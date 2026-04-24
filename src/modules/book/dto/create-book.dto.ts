export class CreateBookDto {
  title: string;
  author: string;
  categoryId: string;
  description?: string;
  coverImage?: string;
  pdfUrl?: string;
}
