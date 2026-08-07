import type { SiteCopy } from "./types";
import { site } from "./constants";

const weeklySchedule = [
  { day: "Friday", title: "Islam 101 / New Muslims", time: "6:00 PM", audience: "Open to all" },
  { day: "Friday", title: "YM / Young Muslims", time: "Between Asr and Isha", audience: "High school boys" },
  { day: "Sunday", title: "Alnur Sprouts Academy", time: "10:30 AM–3:00 PM", audience: "Ages 5+" },
  { day: "Sunday", title: "Sunday Halaqa", time: "At Maghrib", audience: "Community" },
  { day: "Sunday–Thursday", title: "Dar ul Quran", time: "12:00–2:00 PM", audience: "Quran students" },
  { day: "Monday–Thursday", title: "Sprouts Summer Program", time: "10:30 AM–2:00 PM", audience: "Ages 5+" }
];

export const en: SiteCopy = {
  languageName: "English",
  dir: "ltr",
  locale: "en_US",
  metaDescription: "Prayer times, Jumuah, programs, events, services, and community information from Alnur Mosque Islamic Center in Louisville, Kentucky.",
  skip: "Skip to main content",
  navLabel: "Primary navigation",
  nav: {
    about: "About",
    programs: "Programs",
    services: "Services",
    events: "Events",
    donate: "Donate",
    contact: "Contact"
  },
  common: {
    prayerTimes: "Prayer times",
    askAlnur: "Ask Alnur",
    donate: "Donate",
    address: "Address",
    phone: "Phone",
    email: "Email",
    directions: "Get directions",
    social: "Follow Alnur",
    menu: "Menu",
    close: "Close",
    learnMore: "Learn more",
    confirmSchedule: "Program times can change. Please confirm before your first visit.",
    monthlyCalendar: "Monthly prayer calendar",
    masjidalSource: "Live schedule from Masjidal",
    jumuah: "Jumuah",
    khutbah: "Khutbah",
    salah: "Salah",
    noEvent: "No special event is currently posted.",
    currentLanguage: "Language",
    footerNote: "A welcoming home for worship, knowledge, and community.",
    backHome: "Back to home"
  },
  home: {
    eyebrow: "Prayer · Knowledge · Community",
    title: "Come as you are. Leave closer to Allah.",
    messages: [
      "Come as you are. Leave closer to Allah.",
      "Your place in the community is waiting.",
      "A house of prayer. A home for everyone.",
      "Rooted in faith. Growing together.",
      "Pray with us. Learn with us. Belong with us.",
      "New here or here every day—you are welcome."
    ],
    intro: "Alnur is a welcoming masjid in Louisville for daily salah, beneficial knowledge, Quran learning, youth and family programs, and anyone taking a first step toward Islam.",
    primary: "See prayer times",
    secondary: "Talk to someone",
    welcomeEyebrow: "Welcome home",
    welcomeTitle: "Serving Greater Louisville and Southern Indiana since 2008.",
    welcomeBody: "Alnur brings together Muslims from many backgrounds around worship, sound knowledge, service, and good company. Whether you visit every day or have never entered a mosque, there is a place for you here.",
    exploreEyebrow: "Start here",
    exploreTitle: "The things people need most—without the hunt.",
    exploreBody: "Find the next prayer, a regular class, help during an important life moment, or a real person to answer your question.",
    programsEyebrow: "Every week",
    programsTitle: "Build a steady rhythm around the masjid.",
    programsBody: "Regular learning for new Muslims, youth, families, and students of Quran.",
    galleryEyebrow: "Life at Alnur",
    galleryTitle: "Faith grows in community.",
    galleryBody: "Learning, meals, service, youth, and the ordinary moments that make a masjid feel like home.",
    donationTitle: "Help maintain the house of Allah.",
    donationBody: "Your support sustains prayer, Quran education, youth and family programs, dawah, and community service.",
    priorities: [
      { title: "Prayer & Jumuah", body: "Live salah and iqamah times from Masjidal, plus the current Friday schedule.", meta: "Updated automatically", link: { label: "View times", href: "#prayer" } },
      { title: "Thinking about Islam?", body: "Ask your question privately. A trusted Alnur representative will respond with care.", meta: "No pressure. No judgment.", link: { label: "Talk with us", href: "contact#new-muslim" } },
      { title: "Halaqas & programs", body: "Find recurring learning for adults, youth, children, new Muslims, and Quran students.", meta: "Weekly opportunities", link: { label: "Explore programs", href: "programs" } },
      { title: "Events & announcements", body: "See what is coming up and where Alnur shares time-sensitive updates.", meta: "Community updates", link: { label: "See events", href: "events" } }
    ],
    programs: [
      { day: "Fridays · 6:00 PM", title: "Islam 101 / New Muslims", body: "Islamic fundamentals and Quran practice in a welcoming setting.", meta: "Open to all", link: { label: "Class details", href: "programs" } },
      { day: "Fridays · Asr to Isha", title: "Young Muslims", body: "Learning, brotherhood, recreation, and connection to the masjid.", meta: "High school boys", link: { label: "Program details", href: "programs" } },
      { day: "Sundays · Maghrib", title: "Sunday Halaqa", body: "A weekly gathering with Sheikh Abu Zakariyya for reminders and beneficial knowledge.", meta: "Community", link: { label: "Program details", href: "programs" } },
      { day: "Sunday–Thursday", title: "Dar ul Quran", body: "Quran learning and practice for students connected to the masjid.", meta: "12:00–2:00 PM", link: { label: "Program details", href: "programs" } }
    ]
  },
  pages: {
    about: {
      eyebrow: "About Alnur",
      title: "Worship, knowledge, and community.",
      intro: "Alnur Mosque Islamic Center serves Muslims across Greater Louisville and Southern Indiana with daily salah, beneficial learning, family programs, and community support.",
      primary: { label: "Explore programs", href: "programs" },
      secondary: { label: "Plan a visit", href: "contact" },
      sections: [
        {
          eyebrow: "Our mission",
          title: "A steady home for faith and service.",
          intro: "Opened in 2008, Alnur has grown into a diverse hub of spiritual, educational, and communal activity. We aim to offer sound guidance, beneficial resources, and a supportive environment grounded in the Quran and Sunnah.",
          tone: "soft"
        },
        {
          eyebrow: "What we provide",
          title: "Serving the whole community.",
          cards: [
            { title: "Daily salah & Jumuah", body: "Five daily prayers and Friday khutbah and salah, with live times on the homepage.", link: { label: "View prayer times", href: "/en/#prayer" } },
            { title: "Islamic education", body: "Halaqas, Quran learning, Islamic fundamentals, Arabic, and structured programs for children and adults.", link: { label: "See programs", href: "programs" } },
            { title: "Youth & families", body: "Learning, brotherhood, recreation, and family programs that keep young Muslims connected to the masjid." },
            { title: "Community services", body: "Nikah officiating, funeral support, outreach, and community events in accordance with Islamic guidelines.", link: { label: "Explore services", href: "services" } },
            { title: "Welcoming facilities", body: "A small library, community hall, spacious parking area, and outdoor recreation space." },
            { title: "Outreach", body: "Open Mosque Day, Eid gatherings, community meals, and opportunities to welcome neighbors." }
          ]
        },
        {
          eyebrow: "Our story",
          title: "Growing together with gratitude.",
          intro: "A dedicated group moved from a smaller space to Alnur's current location to meet the community's growing needs. That spirit of cooperation continues as the masjid expands programs, supports families, and serves its neighbors.",
          tone: "dark"
        },
        {
          eyebrow: "Leadership",
          title: "Serving with responsibility.",
          intro: "Experienced community members work together to support worship, education, and service.",
          cards: [
            { title: "Sh. Mustafa Abu Shweimeh", body: "President" },
            { title: "Br. Rachid Hamlouchi", body: "Vice President" },
            { title: "Sh. Ahmed Saydi", body: "Secretary" }
          ]
        }
      ]
    },
    programs: {
      eyebrow: "Regular programs",
      title: "Learn, worship, and grow.",
      intro: "Weekly learning for new Muslims, youth, families, and students of Quran, rooted in worship, sound belief, good manners, and beneficial knowledge.",
      primary: { label: "Ask about a program", href: "contact#message" },
      secondary: { label: "See events", href: "events" },
      sections: [
        {
          eyebrow: "Weekly at a glance",
          title: "A steady rhythm of learning.",
          intro: "Times can change around holidays or special events. Contact the masjid when planning your first visit.",
          schedule: weeklySchedule,
          tone: "soft"
        },
        {
          eyebrow: "Current programs",
          title: "Find the right place to begin.",
          cards: [
            { title: "Islam 101 / New Muslims", body: "Islamic fundamentals and Quran practice in a welcoming setting.", meta: "Fridays at 6:00 PM · Open to all" },
            { title: "Young Muslims", body: "Learning, brotherhood, recreation, and connection to the masjid.", meta: "Fridays, Asr to Isha · High school boys" },
            { title: "Sunday Halaqa", body: "A weekly gathering for reminders, beneficial knowledge, and steady growth.", meta: "Sundays at Maghrib · Sh. Abu Zakariyya" },
            { title: "Dar ul Quran", body: "Quran learning and practice during the week.", meta: "Sunday–Thursday · 12:00–2:00 PM" },
            { title: "Alnur Sprouts Academy", body: "Quran, Arabic, and Islamic Studies in a structured Sunday program.", meta: "Sundays · 10:30 AM–3:00 PM · Ages 5+" },
            { title: "Sprouts Summer Program", body: "A summer extension with Quran, Arabic, and Islamic Studies.", meta: "Monday–Thursday · 10:30 AM–2:00 PM · Ages 5+" }
          ]
        },
        {
          eyebrow: "Begin with knowledge",
          title: "New to Islam or returning to learning?",
          intro: "Islam 101 offers a clear place to learn fundamentals, practice Quran, and ask questions without pressure.",
          links: [
            { label: "English welcome guide", href: "/downloads/islam-onboarding.pdf", external: true },
            { label: "Spanish welcome guide", href: "/downloads/primeros-pasos-en-el-islam.pdf", external: true },
            { label: "Talk with our team", href: "contact#new-muslim" }
          ],
          tone: "gold"
        }
      ]
    },
    services: {
      eyebrow: "Community services",
      title: "Support through every stage of life.",
      intro: "Alnur serves through daily worship, marriage officiating, funeral support, education, outreach, and welcoming facilities.",
      primary: { label: "Request a service", href: "contact#message" },
      secondary: { label: `Call ${site.phoneDisplay}`, href: site.phoneHref },
      sections: [
        {
          eyebrow: "Life events",
          title: "Guidance when it matters most.",
          intro: "Contact the masjid to confirm requirements, availability, and arrangements before making plans.",
          cards: [
            { title: "Nikah / Islamic marriage", body: "Alnur offers marriage officiating in accordance with Islamic guidelines and principles.", notice: "Required before the ceremony: Visit your county clerk's office with your spouse and valid photo IDs to obtain the official marriage form.", link: { label: "Ask about Nikah", href: "contact#message" } },
            { title: "Funeral support", body: "The masjid supports community members with funeral services in accordance with Islamic guidelines.", meta: "For a time-sensitive need, call directly.", link: { label: `Call ${site.phoneDisplay}`, href: site.phoneHref } }
          ],
          tone: "soft"
        },
        {
          eyebrow: "Regular services",
          title: "A masjid serving the whole community.",
          cards: [
            { title: "Daily salah & Jumuah", body: "Five daily prayers and Friday khutbah and salah.", link: { label: "View prayer times", href: "/en/#prayer" } },
            { title: "Islamic education", body: "Quran learning, weekly reminders, fundamentals, and classes for children, youth, and adults.", link: { label: "Explore programs", href: "programs" } },
            { title: "Youth & sisters", body: "Dedicated opportunities for learning, support, brotherhood, sisterhood, and connection." },
            { title: "Community outings", body: "Periodic local trips and recreation that foster healthy community bonds.", link: { label: "See events", href: "events" } },
            { title: "Outreach & visits", body: "Open Mosque Day and other initiatives welcome neighbors and build understanding.", link: { label: "Plan a visit", href: "contact" } },
            { title: "Library & hall", body: "A small library, community hall, parking area, and outdoor recreation space support community use.", link: { label: "Ask about facilities", href: "contact#message" } }
          ]
        }
      ]
    },
    events: {
      eyebrow: "Events & gatherings",
      title: "Meet, learn, and worship together.",
      intro: "Find upcoming announcements, regular weekly gatherings, and moments from past community events.",
      primary: { label: "Weekly programs", href: "programs" },
      secondary: { label: "Past events", href: "past-events" },
      sections: [
        {
          eyebrow: "Upcoming",
          title: "No special event is currently posted.",
          intro: "Regular classes, halaqas, daily salah, and Jumuah continue each week. Follow Alnur or contact the masjid for time-sensitive announcements.",
          links: [
            { label: "See regular programs", href: "programs" },
            { label: "Follow Instagram", href: site.instagram, external: true }
          ],
          tone: "gold"
        },
        {
          eyebrow: "Every week",
          title: "There is always a reason to return.",
          cards: [
            { title: "Islam 101", body: "Islamic fundamentals and Quran practice, open to everyone.", meta: "Fridays · 6:00 PM" },
            { title: "Young Muslims", body: "High school boys gather to learn and build brotherhood.", meta: "Fridays · Asr to Isha" },
            { title: "Sunday Halaqa", body: "Reminders and beneficial knowledge with Sheikh Abu Zakariyya.", meta: "Sundays · Maghrib" }
          ]
        },
        {
          eyebrow: "Stay connected",
          title: "Announcements where you already are.",
          cards: [
            { title: "Instagram", body: "Recent announcements and community photos.", link: { label: "Follow Instagram", href: site.instagram, external: true } },
            { title: "Facebook", body: "Community updates and shared announcements.", link: { label: "Visit Facebook", href: site.facebook, external: true } },
            { title: "YouTube", body: "Recordings and beneficial reminders from Alnur.", link: { label: "Watch YouTube", href: site.youtube, external: true } }
          ]
        }
      ]
    },
    donate: {
      eyebrow: "Support Alnur",
      title: "Help the masjid serve and grow.",
      intro: "Your contribution helps maintain the house of Allah and supports Quran education, youth and family programs, dawah, and community service.",
      primary: { label: "Give to the masjid", href: site.donations.masjid, external: true },
      secondary: { label: "Monthly pledge", href: site.donations.pledge, external: true },
      sections: [
        {
          eyebrow: "Secure online giving",
          title: "Choose where to make an impact.",
          cards: [
            { title: "Masjid sadaqah", body: "Help cover everyday operating expenses and serve the community.", meta: "Where needed most", link: { label: "Donate securely", href: site.donations.masjid, external: true } },
            { title: "Monthly bills pledge", body: "A recurring gift helps sustain the masjid's regular monthly expenses.", meta: "Steady support", link: { label: "Start a pledge", href: site.donations.pledge, external: true } },
            { title: "Dar ul Quran", body: "Support students as they build a lasting connection with the Book of Allah.", meta: "Quran education", link: { label: "Support Quran learning", href: site.donations.quran, external: true } },
            { title: "Islamic Weekend School", body: "Support Quran, Arabic, and Islamic studies for children.", meta: "Children & families", link: { label: "Support weekend school", href: site.donations.school, external: true } },
            { title: "Zakat Al-Mal", body: "Give annual Zakat for distribution on behalf of eligible recipients.", meta: "Obligatory charity", link: { label: "Give Zakat", href: site.donations.zakat, external: true } },
            { title: "Iftar expenses", body: "Help sponsor a Ramadan iftar or contribute toward a shared night.", meta: "Ramadan", link: { label: "Support iftar", href: site.donations.iftar, external: true } },
            { title: "Sponsor an orphan", body: "Support the orphan-sponsorship initiative linked by Alnur.", meta: "Community partner", link: { label: "Visit partner", href: site.donations.orphan, external: true } }
          ]
        },
        {
          eyebrow: "Monthly pledge",
          title: "Small, consistent giving sustains the masjid.",
          intro: "The existing site reports at least $3,000 in monthly bills. A recurring pledge of $10 or more helps provide a dependable foundation for prayer, learning, and service.",
          links: [{ label: "Join the monthly pledge", href: site.donations.pledge, external: true }],
          tone: "dark"
        },
        {
          eyebrow: "Other ways to give",
          title: "Use the method that is easiest for you.",
          cards: [
            { title: "Zelle", body: "502 614 6790" },
            { title: "Cash App", body: "@AlnurMosque2" },
            { title: "Venmo", body: "@alnurmosque" },
            { title: "PayPal", body: "@alnurmosque" },
            { title: "Card & Apple Pay", body: "Available through secure online giving." },
            { title: "In person", body: "Give at the masjid, especially on Fridays." }
          ]
        }
      ]
    },
    contact: {
      eyebrow: "Contact & visit",
      title: "Come pray, learn, and connect.",
      intro: "Find Alnur in Louisville, reach the masjid team, or choose the right path for your question.",
      primary: { label: "Get directions", href: site.maps, external: true },
      secondary: { label: `Call ${site.phoneDisplay}`, href: site.phoneHref },
      sections: [
        {
          eyebrow: "Visit Alnur",
          title: "We look forward to welcoming you.",
          intro: "Contact us if you are visiting for the first time, need accessibility assistance, or have a question about a program or service.",
          cards: [
            { title: "Address", body: "2815 South 4th Street\nLouisville, KY 40208", link: { label: "Open directions", href: site.maps, external: true } },
            { title: "Phone", body: "Call for time-sensitive questions, services, or guidance.", link: { label: site.phoneDisplay, href: site.phoneHref } },
            { title: "Email", body: "Send a message about programs, visits, partnerships, or general questions.", link: { label: "Email Alnur", href: `mailto:${site.infoEmail}` } }
          ],
          tone: "soft"
        },
        {
          eyebrow: "A private, human answer",
          title: "Thinking about becoming Muslim—or simply curious?",
          intro: "You do not need to know the right words. Ask what is on your mind, arrange a visit, or request a private conversation with a trusted Alnur representative. The tawk.to inbox will be connected after its privacy and notification checks pass.",
          links: [
            { label: "Ask Alnur", href: "#message" },
            { label: "Email our community team", href: `mailto:${site.amineEmail}?subject=Private%20question%20about%20Islam` }
          ],
          tone: "gold"
        },
        {
          eyebrow: "Choose the right path",
          title: "Reach the right team faster.",
          cards: [
            { title: "General question", body: "Programs, visits, partnerships, or another community question.", link: { label: "Email Alnur", href: `mailto:${site.infoEmail}?subject=General%20question` } },
            { title: "Feedback & suggestions", body: "Share advice, ideas, concerns, or suggestions.", link: { label: "Open feedback", href: "feedback" } },
            { title: "Booking & requests", body: "Find the right contact for a service, program, or visit.", link: { label: "See request options", href: "requests" } }
          ]
        },
        {
          eyebrow: "Friday prayer",
          title: "Khutbah begins at 1:10 PM.",
          intro: "Friday salah begins at 1:40 PM. Confirm the current schedule before travelling.",
          links: [{ label: "View live prayer times", href: "/en/#prayer" }],
          tone: "dark"
        }
      ]
    },
    resources: {
      eyebrow: "Helpful resources",
      title: "Find what you need quickly.",
      intro: "Prayer information, learning opportunities, community services, forms, and useful ways to connect with Alnur.",
      primary: { label: "Prayer times", href: "/en/#prayer" },
      secondary: { label: "Ask a question", href: "contact#message" },
      sections: [
        {
          eyebrow: "Quick access",
          title: "Common reasons people visit.",
          cards: [
            { title: "Prayer times", body: "Live daily salah and iqamah times plus the monthly calendar.", link: { label: "View prayer times", href: "/en/#prayer" } },
            { title: "New Muslims", body: "Begin with Islam 101 on Fridays at 6:00 PM, open to all.", link: { label: "See class details", href: "programs" } },
            { title: "Welcome guides", body: "Introductory English and Spanish PDFs covering shahada, wudu, salah, tashahhud, and Al-Fatihah.", link: { label: "English guide", href: "/downloads/islam-onboarding.pdf", external: true } },
            { title: "Children's learning", body: "Explore Dar ul Quran, Alnur Sprouts Academy, and the summer program.", link: { label: "Explore programs", href: "programs" } },
            { title: "Give feedback", body: "Share advice, an idea, or a concern with the masjid team.", link: { label: "Open feedback", href: "feedback" } },
            { title: "Booking & requests", body: "Find the right contact for a service, program, or visit request.", link: { label: "See request options", href: "requests" } }
          ]
        },
        {
          eyebrow: "Community services",
          title: "Support through important moments.",
          cards: [
            { title: "Nikah", body: "Contact the masjid before making arrangements." },
            { title: "Funeral support", body: "Call the masjid for timely guidance and assistance." },
            { title: "Library & hall", body: "Ask about available community facilities." },
            { title: "Outreach", body: "Connect regarding visits and community partnerships." }
          ],
          links: [
            { label: "Explore services", href: "services" },
            { label: "Contact Alnur", href: "contact" }
          ]
        },
        {
          eyebrow: "Monthly prayer calendar",
          title: "Keep the salah schedule close.",
          intro: "The Masjidal monthly calendar stays updated alongside the live prayer widget.",
          links: [{ label: "Open monthly calendar", href: site.masjidalMonthly, external: true }],
          tone: "dark"
        }
      ]
    },
    "past-events": {
      eyebrow: "Past events",
      title: "Moments worth remembering.",
      intro: "Community meals, beneficial lessons, youth programs, and gatherings that show what life at Alnur looks like.",
      primary: { label: "Current events", href: "events" },
      secondary: { label: "Watch recordings", href: site.youtube, external: true },
      sections: [
        {
          eyebrow: "Life at Alnur",
          title: "Learning and community in action.",
          intro: "Approved gallery photos are preserved in this local build pending final publication-rights review.",
          cards: [
            { title: "Community gathering", body: "Neighbors and families meeting around faith and service." },
            { title: "Community meal", body: "Sharing food and strengthening relationships." },
            { title: "Children's programs", body: "Young learners building knowledge and belonging." },
            { title: "Weekly halaqa", body: "Beneficial reminders and steady learning." },
            { title: "Youth & learning", body: "Programs that connect young Muslims to the masjid." }
          ]
        },
        {
          eyebrow: "Event archive",
          title: "Past learning and outreach.",
          cards: [
            { title: "Basic Life Support Course", body: "Community safety education and practical training." },
            { title: "Palestine In-depth Course", body: "A focused learning series with community discussion and available recordings." },
            { title: "Open Mosque Day", body: "A welcoming outreach event for neighbors and the broader community." }
          ],
          links: [{ label: "Visit Alnur on YouTube", href: site.youtube, external: true }],
          tone: "soft"
        }
      ]
    },
    requests: {
      eyebrow: "Booking & requests",
      title: "Start with the right contact.",
      intro: "Formal online appointments are not currently listed. Use these options to reach the masjid about a service, program, or visit.",
      primary: { label: "Email a request", href: `mailto:${site.infoEmail}?subject=Alnur%20request` },
      secondary: { label: "Call the masjid", href: site.phoneHref },
      sections: [
        {
          eyebrow: "Current booking status",
          title: "Nothing is available to book online right now.",
          intro: "This preserves the current status while giving useful next steps instead of a dead end.",
          tone: "gold"
        },
        {
          eyebrow: "What do you need?",
          title: "Reach the right place quickly.",
          cards: [
            { title: "Nikah request", body: "Review the required county-clerk marriage form and contact the masjid.", link: { label: "See Nikah requirements", href: "services" } },
            { title: "Funeral support", body: "For a time-sensitive need, call the masjid directly.", link: { label: site.phoneDisplay, href: site.phoneHref } },
            { title: "Program question", body: "Ask about enrollment, schedules, and current availability.", link: { label: "Email a program question", href: `mailto:${site.infoEmail}?subject=Program%20question` } },
            { title: "Visit or partnership", body: "Coordinate a visit, outreach conversation, or partnership.", link: { label: "Email a visit request", href: `mailto:${site.infoEmail}?subject=Visit%20or%20partnership` } }
          ]
        }
      ]
    },
    feedback: {
      eyebrow: "Feedback & suggestions",
      title: "Help Alnur serve better.",
      intro: "We welcome sincere advice, ideas, concerns, and suggestions that strengthen the masjid and benefit the community.",
      primary: { label: "Email feedback", href: `mailto:${site.infoEmail}?subject=Feedback%20for%20Alnur` },
      secondary: { label: "Contact Alnur", href: "contact" },
      sections: [
        {
          eyebrow: "Speak your mind",
          title: "Your thoughtful feedback matters.",
          intro: "Share continuous advice, participation, opinions, or suggestions. Until the approved hosted inbox is connected, feedback opens in your email app so you can review it before sending.",
          links: [{ label: "Prepare a feedback email", href: `mailto:${site.infoEmail}?subject=Feedback%20for%20Alnur` }],
          tone: "soft"
        }
      ]
    }
  }
};
