import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dev only: lets a phone on the LAN load /_next/* dev assets so the page hydrates.
  allowedDevOrigins: ['192.168.1.6'],
  turbopack: {
    root: path.resolve('.'),
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Cap at 1920 — removes 2048 & 3840 from default srcset,
    // avoiding unnecessarily large image downloads.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Every `quality={n}` used in the app must be listed here or the image 400s.
    qualities: [50, 60, 75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Page 1 of the blog listing lives at /blog; /blog/page/1 would duplicate it.
      {
        source: '/blog/page/1',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/page',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/appointment-calendar-book-now',
        destination: '/book-appointment',
        permanent: true,
      },
      {
        source: '/best-flat-roof-coating-in-frederick-md',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/stop-rain-noise-on-flat-roofs-top-quiet-roofing-tips',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/why-gravel-on-flat-roofs-powerful-benefits-unveiled',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/how-often-should-you-recoat-your-flat-roof',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/author/tyler/page/:page',
        destination: '/blog/author/tyler-schisler',
        permanent: true,
      },
      {
        source: '/author/tyler',
        destination: '/blog/author/tyler-schisler',
        permanent: true,
      },
      {
        source: '/author/shumakerroofing',
        destination: '/blog/author/tyler-schisler',
        permanent: true,
      },
      {
        source: '/roofing-company-frederick-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/blog/maryland-roof-rejuvenation-contractor-frederick-md',
        destination: '/blog/what-is-roof-rejuvenation',
        permanent: true,
      },
      {
        source: '/book',
        destination: '/book-appointment',
        permanent: true,
      },
      {
        source: '/schedule-now',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/meet-the-shumaker-roofing-team-frederick-md',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/view-projects',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/roof-for-heroes-shumaker-roofings-commitment-to-veterans',
        destination: '/roofs-for-heroes',
        permanent: true,
      },
      {
        source: '/roof-for-heroes',
        destination: '/roofs-for-heroes',
        permanent: true,
      },
      {
        source: '/location/roofers-in-reston-va',
        destination: '/service-areas/reston-va',
        permanent: true,
      },
      {
        source: '/location/roofers-in-frederick-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/location/roofers-in-hagerstown-md',
        destination: '/service-areas/hagerstown-md',
        permanent: true,
      },
      {
        source: '/roofers-in-hagerstown-md',
        destination: '/service-areas/hagerstown-md',
        permanent: true,
      },
      {
        source: '/location/roofers-in-chambersburg-pa',
        destination: '/service-areas/chambersburg-pa',
        permanent: true,
      },
      {
        source: '/roofers-frederick-md-faqs',
        destination: '/faqs',
        permanent: true,
      },
      {
        source: '/faq-items/is-your-contractor-licensed-insured',
        destination: '/faqs',
        permanent: true,
      },
      {
        source: '/roof-installation-in-frederick-md',
        destination: '/services/roof-installation',
        permanent: true,
      },
      {
        source: '/roof-installation',
        destination: '/services/roof-installation',
        permanent: true,
      },
      {
        source: '/roof-repair-in-frederick-md',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/roof-replacement-frederick-md',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/roofing-company-in-frederick-md',
        destination: '/',
        permanent: true,
      },
      {
        source: '/roof-rejuvenation-in-frederick-md',
        destination: '/services/roof-rejuvenation',
        permanent: true,
      },
      {
        source: '/gutter-installation-frederick-md',
        destination: '/services/gutter-installation',
        permanent: true,
      },
      {
        source: '/residential-roofers-frederick-md',
        destination: '/services/residential-roofing',
        permanent: true,
      },
      {
        source: '/storm-damage-roofers-frederick-md',
        destination: '/services/storm-damage-restoration',
        permanent: true,
      },
      {
        source: '/services/storm-damage',
        destination: '/services/storm-damage-restoration',
        permanent: true,
      },
      {
        source: '/roof-age-impact-on-insurance-a-comprehensive-guide',
        destination: '/services/storm-damage-restoration',
        permanent: true,
      },
      {
        source: '/services/siding-installation',
        destination: '/services/siding',
        permanent: true,
      },
      {
        source: '/local-roofers-in-hagerstown-md',
        destination: '/service-areas/hagerstown-md',
        permanent: true,
      },
      {
        source: '/roof-leak-repair-in-hagerstown-md',
        destination: '/service-areas/hagerstown-md',
        permanent: true,
      },
      {
        source: '/skylight-installation-in-hagerstown-md',
        destination: '/service-areas/hagerstown-md',
        permanent: true,
      },
      {
        source: '/top-roofing-in-hagerstown-md',
        destination: '/service-areas/hagerstown-md',
        permanent: true,
      },
      {
        source: '/reviews-testimonials',
        destination: '/testimonials',
        permanent: true,
      },
      {
        source: '/faq-items',
        destination: '/faqs',
        permanent: true,
      },
      {
        source: '/location',
        destination: '/service-areas',
        permanent: true,
      },
      {
        source: '/roofers-blog-frederick-md',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-do-you-fix-an-uneven-roof',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/blog/roof-repair-in-hagerstown-md',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/roof-repair-in-hagerstown-md',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/roof-repair',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/location/roofers-in-ijamsville-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/metal-roofing-in-bethesda-md',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/commercial-flat-low-slope-roofing-restoration',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/commercial-roofers-frederick-md',
        destination: '/service-areas/frederick-md', 
        permanent: true,
      },
      // Leftover WordPress upload paths — no live route lives under /wp-content
      {
        source: '/wp-content/:path*',
        destination: '/',
        permanent: true,
      },

      // Blog posts previously linked without /blog/ prefix
      {
        source: '/do-commercial-silicone-roof-coatings-offer-tax-advantages',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/flat-roof-warranty-guide-for-frederick-md-homeowners',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-can-you-find-a-trustworthy-local-roofing-contractor',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/skylight-installation-a-step-by-step-guide',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/why-skylights-and-sun-tunnels-are-a-good-idea-for-your-home',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-does-roof-rejuvenation-improve-extend-your-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/is-roof-rejuvenation-the-cost-effective-solution-for-you',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-the-average-roof-replacement-cost-in-maryland',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/12-types-of-roof-materials-choosing-the-best-option',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-are-shingles-made-of',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/complete-guide-to-metal-roof-maintenance',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/complete-guide-to-metal-roof-maintenance',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/roof-rejuvenation-cost-guide-factors-estimates-explained',
        destination: '/blog/roof-rejuvenation-cost-frederick-md',
        permanent: true,
      },
      {
        source: '/roof-rejuvenation-cost-frederick-md',
        destination: '/blog/roof-rejuvenation-cost-frederick-md',
        permanent: true,
      },
      {
        source: '/metal-roofs-screw-down-vs-standing-seam',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-the-cost-of-installing-soffit-ridge-and-roof-vents',
        destination: '/blog/why-attic-ventilation-matters-in-summer-frederick-md',
        permanent: true,
      },
      {
        source: '/landmark-vs-landmark-pro-which-certainteed-shingle-is-better',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/are-roof-shingles-toxic',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/are-certainteed-shingles-good',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/building-an-affordable-roof-best-budget-designs-and-materials',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/is-it-possible-to-remove-and-reuse-roof-shingles',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/3-things-to-know-about-ice-and-water-shield-on-a-roof',
        destination: '/services/roof-replacement',
        permanent: true,
      },
      {
        source: '/common-residential-roof-pitches',
        destination: '/services/residential-roofing',
        permanent: true,
      },
      {
        source: '/what-to-do-with-the-ceiling-after-removing-skylights',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/skylight-condensation-common-pitfalls-and-how-to-avoid-them',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/blog/how-maryland-s-summer-heat-affects-roofs-in-frederick-md',
        destination: '/blog/how-marylands-summer-heat-affects-roofs-in-frederick-md',
        permanent: true,
      },
      {
        source: '/blog/common-winter-roof-damage-issues-and-how-to-prevent-them',
        destination: '/blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them',
        permanent: true,
      },
      {
        source: '/blog/the-best-roofing-contractors-in-frederick-md-why-shumaker-roofing-is-your-1-choice',
        destination: '/blog/best-roofing-contractors-in-frederick-md',
        permanent: true,
      },
      {
        source: '/why-you-should-hire-a-licensed-certified-roofing-contractor',
        destination: '/blog/best-roofing-contractors-in-frederick-md',
        permanent: true,
      },
      {
        source: '/blog/roof-repair-in-frederick-md-fast-reliable',
        destination: '/blog/roof-repair-frederick-md',
        permanent: true,
      },
      {
        source: '/blog/roof-replacement-tax-credit-2026-what-homeowners-need-to-know',
        destination: '/blog/roof-replacement-tax-credit-2026',
        permanent: true,
      },
      {
        source: '/roof-replacement-tax-credit-2025',
        destination: '/blog/roof-replacement-tax-credit-2026',
        permanent: true,
      },
      {
        source: '/roof-replacement-tax-credit-2026',
        destination: '/blog/roof-replacement-tax-credit-2026',
        permanent: true,
      },
      {
        source: '/blog/three-common-winter-roof-damage-issues-how-to-prevent-them',
        destination: '/blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them',
        permanent: true, 
      },
      {
        source: '/category/uncategorized/page/16/',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/roofers-blog-frederick-md/page/20',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/asphalt-shingles-vs-metal-roofing-which-is-better-for-you',
        destination: '/services/metal-roofing',
        permanent: true,
      },
      {
        source: '/how-can-you-restore-your-roof-for-lasting-protection',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-happens-when-water-doesnt-drain-from-a-flat-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/flat-roof-damage-prevention-expert-tips-for-a-lasting-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/why-roof-maintenance-is-important-for-home-longevity',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/uncover-how-flat-roofs-drain-essential-tips-and-secrets',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/flat-roof-mold-prevention-essential-tips-for-protection',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-roof-restoration-process',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-long-does-a-roof-inspection-take',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/is-metal-shingle-roofing-the-best-choice-for-your-home',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/why-flat-roof-flashing-causes-most-flat-roof-leaks',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/roofers-blog-frederick-md/page/37',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/shingle-roofing-vs-flat-roofing-key-differences',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/5-reasons-your-roof-shingles-are-turning-black',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/flat-roof-problems-common-signs-how-to-prevent-them',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/the-4-reasons-roofing-contractors-keep-knocking-on-your-door',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-to-tarp-your-roof-after-a-storm-diy-or-pro-help',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/flat-roof-myths-debunked-what-you-really-need-to-know',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/energy-saving-benefits-of-installing-a-new-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/can-i-repair-the-roof-myself',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-type-of-roof-is-easiest-to-maintain',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/8-common-problems-of-metal-roofs',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-to-clean-a-painted-metal-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-time-of-year-is-best-to-replace-a-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/the-brilliant-benefits-of-adding-a-skylight-or-sun-tunnel-to-your-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/13-proven-tips-to-choose-the-right-siding-contractor',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/category/uncategorized/page/38',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/the-most-common-problems-caused-by-poor-attic-ventilation',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/category/uncategorized/page/33',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-do-you-document-roof-storm-damage-for-insurance-claims',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/need-pro-shingle-replacement-contractors-quick-guide',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-roof-replacement',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/top-benefits-of-installing-a-skylight-in-your-home',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-to-fix-loose-siding',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/is-it-time-to-replace-your-homes-siding',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/permit-guide-for-roof-replacement-what-you-need-to-know',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/flat-roof-maintenance-keep-leaks-and-repairs-away',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-the-meaning-of-roof-restoration',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/your-expert-guide-to-roof-restoration',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-can-you-accurately-measure-your-home-siding',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/does-homeowners-insurance-cover-roof-replacement',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/roofers-blog-frederick-md/page/3',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-commercial-metal-coatings-protect-your-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/are-small-roof-leaks-common',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/roof-shingles-frederick-md-durable-stylish-affordable',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/re-roofing-vs-complete-roof-replacement',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-to-repair-granular-loss-on-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/does-a-house-need-gutters-to-pass-inspection',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-to-do-when-missing-shingles-on-your-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/top-roofing-problems-solutions-fix-your-roof-today',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/should-i-let-a-roofing-company-pay-my-deductible',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/are-gutters-a-good-investment-for-a-homeowner',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-much-do-skylights-cost-get-your-moneys-worth',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/best-roofing-options-for-energy-efficiency-top-choices',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-are-the-steps-of-installing-a-new-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-long-do-certainteed-landmark-shingles-last',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/faq-items/how-is-a-roof-replaced',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-your-roof-affects-your-home-insurance',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-much-attic-ventilation-do-i-need',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/category/uncategorized/page/22',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/siding-installation-mistakes-that-can-ruin-your-homes-look',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-do-i-know-if-my-roof-is-installed-correctly',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-proper-roof-maintenance',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/roofers-blog-frederick-md/page/38',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/5-reasons-specialist-roofers-surpass-general-contractors',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/should-you-install-a-new-roof-before-solar-panels',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/is-it-bad-to-have-too-much-attic-ventilation',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-to-know-when-to-replace-your-roof-in-2025',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-often-should-you-replace-a-metal-roof',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/how-much-does-it-cost-to-repair-siding',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/what-is-the-best-siding-to-use-on-a-house',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/should-you-cover-your-roof-vent-pipe-pros-cons-guide',
        destination: '/blog/why-attic-ventilation-matters-in-summer-frederick-md',
        permanent: true,
      },
      {
        source: '/what-is-the-purpose-of-roof-installation',
        destination: '/services/roof-installation',
        permanent: true,
      },
      {
        source: '/the-best-type-of-gutters-for-no-clean-convenience',
        destination: '/services/gutter-installation',
        permanent: true,
      },
      {
        source: '/do-i-need-gutters-around-my-whole-house',
        destination: '/services/gutter-installation',
        permanent: true,
      },
      {
        source: '/does-a-flat-roof-need-gutters-a-comprehensive-guide',
        destination: '/services/gutter-installation',
        permanent: true,
      },
      {
        source: '/what-is-roofing-installation-and-why-does-it-matter',
        destination: '/services/roof-installation',
        permanent: true,
      },
      // Old service path
      {
        source: '/durability-of-metal-roofing',
        destination: '/services/metal-roofing',
        permanent: true,
      },
      {
        source: '/the-7-main-parts-of-a-metal-roof',
        destination: '/services/metal-roofing',
        permanent: true,
      },
      {
        source: '/residential-services/skylights-and-suntunnels',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/commercial-flat-roof-repair-in-frederick-md',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/best-eco-friendly-flat-roof-repair-solutions',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/how-to-fix-a-sagging-roof-without-replacement-expert-tips',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/how-long-can-a-roof-leak-go-unnoticed',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/why-is-my-roof-still-leaking-after-repair',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/roof-tarping-costs-in-2025-how-much-should-you-budget',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/is-your-ceiling-hiding-water-damage-6-signs-to-check-now',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/do-roofers-need-to-enter-your-home-for-roofing-repairs',
        destination: '/services/roof-repair',
        permanent: true,
      },
      // Legacy pre-Sanity-migration URLs still pulling GA4 traffic (P-030)
      {
        source: '/13-tips-to-find-the-right-siding-contractor',
        destination: '/services/siding',
        permanent: true,
      },
      {
        source: '/which-should-be-done-first-siding-windows-or-roofing',
        destination: '/services/siding',
        permanent: true,
      },
      {
        source: '/roofing-nails-vs-siding-nails-whats-the-difference',
        destination: '/services/siding',
        permanent: true,
      },
      {
        source: '/how-to-put-new-siding-on-a-garage',
        destination: '/services/siding',
        permanent: true,
      },
      {
        source: '/certainteed-solar-panels-the-complete-review',
        destination: '/services/solar-contractor',
        permanent: true,
      },
      {
        source: '/best-ways-to-insulate-a-flat-roof-for-energy-efficiency',
        destination: '/services/commercial-flat-and-low-slope-roofing-restoration',
        permanent: true,
      },
      {
        source: '/best-types-of-roof-vents-understanding-attic-ventilation',
        destination: '/blog/why-attic-ventilation-matters-in-summer-frederick-md',
        permanent: true,
      },
      {
        source: '/is-attic-fan-necessary-with-ridge-vents',
        destination: '/blog/why-attic-ventilation-matters-in-summer-frederick-md',
        permanent: true,
      },
      {
        source: '/how-to-repair-a-roof-vent-leak',
        destination: '/blog/why-attic-ventilation-matters-in-summer-frederick-md',
        permanent: true,
      },
      {
        source: '/11-simple-steps-to-install-a-solar-tube',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/3-tab-shingles-guide-essential-information-for-homeowners',
        destination: '/services/residential-roofing',
        permanent: true,
      },
      {
        source: '/understanding-soft-wash-roof-cleaning-process-and-benefits',
        destination: '/services/residential-roofing',
        permanent: true,
      },
      // Legacy pre-Sanity-migration URLs, second batch (AUD-0928-01)
      {
        source: '/learn-about-roof-sealant-is-it-right-for-your-roof',
        destination: '/services/roof-rejuvenation',
        permanent: true,
      },
      {
        source: '/solar-tubes-do-you-know-the-real-facts-about-it',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/sun-tunnel-installation-in-big-pool-md',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/pros-and-cons-of-solar-tubes',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      // Legacy 404 cleanup
      // The two URLs with no matching content (/the-ideal-roof-color-for-tropical-climates,
      // /roofing-nails-a-complete-guide-to-types) are intentionally NOT redirected —
      // they return HTTP 410 Gone from proxy.ts instead.
      {
        source: '/roofing-contractor-in-boyds-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/roof-repair-in-boyds-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/roofers-in-ballerger-creek-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/guide-to-solar-tube-installation',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/how-much-do-solar-tubes-cost',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/key-signs-that-the-wind-damaged-your-roof',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/metal-roof-flashing-installation',
        destination: '/services/metal-roofing',
        permanent: true,
      },
      // Legacy 404 cleanup, "Window B" batch (AUD-1012-01).
      // The one URL with no matching content (/how-do-you-repair-a-concrete-roof —
      // Shumaker offers no concrete-roofing service) is intentionally NOT redirected;
      // it returns HTTP 410 Gone from proxy.ts instead.
      {
        source: '/what-is-the-procedure-for-installing-a-roof',
        destination: '/services/roof-installation',
        permanent: true,
      },
      {
        source: '/are-metal-roofs-noisy-when-it-rains',
        destination: '/services/metal-roofing',
        permanent: true,
      },
      {
        source: '/roofing-quotes-in-jefferson-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/asphalt-shingle-installation-in-germantown-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/discovering-sun-tunnels-solar-tubes-and-tubular-skylights',
        destination: '/services/skylight-installation',
        permanent: true,
      },
      {
        source: '/how-are-gutters-made-seamlessly',
        destination: '/services/gutter-installation',
        permanent: true,
      },
      {
        source: '/how-to-fix-a-roof-drip-edge',
        destination: '/services/roof-repair',
        permanent: true,
      },
      {
        source: '/meet-shumaker-roofing-team-frederick-md',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/quality-gutters-in-jefferson-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/roof-inspection-in-damascus-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      {
        source: '/roof-installation-in-knoxville-md',
        destination: '/service-areas/frederick-md',
        permanent: true,
      },
      // Chimney maintenance service pages were migrated to a new slug, 
      // but some old URLs are still linked from Google search results. 
      // Redirect them to the new service page.
      {
        source: '/:slug(chimney-maintenance-in-.*)',
        destination: '/services/chimney-maintenance',
        permanent: true,
      },
      {
        source: '/chimney-flashing',
        destination: '/services/chimney-maintenance',
        permanent: true,
      },
      {
        source: '/chimney_flashing_waterproofing.html',
        destination: '/services/chimney-maintenance',
        permanent: true,
      },
      {
        source: '/chimneywaterproofing.php',
        destination: '/services/chimney-maintenance',
        permanent: true,
      },
      {
        source: '/how-to-tell-if-your-plumbing-vent-is-clogged',
        destination: '/services/roof-repair',
        permanent: true,
      },
    ];
  },
  async headers() {
    // GA4 / Google Ads send some measurement hits to the visitor's country
    // Google domain (e.g. www.google.com.ph). CSP can't wildcard a TLD
    // ("www.google.*" is invalid), so each one is listed. Add more here if
    // Tag Assistant reports blocks from another country.
    const googleCountryDomains = [
      'com.ph', 'ca', 'co.in', 'com.pk', 'com.sg', 'co.uk', 'de', 'com.br',
      'co.id', 'com.ng', 'com.bd', 'com.vn', 'com.hk', 'com.au', 'com.mx',
    ]
      .map((tld) => `https://www.google.${tld}`)
      .join(' ');

    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google.com https://www.googleadservices.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://connect.facebook.net https://www.clarity.ms https://scripts.clarity.ms https://cdn.callrail.com https://js.callrail.com https://app.roofle.com https://link.msgsndr.com https://widgets.leadconnectorhq.com https://stcdn.leadconnectorhq.com https://services.leadconnectorhq.com https://backend.leadconnectorhq.com https://projectmapit.com https://veluxsolutions.com https://reputationhub.site",
      "style-src 'self' 'unsafe-inline' https://stcdn.leadconnectorhq.com https://fonts.bunny.net",
      `img-src 'self' data: https://cdn.sanity.io https://images.unsplash.com https://www.facebook.com https://*.google-analytics.com https://www.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://google.com https://pagead2.googlesyndication.com https://www.googleadservices.com https://c.clarity.ms https://c.bing.com https://projectmapit.com https://reputationhub.site https://widgets.leadconnectorhq.com https://assets.app.roofle.com https://app.roofle.com https://veluxsolutions.com ${googleCountryDomains}`,
      "font-src 'self' data: https://assets.app.roofle.com https://fonts.bunny.net",
      `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://www.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://google.com https://pagead2.googlesyndication.com https://www.googleadservices.com https://ad.doubleclick.net https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://www.facebook.com https://www.clarity.ms https://*.clarity.ms https://cdn.callrail.com https://js.callrail.com https://app.callrail.com https://app.roofle.com https://api.roofle.com https://api.app.roofle.com https://projectmapit.com https://api.leadconnectorhq.com https://widgets.leadconnectorhq.com https://services.leadconnectorhq.com wss://services.leadconnectorhq.com https://backend.leadconnectorhq.com https://services.msgsndr.com https://reputationhub.site ${googleCountryDomains}`,
      "frame-src 'self' https://www.googletagmanager.com https://www.facebook.com https://app.roofle.com https://api.leadconnectorhq.com https://widgets.leadconnectorhq.com https://www.youtube.com https://www.google.com https://veluxsolutions.com https://reputationhub.site https://projectmapit.com",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ');

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        // Exclude /studio — the embedded Sanity Studio needs broader
        // script/connect access than the public site's policy allows.
        source: '/((?!studio).*)',
        headers: [{ key: 'Content-Security-Policy', value: csp }],
      },
    ];
  },
};

export default nextConfig;
