import React, { useState, useEffect } from 'react';
import { isErudaEnabled, setErudaEnabled } from '../../utils/ErudaManager';

export const ErudaToggle: React.FC = () => {
  const [enabled, setEnabled] = useState(isErudaEnabled());

  useEffect(() => {
    setEnabled(isErudaEnabled());
  }, []);

  const toggle = () => {
    const newState = !enabled;
    setErudaEnabled(newState);
    setEnabled(newState);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-surface-card border border-border-subtle rounded-lg shadow-sm">
      <label htmlFor="eruda-toggle" className="text-sm font-medium text-text-primary">
        Mobile Debug Console (Eruda)
      </label>
      <button
        id="eruda-toggle"
        onClick={toggle}
        aria-pressed={enabled}
        className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all outline-none focus-visible:ring-2 focus-visible:ring-accent-intel/50 ${
          enabled
            ? 'bg-accent-ops text-surface-base'
            : 'bg-surface-accent text-text-subtle hover:text-text-primary'
        }`}
      >
        {enabled ? 'Active' : 'Disabled'}
      </button>
    </div>
  );
};
