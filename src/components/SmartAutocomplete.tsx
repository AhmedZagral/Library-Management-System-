import { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { Control, Controller, UseFormSetValue } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Check, ChevronsUpDown, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BookFormData } from '@/schemas/bookSchema';
import { mockAuthors, mockGenres, mockPublishers } from '@/lib/mockData';

type EntityType = 'author' | 'genre' | 'publisher';

interface SmartAutocompleteProps<T extends EntityType> {
  control: Control<BookFormData>;
  setValue: UseFormSetValue<BookFormData>;
  type: T;
  label: string;
  multiple?: boolean;
}

export function SmartAutocomplete<T extends EntityType>({
  control,
  setValue,
  type,
  label,
  multiple = false,
}: SmartAutocompleteProps<T>) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // New entity form states
  const [newAuthorName, setNewAuthorName] = useState('');
  const [newAuthorNationality, setNewAuthorNationality] = useState('');
  const [newAuthorDescription, setNewAuthorDescription] = useState('');
  const [newAuthorContact, setNewAuthorContact] = useState('');

  const [newGenreName, setNewGenreName] = useState('');
  const [newGenreDescription, setNewGenreDescription] = useState('');

  const [newPublisherName, setNewPublisherName] = useState('');
  const [newPublisherCountry, setNewPublisherCountry] = useState('');
  const [newPublisherAddress, setNewPublisherAddress] = useState('');
  const [newPublisherPhone, setNewPublisherPhone] = useState('');
  const [newPublisherEmail, setNewPublisherEmail] = useState('');

  // Get mock data based on type
  const getMockData = () => {
    switch (type) {
      case 'author':
        return mockAuthors;
      case 'genre':
        return mockGenres;
      case 'publisher':
        return mockPublishers;
      default:
        return [];
    }
  };

  const mockData = getMockData();

  // Filter based on search
  const filteredData = mockData.filter((item: any) => {
    const searchLower = searchValue.toLowerCase();
    if (type === 'author') {
      return item.name.en.toLowerCase().includes(searchLower);
    }
    return item.name.toLowerCase().includes(searchLower);
  });

  const getDisplayName = (item: any) => {
    if (type === 'author') {
      return item.name.en;
    }
    return item.name;
  };

  const resetNewEntityForms = () => {
    setNewAuthorName('');
    setNewAuthorNationality('');
    setNewAuthorDescription('');
    setNewAuthorContact('');
    setNewGenreName('');
    setNewGenreDescription('');
    setNewPublisherName('');
    setNewPublisherCountry('');
    setNewPublisherAddress('');
    setNewPublisherPhone('');
    setNewPublisherEmail('');
  };

  const handleSaveNewEntity = () => {
    if (type === 'author') {
      const newAuthor = {
        name: { en: newAuthorName },
        nationality: newAuthorNationality,
        description: newAuthorDescription,
        contactDetails: newAuthorContact,
      };
      
      console.log('New Author Created:', newAuthor);
      alert(`✅ Author "${newAuthorName}" created successfully!`);
      
      // Add to form's newAuthors array
      setValue('newAuthors', [...(control._formValues.newAuthors || []), newAuthor]);
    } else if (type === 'genre') {
      const newGenre = {
        name: newGenreName,
        description: newGenreDescription,
      };
      
      console.log('New Genre Created:', newGenre);
      alert(`✅ Genre "${newGenreName}" created successfully!`);
      setValue('newGenre', newGenre);
    } else if (type === 'publisher') {
      const newPublisher = {
        name: newPublisherName,
        country: newPublisherCountry,
        address: newPublisherAddress,
        phone: newPublisherPhone,
        email: newPublisherEmail,
      };
      
      console.log('New Publisher Created:', newPublisher);
      alert(`✅ Publisher "${newPublisherName}" created successfully!`);
      setValue('newPublisher', newPublisher);
    }

    resetNewEntityForms();
    setIsCreating(false);
  };

  const renderNewEntityForm = () => {
    if (type === 'author') {
      return (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <Card className="border-2 border-dashed border-primary/50 bg-primary/5">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Create New Author</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsCreating(false);
                    resetNewEntityForms();
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Author Name (English)*</Label>
                  <Input
                    placeholder="e.g., Jane Austen"
                    value={newAuthorName}
                    onChange={(e) => setNewAuthorName(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Nationality*</Label>
                  <Input
                    placeholder="e.g., British, American"
                    value={newAuthorNationality}
                    onChange={(e) => setNewAuthorNationality(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Description*</Label>
                  <Input
                    placeholder="Brief description of the author"
                    value={newAuthorDescription}
                    onChange={(e) => setNewAuthorDescription(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Contact Details*</Label>
                  <Input
                    placeholder="Email or contact information"
                    value={newAuthorContact}
                    onChange={(e) => setNewAuthorContact(e.target.value)}
                  />
                </div>

                <Button
                  type="button"
                  className="w-full"
                  onClick={handleSaveNewEntity}
                  disabled={!newAuthorName || !newAuthorNationality || !newAuthorDescription || !newAuthorContact}
                >
                  Save New Author
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      );
    }

    if (type === 'genre') {
      return (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <Card className="border-2 border-dashed border-primary/50 bg-primary/5">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Create New Genre</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsCreating(false);
                    resetNewEntityForms();
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Genre Name*</Label>
                  <Input
                    placeholder="e.g., Science Fiction"
                    value={newGenreName}
                    onChange={(e) => setNewGenreName(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Description*</Label>
                  <Input
                    placeholder="Brief description of the genre"
                    value={newGenreDescription}
                    onChange={(e) => setNewGenreDescription(e.target.value)}
                  />
                </div>

                <Button
                  type="button"
                  className="w-full"
                  onClick={handleSaveNewEntity}
                  disabled={!newGenreName || !newGenreDescription}
                >
                  Save New Genre
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      );
    }

    if (type === 'publisher') {
      return (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <Card className="border-2 border-dashed border-primary/50 bg-primary/5">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Create New Publisher</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsCreating(false);
                    resetNewEntityForms();
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Publisher Name*</Label>
                  <Input
                    placeholder="e.g., Penguin Random House"
                    value={newPublisherName}
                    onChange={(e) => setNewPublisherName(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Country*</Label>
                  <Input
                    placeholder="e.g., USA"
                    value={newPublisherCountry}
                    onChange={(e) => setNewPublisherCountry(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Address*</Label>
                  <Input
                    placeholder="Full address"
                    value={newPublisherAddress}
                    onChange={(e) => setNewPublisherAddress(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Phone*</Label>
                    <Input
                      placeholder="+1-xxx-xxx-xxxx"
                      value={newPublisherPhone}
                      onChange={(e) => setNewPublisherPhone(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Email*</Label>
                    <Input
                      type="email"
                      placeholder="info@publisher.com"
                      value={newPublisherEmail}
                      onChange={(e) => setNewPublisherEmail(e.target.value)}
                    />
                  </div>
                </div>

                <Button
                  type="button"
                  className="w-full"
                  onClick={handleSaveNewEntity}
                  disabled={!newPublisherName || !newPublisherCountry || !newPublisherAddress || !newPublisherPhone || !newPublisherEmail}
                >
                  Save New Publisher
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-semibold">{label}</Label>

        {multiple ? (
          <Controller
            control={control}
            name="authorIds"
            render={({ field }) => {
              const selectedIds = field.value || [];
              const selectedAuthors = mockData.filter((item: any) =>
                selectedIds.includes(item.id)
              );

              return (
                <div className="space-y-3 mt-2">
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between"
                      >
                        {selectedIds.length > 0
                          ? `${selectedIds.length} author(s) selected`
                          : 'Select authors...'}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full p-0">
                      <Command>
                        <CommandInput
                          placeholder={`Search ${type}s...`}
                          value={searchValue}
                          onValueChange={setSearchValue}
                        />
                        <CommandEmpty>
                          <div className="p-4 text-center">
                            <p className="text-sm text-muted-foreground mb-3">
                              No {type} found.
                            </p>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setIsCreating(true);
                                setOpen(false);
                              }}
                              className="gap-2"
                            >
                              <Plus className="w-4 h-4" />
                              Create New {type.charAt(0).toUpperCase() + type.slice(1)}
                            </Button>
                          </div>
                        </CommandEmpty>
                        <CommandGroup>
                          {filteredData.map((item: any) => (
                            <CommandItem
                              key={item.id}
                              value={getDisplayName(item)}
                              onSelect={() => {
                                const newIds = selectedIds.includes(item.id)
                                  ? selectedIds.filter((id: number) => id !== item.id)
                                  : [...selectedIds, item.id];
                                field.onChange(newIds);
                              }}
                            >
                              <Check
                                className={cn(
                                  'mr-2 h-4 w-4',
                                  selectedIds.includes(item.id)
                                    ? 'opacity-100'
                                    : 'opacity-0'
                                )}
                              />
                              {getDisplayName(item)}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </Command>
                    </PopoverContent>
                  </Popover>

                  {/* Selected Authors Display */}
                  <AnimatePresence>
                    {selectedAuthors.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-wrap gap-2"
                      >
                        {selectedAuthors.map((author: any) => (
                          <motion.div
                            key={author.id}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                          >
                            <Badge variant="secondary" className="gap-2 pr-1">
                              {getDisplayName(author)}
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                                onClick={() => {
                                  field.onChange(
                                    selectedIds.filter((id: number) => id !== author.id)
                                  );
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </Badge>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsCreating(true)}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Author
                  </Button>
                </div>
              );
            }}
          />
        ) : (
          <Controller
            control={control}
            name={type === 'genre' ? 'genreId' : 'publisherId'}
            render={({ field }) => (
              <div className="space-y-3 mt-2">
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={open}
                      className="w-full justify-between"
                    >
                      {field.value
                        ? getDisplayName(
                            mockData.find((item: any) => item.id === field.value)
                          )
                        : `Select ${type}...`}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput
                        placeholder={`Search ${type}s...`}
                        value={searchValue}
                        onValueChange={setSearchValue}
                      />
                      <CommandEmpty>
                        <div className="p-4 text-center">
                          <p className="text-sm text-muted-foreground mb-3">
                            No {type} found.
                          </p>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setIsCreating(true);
                              setOpen(false);
                            }}
                            className="gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            Create New {type.charAt(0).toUpperCase() + type.slice(1)}
                          </Button>
                        </div>
                      </CommandEmpty>
                      <CommandGroup>
                        {filteredData.map((item: any) => (
                          <CommandItem
                            key={item.id}
                            value={getDisplayName(item)}
                            onSelect={() => {
                              field.onChange(item.id);
                              setOpen(false);
                            }}
                          >
                            <Check
                              className={cn(
                                'mr-2 h-4 w-4',
                                field.value === item.id ? 'opacity-100' : 'opacity-0'
                              )}
                            />
                            {getDisplayName(item)}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCreating(true)}
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create New {type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              </div>
            )}
          />
        )}
      </div>

      <AnimatePresence>{isCreating && renderNewEntityForm()}</AnimatePresence>
    </div>
  );
}
