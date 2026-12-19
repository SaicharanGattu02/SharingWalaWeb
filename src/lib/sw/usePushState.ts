'use client';
import { useState, useEffect } from 'react';
import { pushState, type PushState } from './push';

export function usePushState(id?: string | null) {
  const [state, setState] = useState<PushState>('unsupported');
  useEffect(() => {
    const refresh = () => setState(pushState(id));
    refresh();
    const events = ['focus', 'storage', 'sw-push-change'];
    events.forEach(name => window.addEventListener(name, refresh));
    return () => events.forEach(name => window.removeEventListener(name, refresh));
  }, [id]);
  return [state, setState] as const;
}
