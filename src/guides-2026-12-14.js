// Weekly batch, 2026-12-14: concrete cleaning per square foot (from the 2026-11-04
// Search Console export), 4-bedroom house cleaning, short-term rental turnover
// cleaning and sidewalk and walkway washing. Same shape as guides.js.
// Prose never states dollar amounts. The computed table on each page shows them.

module.exports = [
  // ---------------- Pressure washing ----------------
  {
    slug: "concrete-cleaning-cost-per-square-foot",
    service: "pressure-washing",
    job: "concrete cleaning",
    title: "Concrete Cleaning Cost Per Square Foot",
    description: "How pressure washers price concrete cleaning by the square foot, how to measure your slab, and what changes the total for small and large areas.",
    intro: "Most pressure washing companies price concrete by the square foot, with a minimum charge for small jobs. The price per foot usually drops as the area gets bigger, because setup takes the same time either way. To measure, multiply length by width for each slab and add them up. Oil stains, rust and heavy mildew take extra treatment.",
    rows: [
      { label: "200 sq ft (small pad or walkway)", v: { surface: 0, sqft: 200 } },
      { label: "500 sq ft", v: { surface: 0, sqft: 500 } },
      { label: "1,000 sq ft", v: { surface: 0, sqft: 1000 } },
      { label: "2,000 sq ft (large driveway and walks)", v: { surface: 0, sqft: 2000 } }
    ],
    calc: { surface: 0, sqft: 500 },
    included: [
      "Loose debris swept or blown off",
      "Pre-treatment of stains and mildew",
      "Surface cleaner run over the concrete for an even finish",
      "Edges and corners cleaned with a wand",
      "A final rinse of the slab and nearby surfaces"
    ],
    factors: [
      "Square footage. The total area sets the base price.",
      "Minimum charge. Small jobs often pay a flat minimum.",
      "Stains. Oil, rust and tire marks need extra treatment.",
      "Condition. Concrete that hasn't been cleaned in years takes longer.",
      "Sealing. Sealing after cleaning is priced separately."
    ],
    diy: "A rented pressure washer with a surface cleaner attachment makes concrete much easier and avoids stripes. Sweep first, pre-treat oil spots with a degreaser, and keep the wand moving. Rinse plants nearby before and after. Older or crumbling concrete should be cleaned gently so the surface doesn't wear away.",
    tips: [
      "Measure your concrete before you call so quotes are easy to compare.",
      "Ask whether oil stain treatment is included or extra.",
      "Bundle the driveway, walks and patio into one visit for a better rate."
    ],
    faq: [
      ["How do I measure my concrete?", "Multiply the length by the width of each area and add them up. A two-car driveway is often around 600 square feet."],
      ["Will pressure washing remove oil stains?", "It usually lightens them a lot. Old, deep stains may need a degreaser and may not come out fully."],
      ["Should I seal concrete after cleaning?", "Sealing helps it resist stains and weather. Wait until the concrete is fully dry, often a day or two."]
    ]
  },
  {
    slug: "sidewalk-and-walkway-pressure-washing-cost",
    service: "pressure-washing",
    job: "sidewalk and walkway pressure washing",
    title: "Sidewalk and Walkway Pressure Washing Cost",
    description: "What it costs to pressure wash a front walkway or sidewalk, why small jobs often hit a minimum charge, and how to save by bundling.",
    intro: "Front walkways and sidewalks are small areas, so on their own they often cost about the same as a company's minimum charge. Many homeowners add them to a driveway or patio cleaning, which costs much less per square foot. Algae on shaded walks can be slippery, so cleaning them also helps with safety.",
    rows: [
      { label: "Front walkway, about 100 sq ft", v: { surface: 0, sqft: 100 } },
      { label: "Walkway and front sidewalk, about 250 sq ft", v: { surface: 0, sqft: 250 } },
      { label: "Walkway with driveway, about 750 sq ft", v: { surface: 0, sqft: 750 } }
    ],
    calc: { surface: 0, sqft: 250 },
    included: [
      "Debris swept or blown off",
      "Pre-treatment of algae and stains",
      "Walks washed with a surface cleaner or wand",
      "Edges along the lawn and beds cleaned",
      "A final rinse"
    ],
    factors: [
      "Size. Small walks often pay the minimum charge.",
      "Algae and moss. Shaded walks need pre-treatment.",
      "Bundling. Adding the driveway or patio lowers the cost per foot.",
      "Surface. Pavers and brick need gentler cleaning than concrete."
    ],
    diy: "A walkway is an easy DIY job with a rented or electric pressure washer. Use a wide fan tip on concrete and a gentler setting on pavers and brick. For algae on shaded walks, a cleaner made for outdoor surfaces works better than pressure alone.",
    tips: [
      "Ask for a price for the walk alone and with the driveway.",
      "Ask whether the cleaner is safe for nearby plants and grass.",
      "Ask whether paver joints will need new sand after washing."
    ],
    faq: [
      ["Is it worth paying to wash just a walkway?", "Often not on its own, because of minimum charges. Bundling it with the driveway usually makes more sense."],
      ["Can pressure washing damage pavers?", "High pressure can wash out the sand between pavers. A good pro uses lower pressure and may re-sand the joints."],
      ["How often should walks be washed?", "Once a year is common. Shaded walks may need it more often."]
    ]
  },

  // ---------------- House cleaning ----------------
  {
    slug: "cost-to-clean-a-4-bedroom-house",
    service: "house-cleaning",
    job: "cleaning a 4-bedroom house",
    title: "Cost to Clean a 4-Bedroom House",
    description: "What house cleaners charge for a 4-bedroom home, from a regular clean to a deep clean or move-out clean, and how the number of bathrooms changes the price.",
    intro: "Four-bedroom homes usually have two to three bathrooms, and bathrooms take a lot of a cleaner's time. Most companies price by bedrooms and bathrooms plus the type of clean. A regular clean keeps a tidy home in shape. A deep clean reaches baseboards, inside appliances and built-up grime, and takes much longer.",
    rows: [
      { label: "4 bed, 2 bath, standard clean", v: { beds: 4, baths: 2, type: 0 } },
      { label: "4 bed, 3 bath, standard clean", v: { beds: 4, baths: 3, type: 0 } },
      { label: "4 bed, 3 bath, deep clean", v: { beds: 4, baths: 3, type: 1 } },
      { label: "4 bed, 3 bath, move-out clean", v: { beds: 4, baths: 3, type: 2 } }
    ],
    calc: { beds: 4, baths: 3, type: 0 },
    included: [
      "Kitchen counters, sink, stovetop and appliance fronts cleaned",
      "Bathrooms scrubbed, including toilets, tubs, showers and mirrors",
      "Floors vacuumed and mopped",
      "Dusting of reachable surfaces",
      "Trash emptied",
      "Deep and move-out cleans add baseboards, cabinets and inside appliances"
    ],
    factors: [
      "Bathrooms. Each bathroom adds a lot of the time.",
      "Type of clean. Deep and move-out cleans take much longer.",
      "Condition. Pets, clutter and built-up grime add time.",
      "Frequency. Weekly or biweekly service costs less per visit.",
      "Extras. Inside the oven and fridge, windows and laundry cost more."
    ],
    diy: "Splitting a 4-bedroom house into zones helps: do bathrooms one day, the kitchen another and bedrooms on a third. Many families clean regularly themselves and book a pro deep clean once or twice a year, or a pro just for the bathrooms and kitchen.",
    tips: [
      "Ask whether the price is flat or hourly.",
      "Ask for a list of what each type of clean includes.",
      "Ask about a lower rate for biweekly service after a first deep clean."
    ],
    faq: [
      ["How long does it take to clean a 4-bedroom house?", "It depends on the bathrooms and the type of clean. The calculator above shows an estimate of cleaner hours."],
      ["Do cleaners bring their own supplies?", "Most do. Tell them if you want certain products used."],
      ["Should I get a deep clean first?", "If the house hasn't been professionally cleaned recently, many companies require or suggest a deep clean before regular service."]
    ]
  },
  {
    slug: "short-term-rental-turnover-cleaning-cost",
    service: "house-cleaning",
    job: "short-term rental turnover cleaning",
    title: "Short-Term Rental Turnover Cleaning Cost",
    description: "What a turnover clean between guests costs for a short-term rental, what it usually includes, and how hosts set cleaning fees.",
    intro: "Short-term rental hosts book a turnover clean between guests. It's close to a standard clean, plus resetting the space: changing linens, restocking supplies and checking for damage. Most cleaners price by bedrooms and bathrooms, and some add a fee for laundry or tight same-day windows. Many hosts pass the cost on through a cleaning fee.",
    rows: [
      { label: "Studio, 1 bath", v: { beds: 0, baths: 1, type: 0 } },
      { label: "1 bed, 1 bath", v: { beds: 1, baths: 1, type: 0 } },
      { label: "2 bed, 2 bath", v: { beds: 2, baths: 2, type: 0 } },
      { label: "3 bed, 2 bath", v: { beds: 3, baths: 2, type: 0 } }
    ],
    calc: { beds: 1, baths: 1, type: 0 },
    included: [
      "Beds stripped and remade with fresh linens",
      "Kitchen and bathrooms cleaned",
      "Floors vacuumed and mopped",
      "Trash emptied",
      "Supplies like toilet paper and soap restocked from the host's stock",
      "A note to the host about damage or missing items"
    ],
    factors: [
      "Size. Bedrooms and bathrooms set the base price.",
      "Laundry. Washing linens on site or off site may cost extra.",
      "Timing. Same-day turnovers between checkout and check-in can cost more.",
      "Condition. Messy stays take longer.",
      "Restocking. Buying supplies is usually charged separately."
    ],
    diy: "Many hosts clean their own units at first. A written checklist and a second set of linens make turnovers faster. Keep supplies stocked in a locked closet so you aren't shopping between every guest.",
    tips: [
      "Give the cleaner a written checklist and photos of how the space should look.",
      "Ask whether laundry is included and where it's done.",
      "Ask for photos after each turnover so you can check the work remotely."
    ],
    faq: [
      ["How is turnover cleaning different from a regular clean?", "It adds linen changes, restocking and a damage check, and it often has to fit between checkout and check-in."],
      ["How much should I charge guests for cleaning?", "Many hosts set the cleaning fee close to what they pay the cleaner. Check what similar listings near you charge."],
      ["How long does a turnover take?", "It depends on the size and how the guests left it. The calculator above shows an estimate of cleaner hours."]
    ]
  }
];
