import React, { useEffect, useState } from 'react';
import { AlertOctagon, AlertTriangle, CheckCircle2, Clock, X } from 'lucide-react';
import { BRIDGE_PRESETS, BridgingQA } from '../types';
import { analyzeSoundbite } from '../utils/soundbite';

interface QASheetProps {
  isOpen: boolean;
  editingQA: BridgingQA | null;
  onClose: () => void;
  onSave: (payload: {
    trapQuestion: string;
    bridgePhrase: string;
    safeAnswer: string;
  }) => void;
}

export const QASheet: React.FC<QASheetProps> = ({
  isOpen,
  editingQA,
  onClose,
  onSave,
}) => {
  const [trapQuestion, setTrapQuestion] = useState('');
  const [bridgePhrase, setBridgePhrase] = useState(BRIDGE_PRESETS[0]);
  const [safeAnswer, setSafeAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingQA) {
        setTrapQuestion(editingQA.trapQuestion);
        setBridgePhrase(editingQA.bridgePhrase);
        setSafeAnswer(editingQA.safeAnswer);
      } else {
        setTrapQuestion('');
        setBridgePhrase(BRIDGE_PRESETS[0]);
        setSafeAnswer('');
      }
      setError('');
    }
  }, [isOpen, editingQA]);

  if (!isOpen) return null;

  const analysis = analyzeSoundbite(safeAnswer);

  const handleSelectPreset = (preset: string) => {
    setBridgePhrase(preset);
    if (!safeAnswer.trim()) {
      setSafeAnswer(`${preset} `);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trapQuestion.trim()) {
      setError('Pertanyaan jebakan wartawan wajib diisi.');
      return;
    }
    if (!safeAnswer.trim()) {
      setError('Jawaban aman wajib diisi.');
      return;
    }
    onSave({
      trapQuestion: trapQuestion.trim(),
      bridgePhrase: bridgePhrase.trim(),
      safeAnswer: safeAnswer.trim(),
    });
  };

  const getBadgeClasses = () => {
    switch (analysis.tier) {
      case 'ideal':
        return 'bg-emerald-50 border-emerald-200 text-emerald-800';
      case 'short':
        return 'bg-amber-50 border-amber-200 text-amber-800';
      case 'long':
        return 'bg-red-50 border-red-200 text-red-700';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-600';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qa-sheet-title"
    >
      <div className="w-full max-w-[430px] rounded-t-3xl bg-white shadow-2xl border-t border-slate-200 max-h-[92vh] flex flex-col">
        <div className="pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
          <h2 id="qa-sheet-title" className="text-base font-bold text-slate-900">
            {editingQA ? 'Edit Kartu Bridging Q&A' : 'Tambah Kartu Bridging Q&A'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            aria-label="Tutup panel Q&A"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          <div>
            <label htmlFor="trap-question" className="block text-sm font-semibold text-slate-900 mb-1.5">
              Pertanyaan Jebakan Wartawan
            </label>
            <textarea
              id="trap-question"
              rows={2}
              value={trapQuestion}
              onChange={(e) => {
                setTrapQuestion(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Apakah kebijakan ini membuktikan pengawasan internal Anda kecolongan?"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="bridge-phrase" className="block text-sm font-semibold text-slate-900">
              Kalimat Jembatan (Bridging)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {BRIDGE_PRESETS.slice(0, 3).map((preset) => {
                const isSelected = bridgePhrase === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`min-h-[36px] rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-amber-100 border-amber-400 text-amber-950 font-semibold'
                        : 'bg-amber-50/60 border-amber-200 text-amber-900 hover:bg-amber-100/70'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
            <input
              id="bridge-phrase"
              type="text"
              value={bridgePhrase}
              onChange={(e) => setBridgePhrase(e.target.value)}
              placeholder="Atau ketik kalimat jembatan sendiri..."
              className="w-full min-h-[44px] rounded-xl border border-amber-300 bg-amber-50/40 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="safe-answer" className="text-sm font-semibold text-slate-900">
                Jawaban Aman (Soundbite)
              </label>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {analysis.wordCount} kata · {analysis.formattedSeconds} detik
              </span>
            </div>
            <textarea
              id="safe-answer"
              rows={4}
              value={safeAnswer}
              onChange={(e) => {
                setSafeAnswer(e.target.value);
                if (error) setError('');
              }}
              placeholder="Ketik jawaban aman siap kutip (target ideal 22–48 kata untuk 10–22 detik)..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 leading-relaxed placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />

            {/* Kalkulator Durasi Soundbite Real-Time */}
            <div
              className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${getBadgeClasses()}`}
            >
              <div className="flex items-center gap-2 min-w-0">
                {analysis.tier === 'ideal' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                {analysis.tier === 'short' && <AlertTriangle className="w-4 h-4 shrink-0" />}
                {analysis.tier === 'long' && <AlertOctagon className="w-4 h-4 shrink-0" />}
                {analysis.tier === 'empty' && <Clock className="w-4 h-4 shrink-0" />}
                <span className="text-xs font-bold truncate">{analysis.label}</span>
              </div>
              <span className="text-xs font-mono font-semibold tabular-nums shrink-0">
                {analysis.formattedSeconds}s / 22s
              </span>
            </div>
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <div className="pt-1 flex items-center gap-2.5">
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
              {editingQA ? 'Simpan Q&A' : 'Tambahkan Q&A'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
