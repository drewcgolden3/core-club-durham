/* =========================================================================
   CORE CLUB & 24/7 GYM — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Core Club & 24/7 Gym",
    shortName: "CG",
    tagline: "Durham's Only True 24/7 Gym",
  },

  contact: {
    venueName: "Core Club & 24/7 Gym",
    address: "350 Main Street, Durham, CT 06422",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Core+Club+&+24/7+Gym+Durham+CT",
    phone: "860-349-9100",
    phoneHref: "tel:+18603499100",
    email: "debcoreclub@gmail.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.core-club-durham.example/schedule",
      title: "Start a Free Week",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "debcoreclub@gmail.com",
        subject: "Start a Free Week",
        body: "Hi Core Club & 24/7 Gym,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    classes: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.core-club-durham.example/schedule",
      title: "Class Schedule",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "debcoreclub@gmail.com",
        subject: "Class Schedule",
        body: "Hi,\n\nI'd like to register for Class Schedule.\n\nThank you!",
      },
    },

    cycle: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.core-club-durham.example/schedule",
      title: "Studios",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "debcoreclub@gmail.com",
        subject: "Studios",
        body: "Hi,\n\nI'd like to register for Studios.\n\nThank you!",
      },
    },

    free: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.core-club-durham.example/schedule",
      title: "Start Free Week",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "debcoreclub@gmail.com",
        subject: "Start Free Week",
        body: "Hi,\n\nI'd like to register for Start Free Week.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.core-club-durham.example/schedule",
      title: "Locally Run",
      subtitle: "Deb took the club over in 2016 after working here, and runs it with her husband David.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "debcoreclub@gmail.com",
        subject: "Locally Run",
        body: "Hi Core Club & 24/7 Gym,\n\nI'm interested in Locally Run.\n\nThank you!",
      },
    },
  },
};
