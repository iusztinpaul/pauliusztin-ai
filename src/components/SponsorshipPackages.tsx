import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES } from '../data/sponsorship';
import { ScrollReveal } from './PageTransition';
import Eyebrow from './Eyebrow';

export default function SponsorshipPackages() {
  return (
    <section className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center flex flex-col items-center gap-4 mb-12">
          <Eyebrow center>Sponsorship</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold">Packages<span className="text-brand-red">.</span></h2>
        </ScrollReveal>

        {/* Every card is a subgrid over the same four rows of this grid —
            heading, price, list, button — so each row is as tall as its tallest
            card and the three prices, lists and buttons start level. A flex
            column per card could only pin the button to the bottom: as soon as
            one description wrapped and its neighbours' did not, that card's
            price and list sat a line lower. ScrollReveal's wrapper is the grid
            item, so it is a subgrid too and hands the rows through. Below md
            there is one column, and each card simply gets four rows of its own.
            A browser without subgrid keeps what it had before: the card's own
            four rows, the list taking the spare height so the button still sits
            at the bottom. Hence the supports- variant, which has to be the one
            to win where subgrid exists. */}
        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((p, i) => (
            <ScrollReveal key={p.slug} delay={i * 100} className="row-span-4 grid grid-rows-subgrid">
              <div
                className="card card-hover relative row-span-4 grid grid-rows-[auto_auto_1fr_auto] supports-[grid-template-rows:subgrid]:grid-rows-subgrid gap-5 p-6 md:p-7"
                style={p.badge ? { borderColor: 'rgba(213, 52, 42, 0.5)' } : undefined}
              >
                {p.badge && (
                  <span className="absolute -top-3 left-6 gradient-bg text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {p.badge}
                  </span>
                )}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-brand-white">{p.name}</h3>
                  <p className="text-sm text-brand-grey leading-snug">{p.description}</p>
                </div>
                {/* Between md and lg three cards share a tablet-width row and the
                    label no longer fits beside the figure: at 768px "Packages
                    from $10,000" ran past the card's edge. Stacked there in
                    every card, not only the ones that overflow, so the three
                    figures still sit on one line. */}
                <p className="flex items-baseline gap-2 md:max-lg:flex-col md:max-lg:items-start md:max-lg:gap-1">
                  <span className="text-sm text-brand-grey">{p.fromLabel ?? 'From'}</span>
                  <span className="text-3xl font-extrabold gradient-text leading-none">{p.from}</span>
                </p>
                <ul className="flex flex-col gap-2.5">
                  {p.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-brand-grey">
                      <Check size={15} className="shrink-0 text-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* btn-ghost has a 1px border and btn-primary has none, so on its
                    own the flagship button is 2px shorter than the other two.
                    The shared row hides that from md up; the transparent border
                    makes it true below md as well, where each card has its own
                    rows. The Book page's Packt button does the same. */}
                <Link
                  to={`/contact?interest=Sponsorship&package=${p.slug}`}
                  className={`btn w-full py-3 ${p.badge ? 'btn-primary border border-transparent' : 'btn-ghost'}`}
                >
                  Enquire<ArrowRight size={16} />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
