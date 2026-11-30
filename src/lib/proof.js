// ---------------------------------------------------------------------------
// PROOF / TRUST DATA  --  the single source for every trust component.
//
// STANDING RULE: nothing in this file may be invented. Only real customers,
// real photos, real numbers. If you do not have it, leave it empty. Do not add
// "example" entries, even commented out.
//
// EMPTY MEANS HIDDEN. Every component that reads this file renders literally
// nothing when its data is empty/null (no heading, no placeholder). Fill a
// field in and the matching block appears on the site at the next build.
//
// HOW TO FILL EACH ONE IN
//
// TESTIMONIALS  (src/components/Testimonials.astro)
//   Add one object per real customer quote, with their permission. Fields:
//   quote, name, shop, city, machine.
//   `quote` is required. `name` may be left out if the customer prefers
//   shop-only attribution. `shop`, `city`, `machine` are optional.
//
// INSTALLS  (src/components/InstallGallery.astro)
//   Photos of machines running in real customer shops. Put the image file in
//   /public/ (for example public/installs/your-photo.jpg) and add an object
//   with: image ('/installs/your-photo.jpg'), alt (describe what the photo
//   shows), shop, city, machine.
//   `image` and `alt` are required. Entries without both are skipped.
//
// COMPANY_STATS  (src/components/TrustFacts.astro)
//   machinesSold    - the TRUE count, as a number. Leave null until sure.
//   yearsInBusiness - the TRUE number of years, as a number. Leave null until sure.
//   basedIn         - already true; shown only alongside the other facts.
//   A null stat is never rendered (no "0", no dash). The TrustFacts block as a
//   whole stays hidden until at least one of machinesSold / yearsInBusiness is set.
// ---------------------------------------------------------------------------

export const TESTIMONIALS = [
  {
    quote:
      'Great product and amazing customer service! Dillon is very helpful and always willing to answer my questions.',
    name: 'Jake',
  },
  {
    quote:
      'I run an Etsy store selling custom decor, and purchasing a CNC router from Elevate CNC has been a game changer. The precision and support from Dillon have helped me take my business to the next level.',
    name: 'Lily',
  },
  {
    quote:
      "Seamless process from sales to delivery, installation and support!!! Thank you so much, I'll buy from you again for sure!!!",
    name: 'Nicolas',
  },
];

export const INSTALLS = [];

export const COMPANY_STATS = {
  // Confirmed real by Dillon 2026-11-06. '100+' is his own stated figure.
  machinesSold: '100+',
  yearsInBusiness: null,
  basedIn: 'Shelley, Idaho',
};

const present = (v) => v !== null && v !== undefined && v !== '';

// Only entries with the required fields count; half-filled entries never render.
export const validTestimonials = () =>
  TESTIMONIALS.filter((t) => t && present(t.quote));
export const validInstalls = () =>
  INSTALLS.filter((i) => i && present(i.image) && present(i.alt));

export const hasTestimonials = () => validTestimonials().length > 0;
export const hasInstalls = () => validInstalls().length > 0;
export const hasCompanyStats = () =>
  present(COMPANY_STATS.machinesSold) || present(COMPANY_STATS.yearsInBusiness);
export const hasProof = () => hasTestimonials() || hasInstalls() || hasCompanyStats();
