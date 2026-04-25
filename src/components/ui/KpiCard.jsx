/**
 * KpiCard
 * ───────
 * Reusable KPI card used on the Dashboard metric ribbon.
 *
 * Props:
 *   icon        {string}  Material Symbol icon name
 *   iconBg      {string}  Tailwind class for the icon background (e.g. "bg-primary-fixed")
 *   iconColor   {string}  Tailwind class for the icon color    (e.g. "text-primary")
 *   badge       {string}  Small badge text shown top-right      (e.g. "+12.4%")
 *   badgeColor  {string}  Tailwind text color for the badge     (e.g. "text-secondary")
 *   label       {string}  Uppercase subtitle below the number   (e.g. "Total Stock")
 *   value       {string}  Large number or text                  (e.g. "14,282")
 *   highlight   {boolean} When true the card turns blue on hover
 *   accent      {string}  Optional left border color class      (e.g. "border-error")
 */
import React from 'react';

const KpiCard = ({
  icon,
  iconBg,
  iconColor,
  badge,
  badgeColor,
  label,
  value,
  highlight = false,
  accent,
}) => {
  const accentBorder = accent ? `border-l-4 ${accent}` : '';
  const highlightGroup = highlight ? 'group hover:bg-primary transition-all duration-300' : '';

  return (
    <div
      className={`bg-surface-container-lowest p-6 rounded-xl shadow-sm shadow-blue-900/5 ${accentBorder} ${highlightGroup}`}
    >
      <div className="flex justify-between items-start mb-4">
        <span
          className={`material-symbols-outlined p-2 rounded-lg ${iconBg} ${iconColor} ${
            highlight ? 'group-hover:bg-white/20 group-hover:text-white' : ''
          }`}
        >
          {icon}
        </span>
        {badge && (
          <span className={`text-xs font-bold ${badgeColor} ${highlight ? 'group-hover:text-secondary-fixed' : ''}`}>
            {badge}
          </span>
        )}
      </div>

      <p className={`text-xs font-bold uppercase tracking-wider text-on-surface-variant ${highlight ? 'group-hover:text-white/70' : ''}`}>
        {label}
      </p>

      <h3 className={`text-3xl font-black text-primary mt-1 font-headline ${highlight ? 'group-hover:text-white' : ''}`}>
        {value}
      </h3>
    </div>
  );
};

export default KpiCard;
