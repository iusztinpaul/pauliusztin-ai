import { useState } from 'react';
import { Check } from 'lucide-react';
import { PACKAGES, type SponsorshipPackage } from '../data/sponsorship';

/**
 * The sponsorship packages as a choice inside the contact form, so a sponsor
 * can name one without leaving for the Media Kit and coming back.
 *
 * Required, and one of three, so the cards are radio buttons underneath:
 * Tab enters the group, the arrow keys move the choice, and a screen reader
 * hears "radio button, 2 of 3". The radios themselves are visually hidden;
 * each card is drawn around its radio and label.
 *
 * What a package is and what it includes is told one of two ways, by what the
 * device can do. With a pointer that hovers, a bubble shows over the card on
 * hover or keyboard focus. A touch screen has no hover — and iOS would spend
 * the first tap opening a bubble instead of choosing the package — so there
 * the chosen card opens up to show it, while the others stay slim and in
 * reach for switching. Tapping the open card again closes it; the package
 * stays chosen, as the form needs one.
 */
export default function PackagePicker({
  value,
  onChange,
  missing,
}: {
  value: string;
  onChange: (slug: string) => void;
  /** The form was sent without a package. */
  missing: boolean;
}) {
  // Whether the chosen card is open, on touch. Choosing a package opens it.
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col gap-2">
      <span id="package-label" className="text-xs font-semibold uppercase tracking-wider text-brand-grey">Package</span>
      {/* items-start, so a card opening on a touch tablet's three-column row
          does not stretch the two beside it. */}
      <div role="radiogroup" aria-labelledby="package-label" aria-required="true" className="grid items-start gap-2 sm:grid-cols-3">
        {PACKAGES.map((p) => {
          const on = p.slug === value;
          const expanded = on && open;
          const fromLabel = p.fromLabel ?? 'From';
          const inputId = `package-${p.slug}`;
          const bubbleId = `${inputId}-bubble`;
          // Radio, label, bubble and details are siblings rather than nested
          // in the label: inside it, their text would become part of the
          // radio's name. Siblings also let the bubble answer the radio's
          // keyboard focus (peer).
          return (
            <div
              key={p.slug}
              className={`group relative rounded-xl border bg-brand-black3 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-red/30 ${on ? 'border-brand-red' : 'border-brand-black1/50 hover:border-brand-red/50'}`}
            >
              {/* A press on the chosen radio fires no change, only a click,
                  so the click is what closes and reopens it. Named outright
                  rather than from its label, which shows a shortened price
                  label on a phone: the name always has it in full. */}
              <input
                type="radio"
                id={inputId}
                name="package"
                value={p.slug}
                checked={on}
                onChange={() => { onChange(p.slug); setOpen(true); }}
                onClick={() => { if (on) setOpen(!open); }}
                aria-label={`${p.name}, ${fromLabel} ${p.from}`}
                aria-describedby={bubbleId}
                className="peer sr-only"
              />
              {/* One row on a phone — name, then price at the far end — so
                  the cards not chosen stay slim beside the one that opens.
                  Name over price in the three columns. A long price label
                  gives way to its short form in the row, and on the
                  narrowest screens the name still holds its line while the
                  price breaks onto two, right-aligned. */}
              <label
                htmlFor={inputId}
                className="flex cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 sm:flex-col sm:items-stretch sm:gap-0.5"
              >
                <span className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand-white sm:justify-between">
                  {p.name}
                  {on && <Check size={14} className="shrink-0 text-brand-orange" />}
                </span>
                <span className="text-right text-xs text-brand-grey sm:text-left">
                  {p.fromLabelShort && <span className="sm:hidden">{p.fromLabelShort}</span>}
                  <span className={p.fromLabelShort ? 'hidden sm:inline' : undefined}>{fromLabel}</span>
                  {' '}{p.from}
                </span>
              </label>
              {/* Never takes the pointer, so while hidden it cannot block the
                  interest chips it sits over. Hidden by opacity rather than
                  display, so it can fade, and so aria-describedby still reads
                  it — on touch too, where it is never shown. Hover is watched
                  on the whole card (group): the radio is a visually hidden
                  pixel that is never itself hovered. */}
              <div
                id={bubbleId}
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2.5 w-60 -translate-x-1/2 translate-y-1 rounded-xl border border-brand-black1/70 bg-brand-black3 p-4 opacity-0 shadow-xl shadow-black/40 transition-all duration-150 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:hidden"
              >
                <PackageDetails pkg={p} />
                <span className="absolute left-1/2 top-full -mt-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-brand-black1/70 bg-brand-black3" />
              </div>
              {/* Touch only. Opens by animating its row from 0fr to 1fr,
                  which lets the height follow the content instead of a
                  guessed max-height. aria-hidden: the bubble already
                  describes the radio, so a screen reader would hear this
                  twice. */}
              <div
                aria-hidden="true"
                className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none [@media(hover:hover)]:hidden ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className={`mx-3.5 mb-3 border-t border-brand-black1/40 pt-3 transition-opacity duration-300 motion-reduce:transition-none ${expanded ? 'opacity-100' : 'opacity-0'}`}>
                    <PackageDetails pkg={p} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {missing && <p className="text-brand-red text-sm italic">Pick the closest fit.</p>}
    </div>
  );
}

/** What a package is, then what it includes: the bubble's and the open card's content. */
function PackageDetails({ pkg }: { pkg: SponsorshipPackage }) {
  return (
    <>
      <p className="text-sm leading-snug text-brand-grey">{pkg.description}</p>
      <p className="mb-2 mt-3 text-[11px] font-bold uppercase tracking-wider text-brand-grey">Includes</p>
      <ul className="flex flex-col gap-1.5">
        {pkg.includes.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-brand-white">
            <Check size={13} className="shrink-0 text-brand-orange" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
