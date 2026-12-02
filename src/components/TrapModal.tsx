import React, { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TrapCategory, TrapPattern } from '../types';

interface TrapModalProps {
  isOpen: boolean;
  editingTrap: TrapPattern | null;
  canDelete: boolean;
  onClose: () => void;
  onSave: (payload: {
    category: TrapCategory;
    title: string;
    sampleTrap: string;
    pivotFormula: string;
  }) => void;
  onDelete?: (trapId: string) => void;
}

const CATEGORIES: TrapCategory[] = [
  'Spekulasi',
  'Menyalahkan',
  'Angka Belum Pasti',
  'Luar Topik',
];

export const TrapModal: React.FC<TrapModalProps> = ({
  isOpen,
  editingTrap,
  canDelete,
  onClose,
  onSave,
  onDelete,
}) => {
  const [category, setCategory] = useState<TrapCategory>('Spekulasi');
  const [title, setTitle] = useState('');
  const [sampleTrap, setSampleTrap] = useState('');
  const [pivotFormula, setPivotFormula] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingTrap) {
        setCategory(editingTrap.category);
        setTitle(editingTrap.title);
        setSampleTrap(editingTrap.sampleTrap);
        setPivotFormula(editingTrap.pivotFormula);
      } else {
        setCategory('Spekulasi');
        setTitle('');
        setSampleTrap('');
        setPivotFormula('');
      }
      setError('');
    }
  }, [isOpen, editingTrap]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !pivotFormula.trim()) {
      setError('Judul jurus dan kalimat pembelok wajib diisi.');
      return;
    }
    onSave({
      category,
      title: title.trim(),
      sampleTrap: sampleTrap.trim() || 'Pertanyaan pancingan wartawan...',
      pivotFormula: pivotFormula.trim(),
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
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="linear-trap-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0.96 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] rounded-t-3xl bg-[#0F1012] border-t border-white/[0.16] border-x border-white/[0.08] max-h-[90vh] flex flex-col overflow-hidden"
          >
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-9 h-1 rounded-full bg-white/[0.14]" aria-hidden="true" />
            </div>

            <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
              <h2 id="linear-trap-modal-title" className="text-sm font-bold text-white">
                {editingTrap ? 'Edit Jurus Anti-Jebakan' : 'Tambah Jurus Anti-Jebakan'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-[#8A8F98] hover:bg-white/[0.06] hover:text-white transition-colors"
                aria-label="Tutup modal jurus"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-3.5 overflow-y-auto">
              <div>
                <span className="block text-xs font-medium text-[#8A8F98] mb-1.5">
                  Kategori Jebakan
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
                            ? 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/45'
                            : 'bg-white/[0.03] text-[#8A8F98] border-white/[0.08] hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="linear-trap-title" className="block text-xs font-medium text-[#8A8F98] mb-1">
                  Judul Kartu Jebakan
                </label>
                <input
                  id="linear-trap-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Contoh: Spekulasi Kebijakan"
                  className="w-full min-h-[44px] rounded-2xl border border-white/[0.1] bg-[#08090A] px-3.5 py-2 text-sm text-white placeholder:text-[#8A8F98]/50 focus:border-[#5E6AD2] focus:outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label htmlFor="linear-trap-sample" className="block text-xs font-medium text-[#8A8F98] mb-1">
                  Contoh Pertanyaan Wartawan
                </label>
                <textarea
                  id="linear-trap-sample"
                  rows={2}
                  value={sampleTrap}
                  onChange={(e) => setSampleTrap(e.target.value)}
                  placeholder="Contoh: Bagaimana kalau nanti gagal lagi?"
                  className="w-full rounded-2xl border border-white/[0.1] bg-[#08090A] px-3.5 py-2 text-sm text-white placeholder:text-[#8A8F98]/50 focus:border-[#5E6AD2] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="linear-trap-pivot" className="block text-xs font-medium text-[#F59E0B] mb-1">
                  Kalimat Pembelok (Pivot)
                </label>
                <textarea
                  id="linear-trap-pivot"
                  rows={3}
                  value={pivotFormula}
                  onChange={(e) => {
                    setPivotFormula(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Tulis kalimat pembelok sebelum menyambung ke Fakta 01–03..."
                  className="w-full rounded-2xl border border-[#F59E0B]/35 bg-[#F59E0B]/5 px-3.5 py-2 text-sm text-white placeholder:text-[#8A8F98]/50 focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-[#EF4444]">{error}</p>}

              <div className="pt-2 flex items-center gap-2">
                {editingTrap && canDelete && onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(editingTrap.id)}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 transition-colors"
                    aria-label="Hapus jurus ini"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 min-h-[44px] rounded-2xl border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-sm font-medium text-white hover:bg-white/[0.08] transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] rounded-2xl bg-[#5E6AD2] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6B77DF] transition-colors"
                >
                  {editingTrap ? 'Simpan' : 'Tambahkan'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
