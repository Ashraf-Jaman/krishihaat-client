export type HeroSlide = {
  readonly id: string;
  readonly badge: string;
  readonly titleLines: readonly [string, string];
  readonly description: string;
  readonly primaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly secondaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly image: {
    readonly src: string;
    readonly alt: string;
    readonly objectPosition: string;
    readonly blurDataURL: string;
  };
};

export const HERO_AUTOPLAY_MS = 5000;

export const HERO_IMAGE_SIZES =
  "(min-width: 1440px) 760px, (min-width: 1024px) 56vw, (min-width: 640px) 94vw, 93vw";

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "farm-to-home",
    badge: "FRESH FROM BANGLADESHI FARMS",
    titleLines: ["From Our Farms,", "Straight to Your Home."],
    description:
      "Pre-order fresh seasonal harvests directly from verified Bangladeshi farmers. Better prices, fresher food, stronger communities.",
    primaryCta: { label: "Browse Harvests", href: "/harvests" },
    secondaryCta: { label: "Learn More", href: "/about" },
    image: {
      src: "/images/hero/hero-farmer.webp",
      alt: "Smiling Bangladeshi farmer in a woven bamboo mathal hat holding a basket of freshly harvested green vegetables in a sunlit field",
      objectPosition: "60% 40%",
      blurDataURL:
        "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAADwAwCdASoUAA8APtFUo0uoJKMhsAgBABoJaACdACDb2UqPKC1bdHFgAP7gCaRD0xtLrhDkB6gfkbP+4MvRmnzFBBd8+3xRwQIBGDJ72gOFqrsZG0E2IOuPFcfjz6GUn0lkfldvI3jImuF7nZsIK8mT8Am0OF9SYCj3Ny1AZFTHD2XfzGnzbLsIESoQAA==",
    },
  },
  {
    id: "seasonal-fruits",
    badge: "SEASONAL HARVESTS · FRESH FRUIT",
    titleLines: ["Season's Best Fruits,", "Picked at Their Peak."],
    description:
      "Pre-order hand-picked mangoes, jackfruit, pineapples and more from Bangladeshi orchards and floating markets — sweet, ripe and delivered fresh.",
    primaryCta: { label: "Shop Seasonal Fruits", href: "/harvests" },
    secondaryCta: { label: "How It Works", href: "/about" },
    image: {
      src: "/images/hero/hero-seasonal-fruits.webp",
      alt: "Woven bamboo baskets filled with ripe golden mangoes, jackfruit, pineapples, lychees and bananas in warm morning orchard sunlight",
      objectPosition: "60% 50%",
      blurDataURL:
        "data:image/webp;base64,UklGRrQAAABXRUJQVlA4IKgAAADwBACdASoUAA8APtFUo0uoJKMhsAgBABoJaACsLwGT/Z/8bwA+xM1gT48MeEWqQAAA/kSYGY5FGTvmszZ17rkESQiKwArUeG2v4PH67JrAAWb43Je1rCtpqs5qHaZTWzVj5MZowJmYKMQXz+GxTyUdS1eiiED2gBcelSp2mSx2G4v0PVvQha8HaXHrWlDdHcQBiXmnNeL0wx0th6Yox+Sd6Z69h/ueAAA=",
    },
  },
  {
    id: "floating-gardens",
    badge: "YEAR-ROUND VEGETABLE HARVESTS",
    titleLines: ["Farm-Fresh Vegetables,", "All Year Round."],
    description:
      "Pre-order weekly boxes of crisp greens, gourds and seasonal vegetables grown on Bangladesh's floating gardens and delta farms — harvested to order and packed with care.",
    primaryCta: { label: "Reserve a Harvest Box", href: "/harvests" },
    secondaryCta: { label: "Learn More", href: "/about" },
    image: {
      src: "/images/hero/hero-floating-gardens.webp",
      alt: "Rustic bamboo basket brimming with freshly harvested leafy greens, bottle gourds, tomatoes, okra, eggplants and chilies beside a lush garden row at sunrise",
      objectPosition: "60% 52%",
      blurDataURL:
        "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAQBACdASoUAA8APtFUo0uoJKMhsAgBABoJZgC7OUAAfBUO2iGe6FB2gAD3eIIKJ1yr627RIdGB9HXyV4d4t0cmKltRVbqIq/cuQTsQnMWDFAeCrdSpONudtF6pD0ecAI9qxiNgmrzwVmT4PMwCh4itMOtJq2X0Pu8+r1C3PizAqVzHOGGTlvzQAAA==",
    },
  },
  {
    id: "fair-for-farmers",
    badge: "FAIR PRICES · STRONGER COMMUNITIES",
    titleLines: ["Fair Prices for Farmers.", "Better Food for You."],
    description:
      "Every pre-order pays farmers fairly and directly — no middlemen, less waste, and honest harvests that strengthen rural families across Bangladesh.",
    primaryCta: { label: "Support Local Farmers", href: "/harvests" },
    secondaryCta: { label: "Our Story", href: "/about" },
    image: {
      src: "/images/hero/hero-traditional-farming.webp",
      alt: "Golden-hour view of lush green rice paddies and vegetable plots in rural Bangladesh with farmers tending crops in warm sunlight",
      objectPosition: "60% 45%",
      blurDataURL:
        "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAwBACdASoUAA8APtFUo0uoJKMhsAgBABoJZACdAB7G3t0h63jIIYfcmAAA/vHgxcJbsavO9rHa32ZkfWSC6OLJtye38nWJR81cAsjma3l8LI63FJa04pmvPwhk4vWdEKEOhTMfOlzvKpd/j3jI9E0m6bo2a2g8GkAAAA==",
    },
  },
];
