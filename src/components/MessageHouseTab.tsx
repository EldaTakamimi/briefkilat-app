import React, { useState } from 'react';
import { AlertOctagon, Check, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { DoorstopSession } from '../types';

interface MessageHouseTabProps {
  session: DoorstopSession;
  onUpdateSession: (updater: (session: DoorstopSession) => DoorstopSession) => void;
}

export const MessageHouseTab: React.FC<MessageHouseTabProps> = ({
  session,
  onUpdateSession,
}) => {
  const [newRedLine, setNewRedLine] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const flashSaved = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  const handleUmbrellaChange = (value: string) => {
    onUpdateSession((prev) => ({
      ...prev,
      umbrellaMessage: value,
      updatedAt: new Date().toISOString(),
    }));
    flashSaved();
  };

  const handlePillarChange = (index: 0 | 1 | 2, value: string) => {
    onUpdateSession((prev) => {
      const nextPillars: [string, string, string] = [...prev.pillars] as [
        string,
        string,
        string,
      ];
      nextPillars[index] = value;
      return {
        ...prev,
        pillars: nextPillars,
        updatedAt: new Date().toISOString(),
      };
    });
    flashSaved();
  };

  const handleAddRedLine = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newRedLine.trim();
    if (!trimmed) return;
    onUpdateSession((prev) => ({
      ...prev,
      redLines: [...prev.redLines, trimmed],
      updatedAt: new Date().toISOString(),
    }));
    setNewRedLine('');
    flashSaved();
  };

  const handleUpdateRedLine = (index: number, value: string) => {
    onUpdateSession((prev) => {
      const next = [...prev.redLines];
      next[index] = value;
      return {
        ...prev,
        redLines: next,
        updatedAt: new Date().toISOString(),
      };
    });
    flashSaved();
  };

  const handleRemoveRedLine = (index: number) => {
    onUpdateSession((prev) => ({
      ...prev,
      redLines: prev.redLines.filter((_, i) => i !== index),
      updatedAt: new Date().toISOString(),
    }));
    flashSaved();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 leading-tight">
            Message House &amp; Red Lines
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Susun pesan inti, 3 pilar data, dan batas larangan ucap.
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
            <Check className="w-3.5 h-3.5" />
            <span>Tersimpan</span>
          </span>
        )}
      </div>

      {/* A. Pesan Payung Utama */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="umbrella-message"
            className="text-sm font-bold text-slate-900"
          >
            Pesan Payung Utama
          </label>
          <span className="text-xs text-slate-500">1 kalimat wajib diulang</span>
        </div>
        <textarea
          id="umbrella-message"
          rows={3}
          value={session.umbrellaMessage}
          onChange={(e) => handleUmbrellaChange(e.target.value)}
          placeholder="Tulis satu kalimat inti yang harus selalu kembali diucapkan narasumber..."
          className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 leading-relaxed placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
      </section>

      {/* B. 3 Pilar Bukti / Data Pendukung */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">
            3 Pilar Bukti &amp; Data Pendukung
          </h3>
          <span className="text-xs text-slate-500">Fakta penguat pesan</span>
        </div>

        <div className="space-y-2.5">
          {([0, 1, 2] as const).map((idx) => (
            <div key={idx} className="space-y-1">
              <label
                htmlFor={`pillar-${idx}`}
                className="block text-xs font-semibold text-slate-700"
              >
                0{idx + 1}. Pilar Bukti {idx + 1}
              </label>
              <textarea
                id={`pillar-${idx}`}
                rows={2}
                value={session.pillars[idx]}
                onChange={(e) => handlePillarChange(idx, e.target.value)}
                placeholder={`Masukkan angka resmi, bukti, atau langkah konkret pilar ${idx + 1}...`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 leading-snug placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
          ))}
        </div>
      </section>

      {/* C. Zona Merah / Red Lines */}
      <section className="rounded-2xl border border-red-200 bg-red-50/50 p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
            <h3 className="text-sm font-bold text-red-800">
              Zona Merah / Red Lines
            </h3>
          </div>
          <span className="text-xs font-medium text-red-700 tabular-nums">
            {session.redLines.length} poin larangan
          </span>
        </div>

        <p className="text-xs text-red-700/90 leading-relaxed">
          Informasi, angka mentah, atau diksi sensitif yang dilarang keras diucapkan di depan kamera.
        </p>

        {session.redLines.length === 0 ? (
          <div className="rounded-xl border border-red-200/80 bg-white px-3.5 py-3 text-xs text-slate-500 flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-500 shrink-0" />
            <span>Belum ada Red Line. Tambahkan di bawah untuk menjaga batas aman wawancara.</span>
          </div>
        ) : (
          <div className="space-y-2">
            {session.redLines.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-white p-2.5"
              >
                <span className="text-xs font-mono font-bold text-red-600 pt-2 pl-1 tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <textarea
                  rows={2}
                  value={item}
                  onChange={(e) => handleUpdateRedLine(idx, e.target.value)}
                  aria-label={`Poin Red Line ${idx + 1}`}
                  className="flex-1 resize-none border-0 bg-transparent px-1 py-1.5 text-sm text-slate-900 leading-snug focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveRedLine(idx)}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors shrink-0"
                  aria-label={`Hapus Red Line ${idx + 1}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleAddRedLine} className="flex items-stretch gap-2 pt-1">
          <input
            type="text"
            value={newRedLine}
            onChange={(e) => setNewRedLine(e.target.value)}
            placeholder="Tambah poin yang dilarang diucapkan..."
            className="flex-1 min-h-[44px] rounded-xl border border-red-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/15"
          />
          <button
            type="submit"
            disabled={!newRedLine.trim()}
            className="min-h-[44px] inline-flex items-center gap-1 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah</span>
          </button>
        </form>
      </section>
    </div>
  );
};
