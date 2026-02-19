import { useState, useMemo } from 'react';
import { FloatingHearts } from './components/FloatingHearts';
import { ProposalCard } from './components/ProposalCard';
import { Celebration } from './components/Celebration';

function getNameFromQuery(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return params.get('name')?.trim() ?? '';
}

function App() {
  const [phase, setPhase] = useState<'asking' | 'celebrating'>('asking');
  const name = useMemo(getNameFromQuery, []);

  return (
    <>
      <FloatingHearts />
      {phase === 'asking' && (
        <ProposalCard name={name} onYes={() => setPhase('celebrating')} />
      )}
      {phase === 'celebrating' && <Celebration />}
    </>
  );
}

export default App;
