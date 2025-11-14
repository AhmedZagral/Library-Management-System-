import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  BookOpen,
  Info,
  Database,
  Package,
  Save,
  ChevronRight,
} from 'lucide-react';
import { bookFormSchema, BookFormData } from '@/schemas/bookSchema';
import { MultiLanguageTitleInput } from './MultiLanguageTitleInput';
import { SmartAutocomplete } from './SmartAutocomplete';
import { BookCopiesRepeater } from './BookCopiesRepeater';

export const BookManagementForm: React.FC = () => {
  const [openSections, setOpenSections] = useState<string[]>(['basic-info']);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const form = useForm<BookFormData>({
    resolver: zodResolver(bookFormSchema),
    defaultValues: {
      isbn: '',
      title: { en: '', ur: '', ar: '', gj: '' },
      edition: '',
      publicationYear: new Date().getFullYear(),
      language: '',
      numberOfPages: 1,
      description: '',
      notes: '',
      manuscript: false,
      authorIds: [],
      newAuthors: [],
      genreId: undefined,
      newGenre: undefined,
      publisherId: undefined,
      newPublisher: undefined,
      copies: [
        {
          barcode: '',
          locationBuildNumber: '',
          locationAisleNumber: '',
          locationRackNumber: '',
          locationShelveNumber: '',
          status: 'AVAILABLE',
          condition: 'New',
          purchaseDate: new Date().toISOString().split('T')[0],
          notes: '',
        },
      ],
      relations: [],
    },
  });

  const onSubmit = (data: BookFormData) => {
    console.log('=== FINAL BOOK DATA ===');
    console.log(JSON.stringify(data, null, 2));
    console.log('======================');

    alert(t('form.saveSuccess'));
    navigate('/');
  };

  const sectionVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto' as const,
      transition: {
        duration: 0.3,
        ease: 'easeOut' as const,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: 'easeIn' as const,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto p-3 sm:p-6"
    >
      <Card className="border-2 shadow-lg">
        <CardContent className="p-4 sm:pt-6">
          <div className="mb-6 sm:mb-8">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl sm:text-3xl font-bold flex items-center gap-2 sm:gap-3"
            >
              <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
              <span className="truncate">{t('form.addTitle')}</span>
            </motion.h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-2">
              {t('form.subtitle')}
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
              <Accordion
                type="multiple"
                value={openSections}
                onValueChange={setOpenSections}
                className="space-y-3 sm:space-y-4"
              >
                {/* SECTION 1: Basic Info */}
                <AccordionItem
                  value="basic-info"
                  className="border-2 rounded-lg px-3 sm:px-4 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="hover:no-underline py-3 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Info className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span className="text-base sm:text-lg font-semibold">
                        {t('form.basicInfo')}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <motion.div
                      variants={sectionVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="space-y-4 sm:space-y-6 pt-4"
                    >
                      {/* ISBN */}
                      <FormField
                        control={form.control}
                        name="isbn"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm sm:text-base">
                              {t('form.isbn')}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={t('form.isbnPlaceholder')} 
                                {...field}
                                className="text-sm sm:text-base"
                              />
                            </FormControl>
                            <FormMessage className="text-xs sm:text-sm" />
                          </FormItem>
                        )}
                      />

                      {/* Multi-Language Title */}
                      <MultiLanguageTitleInput control={form.control} name="title" />

                      {/* Edition & Publication Year */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <FormField
                          control={form.control}
                          name="edition"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm sm:text-base">
                                {t('form.edition')}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={t('form.editionPlaceholder')} 
                                  {...field}
                                  className="text-sm sm:text-base"
                                />
                              </FormControl>
                              <FormMessage className="text-xs sm:text-sm" />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="publicationYear"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm sm:text-base">
                                {t('form.publicationYear')}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  {...field}
                                  onChange={(e) => {
                                    const value = parseInt(e.target.value);
                                    field.onChange(isNaN(value) ? new Date().getFullYear() : value);
                                  }}
                                  className="text-sm sm:text-base"
                                />
                              </FormControl>
                              <FormMessage className="text-xs sm:text-sm" />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Language & Pages */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <FormField
                          control={form.control}
                          name="language"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm sm:text-base">
                                {t('form.language')}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={t('form.languagePlaceholder')} 
                                  {...field}
                                  className="text-sm sm:text-base"
                                />
                              </FormControl>
                              <FormMessage className="text-xs sm:text-sm" />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="numberOfPages"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm sm:text-base">
                                {t('form.numberOfPages')}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  {...field}
                                  onChange={(e) => {
                                    const value = parseInt(e.target.value);
                                    field.onChange(isNaN(value) ? 1 : value);
                                  }}
                                  className="text-sm sm:text-base"
                                />
                              </FormControl>
                              <FormMessage className="text-xs sm:text-sm" />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Description */}
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm sm:text-base">
                              {t('form.description')}
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder={t('form.descriptionPlaceholder')}
                                rows={4}
                                {...field}
                                className="text-sm sm:text-base resize-none"
                              />
                            </FormControl>
                            <FormMessage className="text-xs sm:text-sm" />
                          </FormItem>
                        )}
                      />

                      {/* Notes */}
                      <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm sm:text-base">
                              {t('form.notes')}
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder={t('form.notesPlaceholder')}
                                rows={3}
                                {...field}
                                className="text-sm sm:text-base resize-none"
                              />
                            </FormControl>
                            <FormMessage className="text-xs sm:text-sm" />
                          </FormItem>
                        )}
                      />

                      {/* Manuscript Checkbox */}
                      <FormField
                        control={form.control}
                        name="manuscript"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-3 sm:p-4">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm sm:text-base">
                                {t('form.manuscript')}
                              </FormLabel>
                              <FormDescription className="text-xs sm:text-sm">
                                {t('form.manuscriptDescription')}
                              </FormDescription>
                            </div>
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>

                {/* SECTION 2: Metadata */}
                <AccordionItem
                  value="metadata"
                  className="border-2 rounded-lg px-3 sm:px-4 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="hover:no-underline py-3 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Database className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span className="text-base sm:text-lg font-semibold">
                        {t('form.metadata')}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <motion.div
                      variants={sectionVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="space-y-4 sm:space-y-6 pt-4"
                    >
                      {/* Authors */}
                      <SmartAutocomplete
                        control={form.control}
                        setValue={form.setValue}
                        type="author"
                        label={t('form.authors')}
                        multiple
                      />

                      <Separator />

                      {/* Genre */}
                      <SmartAutocomplete
                        control={form.control}
                        setValue={form.setValue}
                        type="genre"
                        label={t('form.genre')}
                      />

                      <Separator />

                      {/* Publisher */}
                      <SmartAutocomplete
                        control={form.control}
                        setValue={form.setValue}
                        type="publisher"
                        label={t('form.publisher')}
                      />
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>

                {/* SECTION 3: Book Copies */}
                <AccordionItem
                  value="copies"
                  className="border-2 rounded-lg px-3 sm:px-4 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="hover:no-underline py-3 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Package className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span className="text-base sm:text-lg font-semibold">
                        {t('form.bookCopies')}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <motion.div
                      variants={sectionVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="pt-4"
                    >
                      <BookCopiesRepeater
                        control={form.control}
                        setValue={form.setValue}
                      />
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="pt-4 sm:pt-6"
              >
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 sm:h-14 text-base sm:text-lg gap-2 sm:gap-3"
                >
                  <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t('form.saveBook')}
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </motion.div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
