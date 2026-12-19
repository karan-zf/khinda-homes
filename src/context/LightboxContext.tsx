import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { MediaItem } from '../data/media';
import Lightbox from '../components/Lightbox';

interface LightboxState {
  items: MediaItem[];
  index: number;
  onSyncIndex?: (index: number) => void;
}

interface LightboxContextValue {
  isOpen: boolean;
  openLightbox: (
    items: MediaItem[],
    index: number,
    onSyncIndex?: (index: number) => void
  ) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue>({
  isOpen: false,
  openLightbox: () => {},
  closeLightbox: () => {},
});

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LightboxState | null>(null);

  const openLightbox = useCallback(
    (items: MediaItem[], index: number, onSyncIndex?: (index: number) => void) => {
      if (items.length === 0) return;
      setState({ items, index, onSyncIndex });
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setState(null);
  }, []);

  const handleChangeIndex = useCallback((nextIdx: number) => {
    setState((prev) => {
      if (!prev) return null;
      prev.onSyncIndex?.(nextIdx);
      return { ...prev, index: nextIdx };
    });
  }, []);

  return (
    <LightboxContext.Provider value={{ isOpen: Boolean(state), openLightbox, closeLightbox }}>
      {children}
      {state && (
        <Lightbox
          items={state.items}
          index={state.index}
          onClose={closeLightbox}
          onChangeIndex={handleChangeIndex}
        />
      )}
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  return useContext(LightboxContext);
}
