import React from 'react';

/**
 * PageShell – shared page container used by every top-level page.
 *
 * Structure (matches the Association Migration reference design):
 *   <div min-h-screen bg-slate-50>          ← full viewport, light gray bg
 *     <LoadingOverlay />                    ← (passed through children)
 *
 *     <header bg-white border-b>            ← white top-bar
 *       icon  |  title + subtitle           ← left
 *       rightSlot                           ← right (badge, button, etc.)
 *     </header>
 *
 *     <main max-w-[1500px] px-8 py-6>       ← scrollable content area
 *       {children}
 *     </main>
 *   </div>
 *
 * Props:
 *   icon        – React node rendered in an orange-tinted circle
 *   title       – string, page heading
 *   subtitle    – string, description line
 *   rightSlot   – optional React node shown at the right of the header bar
 *   children    – page content (goes in <main>)
 *   maxWidth    – optional override, default 'max-w-[1500px]'
 */
export function PageShell({
  icon,
  title,
  subtitle,
  rightSlot,
  children,
  maxWidth = 'max-w-[1500px]',
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── White header bar ───────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200 px-8 py-5">
        <div className={`w-full ${maxWidth} flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-9 h-9 rounded-xl bg-[#ff7a59]/10 flex items-center justify-center shrink-0">
                <span className="text-[#ff7a59]">{icon}</span>
              </div>
            )}
            <div>
              <h1 className="text-[15px] font-bold text-slate-800">{title}</h1>
              {subtitle && (
                <p className="text-[12px] text-slate-500 mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>

      {/* ── Scrollable content area ────────────────────────────────────── */}
      <div className={`w-full ${maxWidth} px-8 py-6 flex flex-col gap-6`}>
        {children}
      </div>
    </div>
  );
}

export default PageShell;
