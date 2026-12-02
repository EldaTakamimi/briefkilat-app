import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DoorstopSession, SessionStatus } from '../types';

interface AgendaSheetProps {
  isOpen: boolean;
  editingSession: DoorstopSession | null;
  onClose: () => void;
  onSave: (payload: { title: string; context: string; status: SessionStatus }) => void;
}

export const AgendaSheet: React.FC<AgendaSheetProps> = ({
  isOpen,
  editingSession,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [context, setContext] = useState('');
  const [status, setStatus] = useState<SessionStatus>('Draf');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingSession) {
        setTitle(editingSession.title);
        setContext(editingSession.context);
        setStatus(editingSession.status);
      } else {
        setTitle('');
        setContext('');
        setStatus('Draf');
      }
      setError('');
    }
  }, [isOpen, editingSession]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Judul agenda wawancara wajib diisi.');
      return;
    }
    onSave({
      title: trimmedTitle,
      context: context.trim(),
      status,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="agenda-sheet-title"
    >
      <div className="w-full max-w-[430px] rounded-t-3xl bg-white shadow-2xl border-t border-slate-200 max-h-[90vh] flex flex-col">
        <div className="pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
          <h2 id="agenda-sheet-title" className="text-base font-bold text-slate-900">
            {editingSession ? 'Edit Agenda Doorstop' : 'Tambah Agenda Baru'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            aria-label="Tutup panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          <div>
            <label htmlFor="agenda-title" className="block text-sm font-semibold text-slate-900 mb-1.5">
              Topik / Judul Agenda
            </label>
            <input
              id="agenda-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Klarifikasi Penyesuaian Tarif Layanan"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              autoFocus
            />
            {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
          </div>

          <div>
            <label htmlFor="agenda-context" className="block text-sm font-semibold text-slate-900 mb-1.5">
              Lokasi & Konteks Singkat
            </label>
            <input
              id="agenda-context"
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Contoh: Selasar Gedung Utama · Usai Rapat Dengar Pendapat"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-900 mb-1.5">
              Status Kesiapan Materi
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              {(['Draf', 'Siap Tayang'] as SessionStatus[]).map((option) => {
                const isSelected = status === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStatus(option)}
                    className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? option === 'Siap Tayang'
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[46px] rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              {editingSession ? 'Simpan Perubahan' : 'Buat Agenda'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
