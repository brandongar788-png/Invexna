/**
 * BarChart — CSS-only grouped bar chart.
 * Restored original visual styling.
 */
import React from 'react';

const BarChart = ({ data }) => (
  <div className="flex items-end justify-between h-[200px] gap-3 px-1 mt-6">
    {data.map(({ day, inbound, outbound }) => (
      <div key={day} className="flex-1 flex flex-col items-center gap-2 group">
        <div className="w-full flex gap-1 items-end h-[170px]">
          <div
            className="flex-1 bg-[rgba(0,40,142,0.15)] hover:bg-[#00288e] rounded-t-[3px] transition-colors duration-200"
            style={{ height: `${inbound}%` }}
          />
          <div
            className="flex-1 bg-[rgba(45,212,191,0.2)] hover:bg-[#2dd4bf] rounded-t-[3px] transition-colors duration-200"
            style={{ height: `${outbound}%` }}
          />
        </div>
        <span className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-widest">{day}</span>
      </div>
    ))}
  </div>
);

export default BarChart;
