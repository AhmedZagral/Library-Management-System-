// Define the core data structure for the Book Management Form
export type MultiLangString = {
  en: string;
  ur?: string; // Urdu
  ar?: string; // Arabic
  gj?: string; // Gujarati
};

export type Author = {
  id: number; // For existing authors
  name: MultiLangString;
  nationality: string;
  description: string;
  contactDetails: string;
};

export type Genre = {
  id: number; // For existing genre
  name: string;
  description: string;
};

export type Publisher = {
  id: number; // For existing publisher
  name: string;
  country: string;
  address: string;
  phone: string;
  email: string;
};

export type BookCopy = {
  // Barcode must be unique. Auto-generated on creation/duplicate.
  barcode: string;
  locationBuildNumber: string;
  locationAisleNumber: string;
  locationRackNumber: string;
  locationShelveNumber: string;
  status: 'AVAILABLE' | 'LOANED' | 'RESERVED' | 'DAMAGED' | 'MISSING';
  condition: 'New' | 'Like New' | 'Good' | 'Fair' | 'Poor';
  purchaseDate: string; // ISO date string (YYYY-MM-DD)
  notes: string;
};

export type BookRelation = {
  relatedBookId: number;
  relationType: 'series' | 'companion' | 'previous_edition' | 'other';
};

// Main form output structure
export interface BookData {
  // Basic Info
  isbn: string;
  title: MultiLangString;
  edition: string;
  publicationYear: number;
  language: string;
  numberOfPages: number;
  description: string;
  notes: string;
  manuscript: boolean; // Boolean checkbox

  // Metadata (Smart Autocomplete Logic)
  authorIds: number[];
  newAuthors: Omit<Author, 'id'>[]; // Details for newly created authors

  genreId?: number; // Optional ID for existing genre
  newGenre?: Omit<Genre, 'id'>; // Details for a newly created genre

  publisherId?: number; // Optional ID for existing publisher
  newPublisher?: Omit<Publisher, 'id'>; // Details for a newly created publisher

  // Copies & Relations
  copies: BookCopy[];
  relations: BookRelation[];
}
