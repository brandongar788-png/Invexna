/**
 * ActivityFeed — Vertical timeline widget for the Dashboard sidebar.
 * Props: items {Array<{ id, time, location, color (hex), message (html string) }>}
 */
import React from 'react';

const COLOR_MAP = {
  'bg-primary':            'bg-[#00288e] ring-[#00288e]/20',
  'bg-teal-400':           'bg-[#2dd4bf] ring-[#2dd4bf]/20',
  'bg-tertiary-container': 'bg-[#872d00] ring-[#872d00]/20',
};

const ActivityFeed = ({ items }) => (
  <div className="relative pl-6">
    {/* Vertical line shadow/glow */}
    <div className="absolute left-[6.5px] top-2 bottom-2 w-[1px] bg-slate-100" />

    <div className="flex flex-col gap-5">
      {items.map(({ id, time, location, color, message }) => (
        <div key={id} className="relative">
          <div className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-[3px] border-white shadow-sm ring-2 ${COLOR_MAP[color] || 'bg-[#00288e] ring-[#00288e]/20'}`} />
          <p className="text-[0.7rem] font-bold text-slate-500 mb-1">
            {time} <span className="mx-0.5">•</span> {location}
          </p>
          <p
            className="text-sm text-[#00288e] font-medium leading-[1.5]"
            dangerouslySetInnerHTML={{ __html: message }}
          />
        </div>
      ))}
    </div>
  </div>
);

export default ActivityFeed;
