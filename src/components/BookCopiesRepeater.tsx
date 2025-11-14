import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Control, Controller, useFieldArray, UseFormSetValue } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Copy,
  Trash2,
  Sparkles,
  MapPin,
  Calendar,
  Package,
} from 'lucide-react';
import { BookFormData } from '@/schemas/bookSchema';
import { BookCopy } from '@/types/book.types';
import { generateBarcode } from '@/lib/mockData';

interface BookCopiesRepeaterProps {
  control: Control<BookFormData>;
  setValue: UseFormSetValue<BookFormData>;
}

export const BookCopiesRepeater: React.FC<BookCopiesRepeaterProps> = ({
  control,
  setValue,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'copies',
  });

  const [generatingBarcode, setGeneratingBarcode] = useState<number | null>(null);

  const handleGenerateBarcode = (index: number) => {
    setGeneratingBarcode(index);

    // Simulate barcode generation animation
    setTimeout(() => {
      const newBarcode = generateBarcode();
      setValue(`copies.${index}.barcode`, newBarcode);
      setGeneratingBarcode(null);
    }, 1000);
  };

  const handleDuplicate = (copy: BookCopy) => {
    const duplicated: BookCopy = {
      ...copy,
      barcode: generateBarcode(),
      notes: `${copy.notes} (Duplicated)`,
    };
    append(duplicated);
  };

  const handleAddNew = () => {
    const newCopy: BookCopy = {
      barcode: '',
      locationBuildNumber: '',
      locationAisleNumber: '',
      locationRackNumber: '',
      locationShelveNumber: '',
      status: 'AVAILABLE',
      condition: 'New',
      purchaseDate: new Date().toISOString().split('T')[0],
      notes: '',
    };
    append(newCopy);
  };

  const getStatusColor = (status: BookCopy['status']) => {
    const colors = {
      AVAILABLE: 'bg-green-500/10 text-green-700 border-green-500/20',
      LOANED: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
      RESERVED: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
      DAMAGED: 'bg-orange-500/10 text-orange-700 border-orange-500/20',
      MISSING: 'bg-red-500/10 text-red-700 border-red-500/20',
    };
    return colors[status];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Package className="w-5 h-5" />
            Book Copies
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage physical copies of this book
          </p>
        </div>
        <Badge variant="outline" className="text-lg px-3 py-1">
          {fields.length} {fields.length === 1 ? 'Copy' : 'Copies'}
        </Badge>
      </div>

      <AnimatePresence mode="popLayout">
        {fields.map((field, index) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
            }}
            layout
          >
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    Copy #{index + 1}
                    <Controller
                      control={control}
                      name={`copies.${index}.status`}
                      render={({ field }) => (
                        <Badge
                          className={`${getStatusColor(field.value)} border`}
                        >
                          {field.value}
                        </Badge>
                      )}
                    />
                  </CardTitle>

                  <div className="flex gap-2">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleDuplicate(field)}
                        className="gap-2"
                      >
                        <Copy className="w-4 h-4" />
                        Duplicate
                      </Button>
                    </motion.div>

                    {fields.length > 1 && (
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => remove(index)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Barcode */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    Barcode
                    <Badge variant="secondary" className="text-xs">
                      Unique
                    </Badge>
                  </Label>
                  <div className="flex gap-2">
                    <Controller
                      control={control}
                      name={`copies.${index}.barcode`}
                      render={({ field, fieldState }) => (
                        <div className="flex-1 space-y-1">
                          <Input
                            {...field}
                            placeholder="Enter or generate barcode"
                            className={`font-mono ${
                              generatingBarcode === index ? 'animate-pulse' : ''
                            }`}
                            disabled={generatingBarcode === index}
                          />
                          {fieldState.error && (
                            <p className="text-xs text-destructive">
                              {fieldState.error.message}
                            </p>
                          )}
                        </div>
                      )}
                    />

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => handleGenerateBarcode(index)}
                        disabled={generatingBarcode === index}
                        className="gap-2"
                      >
                        <motion.div
                          animate={
                            generatingBarcode === index
                              ? { rotate: 360 }
                              : { rotate: 0 }
                          }
                          transition={{
                            duration: 1,
                            repeat: generatingBarcode === index ? Infinity : 0,
                            ease: 'linear',
                          }}
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.div>
                        {generatingBarcode === index ? 'Generating...' : 'Generate'}
                      </Button>
                    </motion.div>
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location
                  </Label>
                  <div className="grid grid-cols-4 gap-3">
                    <Controller
                      control={control}
                      name={`copies.${index}.locationBuildNumber`}
                      render={({ field }) => (
                        <div>
                          <Input {...field} placeholder="Building" />
                        </div>
                      )}
                    />
                    <Controller
                      control={control}
                      name={`copies.${index}.locationAisleNumber`}
                      render={({ field }) => (
                        <Input {...field} placeholder="Aisle" />
                      )}
                    />
                    <Controller
                      control={control}
                      name={`copies.${index}.locationRackNumber`}
                      render={({ field }) => (
                        <Input {...field} placeholder="Rack" />
                      )}
                    />
                    <Controller
                      control={control}
                      name={`copies.${index}.locationShelveNumber`}
                      render={({ field }) => (
                        <Input {...field} placeholder="Shelve" />
                      )}
                    />
                  </div>
                </div>

                {/* Status & Condition */}
                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    control={control}
                    name={`copies.${index}.status`}
                    render={({ field }) => (
                      <div className="space-y-2">
                        <Label>Status</Label>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AVAILABLE">Available</SelectItem>
                            <SelectItem value="LOANED">Loaned</SelectItem>
                            <SelectItem value="RESERVED">Reserved</SelectItem>
                            <SelectItem value="DAMAGED">Damaged</SelectItem>
                            <SelectItem value="MISSING">Missing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  />

                  <Controller
                    control={control}
                    name={`copies.${index}.condition`}
                    render={({ field }) => (
                      <div className="space-y-2">
                        <Label>Condition</Label>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="New">New</SelectItem>
                            <SelectItem value="Like New">Like New</SelectItem>
                            <SelectItem value="Good">Good</SelectItem>
                            <SelectItem value="Fair">Fair</SelectItem>
                            <SelectItem value="Poor">Poor</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  />
                </div>

                {/* Purchase Date */}
                <Controller
                  control={control}
                  name={`copies.${index}.purchaseDate`}
                  render={({ field }) => (
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Purchase Date
                      </Label>
                      <Input {...field} type="date" />
                    </div>
                  )}
                />

                {/* Notes */}
                <Controller
                  control={control}
                  name={`copies.${index}.notes`}
                  render={({ field }) => (
                    <div className="space-y-2">
                      <Label>Notes</Label>
                      <Textarea
                        {...field}
                        placeholder="Additional notes about this copy..."
                        rows={3}
                      />
                    </div>
                  )}
                />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        <Button
          type="button"
          variant="outline"
          className="w-full h-16 border-2 border-dashed border-primary/50 hover:border-primary hover:bg-primary/5 gap-2"
          onClick={handleAddNew}
        >
          <Plus className="w-5 h-5" />
          Add New Copy
        </Button>
      </motion.div>
    </div>
  );
};
