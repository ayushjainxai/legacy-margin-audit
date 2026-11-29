import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { InputModule } from './components/InputModule';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import {
  DEFAULT_INPUTS,
  type AuditInputs,
  calculateMarginAudit,
} from './utils/auditEngine';

export default function App() {
  const [inputs, setInputs] = useState<AuditInputs>(DEFAULT_INPUTS);

  const results = useMemo(() => calculateMarginAudit(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#202124] flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1080px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-start lg:items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <InputModule inputs={inputs} onChange={setInputs} />
          <ExecutiveDashboard inputs={inputs} results={results} />
        </div>
      </main>
    </div>
  );
}
