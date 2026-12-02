import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface InterviewLogSheetProps {
  isOpen: boolean;
  sessionTitle: string;
  isDark: boolean;
  onClose: () => void;
  onSave: (payload: { mediaOutlets: string; quotedPoints: string }) => void;
}

export const InterviewLogSheet: React.FC<InterviewLogSheetProps> = ({
  isOpen,
  sessionTitle,
  isDark,
  onClose,
  onSave,
}) => {
  const [mediaOutlets, setMediaOutlets] = useState('');
  const [quotedPoints, setQuotedPoints] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMediaOutlets('');
      setQuotedPoints('');
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaOutlets.trim() || !quotedPoints.trim()) {
      setError('Isi nama media yang hadir dan poin kutipan yang terucap.');
      return;
    }
    onSave({
      mediaOutlets: mediaOutlets.trim(),
      quotedPoints: quotedPoints.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-sheet-title"
    >
      <div
        className={`w-full max-w-[430px] rounded-t-3xl shadow-2xl border-t max-h-[90vh] flex flex-col ${
          isDark
            ? 'bg-slate-900 border-slate-700 text-slate-50'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="pt-3 pb-1 flex justify-center">
          <div
            className={`w-10 h-1.5 rounded-full ${isDark ? 'bg-slate-600' : 'bg-slate-300'}`}
            aria-hidden="true"
          />
        </div>

        <div
          className={`flex items-center justify-between px-5 py-3 border-b ${
            isDark ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <div>
            <h2 id="log-sheet-title" className="text-base font-bold">
              Catat Log Wawancara
            </h2>
            <p className={`text-xs truncate max-w-[280px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {sessionTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors ${
              isDark
                ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
            aria-label="Tutup catatan log"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          <div>
            <label htmlFor="media-outlets" className="block text-sm font-semibold mb-1.5">
              Media yang Hadir
            </label>
            <input
              id="media-outlets"
              type="text"
              value={mediaOutlets}
              onChange={(e) => {
                setMediaOutlets(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Kompas TV, CNN Indonesia, Detikcom"
              className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                isDark
                  ? 'border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus:border-amber-400 focus:ring-amber-400/20'
                  : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:ring-slate-900/10'
              }`}
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="quoted-points" className="block text-sm font-semibold mb-1.5">
              Poin Kutipan yang Terucap &amp; Catatan Lapangan
            </label>
            <textarea
              id="quoted-points"
              rows={4}
              value={quotedPoints}
              onChange={(e) => {
                setQuotedPoints(e.target.value);
                if (error) setError('');
              }}
              placeholder="Catat pesan utama yang berhasil terucap, pertanyaan lanjutan wartawan, atau tindak lanjut yang perlu disiapkan..."
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed focus:outline-none focus:ring-2 ${
                isDark
                  ? 'border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus:border-amber-400 focus:ring-amber-400/20'
                  : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:ring-slate-900/10'
              }`}
            />
          </div>

          {error && (
            <p className={`text-xs font-medium ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              {error}
            </p>
          )}

          <div className="pt-1 flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 min-h-[46px] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                isDark
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Batal
            </button>
            <button
              type="submit"
              className={`flex-1 min-h-[46px] rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                isDark
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              Simpan Log
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
