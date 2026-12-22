import { createContext, useContext, useEffect, useState } from 'react';
import useHistory from '../hooks/useHistory.js';
import { loadCloset, saveCloset } from '../db/storage.js';
import { THEMES, applyTheme } from '../themes.js';

export const EMPTY = { items: [], outfit: {}, model: null, theme: THEMES.classic };
const Ctx = createContext(null);
export const useCloset = () => useContext(Ctx);

export function ClosetProvider({ children }) {
  const history = useHistory(EMPTY);
  const [status, setStatus] = useState('loading');
  const { present, load, undo, redo } = history;

  useEffect(() => {
    loadCloset()
      .then(saved => { if (saved) load({ ...EMPTY, ...saved }); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, [load]);

  // Never save unless loading worked, so existing data is not overwritten.
  useEffect(() => {
    if (status === 'ready') saveCloset(present).catch(() => setStatus('error'));
  }, [present, status]);

  useEffect(() => applyTheme(present.theme), [present.theme]);

  useEffect(() => {
    const onKey = e => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z') return;
      e.preventDefault();
      e.shiftKey ? redo() : undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  if (status === 'loading') return <p className="m-4 rounded-md bg-card p-3 text-center text-card-foreground">Opening your closet…</p>;
  return (
    <Ctx.Provider value={history}>
      {status === 'error' && <p className="m-4 rounded-md bg-card p-3 text-center text-card-foreground">This browser could not save. Export a backup from Backup.</p>}
      {children}
    </Ctx.Provider>
  );
}
