import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Presentation } from 'lucide-react';
import type { Dataset } from '../mediakit/data/types';
import { INITIAL_DATASET, loadDataset } from '../mediakit/data/load';
import { computeKpis, resolveView } from '../mediakit/data/view';

/**
 * "Aug 2025 – Jul 2026" → "Aug '25 – Jul '26". The Media Kit's own period
 * label, its years cut to two digits for the card's footer.
 */
const shortYears = (label: string): string => label.replace(/\b\d{2}(\d{2})\b/g, "'$1");

/**
 * The Media Kit card on the Contact page, opening into the four figures the
 * Media Kit itself opens with, so a sponsor can size up the audience without
 * leaving the form.
 *
 * The figures are the Media Kit's own, not a second reading of the sheet:
 * the same dataset, through the same resolveView and computeKpis, so the two
 * pages can never disagree. Like the Media Kit, it shows the snapshot baked at
 * build time first and then the live sheet — but only once the card is first
 * opened, so a visitor who never opens it never downloads the sheet.
 *
 * Closed, it is as slim as the link card it replaced. Open on the two-column
 * layout, it grows to end level with the form beside it — the column is
 * stretched to the form's height, and the card takes what is left of it — and
 * "Full Media Kit" sits on that bottom edge. From about 1100px wide its
 * figures fit beside the form at its shortest, before an interest is picked;
 * the height the form gains after that opens between the figures and the
 * link.
 */
export default function MediaKitSummary() {
  const [open, setOpen] = useState(false);
  // Set on the first open and never unset, so closing the card before the
  // sheet answers does not drop the reading.
  const [requested, setRequested] = useState(false);
  const [dataset, setDataset] = useState<Dataset>(INITIAL_DATASET);

  useEffect(() => {
    if (!requested) return;
    let alive = true;
    loadDataset().then((ds) => {
      if (!alive) return;
      setDataset((cur) => (JSON.stringify(ds) === JSON.stringify(cur) ? cur : ds));
    });
    return () => { alive = false; };
  }, [requested]);

  const view = useMemo(() => resolveView(dataset), [dataset]);
  const kpis = useMemo(() => computeKpis(view), [view]);

  const toggle = () => {
    setOpen(!open);
    setRequested(true);
  };

  return (
    // .card already transitions everything, flex-grow included, so the card
    // reaching down to the form needs no transition of its own; the rows below
    // borrow its curve to move in step with it. .card's rule also outranks a
    // plain motion-reduce utility, hence the !.
    <div
      className={`card flex flex-col motion-reduce:!transition-none has-[>button:hover]:border-brand-red/35 has-[>button:focus-visible]:ring-2 has-[>button:focus-visible]:ring-brand-red/30 ${open ? 'lg:grow' : ''}`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="media-kit-summary"
        className="group flex w-full items-center gap-4 rounded-2xl p-5 text-left focus-visible:outline-none"
      >
        <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center shrink-0"><Presentation size={18} className="text-white" /></div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">Media Kit</p>
          <p className="text-brand-white font-semibold leading-tight mt-0.5">Audience breakdown</p>
        </div>
        <ChevronDown
          size={18}
          className={`shrink-0 text-brand-grey transition-transform duration-300 group-hover:text-brand-red motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {/* Opens by animating its row from 0fr to 1fr, so the height follows the
          content rather than a guessed max-height. Hidden as well as shut, so
          its link cannot be tabbed to while it is out of sight; visibility
          switches only at the end of the close, so the figures stay in view
          as they fold away. */}
      <div
        id="media-kit-summary"
        className={`grid flex-1 transition-[grid-template-rows,visibility] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
      >
        <div className="flex min-h-0 flex-col overflow-hidden px-5">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-brand-black1/30 pt-4">
            {kpis.map((k) => (
              <div key={k.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs font-medium text-brand-grey">{k.label}</dt>
                <dd className="order-1 text-lg font-extrabold leading-none gradient-text">{k.value}</dd>
                {k.sub && <dd className="order-3 text-[11px] font-semibold text-brand-grey">{k.sub}</dd>}
              </div>
            ))}
          </dl>
          {/* Each half keeps to one line; where the two do not fit side by
              side, on the narrowest phones, the link drops below the period
              rather than both breaking in two. */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pb-5 pt-4">
            {view.label && <p className="whitespace-nowrap text-xs italic text-brand-grey">Period: {shortYears(view.label)}</p>}
            {/* The arrow is nudged, rather than the gap widened as on the
                site's left-aligned links: pinned right as this one is, a wider
                gap would slide the text left and leave the arrow standing
                still — and, where the row only just fits, push the link onto
                a line of its own. */}
            <Link to="/media-kit" className="group ml-auto flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand-red">
              Full Media Kit <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
