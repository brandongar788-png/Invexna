/**
 * StatusBadge — Pill badge for stock status.
 * Props: status {'In Stock' | 'Low Stock' | 'Out of Stock' | 'Critical' | 'Restock' | 'Urgent'}
 */
import React from 'react';

const STATUS_CLASSES = {
  'In Stock':     'bg-secondary-container text-on-secondary-container',
  'Low Stock':    'bg-tertiary-container/10 text-tertiary-container',
  'Out of Stock': 'bg-error-container text-on-error-container',
  'Critical':     'bg-error-container text-on-error-container',
  'Restock':      'bg-tertiary-fixed text-on-tertiary-fixed',
  'Urgent':       'bg-error-container text-on-error-container',
};

const StatusBadge = ({ status }) => {
  const classes = STATUS_CLASSES[status] || 'bg-surface-container font-on-surface-variant';
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-widest whitespace-nowrap shadow-sm ${classes}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
