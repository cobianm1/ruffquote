// Weekly batch, 2026-12-07: mattress removal, apartment carpet cleaning,
// carpet spot and stain cleaning, and large-wheel tire mounting. Same shape as guides.js.
// Prose never states dollar amounts. The computed table on each page shows them.

module.exports = [
  // ---------------- Junk removal ----------------
  {
    slug: "mattress-removal-cost",
    service: "junk-removal",
    job: "mattress removal",
    title: "Mattress Removal Cost: Getting Rid of an Old Mattress",
    description: "What a junk removal company charges to haul away a mattress and box spring, why stairs add to the price, and cheaper options to check first.",
    intro: "Mattresses are bulky, awkward to carry and often banned from regular trash pickup, so many people pay to have them hauled. Junk removal companies usually price a mattress as a small load, with more for a box spring, a second mattress or a long carry down stairs. Some areas charge a disposal or recycling fee for mattresses, which the company may pass on.",
    rows: [
      { label: "1 mattress, at the curb or driveway", v: { load: 0, heavy: 0, access: 0 } },
      { label: "Mattress and box spring, from the ground floor", v: { load: 0, heavy: 0, access: 1 } },
      { label: "Mattress and box spring, from upstairs", v: { load: 0, heavy: 0, access: 2 } },
      { label: "2 full beds with frames, from upstairs (about 1/4 truck)", v: { load: 1, heavy: 0, access: 2 } }
    ],
    calc: { load: 0, heavy: 0, access: 1 },
    included: [
      "A crew to carry the mattress out of the house",
      "Loading and hauling",
      "Recycling or disposal",
      "A sweep of the area where it stood"
    ],
    factors: [
      "Number of pieces. A box spring, frame or second bed adds to the load.",
      "Access. Upstairs bedrooms and tight stairways take more labor.",
      "Disposal fees. Some areas charge a mattress recycling fee.",
      "Other items. Adding more junk to the same trip costs less than a second visit."
    ],
    diy: "Before paying for removal, check whether the store delivering your new mattress will take the old one, often for a small fee. Many cities offer bulky item pickup days, and some states run mattress recycling programs with free drop-off sites. If you haul it yourself, wrap it in a mattress bag so it's easier to carry and accepted at the drop-off.",
    tips: [
      "Ask your new mattress store about haul-away when you buy.",
      "Check your city's bulky item pickup schedule.",
      "Add other junk to the same trip to get more value from the minimum charge."
    ],
    faq: [
      ["Can I put a mattress out with the trash?", "Many cities don't allow it, or only on bulky pickup days. Check your local rules."],
      ["Do they recycle mattresses?", "Many companies take mattresses to recycling centers, where the steel, foam and fabric are separated. Ask if it matters to you."],
      ["Will they take a mattress with bed bugs?", "Some will if it's wrapped and sealed. Tell them up front."]
    ]
  },

  // ---------------- Carpet cleaning ----------------
  {
    slug: "apartment-carpet-cleaning-cost",
    service: "carpet-cleaning",
    job: "apartment carpet cleaning",
    title: "Apartment Carpet Cleaning Cost: Studio to 3 Bedrooms",
    description: "What carpet cleaning costs for an apartment, including before a move-out inspection, and how room count and stains change the price.",
    intro: "Apartments are usually quick carpet cleaning jobs: fewer rooms, no stairs and often one floor. Many renters book a cleaning before move-out because the lease requires it or to protect the security deposit. Most cleaners price per room, with spot treatment for stains and pet accidents on top.",
    rows: [
      { label: "Studio or 1 bedroom (2 rooms)", v: { rooms: 2, stairs: 0, treat: 0 } },
      { label: "2 bedrooms (3 rooms)", v: { rooms: 3, stairs: 0, treat: 0 } },
      { label: "3 bedrooms (4 rooms)", v: { rooms: 4, stairs: 0, treat: 0 } },
      { label: "2 bedrooms with spots and stains", v: { rooms: 3, stairs: 0, treat: 1 } }
    ],
    calc: { rooms: 3, stairs: 0, treat: 0 },
    included: [
      "A walk-through to agree on rooms and problem spots",
      "Pre-treatment of traffic lanes",
      "Hot water extraction or the cleaner's main method",
      "Light furniture moved and put back"
    ],
    factors: [
      "Number of rooms. Most cleaners price per room.",
      "Stains and pets. Spot and odor treatment cost extra.",
      "Access. Upper floors without an elevator and long hose runs add time.",
      "Empty rooms. A move-out clean of empty rooms goes faster."
    ],
    diy: "A rental carpet cleaner is a common choice for apartments. Vacuum well first, pre-treat traffic lanes and stains, and avoid soaking the carpet. Check your lease: some landlords require a professional cleaning receipt at move-out.",
    tips: [
      "Check your lease for carpet cleaning rules before you book.",
      "Keep the receipt if you're moving out.",
      "Ask whether the cleaner's equipment can reach your unit from the parking area."
    ],
    faq: [
      ["Do I have to clean the carpet when I move out?", "It depends on your lease and local law. Some leases require a professional cleaning. Normal wear generally can't be charged to you, but stains can."],
      ["How long until the carpet is dry?", "Usually a few hours, longer in humid weather. Plan the cleaning a day before your move-out inspection."],
      ["Do I need to move the furniture?", "For a move-out, the rooms are usually empty. Otherwise most cleaners move light furniture."]
    ]
  },
  {
    slug: "carpet-stain-removal-cost",
    service: "carpet-cleaning",
    job: "carpet stain removal",
    title: "Carpet Stain Removal Cost: Spot Cleaning by a Pro",
    description: "What a carpet cleaner charges to remove stains and spots, which stains come out, and what you can try before calling a pro.",
    intro: "Most carpet cleaners treat stains as part of a room cleaning, with extra time and products for tough spots. Coffee, wine, food and mud usually come out well if they're treated early. Old stains, dyes and bleach spots may only fade. Pet urine is its own job because it soaks into the pad, so it usually costs more.",
    rows: [
      { label: "1 room with spots and stains", v: { rooms: 1, stairs: 0, treat: 1 } },
      { label: "2 rooms with spots and stains", v: { rooms: 2, stairs: 0, treat: 1 } },
      { label: "3 rooms with spots and stains", v: { rooms: 3, stairs: 0, treat: 1 } },
      { label: "1 room with pet urine, for comparison", v: { rooms: 1, stairs: 0, treat: 2 } }
    ],
    calc: { rooms: 1, stairs: 0, treat: 1 },
    included: [
      "Each stain checked to pick the right treatment",
      "Spot treatment applied and worked into the fibers",
      "The room cleaned with hot water extraction",
      "Stubborn spots treated a second time where possible"
    ],
    factors: [
      "Stain type. Dyes, rust and bleach are the hardest.",
      "Stain age. Fresh stains come out much more easily.",
      "Number of rooms. Most cleaners price per room.",
      "Pet urine. Urine needs odor treatment and usually costs more."
    ],
    diy: "Act fast: blot, don't rub. Use cold water for most food and drink stains, and a carpet spotter made for the stain type. Test any product on a hidden spot first. Avoid soaking the carpet, which can pull the stain back up from the pad as it dries.",
    tips: [
      "Tell the cleaner what caused each stain and how old it is.",
      "Ask which stains they expect to remove fully and which may only fade.",
      "Don't use bleach or strong household cleaners before the pro arrives."
    ],
    faq: [
      ["Can every stain be removed?", "No. Many stains come out, but dyes, bleach spots and very old stains may only lighten."],
      ["Why does a stain come back after cleaning?", "This is called wicking. Residue deep in the carpet or pad rises as it dries. A second treatment usually fixes it."],
      ["Can they clean just one spot?", "Many cleaners have a minimum charge, so a single spot often costs about the same as a small room."]
    ]
  },

  // ---------------- Mobile tire service ----------------
  {
    slug: "large-wheel-tire-mounting-cost",
    service: "mobile-tire-service",
    job: "mounting tires on large wheels",
    title: "Tire Mounting Cost for Large Wheels (20 Inch and Up)",
    description: "What mounting and balancing costs for 20-inch and larger wheels, why low-profile tires cost more to install, and what to ask before booking.",
    intro: "Large wheels and low-profile tires take more care to mount. The stiff, short sidewalls are harder to work over the rim, and the tech needs the right machine to avoid scratching the wheel or damaging the tire pressure sensor. Many trucks, SUVs and performance cars now come with 20-inch wheels or larger, so this is a common mobile tire job.",
    rows: [
      { label: "Mount and balance 2 tires, large wheels", v: { job: 2, tires: 2, vehicle: 2 } },
      { label: "Mount and balance 4 tires, large wheels", v: { job: 2, tires: 4, vehicle: 2 } },
      { label: "Mount and balance 4 tires, SUV or light truck, for comparison", v: { job: 2, tires: 4, vehicle: 1 } }
    ],
    calc: { job: 2, tires: 4, vehicle: 2 },
    included: [
      "Old tires removed from the wheels",
      "New tires mounted with care around the TPMS sensors",
      "Each wheel balanced",
      "Wheels reinstalled and lug nuts torqued",
      "Old tires hauled away, where offered"
    ],
    factors: [
      "Wheel size. Larger wheels and low-profile tires take longer.",
      "Number of tires. Each tire is mounted and balanced separately.",
      "Run-flat tires. Stiff run-flats need extra time and equipment.",
      "Wheel finish. Custom or painted wheels need extra care.",
      "Disposal. Old tire disposal fees may be extra."
    ],
    diy: "Mounting large, low-profile tires at home isn't practical without a tire machine and balancer. What you can do is buy the tires online and have a mobile tech install them at your home or work. Have them shipped to your address and confirm the size before the tech arrives.",
    tips: [
      "Confirm the tech's machine handles your wheel size and any run-flat tires.",
      "Ask whether balancing, valve stems and disposal are included.",
      "Ask for a lug nut torque check after the first 50 to 100 miles."
    ],
    faq: [
      ["Why do large wheels cost more to mount?", "Low-profile tires have stiff sidewalls that are harder to fit over the rim, and the wheels need careful handling to avoid scratches."],
      ["Can a mobile tech mount tires I bought online?", "Usually, yes. Many mobile services specialize in installing customer-supplied tires."],
      ["Do I need an alignment too?", "Not always, but it's a good idea if your old tires wore unevenly."]
    ]
  }
];
