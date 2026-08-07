export type Lang = "en" | "ar" | "es";

export type Link = {
  label: string;
  href: string;
  external?: boolean;
};

export type Card = {
  title: string;
  body: string;
  meta?: string;
  notice?: string;
  link?: Link;
};

export type ScheduleRow = {
  day: string;
  title: string;
  time: string;
  audience: string;
};

export type Section = {
  eyebrow?: string;
  title: string;
  intro?: string;
  cards?: Card[];
  schedule?: ScheduleRow[];
  links?: Link[];
  tone?: "plain" | "soft" | "dark" | "gold";
};

export type PageCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  primary?: Link;
  secondary?: Link;
  sections: Section[];
};

export type Program = Card & {
  day: string;
};

export type SiteCopy = {
  languageName: string;
  dir: "ltr" | "rtl";
  locale: string;
  metaDescription: string;
  skip: string;
  navLabel: string;
  nav: Record<"about" | "programs" | "services" | "events" | "donate" | "contact", string>;
  common: {
    prayerTimes: string;
    askAlnur: string;
    donate: string;
    address: string;
    phone: string;
    email: string;
    directions: string;
    social: string;
    menu: string;
    close: string;
    learnMore: string;
    confirmSchedule: string;
    monthlyCalendar: string;
    masjidalSource: string;
    jumuah: string;
    khutbah: string;
    salah: string;
    noEvent: string;
    currentLanguage: string;
    footerNote: string;
    backHome: string;
  };
  home: {
    eyebrow: string;
    title: string;
    messages: string[];
    intro: string;
    primary: string;
    secondary: string;
    welcomeEyebrow: string;
    welcomeTitle: string;
    welcomeBody: string;
    exploreEyebrow: string;
    exploreTitle: string;
    exploreBody: string;
    programsEyebrow: string;
    programsTitle: string;
    programsBody: string;
    galleryEyebrow: string;
    galleryTitle: string;
    galleryBody: string;
    donationTitle: string;
    donationBody: string;
    priorities: Card[];
    programs: Program[];
  };
  pages: Record<string, PageCopy>;
};
