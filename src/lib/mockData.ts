import { Author, Genre, Publisher } from '@/types/book.types';

export const mockAuthors: Author[] = [
  {
    id: 1,
    name: { en: 'J.K. Rowling', ur: 'جے کے راؤلنگ' },
    nationality: 'British',
    description: 'Author of Harry Potter series',
    contactDetails: 'jkrowling@example.com',
  },
  {
    id: 2,
    name: { en: 'George R.R. Martin', ur: 'جارج آر آر مارٹن' },
    nationality: 'American',
    description: 'Author of A Song of Ice and Fire',
    contactDetails: 'grrm@example.com',
  },
  {
    id: 3,
    name: { en: 'Agatha Christie' },
    nationality: 'British',
    description: 'Mystery novelist',
    contactDetails: 'achristie@example.com',
  },
];

export const mockGenres: Genre[] = [
  { id: 1, name: 'Fantasy', description: 'Fantasy fiction' },
  { id: 2, name: 'Mystery', description: 'Mystery and detective fiction' },
  { id: 3, name: 'Science Fiction', description: 'Speculative science fiction' },
  { id: 4, name: 'Historical Fiction', description: 'Historical narratives' },
];

export const mockPublishers: Publisher[] = [
  {
    id: 1,
    name: 'Penguin Random House',
    country: 'USA',
    address: '1745 Broadway, New York, NY 10019',
    phone: '+1-212-782-9000',
    email: 'info@penguinrandomhouse.com',
  },
  {
    id: 2,
    name: 'HarperCollins',
    country: 'USA',
    address: '195 Broadway, New York, NY 10007',
    phone: '+1-212-207-7000',
    email: 'info@harpercollins.com',
  },
  {
    id: 3,
    name: 'Bloomsbury Publishing',
    country: 'UK',
    address: '50 Bedford Square, London WC1B 3DP',
    phone: '+44-20-7631-5600',
    email: 'contact@bloomsbury.com',
  },
];

export const mockBooks = [
  {
    id: 1,
    title: "Harry Potter and the Philosopher's Stone",
    isbn: '9780747532699',
    author: 'J.K. Rowling',
    totalCopies: 5,
    availableCopies: 3,
  },
  {
    id: 2,
    title: 'A Game of Thrones',
    isbn: '9780553103540',
    author: 'George R.R. Martin',
    totalCopies: 3,
    availableCopies: 1,
  },
  {
    id: 3,
    title: 'Murder on the Orient Express',
    isbn: '9780062693662',
    author: 'Agatha Christie',
    totalCopies: 4,
    availableCopies: 0,
  },
];

// Barcode generator utility
export const generateBarcode = (): string => {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};
