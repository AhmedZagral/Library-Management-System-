import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, Plus, BookOpen, Edit, Trash2 } from 'lucide-react';
import { mockBooks } from '@/lib/mockData';

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const navigate = useNavigate();

  const filteredBooks = mockBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'available' && book.availableCopies > 0) ||
      (statusFilter === 'unavailable' && book.availableCopies === 0);

    return matchesSearch && matchesStatus;
  });

  const getAvailabilityBadge = (available: number, total: number) => {
    const percentage = (available / total) * 100;

    if (percentage === 0) {
      return (
        <Badge className="bg-red-500/10 text-red-700 border-red-500/20 border text-xs">
          {t('dashboard.statusOutOfStock')}
        </Badge>
      );
    }
    if (percentage < 50) {
      return (
        <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20 border text-xs">
          {t('dashboard.statusLowStock')}
        </Badge>
      );
    }
    return (
      <Badge className="bg-green-500/10 text-green-700 border-green-500/20 border text-xs">
        {t('dashboard.statusInStock')}
      </Badge>
    );
  };

  const handleEdit = (bookId: number) => {
    navigate(`/edit-book/${bookId}`);
  };

  const handleDeleteClick = (bookId: number) => {
    setSelectedBookId(bookId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    console.log(`Book with ID ${selectedBookId} deleted`);
    alert(t('dashboard.deleteSuccess'));
    setDeleteDialogOpen(false);
    setSelectedBookId(null);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto p-3 sm:p-6 space-y-4 sm:space-y-6"
      >
        {/* Header */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <CardTitle className="text-xl sm:text-2xl truncate">
                    {t('dashboard.title')}
                  </CardTitle>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 truncate">
                    {t('dashboard.subtitle')}
                  </p>
                </div>
              </div>
              <Button 
                className="gap-2 w-full sm:w-auto" 
                onClick={() => navigate('/add-book')}
              >
                <Plus className="w-4 h-4" />
                <span className="truncate">{t('nav.addBook')}</span>
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-4 sm:pt-6">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              {/* Search Input */}
              <motion.div
                className="flex-1 relative"
                whileFocus={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={t('dashboard.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </motion.div>

              {/* Status Filter */}
              <div className="w-full sm:w-64">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="gap-2 w-full">
                    <Filter className="w-4 h-4" />
                    <SelectValue placeholder={t('dashboard.filterAll')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('dashboard.filterAll')}</SelectItem>
                    <SelectItem value="available">{t('dashboard.filterAvailable')}</SelectItem>
                    <SelectItem value="unavailable">{t('dashboard.filterUnavailable')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Books Table - Desktop */}
        <Card className="hidden md:block">
          <CardContent className="pt-6">
            <Table>
              <TableCaption>
                {t('dashboard.showing', { count: filteredBooks.length, total: mockBooks.length })}
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30%]">{t('dashboard.tableTitle')}</TableHead>
                  <TableHead>{t('dashboard.tableISBN')}</TableHead>
                  <TableHead>{t('dashboard.tableAuthor')}</TableHead>
                  <TableHead className="text-center">{t('dashboard.tableAvailableCopies')}</TableHead>
                  <TableHead className="text-center">{t('dashboard.tableStatus')}</TableHead>
                  <TableHead className="text-center">{t('dashboard.tableActions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book, index) => (
                  <motion.tr
                    key={book.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-medium">{book.title}</TableCell>
                    <TableCell className="font-mono text-sm">{book.isbn}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="font-semibold text-base">
                        {book.availableCopies} / {book.totalCopies}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {getAvailabilityBadge(book.availableCopies, book.totalCopies)}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(book.id)}
                            className="gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            {t('dashboard.editButton')}
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteClick(book.id)}
                            className="gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            {t('dashboard.deleteButton')}
                          </Button>
                        </motion.div>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Books Cards - Mobile */}
        <div className="md:hidden space-y-3">
          <p className="text-sm text-muted-foreground px-2">
            {t('dashboard.showing', { count: filteredBooks.length, total: mockBooks.length })}
          </p>
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base truncate">{book.title}</h3>
                      <p className="text-sm text-muted-foreground truncate">{book.author}</p>
                      <p className="text-xs text-muted-foreground font-mono mt-1">{book.isbn}</p>
                    </div>
                    {getAvailabilityBadge(book.availableCopies, book.totalCopies)}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <Badge variant="outline" className="text-sm">
                      {book.availableCopies} / {book.totalCopies}
                    </Badge>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(book.id)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteClick(book.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="max-w-[90vw] sm:max-w-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>{t('dashboard.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('dashboard.deleteConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="w-full sm:w-auto">
              {t('dashboard.deleteConfirmCancel')}
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm} 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 w-full sm:w-auto"
            >
              {t('dashboard.deleteConfirmDelete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
