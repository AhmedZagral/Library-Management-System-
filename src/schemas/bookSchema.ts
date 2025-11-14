import { z } from 'zod';

const multiLangStringSchema = z.object({
  en: z.string().min(1, 'English translation is required'),
  ur: z.string().optional(),
  ar: z.string().optional(),
  gj: z.string().optional(),
});

const authorSchema = z.object({
  id: z.number(),
  name: multiLangStringSchema,
  nationality: z.string().min(1, 'Nationality is required'),
  description: z.string().min(1, 'Description is required'),
  contactDetails: z.string().min(1, 'Contact details are required'),
});

const newAuthorSchema = authorSchema.omit({ id: true });

const genreSchema = z.object({
  id: z.number(),
  name: z.string().min(1, 'Genre name is required'),
  description: z.string().min(1, 'Description is required'),
});

const newGenreSchema = genreSchema.omit({ id: true });

const publisherSchema = z.object({
  id: z.number(),
  name: z.string().min(1, 'Publisher name is required'),
  country: z.string().min(1, 'Country is required'),
  address: z.string().min(1, 'Address is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email address'),
});

const newPublisherSchema = publisherSchema.omit({ id: true });

const bookCopySchema = z.object({
  barcode: z.string().min(10, 'Barcode must be at least 10 characters'),
  locationBuildNumber: z.string().min(1, 'Building number is required'),
  locationAisleNumber: z.string().min(1, 'Aisle number is required'),
  locationRackNumber: z.string().min(1, 'Rack number is required'),
  locationShelveNumber: z.string().min(1, 'Shelve number is required'),
  status: z.enum(['AVAILABLE', 'LOANED', 'RESERVED', 'DAMAGED', 'MISSING']),
  condition: z.enum(['New', 'Like New', 'Good', 'Fair', 'Poor']),
  purchaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  notes: z.string(),
});

const bookRelationSchema = z.object({
  relatedBookId: z.number(),
  relationType: z.enum(['series', 'companion', 'previous_edition', 'other']),
});

export const bookFormSchema = z.object({
  // Basic Info
  isbn: z.string().min(10, 'ISBN must be at least 10 characters'),
  title: multiLangStringSchema,
  edition: z.string().min(1, 'Edition is required'),
  publicationYear: z.number().min(1000).max(new Date().getFullYear() + 1),
  language: z.string().min(1, 'Language is required'),
  numberOfPages: z.number().min(1, 'Must be at least 1 page'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  notes: z.string(),
  manuscript: z.boolean(),

  // Metadata
  authorIds: z.array(z.number()),
  newAuthors: z.array(newAuthorSchema),

  genreId: z.number().optional(),
  newGenre: newGenreSchema.optional(),

  publisherId: z.number().optional(),
  newPublisher: newPublisherSchema.optional(),

  // Copies & Relations
  copies: z.array(bookCopySchema).min(1, 'At least one copy is required'),
  relations: z.array(bookRelationSchema),
});

export type BookFormData = z.infer<typeof bookFormSchema>;
