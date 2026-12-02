import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  Edit3,
  MessageSquareQuote,
  Plus,
  Trash2,
} from 'lucide-react';
import { BRIDGE_PRESETS, BridgingQA, DoorstopSession } from '../types';
import { analyzeSoundbite } from '../utils/soundbite';

interface BridgingTabProps {
  session: DoorstopSession;
  onOpenCreateQA: () => void;
  onOpenEditQA: (qa: BridgingQA) => void;
  onUpdateQAInline: (qaId: string, patch: Partial<BridgingQA>) => void;
  onDeleteQA: (qaId: string) => void;
}

export const BridgingTab: React.FC<BridgingTabProps> = ({
  session,
  onOpenCreateQA,
  onOpenEditQA,
  onUpdateQAInline,
  onDeleteQA,
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [inlineEditId, setInlineEditId] = useState<string | null>(null);

  const getSoundbiteBadgeStyle = (tier: ReturnType<typeof analyzeSoundbite>['tier']) => {
    switch (tier) {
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
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 leading-tight">
            Matriks Taktik Bridging
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Antisipasi pertanyaan jebakan &amp; ukur durasi soundbite.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCreateQA}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Q&amp;A</span>
        </button>
      </div>

      {session.qaCards.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
          <MessageSquareQuote className="w-8 h-8 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">
              Belum ada kartu Q&amp;A jebakan
            </p>
            <p className="text-xs text-slate-500">
              Tambahkan pertanyaan tersulit wartawan beserta kalimat jembatan dan jawaban aman.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCreateQA}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Q&amp;A</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {session.qaCards.map((qa, index) => {
            const analysis = analyzeSoundbite(qa.safeAnswer);
            const isConfirming = confirmDeleteId === qa.id;
            const isInlineEditing = inlineEditId === qa.id;

            return (
              <article
                key={qa.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      Q{String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{analysis.wordCount} kata</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-semibold text-slate-700">
                      {analysis.formattedSeconds} detik
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setInlineEditId(isInlineEditing ? null : qa.id)
                      }
                      className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isInlineEditing
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {isInlineEditing ? 'Selesai' : 'Ubah Cepat'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEditQA(qa)}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                      aria-label={`Edit kartu Q&A ${index + 1}`}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(qa.id)}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                      aria-label={`Hapus kartu Q&A ${index + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {isInlineEditing ? (
                  <div className="space-y-3 pt-1">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Pertanyaan Jebakan Wartawan
                      </label>
                      <textarea
                        rows={2}
                        value={qa.trapQuestion}
                        onChange={(e) =>
                          onUpdateQAInline(qa.id, { trapQuestion: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:bg-white focus:border-slate-900 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-amber-800 mb-1">
                        Kalimat Jembatan
                      </label>
                      <div className="flex flex-wrap gap-1.5 mb-1.5">
                        {BRIDGE_PRESETS.slice(0, 3).map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() =>
                              onUpdateQAInline(qa.id, { bridgePhrase: preset })
                            }
                            className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors ${
                              qa.bridgePhrase === preset
                                ? 'bg-amber-100 border-amber-400 text-amber-950 font-semibold'
                                : 'bg-amber-50/70 border-amber-200 text-amber-900 hover:bg-amber-100'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={qa.bridgePhrase}
                        onChange={(e) =>
                          onUpdateQAInline(qa.id, { bridgePhrase: e.target.value })
                        }
                        className="w-full min-h-[40px] rounded-xl border border-amber-300 bg-amber-50/40 px-3 py-1.5 text-sm text-slate-900 focus:bg-white focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Jawaban Aman (Hitung Otomatis)
                      </label>
                      <textarea
                        rows={4}
                        value={qa.safeAnswer}
                        onChange={(e) =>
                          onUpdateQAInline(qa.id, { safeAnswer: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 leading-relaxed focus:bg-white focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-0.5">
                        Pertanyaan Jebakan
                      </p>
                      <p className="text-sm font-bold text-slate-900 leading-snug">
                        &ldquo;{qa.trapQuestion}&rdquo;
                      </p>
                    </div>

                    {qa.bridgePhrase && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 flex items-start gap-2">
                        <ArrowRightLeft className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                        <div className="text-xs text-amber-950">
                          <span className="font-semibold text-amber-800 block">
                            Kalimat Jembatan
                          </span>
                          <span className="font-medium">{qa.bridgePhrase}</span>
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5">
                      <p className="text-xs font-semibold text-slate-500 mb-1">
                        Jawaban Aman
                      </p>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {qa.safeAnswer}
                      </p>
                    </div>
                  </div>
                )}

                {/* Indikator Durasi Soundbite */}
                <div
                  className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 ${getSoundbiteBadgeStyle(
                    analysis.tier,
                  )}`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    {analysis.tier === 'ideal' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    {analysis.tier === 'short' && <AlertTriangle className="w-4 h-4 shrink-0" />}
                    {analysis.tier === 'long' && <AlertOctagon className="w-4 h-4 shrink-0" />}
                    {analysis.tier === 'empty' && <Clock className="w-4 h-4 shrink-0" />}
                    <span className="text-xs font-bold truncate">{analysis.label}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold tabular-nums shrink-0">
                    {analysis.wordCount} kata · {analysis.formattedSeconds}d
                  </span>
                </div>

                {isConfirming && (
                  <div className="pt-2 border-t border-red-100 bg-red-50/70 -mx-4 -mb-4 px-4 py-3 rounded-b-2xl flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-red-700">
                      Hapus kartu Q&amp;A ini?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteQA(qa.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[36px] rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        Ya, Hapus
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
