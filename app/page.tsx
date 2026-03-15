"use client"

import RadarChart from '@/components/RadarChart';
import { data as dataSet } from '@/data/data';
import { AuditReport } from '@/data/types';

import NameList from '@/components/NameList';
import { useState } from 'react';

export default function Home() {
  const [selectedKey, setSelectedKey] = useState<string | null>("Jeffrin Tania");

  return (
    <div className="flex min-h-screen items-center justify-center dark font-sans">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-32 px-16 light sm:items-start">
        <NameList onSelectionChange={setSelectedKey} />
        <div className='flex min-h-screen w-full flex-col items-center justify-between py-32 px-16 bg-white sm:items-start'>
        {dataSet.filter(report => report.GC === selectedKey)
        .map((report: AuditReport, index) => (
          <div key={index} className="w-full">
            <RadarChart values={report} />
          </div>
        ))
        }
        </div>
      </main>
    </div>
  );
}
