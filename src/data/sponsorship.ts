/**
 * The sponsorship packages: the cards on the Media Kit and the picker in the
 * contact form both read from here, so a change lands in both.
 *
 * Prices are "from" figures only; the full menu and terms go in the proposal,
 * so a figure here must never be higher than the lowest price we would quote.
 * Keep each package to the basics of what it includes — no post counts.
 */
export interface SponsorshipPackage {
  /** Carried to the contact form as ?package=, so keep it stable. */
  slug: string;
  name: string;
  description: string;
  from: string;
  /** Word before the price; defaults to "From". */
  fromLabel?: string;
  /** fromLabel cut down for the contact form's one-row phone cards, where
   *  the full one crowds the name. */
  fromLabelShort?: string;
  includes: string[];
  /** Highlighted card, with this as its badge. */
  badge?: string;
}

export const PACKAGES: SponsorshipPackage[] = [
  {
    slug: 'standalone-posts',
    name: 'Standalone Posts',
    description: 'Posts about your product.',
    from: '$10,000',
    // Single posts cost less, but they're sold as bundles.
    fromLabel: 'Packages from',
    fromLabelShort: 'Pkgs. from',
    includes: ['LinkedIn', 'X', 'YouTube'],
  },
  {
    slug: 'benchmarking',
    name: 'Benchmarking',
    description: 'Your product or model vs. its peers.',
    from: '$15,000',
    includes: ['YouTube', 'LinkedIn', 'Newsletter'],
  },
  {
    slug: 'project-build',
    name: 'Project Build',
    description: 'Your product in action in a real project.',
    from: '$25,000',
    includes: ['Open-source project', 'YouTube', 'LinkedIn', 'Newsletter', 'Category exclusivity'],
    badge: 'Flagship',
  },
];

/** The package a slug names, or undefined when it isn't one of ours. */
export const findPackage = (slug: string | null): SponsorshipPackage | undefined =>
  PACKAGES.find((p) => p.slug === slug);
