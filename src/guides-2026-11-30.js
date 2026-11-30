// Weekly batch, 2026-11-30: windshield crack repair, paint sealant,
// large dent repair and long-distance towing. Same shape as guides.js.
// Prose never states dollar amounts. The computed table on each page shows them.

module.exports = [
  // ---------------- Windshield repair ----------------
  {
    slug: "windshield-crack-repair-cost",
    service: "windshield-repair",
    job: "windshield crack repair",
    title: "Windshield Crack Repair Cost: Repair or Replace?",
    description: "What it costs to repair a short windshield crack, when a crack is too long or in the wrong spot to fix, and how insurance often covers it.",
    intro: "Short cracks, usually under about 6 inches, can often be filled with resin so they stop spreading. Longer cracks, cracks at the edge of the glass and cracks in the driver's line of sight usually mean a new windshield. Repairing a crack early costs much less than a replacement, and many insurance policies cover it with little or no deductible.",
    rows: [
      { label: "Crack repair (under 6 inches), car", v: { job: 1, vehicle: 0, adas: 0 } },
      { label: "Crack repair (under 6 inches), SUV, truck or van", v: { job: 1, vehicle: 1, adas: 0 } },
      { label: "Windshield replacement, car, if the crack is too long", v: { job: 2, vehicle: 0, adas: 0 } }
    ],
    calc: { job: 1, vehicle: 0, adas: 0 },
    included: [
      "The crack checked to confirm it can be repaired",
      "Air and moisture drawn out of the crack",
      "Resin injected along the crack and cured with UV light",
      "The surface smoothed and polished"
    ],
    factors: [
      "Crack length. Short cracks can be repaired. Long ones need a new windshield.",
      "Location. Cracks at the edge or in the driver's view are often not repairable.",
      "Age. Old, dirty cracks don't fill as cleanly.",
      "Mobile service. Many techs come to you at no extra charge.",
      "Insurance. Comprehensive coverage often pays for repairs."
    ],
    diy: "Windshield repair kits work best on small chips. A crack is harder to fill evenly at home and may keep spreading. If you try, work in the shade, follow the kit's curing steps and keep the crack clean and dry before you start. Put clear tape over a fresh crack to keep dirt out until it's fixed.",
    tips: [
      "Get cracks fixed early. Heat, cold and bumps make them spread.",
      "Call your insurance first. Many policies cover crack repair.",
      "Ask whether the shop guarantees the repair against spreading."
    ],
    faq: [
      ["How long a crack can be repaired?", "Many shops repair cracks up to about 6 inches. Some can do longer ones, but results vary."],
      ["Will the crack disappear?", "It usually becomes much harder to see, but a faint line often remains. The main goal is to stop it from spreading."],
      ["Does insurance cover crack repair?", "Often, yes, under comprehensive coverage. Some insurers waive the deductible for repairs."]
    ]
  },

  // ---------------- Ceramic coating ----------------
  {
    slug: "paint-sealant-cost",
    service: "ceramic-coating",
    job: "a paint sealant",
    title: "Paint Sealant Cost: A Budget Alternative to Ceramic Coating",
    description: "What a spray paint sealant costs compared with a multi-year ceramic coating, how long each lasts, and which one makes sense for your car.",
    intro: "A paint sealant is a spray or wipe-on protection that lasts months instead of years. It costs much less than a ceramic coating because there is less paint prep and the product is quicker to apply. It's a good fit for leased cars, older daily drivers and anyone who wants shine and easier washing without a big up-front cost.",
    rows: [
      { label: "1-year spray sealant, sedan", v: { level: 0, vehicle: 0, paint: 0 } },
      { label: "1-year spray sealant, SUV", v: { level: 0, vehicle: 1, paint: 0 } },
      { label: "1-year spray sealant, truck or van", v: { level: 0, vehicle: 2, paint: 0 } },
      { label: "2 to 3 year coating, sedan, for comparison", v: { level: 1, vehicle: 0, paint: 0 } }
    ],
    calc: { level: 0, vehicle: 0, paint: 0 },
    included: [
      "Hand wash and wheel cleaning",
      "Clay bar or iron remover to clean the paint",
      "Sealant applied panel by panel",
      "Buffed to a clear, glossy finish"
    ],
    factors: [
      "Product. Spray sealants cost less than multi-year coatings.",
      "Vehicle size. SUVs and trucks have more paint to cover.",
      "Paint condition. Swirls need polishing first, which costs more.",
      "Add-ons. Wheels, glass and trim may be extra."
    ],
    diy: "Spray sealants are one of the easiest paint protection jobs to do yourself. Wash and dry the car, spray one panel at a time and wipe off with a clean microfiber towel. Reapply every few months for the best water beading.",
    tips: [
      "Ask how long the sealant is expected to last on your car.",
      "Ask whether a clay bar step is included. It helps the sealant bond.",
      "Compare the price per year with a ceramic coating if you plan to keep the car."
    ],
    faq: [
      ["How long does a paint sealant last?", "Usually several months to about a year, depending on the product, the weather and how you wash the car."],
      ["Sealant or ceramic coating?", "A sealant costs less up front. A ceramic coating lasts years and resists chemicals better. If you'll keep the car a long time, the coating can work out better."],
      ["Can I put a sealant over a ceramic coating?", "Yes. Many coating owners use a spray topper to refresh the gloss."]
    ]
  },

  // ---------------- Paintless dent repair ----------------
  {
    slug: "large-dent-repair-cost",
    service: "paintless-dent-repair",
    job: "large dent repair",
    title: "Large Dent Repair Cost: Paintless Fixes for Big Dents",
    description: "What it costs to fix a large dent with paintless dent repair, when a big dent still qualifies, and when it needs body work and paint instead.",
    intro: "Paintless dent repair can fix surprisingly large dents, up to about the size of a baseball, if the paint isn't cracked and the metal isn't stretched too far. Big dents take more time because the tech works them out slowly from behind the panel. Dents on body lines, panel edges or aluminum panels are harder and may need a body shop.",
    rows: [
      { label: "1 large dent, up to baseball size", v: { job: 0, dents: 1, size: 2 } },
      { label: "2 large dents", v: { job: 0, dents: 2, size: 2 } },
      { label: "1 medium dent, up to golf ball size, for comparison", v: { job: 0, dents: 1, size: 1 } }
    ],
    calc: { job: 0, dents: 1, size: 2 },
    included: [
      "The dent checked under a light board to confirm PDR will work",
      "Trim or panels removed to reach behind the dent",
      "Metal pushed out slowly with rods and tabs",
      "Panels and trim put back and the area cleaned"
    ],
    factors: [
      "Size and depth. Bigger, deeper dents take more time.",
      "Location. Body lines and panel edges are harder to fix.",
      "Panel material. Aluminum panels are harder to work than steel.",
      "Access. Some spots need lights or trim removed first.",
      "Paint damage. Cracked paint usually means a body shop."
    ],
    diy: "Large dents are not a good DIY job. Glue-pull kits work best on small, shallow dents, and pulling too hard on a big dent can stretch the metal or crack the paint. Get a free look from a PDR tech first. If PDR won't work, ask a body shop for a repair-and-paint quote.",
    tips: [
      "Ask the tech whether the dent can be fixed fully or only improved.",
      "Compare with a body shop quote if the dent is on a body line.",
      "Check your insurance if the dent came from a collision or hail."
    ],
    faq: [
      ["How big a dent can PDR fix?", "Often up to about baseball size, if the paint isn't cracked and the metal isn't badly stretched."],
      ["When do I need a body shop instead?", "If the paint is cracked or chipped, the metal is creased sharply or the dent is at the edge of a panel."],
      ["How long does it take?", "Usually a few hours for a large dent. The calculator above shows an estimate."]
    ]
  },

  // ---------------- Towing ----------------
  {
    slug: "long-distance-towing-cost",
    service: "towing",
    job: "long-distance towing",
    title: "Long-Distance Towing Cost: Towing 50 to 150 Miles",
    description: "What it costs to tow a car 50, 100 or 150 miles, how per-mile rates add up, and how to check what your insurance or auto club covers.",
    intro: "Most tows are priced as a hookup fee plus a rate per mile, so long tows add up quickly. Many auto clubs and insurance plans cover only a set number of miles, then charge per mile after that. For very long moves, a car transport company can cost less than a tow truck, but it takes days instead of hours.",
    rows: [
      { label: "Tow, 50 miles", v: { job: 3, miles: 50, when: 0 } },
      { label: "Tow, 100 miles", v: { job: 3, miles: 100, when: 0 } },
      { label: "Tow, 150 miles", v: { job: 3, miles: 150, when: 0 } },
      { label: "Tow, 100 miles, night or weekend", v: { job: 3, miles: 100, when: 1 } }
    ],
    calc: { job: 3, miles: 100, when: 0 },
    included: [
      "Tow truck sent to your car",
      "Car hooked up or loaded on a flatbed and secured",
      "Towed to the shop or address you choose",
      "Car unloaded and the keys left with the shop or you"
    ],
    factors: [
      "Distance. The per-mile rate drives the price on long tows.",
      "Truck type. All-wheel-drive and low cars may need a flatbed.",
      "Timing. Nights, weekends and holidays often cost more.",
      "Coverage. Many plans cover a set number of miles, then charge per mile.",
      "Tolls. Long routes may add toll charges."
    ],
    diy: "Towing a car yourself over a long distance needs a proper trailer or tow dolly and a vehicle rated to pull it. Renting a car trailer from a moving truck company can work if you have the right truck. For most people, a tow company or car transport service is safer.",
    tips: [
      "Check how many miles your insurance or auto club covers before you call.",
      "Ask for the hookup fee and per-mile rate in writing before the truck is sent.",
      "For a non-urgent move, compare a car transport company quote."
    ],
    faq: [
      ["How is long-distance towing priced?", "Usually a hookup fee plus a charge per mile. Some companies lower the per-mile rate on very long tows."],
      ["Does my auto club cover long tows?", "Many plans cover a set number of miles, with higher tiers covering more. You pay per mile beyond that."],
      ["Is car shipping cheaper than towing?", "For a few hundred miles or more, a car transport company is often cheaper, but you'll wait days for pickup and delivery."]
    ]
  }
];
