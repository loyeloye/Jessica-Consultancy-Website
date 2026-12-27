export type Location = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string[];
  offerings: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const locations: Location[] = [
  {
    slug: "dubai",
    city: "Dubai",
    metaTitle: "Talent Agency & Model Booking in Dubai",
    metaDescription:
      "Dubai-based talent representation, model booking, brand partnerships and shoot coordination for commercial, fashion and editorial campaigns.",
    headline: "Talent representation and model booking in Dubai.",
    intro: [
      "Dubai is home for Summer Et Al. We represent talent here, book models, actors and presenters for campaigns here, and coordinate the shoots they appear in.",
      "Brands get one team for casting and production. Talent get someone handling the enquiries, negotiations and paperwork behind each job.",
    ],
    offerings: [
      {
        title: "For brands casting in Dubai",
        body: "Send us the brief and we source from an active network of 1,000+ UAE and international talent, then manage booking, contracts and scheduling through to the shoot day.",
      },
      {
        title: "For models and talent in Dubai",
        body: "We work with models, actors, presenters and lifestyle talent on positioning, client enquiries, fees and contracts. Registration is open online.",
      },
      {
        title: "For shoots that need coordinating",
        body: "Scheduling, crew booking, call sheets, location sourcing and on-set coordination for commercial, fashion and editorial productions.",
      },
    ],
    faqs: [
      {
        question: "How do I book a model in Dubai through Summer Et Al?",
        answer:
          "Fill in the booking form with your dates, budget range and what the campaign needs. You can attach a brief. We follow up directly to discuss casting.",
      },
      {
        question: "How do I register as a model or talent in Dubai?",
        answer:
          "Use the registration form with a headshot, your measurements and a link to your portfolio or Instagram. We review it for upcoming bookings.",
      },
      {
        question: "Can you coordinate the shoot as well as the casting?",
        answer:
          "Yes. Production coordination covers pre-production, the shoot day and post-production, and can be booked alongside talent or separately.",
      },
    ],
  },
  {
    slug: "abu-dhabi",
    city: "Abu Dhabi",
    metaTitle: "Talent Agency & Model Booking in Abu Dhabi",
    metaDescription:
      "Book models and talent for campaigns in Abu Dhabi. Casting, brand partnerships and shoot coordination from a UAE-based team.",
    headline: "Casting and talent booking for Abu Dhabi campaigns.",
    intro: [
      "Summer Et Al books talent and coordinates shoots for brands working in Abu Dhabi. Al Jubail Island is among the brands we have worked with.",
      "We are based in Dubai, so call times, travel and talent logistics between the two cities are planned into the schedule from the start.",
    ],
    offerings: [
      {
        title: "Casting for Abu Dhabi shoots",
        body: "Tell us who the campaign needs to speak to. We source and book talent against the brief, and coordinate contracts, availability and travel to set.",
      },
      {
        title: "Partnerships for Abu Dhabi brands",
        body: "Talent-led campaigns, ambassador partnerships and creative collaborations, from first introduction through negotiation and delivery.",
      },
      {
        title: "Talent living in Abu Dhabi",
        body: "You do not need to be in Dubai to register. Add Abu Dhabi as your base on the form so we can consider you for work nearby.",
      },
    ],
    faqs: [
      {
        question: "Do you have an office in Abu Dhabi?",
        answer:
          "No. We are based in Dubai and take on work in Abu Dhabi, with talent and team logistics planned around your location.",
      },
      {
        question: "What should I include in an Abu Dhabi booking enquiry?",
        answer:
          "The shoot location, dates, budget range and the kind of talent you need. Knowing the location early lets us plan travel and call times properly.",
      },
      {
        question: "Can talent based in Abu Dhabi register with you?",
        answer:
          "Yes. Registration is online and asks for your city, a headshot, measurements and a portfolio or Instagram link.",
      },
    ],
  },
];
