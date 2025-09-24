import { useEffect } from 'react';

interface KeyboardShortcuts {
  onApply?: () => void;
  onReject?: () => void;
  onUndo?: () => void;
}

export const useKeyboardShortcuts = ({ onApply, onReject, onUndo }: KeyboardShortcuts) => {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key.toLowerCase()) {
        case 'enter':
          event.preventDefault();
          onApply?.();
          break;
        case 'escape':
          event.preventDefault();
          onReject?.();
          break;
        case 'u':
          if (!event.ctrlKey && !event.metaKey) {
            event.preventDefault();
            onUndo?.();
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [onApply, onReject, onUndo]);
};