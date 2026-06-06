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
    <div className="flex items-center space-x-2 p-4 bg-surface-card border border-border-subtle rounded-md">
      <label htmlFor="eruda-toggle" className="text-sm font-medium text-text-primary">
        Enable Mobile Debug Console (Eruda)
      </label>
      <button
        id="eruda-toggle"
        onClick={toggle}
        aria-pressed={enabled}
        className={`px-3 py-1 rounded text-white transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel outline-none ${
          enabled ? 'bg-accent-ops' : 'bg-surface-accent'
        }`}
      >
        {enabled ? 'On' : 'Off'}
      </button>
    </div>
  );
};
