import { useReducer, useCallback } from 'react';

// Changes sharing a tag (one drag, one slider move) count as a single undo step.
function reducer(s, a) {
  switch (a.type) {
    case 'load': return { past: [], present: a.value, future: [], tag: null };
    case 'set': {
      const present = a.update(s.present);
      const merge = a.tag && a.tag === s.tag;
      return { past: merge ? s.past : [...s.past.slice(-49), s.present], present, future: [], tag: a.tag };
    }
    case 'commit': return { ...s, tag: null };
    case 'undo': return s.past.length
      ? { past: s.past.slice(0, -1), present: s.past.at(-1), future: [s.present, ...s.future], tag: null } : s;
    case 'redo': return s.future.length
      ? { past: [...s.past, s.present], present: s.future[0], future: s.future.slice(1), tag: null } : s;
    default: return s;
  }
}

export default function useHistory(initial) {
  const [s, dispatch] = useReducer(reducer, { past: [], present: initial, future: [], tag: null });
  return {
    present: s.present,
    canUndo: s.past.length > 0,
    canRedo: s.future.length > 0,
    load: useCallback(value => dispatch({ type: 'load', value }), []),
    set: useCallback((update, tag = null) => dispatch({ type: 'set', update, tag }), []),
    commit: useCallback(() => dispatch({ type: 'commit' }), []),
    undo: useCallback(() => dispatch({ type: 'undo' }), []),
    redo: useCallback(() => dispatch({ type: 'redo' }), []),
  };
}
