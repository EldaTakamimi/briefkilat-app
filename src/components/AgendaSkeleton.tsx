import React from 'react';
import { MainTab } from '../types';

interface AgendaSkeletonProps {
  activeTab: MainTab;
}

export const AgendaSkeleton: React.FC<AgendaSkeletonProps> = ({ activeTab }) => {
  if (activeTab === 'anti-jebakan') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="h-5 w-36 rounded-lg linear-skeleton" />
            <div className="h-3 w-52 rounded-md linear-skeleton" />
          </div>
          <div className="h-9 w-28 rounded-full linear-skeleton" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-[124px] rounded-2xl border border-white/[0.06] linear-skeleton"
            />
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'mode-saku') {
    return (
      <div className="space-y-4">
        <div className="h-11 w-full rounded-full border border-white/[0.06] linear-skeleton" />
        <div className="h-10 w-full rounded-2xl border border-white/[0.06] linear-skeleton" />
        <div className="space-y-2.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-[82px] rounded-2xl border border-white/[0.06] linear-skeleton"
            />
          ))}
        </div>
        <div className="h-[92px] rounded-2xl border border-white/[0.06] linear-skeleton" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <div className="h-5 w-32 rounded-lg linear-skeleton" />
          <div className="h-3 w-48 rounded-md linear-skeleton" />
        </div>
        <div className="h-6 w-28 rounded-full linear-skeleton" />
      </div>
      <div className="space-y-2.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[94px] rounded-2xl border border-white/[0.06] linear-skeleton"
          />
        ))}
      </div>
      <div className="h-[112px] rounded-2xl border border-white/[0.06] linear-skeleton" />
    </div>
  );
};
