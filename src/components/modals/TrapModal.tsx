import React, { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTranslation } from '../../i18n/appTranslations';
import { TrapCategory, TrapPattern } from '../../types/brief';

interface TrapModalProps {
  isOpen: boolean;
  editingTrap: TrapPattern | null;
  canDelete: boolean;
  t: AppTranslation;
  onClose: () => void;
  onSave: (payload: {
    category: TrapCategory;
    label: string;
    sampleQuestion: string;
    pivotPhrase: string;
    recommendedFactOrder: 1 | 2 | 3;
  }) => void;
  onDelete?: (trapId: string) => void;
}

const CATEGORIES: TrapCategory[] = [
  'spekulasi',
  'menyalahkan',
  'angka',
  'luar_topik',
];

export const TrapModal: React.FC<TrapModalProps> = ({
  isOpen,
  editingTrap,
  canDelete,
  t,
  onClose,
  onSave,
  onDelete,
}) => {
  const [category, setCategory] = useState<TrapCategory>('spekulasi');
  const [label, setLabel] = useState('');
  const [sampleQuestion, setSampleQuestion] = useState('');
  const [pivotPhrase, setPivotPhrase] = useState('');
  const [recommendedFactOrder, setRecommendedFactOrder] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingTrap) {
        setCategory(editingTrap.category);
        setLabel(editingTrap.label);
        setSampleQuestion(editingTrap.sampleQuestion);
        setPivotPhrase(editingTrap.pivotPhrase);
        setRecommendedFactOrder(editingTrap.recommendedFactOrder);
      } else {
        setCategory('spekulasi');
        setLabel('');
        setSampleQuestion('');
        setPivotPhrase('');
        setRecommendedFactOrder(1);
      }
      setError('');
    }
  }, [isOpen, editingTrap]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !pivotPhrase.trim()) {
      setError(t.trapModal.validationError);
      return;
    }
    onSave({
      category,
      label: label.trim(),
      sampleQuestion: sampleQuestion.trim() || 'Bagaimana tanggapan Anda?',
      pivotPhrase: pivotPhrase.trim(),
      recommendedFactOrder,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={editingTrap ? t.trapModal.titleEdit : t.trapModal.titleAdd}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0.96 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] rounded-t-[22px] specular-surface-3 max-h-[90vh] flex flex-col overflow-hidden"
          >
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-9 h-1 rounded-full bg-white/[0.16]" aria-hidden="true" />
            </div>

            <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#F7F8F8]">
                {editingTrap ? t.trapModal.titleEdit : t.trapModal.titleAdd}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8] transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-3.5 overflow-y-auto">
              <div>
                <span className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                  {t.trapModal.categoryLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`min-h-[32px] rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40'
                            : 'bg-[#15171A] text-[#9CA3AF] border-white/[0.08] hover:text-[#F7F8F8]'
                        }`}
                      >
                        {t.trapRouter.categories[cat]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="trap-label-input" className="block text-xs font-medium text-[#9CA3AF] mb-1">
                  {t.trapModal.titleLabel}
                </label>
                <input
                  id="trap-label-input"
                  type="text"
                  value={label}
                  onChange={(e) => {
                    setLabel(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.trapModal.titlePlaceholder}
                  className="w-full min-h-[44px] rounded-[10px] border border-white/[0.1] bg-[#15171A] px-3.5 py-2 text-sm text-[#F7F8F8] placeholder:text-[#6B7280] focus:border-[#5E6AD2] focus:outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label htmlFor="trap-sample-input" className="block text-xs font-medium text-[#9CA3AF] mb-1">
                  {t.trapModal.sampleLabel}
                </label>
                <textarea
                  id="trap-sample-input"
                  rows={2}
                  value={sampleQuestion}
                  onChange={(e) => setSampleQuestion(e.target.value)}
                  placeholder={t.trapModal.samplePlaceholder}
                  className="w-full rounded-[10px] border border-white/[0.1] bg-[#15171A] px-3.5 py-2 text-sm text-[#F7F8F8] placeholder:text-[#6B7280] focus:border-[#5E6AD2] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="trap-pivot-input" className="block text-xs font-medium text-[#F59E0B] mb-1">
                  {t.trapModal.pivotLabel}
                </label>
                <textarea
                  id="trap-pivot-input"
                  rows={3}
                  value={pivotPhrase}
                  onChange={(e) => {
                    setPivotPhrase(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.trapModal.pivotPlaceholder}
                  className="w-full rounded-[10px] border border-[#F59E0B]/32 bg-[#F59E0B]/[0.08] px-3.5 py-2 text-sm text-[#F7F8F8] placeholder:text-[#6B7280] focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                  {t.trapModal.factOrderLabel}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((ord) => (
                    <button
                      key={ord}
                      type="button"
                      onClick={() => setRecommendedFactOrder(ord)}
                      className={`min-h-[36px] rounded-[10px] font-mono text-xs font-semibold border transition-colors ${
                        recommendedFactOrder === ord
                          ? 'bg-[#10B981]/15 border-[#10B981]/40 text-[#10B981]'
                          : 'bg-[#15171A] border-white/[0.08] text-[#9CA3AF] hover:text-[#F7F8F8]'
                      }`}
                    >
                      0{ord}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-xs text-[#EF4444]">{error}</p>}

              <div className="pt-2 flex items-center gap-2">
                {editingTrap && canDelete && onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(editingTrap.id)}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[10px] border border-[#EF4444]/38 bg-[#EF4444]/12 text-[#EF4444] hover:bg-[#EF4444]/20 transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 min-h-[44px] rounded-[10px] border border-white/[0.1] bg-[#15171A] px-4 py-2 text-sm font-medium text-[#F7F8F8] hover:bg-white/[0.08] transition-colors"
                >
                  {t.trapModal.cancel}
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] rounded-[10px] bg-[#5E6AD2] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6B77DF] transition-colors"
                >
                  {editingTrap ? t.trapModal.save : t.trapModal.add}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
