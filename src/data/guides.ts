export type GuideBlock =
  | { type:'p'; text:string }
  | { type:'h3'; text:string }
  | { type:'list'; items:string[] }
  | { type:'steps'; items:{title:string; text:string}[] }
  | { type:'callout'; title:string; text:string }
  | { type:'table'; headers:string[]; rows:string[][] };

export type Guide = {
  slug:string; title:string; dek:string; category:string; readingTime:string; updated:string; image:string; imageAlt:string;
  intro:string; takeaways:string[]; blocks:GuideBlock[]; related:string[];
  sources:{name:string; url:string; note:string}[];
};

export const guides: Guide[] = [
  {
    slug:'first-camping-trip', title:'Your first camping trip: buy less, test more',
    dek:'A low-stress plan for choosing a forgiving campsite, building the five core systems and learning what you actually need.',
    category:'Start here', readingTime:'10 min read', updated:'16 August 2026', image:'/images/hero-camp.jpg', imageAlt:'Family organizing labeled camping bins at a lakeside campsite',
    intro:'First-time campers are often handed a 100-item shopping list. That solves the publisher’s content problem, not the camper’s planning problem. A successful first trip needs a manageable site, shelter, sleep, water and food, weather protection, and a safe way to change the plan. Comfort items can follow.',
    takeaways:['Choose an easy first site before choosing gear.','Rent or borrow expensive systems until you know your preferences.','Practice the exact shelter, bed and stove at home.','Use a short trip to build a better reusable list—not to prove endurance.'],
    blocks:[
      {type:'h3', text:'Start with a forgiving trip, not a heroic one'},
      {type:'p', text:'For a first outing, the highest-value decision is the campsite. Pick a legal, reservable drive-in site within a reasonable distance of home or services. Confirm potable water, toilets, parking distance, pitch dimensions, fire rules, pet rules and quiet hours. A one- or two-night trip creates enough repetition to learn without multiplying meals, clothing and batteries.'},
      {type:'p', text:'Read the land manager’s current page just before leaving. The National Park Service trip-planning guide recommends identifying hazards, permit and food-storage rules, available drinking water, weather, a Plan B and an emergency contact. A checklist can prompt these decisions; it cannot make them for a particular place.'},
      {type:'h3', text:'Build five systems'},
      {type:'steps', items:[
        {title:'1. Shelter', text:'A complete tent means body, poles, rainfly, stakes and guylines. Pitch it once before the trip. Learn where water sheds and how the vents work.'},
        {title:'2. Sleep', text:'Treat the bag or quilt and insulated sleeping pad as one system. The pad is not just cushioning: it limits heat loss to the ground. Add dry sleep clothes and a pillow solution.'},
        {title:'3. Food and water', text:'Choose meals first, then pack only the cookware and ingredients those meals use. Confirm potable water. If none is available, plan drinking, cooking and basic hygiene water with a reserve.'},
        {title:'4. Light, clothing and hygiene', text:'Give every camper a headlamp. Pack adaptable layers, a true rain shell when rain is possible, essential medication, toilet supplies for the site and hand-cleaning supplies.'},
        {title:'5. Safety and recovery', text:'Check weather and rules, carry a suitable first-aid kit, save directions offline and know the safe-weather shelter. Make turning around or going home an ordinary option.'}
      ]},
      {type:'h3', text:'Borrow before buying'},
      {type:'p', text:'Tents, sleep systems and stoves encode preferences you do not have yet. Borrow, rent or buy used from a reputable source where practical. Avoid the cheapest untested sleep setup: a cold, deflating bed is a fast way to conclude that camping is miserable. Spend attention before money—fit, warmth, weather suitability and ease of use matter more than an enormous feature list.'},
      {type:'table', headers:['Buy or bring now','Borrow or rent first','Skip on trip one'], rows:[
        ['Headlamp, personal layers, refillable bottle','Tent, sleeping pad, sleeping bag','Large furniture set'],
        ['Medication and familiar toiletries','Camp stove and cooler','Specialty cookware'],
        ['Simple food and safe water capacity','Weather-specific gear','Backup versions of every comfort item']
      ]},
      {type:'h3', text:'Run a 30-minute systems test'},
      {type:'list', items:['Pitch the whole tent and count its components.','Inflate each pad and leave it loaded long enough to reveal a leak.','Light the stove outside according to its instructions; never test a combustion appliance indoors.','Prepare one planned meal with only the packed kitchen kit.','Walk from the tent to the bathroom in the dark using the actual headlamps.','Check that the rain layer fits over insulating layers.']},
      {type:'callout', title:'The useful first-trip metric', text:'Do not ask whether you packed perfectly. Ask: Did everyone stay safely warm, dry, fed and able to sleep? What was missing? What returned untouched? Record both while unloading.'},
      {type:'h3', text:'Keep the menu intentionally boring'},
      {type:'p', text:'Choose food your group already eats. One-pot dinners, no-cook lunches and repeatable breakfasts reduce equipment and cleanup. Pre-portion ingredients at home. Keep a shelf-stable no-cook meal in reserve in case arrival is late, the stove fails or cooking rules change. Follow current food-safety guidance for cold food; a cooler is equipment, not a guarantee.'},
      {type:'h3', text:'Leave with a better system than you arrived with'},
      {type:'p', text:'At home, dry the tent and sleep gear completely, recharge lights, replace used first aid and fuel, and repair faults before storage. Then update the list: remove low-value duplicates, keep unused safety items when their risk remains relevant, and add the thing you improvised. That after-trip loop is what makes the next departure easier.'}
    ],
    related:['tent-camping-checklist','family-camping-checklist','car-camping-checklist'],
    sources:[
      {name:'National Park Service — Camping safely before the trip', url:'https://www.nps.gov/articles/camp-safety-before-the-trip.htm', note:'Trip setting, requirements, food storage, fire and essential systems.'},
      {name:'National Park Service — Trip Planning Guide', url:'https://www.nps.gov/articles/upload/NPS-Trip-Planning-Guide-Package-1-2.pdf', note:'Hazards, equipment testing, Plan B and trip plans.'},
      {name:'REI Co-op — Camping for beginners', url:'https://www.rei.com/learn/expert-advice/camping-for-beginners.html', note:'Beginner sleep and shelter fundamentals.'}
    ]
  },
  {
    slug:'camping-sleep-system', title:'The camping sleep system: warmth from the ground up',
    dek:'Why the sleeping pad, bag, dry layers and site conditions must be planned together—and how to troubleshoot a cold night.',
    category:'Sleep systems', readingTime:'9 min read', updated:'16 August 2026', image:'/images/gear-flatlay.jpg', imageAlt:'Organized camping gear including weather layers and first aid on canvas',
    intro:'A sleeping bag does not create warmth on its own, and its temperature label does not describe every sleeper. Ground insulation, fit, moisture, clothing, metabolism and campsite conditions all affect the night. Plan the system, not the single product.',
    takeaways:['An uninsulated airbed can feel cold even with a warm bag.','Higher sleeping-pad R-values mean more resistance to heat loss.','Temperature ratings are comparison tools, not guarantees.','Keep sleep clothing and insulation dry and protected.'],
    blocks:[
      {type:'h3', text:'The four parts of a reliable night'},
      {type:'steps', items:[
        {title:'Ground insulation', text:'The sleeping pad resists heat flow into the ground. REI’s current guide groups approximate conditions as under R-2 for warm, R-2 to 3.9 for cool, R-4 to 5.4 for cold and R-5.5+ for very cold conditions.'},
        {title:'Top insulation', text:'A sleeping bag or quilt traps warmed air. Choose a rating with margin below the expected overnight low and understand whether the label refers to comfort or limit.'},
        {title:'The sleeper', text:'Sleep temperature varies. Fatigue, food, hydration, age, fit and individual physiology matter. People who know they sleep cold should build more margin.'},
        {title:'The environment', text:'Wind, humidity, damp clothing, altitude and cold spring ground can change how the same gear feels. The forecast low is a starting point, not the full picture.'}
      ]},
      {type:'h3', text:'Why pads matter so much'},
      {type:'p', text:'Loft under your body is compressed. The pad supplies the insulation below you. A thick-looking household air mattress can hold a large volume of cold, circulating air while providing little measured insulation. For camping, read the tested R-value rather than inferring warmth from thickness.'},
      {type:'p', text:'Pad R-values can be added when pads are stacked. A closed-cell foam pad under an inflatable pad can add insulation and provides some redundancy if the inflatable punctures. Check compatibility, stability and the combined value for the intended conditions.'},
      {type:'table', headers:['Expected conditions','Planning conversation','Do not assume'], rows:[
        ['Warm nights','Ventilation, pad comfort, bag too warm?','No rain means no condensation'],
        ['Near freezing','Pad R-value, bag margin, dry layers','A thick airbed is insulated'],
        ['Well below freezing','Experienced plan, high-R pad(s), fuel and bailout','A product rating makes winter safe']
      ]},
      {type:'h3', text:'Read bag labels carefully'},
      {type:'p', text:'Where a standardized rating is provided, “comfort” and “limit” represent different test reference points. They do not account for every body, clothing choice or pad. REI notes that standardized bag tests assume specific base layers and an insulated pad. Use ratings to compare products and then add personal and environmental margin.'},
      {type:'callout', title:'For children', text:'Do not simply scale an adult assumption down. Use correctly sized, age-appropriate equipment, adequate ground insulation and conservative supervision. A child who cannot clearly report cold needs closer checks.'},
      {type:'h3', text:'Protect the dry zone'},
      {type:'list', items:['Pack the bag and dry sleep layers in dependable waterproof protection.','Change out of sweaty or wet active clothing before bed.','Ventilate the tent to manage condensation while maintaining weather protection.','Keep the bag away from wet tent walls.','Air and dry the system after every trip; store insulated bags as their manufacturer recommends.']},
      {type:'h3', text:'Troubleshoot before adding more gear'},
      {type:'p', text:'Cold from below suggests the pad system is the first thing to investigate. Drafts may indicate bag fit, an open hood or quilt attachment issue. Dampness points to rain entry, wet clothing or condensation. Hunger can make warmth harder to maintain. Address the cause; piling blankets on top does little for an uninsulated underside.'},
      {type:'h3', text:'When the forecast changes'},
      {type:'p', text:'Re-check the overnight low, wind and precipitation close to departure. If the system no longer has a safe margin, change the gear, change the site or change the trip. For severe cold and winter conditions, seek skills-based instruction and local hazard information; a warmer shopping list is not a winter plan.'}
    ],
    related:['tent-camping-checklist','rainy-camping-checklist','winter-camping-checklist'],
    sources:[
      {name:'REI Co-op — How to choose a sleeping pad', url:'https://www.rei.com/learn/expert-advice/sleeping-pads.html', note:'R-value meaning, ranges and additive values.'},
      {name:'REI Co-op — How to choose a backpacking sleeping bag', url:'https://www.rei.com/learn/expert-advice/sleeping-bag-backpacking.html', note:'Ratings and sleep-system interaction.'},
      {name:'National Park Service — What to bring camping', url:'https://www.nps.gov/subjects/camping/what-to-bring.htm', note:'Core camping equipment and water planning.'}
    ]
  },
  {
    slug:'camping-in-rain', title:'Camping in rain: design a dry system, not a dry fantasy',
    dek:'Site choice, tent geometry, wet-zone habits, food plans and the weather shelter your tent cannot be.',
    category:'Weather', readingTime:'11 min read', updated:'16 August 2026', image:'/images/rain-camp.jpg', imageAlt:'Camper securing a rainfly and guyline in a wet forest campsite',
    intro:'Rain becomes miserable when wet and dry gear share the same path. A good system chooses drainage first, gives water a route off the shelter, protects the sleep system, and creates a repeatable transition for boots and shells. Severe weather is a different problem and needs a separate shelter and evacuation plan.',
    takeaways:['Choose a legal, well-drained pitch before unpacking.','Tension and ventilate the shelter according to its design.','Create wet, damp and dry zones.','A tent is not safe lightning or extreme-wind shelter.'],
    blocks:[
      {type:'h3', text:'Before leaving: decide whether rain is the only hazard'},
      {type:'p', text:'Check the hourly local forecast, weather alerts, road conditions and flood exposure—not only a rain percentage. The US National Weather Service warns that tents are not safe in lightning and that low ground near streams can flood even when heavy rain occurs elsewhere. Know the nearest substantial building or hard-topped vehicle and how quickly every person can reach it.'},
      {type:'callout', title:'Hard stop', text:'Do not camp in a drainage channel, dry wash, low riverbank or beneath suspect branches. If official warnings, high winds, fire impacts or flooding make the site unsafe, leave or use the planned alternative.'},
      {type:'h3', text:'Pitch in the right order'},
      {type:'steps', items:[
        {title:'Read the ground', text:'Use an established legal pitch with good drainage. Look for water paths, pooling, exposed roots and overhead hazards.'},
        {title:'Protect critical gear', text:'Keep the sleep system and dry clothing closed in waterproof protection while the shelter goes up.'},
        {title:'Pitch the designed fly', text:'Use the correct poles, stakes and guylines. A taut fly sheds water and is less likely to touch the inner tent.'},
        {title:'Tuck the footprint', text:'No footprint edge should project beyond the tent floor and collect runoff underneath.'},
        {title:'Ventilate', text:'Open protected vents and maintain fly/inner separation. Condensation can look like a leak.'}
      ]},
      {type:'h3', text:'Build three zones'},
      {type:'table', headers:['Zone','What belongs there','Operating rule'], rows:[
        ['Wet','Boots, dripping shell, umbrella','Stops at vestibule or covered threshold'],
        ['Damp','Pack covers, used towel, rain pants','Contained; never touches bedding'],
        ['Dry','Sleeping bag, sleep layers, electronics','Only clean, dry items cross in']
      ]},
      {type:'p', text:'For drive-in camping, a properly rigged tarp can make a separate living area. Pitch it for runoff and expected wind without damaging vegetation. Keep all flames and combustion appliances outside tents and away from enclosed or poorly ventilated spaces; follow the appliance instructions and site rules.'},
      {type:'h3', text:'Pack less cotton and more dry certainty'},
      {type:'p', text:'Bring a waterproof shell that fits over insulation, weather-appropriate footwear, and a dedicated dry sleep layer. Store each person’s critical dry items independently so one open duffel does not wet the whole group. Young children may justify an extra complete dry change; adults rarely need a fresh outfit for every wet day.'},
      {type:'h3', text:'Change the menu'},
      {type:'p', text:'Rain increases the value of fast meals and a no-cook backup. Pre-chop at home, keep one meal shelf-stable and avoid a menu that requires a long simmer under a marginal tarp. A fire may be prohibited, impossible or irresponsible; never make it the only cooking plan. Keep cooler food safe even when outdoor temperatures feel cool.'},
      {type:'h3', text:'Manage the night'},
      {type:'list', items:['Check stakes, guylines and drainage before dark—without trenching or modifying the site.','Move shoes, headlamps and rain shells where they can be reached without crossing bedding.','Secure food and all scented items under local wildlife rules.','Check alerts again and keep keys or evacuation essentials accessible.','Wipe interior condensation with a small absorbent cloth if needed.']},
      {type:'h3', text:'Pack up without storing the rain'},
      {type:'p', text:'If possible, pack dry gear while it is still protected and take the wet shelter last. At home, unpack immediately and dry the tent, guylines, footprint, pad and bag completely. Clean only as the manufacturer recommends. Record whether water came through rain, condensation, ground pooling or wet habits—the fix is different for each.'}
    ],
    related:['rainy-camping-checklist','tent-camping-checklist','family-camping-checklist'],
    sources:[
      {name:'National Weather Service — Camping safety tips', url:'https://www.weather.gov/media/rnk/outdoors/Camping%20Safety%20Tips.pdf', note:'Lightning, flood, heat, wind and cold preparedness.'},
      {name:'National Weather Service — Lightning safety', url:'https://www.weather.gov/wrn/lightning-sm', note:'Tents are not lightning shelter; safer shelter actions.'},
      {name:'National Park Service — Upon arrival', url:'https://www.nps.gov/subjects/camping/upon-arrival.htm', note:'Weather, hazards and current park regulations.'}
    ]
  },
  {
    slug:'camping-food-plan', title:'Camping food planning: from meals to one clean grocery list',
    dek:'A practical method that turns meal choices into ingredients, equipment, cooler space, fuel and a safe cleanup plan.',
    category:'Camp kitchen', readingTime:'12 min read', updated:'16 August 2026', image:'/images/camp-kitchen.jpg', imageAlt:'One-pot meal cooking on a camp stove with organized bowls, cooler and water jug',
    intro:'Most camping food lists begin with ingredients. Start with constraints instead: people, meals, cold storage, water, cooking rules, equipment and cleanup. Then choose dishes. The result is less waste, fewer forgotten dependencies and a kitchen that fits the trip.',
    takeaways:['Plan meals before making the grocery list.','Every dish has equipment, fuel, water and waste dependencies.','Keep perishables at 40°F / 4°C or below.','A no-cook reserve meal is cheap resilience.'],
    blocks:[
      {type:'h3', text:'Write the meal grid'},
      {type:'p', text:'Create one row for every breakfast, lunch, dinner and high-output snack period. Mark arrival and departure meals; these are often easiest as no-cook or pre-cooked options. Add the number of adults and children who will actually eat each dish, not just total group size.'},
      {type:'table', headers:['Meal moment','Useful pattern','Hidden dependency to check'], rows:[
        ['Arrival dinner','Pre-cooked or one-pot','Late light, fast setup, cooler access'],
        ['Breakfast','Repeatable, low cleanup','Coffee parts, stove fuel, wash water'],
        ['Day lunch','No-cook and portable','Daypack, cold holding, wrappers'],
        ['Final meal','Shelf-stable or leftovers planned safely','Checkout time, ice remaining']
      ]},
      {type:'h3', text:'Run the dependency check'},
      {type:'steps', items:[
        {title:'Ingredients', text:'Consolidate repeated items across meals. Pre-measure oils, spices and condiments into the smallest safe container.'},
        {title:'Equipment', text:'List the exact pot, lid, tool, board, knife, can opener and serving item used. Delete every tool with no job.'},
        {title:'Fuel', text:'Count boils and simmer time, hot drinks and water-treatment demand. Stove efficiency changes with design, wind, cold and cookware.'},
        {title:'Water', text:'Include cooking and practical hand/dish hygiene in addition to drinking. Follow campsite wastewater rules.'},
        {title:'Cold chain', text:'Identify every perishable ingredient, when it will be eaten and whether safe cooler temperature can be maintained.'},
        {title:'Waste and wildlife', text:'Repackage to reduce wrappers, but keep labels or instructions you need. Plan secure food and waste storage under local rules.'}
      ]},
      {type:'h3', text:'Treat the cooler as a controlled system'},
      {type:'p', text:'USDA guidance says perishable food should be kept at 40°F / 4°C or below. Use sufficient ice or frozen cold sources and a cooler thermometer. Chill or freeze food before packing, keep raw meat sealed below ready-to-eat food, minimize opening and keep the cooler shaded. A separate drinks cooler can reduce temperature swings in the food cooler.'},
      {type:'p', text:'The USDA two-hour rule says perishables should not spend more than two hours above safe cold-holding temperature, or one hour when air temperature is above 90°F / 32°C. When the cooler no longer has ice or cannot maintain safe temperature, discard questionable perishables rather than relying on smell.'},
      {type:'callout', title:'Food safety beats waste avoidance', text:'Plan portions to prevent leftovers, but do not keep unsafe food to avoid waste. If cold holding will end mid-trip, schedule perishables early and shift later meals to shelf-stable ingredients.'},
      {type:'h3', text:'Use a two-level menu'},
      {type:'p', text:'Level one is the planned menu. Level two is one complete shelf-stable, no-cook meal plus accessible snacks. It covers a delayed arrival, fuel problem, fire restriction, exhausted cook or unsafe weather. It should require no item that is also a single point of failure in the main menu.'},
      {type:'h3', text:'Make cleanup part of the recipe'},
      {type:'list', items:['Cook the amount likely to be eaten.','Scrape food residue into a secure trash container.','Keep soap, food and wastewater out of natural water.','Use the campground’s stated wastewater method; ask the host when uncertain.','Pack out food scraps, crumbs and used wrappers—do not burn them.','Wash or sanitize hands before food handling and after toileting.']},
      {type:'h3', text:'After the trip, edit the quantities'},
      {type:'p', text:'Record what came home unopened, what ran out and what created the most cleanup. Save successful meals as modules with their ingredient and equipment dependencies. After a few trips, meal planning becomes choosing proven modules rather than rebuilding a grocery list.'}
    ],
    related:['family-camping-checklist','car-camping-checklist','backpacking-checklist'],
    sources:[
      {name:'USDA FSIS — Food safety while hiking, camping and boating', url:'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/food-safety-while-hiking-camping', note:'Cold holding, cooler packing, separation, shelf-stable foods and cleanup.'},
      {name:'USDA — Pack food safety on your next trip', url:'https://www.usda.gov/about-usda/news/blog/pack-food-safety-your-next-hike-or-camping-trip', note:'40°F/4°C cold holding and the two-hour/one-hour rule.'},
      {name:'Leave No Trace — Skills & Ethics guide', url:'https://lnt.org/wp-content/uploads/2023/07/Leave-No-Trace-Skills-Ethics-Guide.pdf', note:'Meal planning, food waste, campfire and pack-out practices.'}
    ]
  },
  {
    slug:'group-camping-plan', title:'Group camping without the three-stoves-zero-first-aid problem',
    dek:'A responsibility system for shared gear, personal essentials, meal ownership, arrival and the final campsite sweep.',
    category:'Groups & families', readingTime:'10 min read', updated:'16 August 2026', image:'/images/hero-camp.jpg', imageAlt:'Family sharing packing tasks around camping storage bins',
    intro:'A shared checklist fails when “shared” means “someone probably has it.” Group camping needs explicit ownership, quantities and a final packed confirmation. It also needs boundaries: personal essentials stay personal, while bulky systems are deliberately shared.',
    takeaways:['Every shared item gets one named owner.','Owning an item means bringing the complete working system.','Personal safety essentials should not be centralized blindly.','One person coordinates; they do not have to pack everything.'],
    blocks:[
      {type:'h3', text:'Split the list into three layers'},
      {type:'table', headers:['Layer','Examples','Rule'], rows:[
        ['Personal critical','Medication, clothing, bottle, headlamp','Each person verifies their own'],
        ['Shared system','Shelter, stove, first aid, water treatment','One owner; components listed'],
        ['Consumable','Food, fuel, water, ice','Quantity and purchaser named']
      ]},
      {type:'p', text:'A single group tent may be shared, but medication is not. A group first-aid kit can be shared, while individual emergency medication stays with the person who needs it. A stove owner is responsible for the compatible fuel, ignition, cookware and any required instructions—not merely the burner.'},
      {type:'h3', text:'Use one owner, one backup, one status'},
      {type:'steps', items:[
        {title:'Assign', text:'Give each shared item or complete system one named owner. Avoid “Alex or Sam.” Ambiguous ownership is no ownership.'},
        {title:'Confirm', text:'The owner checks “packed” only when the item is physically in the vehicle or pack, not when it is on a mental list.'},
        {title:'Cover critical failure', text:'For critical systems, identify a backup method or person. That does not always mean a duplicate object.'},
        {title:'Freeze the plan', text:'Set a deadline after which substitutions are communicated to the whole group. Last-minute swaps create missing components.'}
      ]},
      {type:'h3', text:'Coordinate by system, not random errands'},
      {type:'p', text:'A shelter lead, kitchen lead and safety/navigation lead can each own a coherent pre-trip check. For families, children can own age-appropriate personal tasks, but an adult performs the final verification. The coordinator watches gaps and deadlines; they should not become the default owner of every unclaimed item.'},
      {type:'h3', text:'Plan food as a service window'},
      {type:'p', text:'Name the cook or meal owner for each meal, account for allergies and dietary needs, and agree when the meal happens. Shared food works better as complete meal modules than as an unstructured pile of ingredients. Give cleanup an owner too. Store and serve food under current local wildlife and food-safety rules.'},
      {type:'callout', title:'The dependency question', text:'For every shared object, ask: “What makes this work?” A tent needs poles and stakes. A stove needs correct fuel and ignition. Coffee needs the brewer and cup. A first-aid kit needs people who know where it is.'},
      {type:'h3', text:'Create arrival order'},
      {type:'list', items:['Check in and read current hazard, weather and fire notices.','Place vehicles legally and keep evacuation routes clear.','Stage safe water and locate toilets.','Pitch shelter before comfort gear.','Secure food and scented items immediately.','Brief children and the group on boundaries, meeting point and severe-weather shelter.']},
      {type:'h3', text:'Use a two-person departure sweep'},
      {type:'p', text:'One person can miss what they expect to see. Two people independently scan tent sites, under tables, around stakes, cooking areas and fire rings. Confirm people, pets, keys and critical gear before moving a vehicle. The owner of each shared system remains responsible for its complete return.'},
      {type:'h3', text:'Review without blame'},
      {type:'p', text:'After the trip, record the system—not the person—that failed. Was ownership unclear? Was the list too broad? Was “packed” checked before loading? Did a component live in another bin? Improve the structure and preserve the successful assignments as a reusable group template.'}
    ],
    related:['family-camping-checklist','car-camping-checklist','festival-camping-checklist'],
    sources:[
      {name:'National Park Service — Trip Planning Guide', url:'https://www.nps.gov/articles/upload/NPS-Trip-Planning-Guide-Package-1-2.pdf', note:'Group roles, trip plans, equipment and emergency planning.'},
      {name:'Leave No Trace — Frontcountry guidance', url:'https://lnt.org/research-resources/leave-no-trace-for-frontcountry/', note:'Preparation, pets, campsites, waste, fire and wildlife.'},
      {name:'USDA FSIS — Outdoor food safety', url:'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/food-safety-while-hiking-camping', note:'Group food cold holding, separation and cleanup.'}
    ]
  }
];

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));
