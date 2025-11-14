import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Control, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, EyeOff, Languages } from 'lucide-react';
import { BookFormData } from '@/schemas/bookSchema';

interface MultiLanguageTitleInputProps {
  control: Control<BookFormData>;
  name: 'title';
}

export const MultiLanguageTitleInput: React.FC<MultiLanguageTitleInputProps> = ({
  control,
  name,
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('en');
  const [previewMode, setPreviewMode] = useState(false);

  const languageConfig = [
    { code: 'en', label: t('form.titleEn'), flag: '🇬🇧', dir: 'ltr' },
    { code: 'ur', label: t('form.titleUr'), flag: '🇵🇰', dir: 'rtl' },
    { code: 'ar', label: t('form.titleAr'), flag: '🇸🇦', dir: 'rtl' },
    { code: 'gj', label: t('form.titleGj'), flag: '🇮🇳', dir: 'ltr' },
  ];

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const currentValue = field.value || { en: '', ur: '', ar: '', gj: '' };

        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <Label className="text-sm sm:text-base font-semibold flex items-center gap-2">
                <Languages className="w-4 h-4 sm:w-5 sm:h-5" />
                {t('form.title')}
              </Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPreviewMode(!previewMode)}
                className="gap-2 text-xs sm:text-sm w-full sm:w-auto"
              >
                {previewMode ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    {t('form.editMode')}
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    {t('form.previewMode')}
                  </>
                )}
              </Button>
            </div>

            <AnimatePresence mode="wait">
              {previewMode ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
                    <CardHeader className="p-4 sm:p-6">
                      <CardTitle className="text-base sm:text-lg">
                        {t('form.titlePreview')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6 pt-0">
                      {languageConfig.map((lang) => {
                        const value = currentValue[lang.code as keyof typeof currentValue];
                        if (!value) return null;

                        return (
                          <motion.div
                            key={lang.code}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="p-3 sm:p-4 rounded-lg bg-card border"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xl sm:text-2xl">{lang.flag}</span>
                              <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                                {lang.label}
                              </span>
                            </div>
                            <p
                              className="text-base sm:text-lg font-semibold break-words"
                              dir={lang.dir}
                            >
                              {value}
                            </p>
                          </motion.div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="edit"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
                      {languageConfig.map((lang) => (
                        <TabsTrigger
                          key={lang.code}
                          value={lang.code}
                          className="gap-1 sm:gap-2 text-xs sm:text-sm py-2"
                        >
                          <motion.span
                            whileHover={{ scale: 1.2 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                            className="text-base sm:text-xl"
                          >
                            {lang.flag}
                          </motion.span>
                          <span className="hidden sm:inline">{lang.label}</span>
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {languageConfig.map((lang) => (
                      <TabsContent key={lang.code} value={lang.code}>
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Input
                            placeholder={`${t('form.titlePlaceholder', { lang: lang.label })} ${
                              lang.code === 'en' ? t('form.titleRequired') : t('form.titleOptional')
                            }`}
                            value={currentValue[lang.code as keyof typeof currentValue] || ''}
                            onChange={(e) => {
                              field.onChange({
                                ...currentValue,
                                [lang.code]: e.target.value,
                              });
                            }}
                            dir={lang.dir}
                            className="text-base sm:text-lg"
                          />
                        </motion.div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </motion.div>
              )}
            </AnimatePresence>

            {fieldState.error && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-xs sm:text-sm text-destructive"
              >
                {typeof fieldState.error === 'string'
                  ? fieldState.error
                  : fieldState.error.message || 'This field is required'}
              </motion.p>
            )}
          </motion.div>
        );
      }}
    />
  );
};
