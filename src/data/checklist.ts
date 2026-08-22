export type ChecklistItem = {
  id: string;
  name: string;
  category: string;
  stage: 'plan' | 'pack' | 'camp' | 'leave' | 'reset';
  priority: 'essential' | 'recommended' | 'optional';
  why: string;
  types?: string[];
  conditions?: string[];
  conditionMode?: 'any' | 'all';
  tags?: string[];
  qty?: number;
  qtyRule?: 'fixed' | 'person' | 'adult' | 'child' | 'pet' | 'day';
  shared?: boolean;
  consumable?: boolean;
  safety?: boolean;
};

const tentTypes = ['tent', 'car', 'backpacking', 'festival', 'winter'];
const driveTypes = ['tent', 'car', 'festival', 'campervan', 'winter'];
const allTypes = ['tent', 'car', 'backpacking', 'festival', 'winter', 'campervan'];

export const checklistItems: ChecklistItem[] = [
  // PLAN
  { id:'booking', name:'Campsite booking or permit', category:'Trip admin', stage:'plan', priority:'essential', why:'Confirm dates, party size, vehicle limits, check-in rules and cancellation terms.', types:allTypes, tags:['site-specific','shared'], shared:true },
  { id:'local-rules', name:'Check current campsite rules', category:'Trip admin', stage:'plan', priority:'essential', why:'Fire, pets, food storage, access and quiet-hour rules vary by place and can change.', types:allTypes, tags:['site-specific','safety'], shared:true, safety:true },
  { id:'forecast', name:'Check the local forecast and alerts', category:'Trip admin', stage:'plan', priority:'essential', why:'Review the full trip window, overnight lows, wind, rain and severe-weather alerts.', types:allTypes, tags:['weather','safety'], shared:true, safety:true },
  { id:'route', name:'Download route and offline map', category:'Navigation', stage:'plan', priority:'essential', why:'Mobile coverage is unreliable at many campsites and trailheads.', types:allTypes, tags:['offline','safety'], shared:true, safety:true },
  { id:'trip-plan', name:'Leave a trip plan with someone at home', category:'Safety', stage:'plan', priority:'essential', why:'Include destination, vehicle, group, route and the time they should raise the alarm.', types:['backpacking','winter'], tags:['emergency','shared'], shared:true, safety:true },
  { id:'emergency-contact', name:'Save campground and emergency contacts', category:'Safety', stage:'plan', priority:'recommended', why:'Store them offline and add the nearest appropriate medical facility.', types:allTypes, tags:['offline','safety'], shared:true, safety:true },
  { id:'gear-test', name:'Pitch and test unfamiliar gear', category:'Trip admin', stage:'plan', priority:'recommended', why:'A backyard test catches missing poles, flat pads and stove problems before departure.', types:tentTypes, tags:['first-timer'], shared:true },
  { id:'fire-check', name:'Check fire restrictions and fuel rules', category:'Fire & cooking', stage:'plan', priority:'essential', why:'Do not assume a campfire is allowed. Plan a stove or no-cook backup.', types:allTypes, tags:['site-specific','safety'], shared:true, safety:true },
  { id:'pet-rules', name:'Confirm pet rules and nearby vet', category:'Pets', stage:'plan', priority:'essential', why:'Check leash, trail, vaccination and wildlife restrictions before taking a dog.', types:allTypes, conditions:['dogs'], tags:['site-specific','safety'], shared:true, safety:true },
  { id:'family-jobs', name:'Assign packing and setup jobs', category:'Trip admin', stage:'plan', priority:'recommended', why:'Clear owners prevent duplicated stoves and missing shared gear.', types:allTypes, conditions:['kids','group'], tags:['shared','family'], shared:true },
  { id:'backpack-shakedown', name:'Do a loaded-pack shakedown', category:'Backpack', stage:'plan', priority:'essential', why:'Walk with the final load and resolve fit, weight and balance issues.', types:['backpacking'], tags:['weight','safety'], safety:true },

  // SHELTER + SLEEP
  { id:'tent', name:'Tent body', category:'Shelter', stage:'pack', priority:'essential', why:'Check capacity and make sure every component is in the same load.', types:tentTypes, tags:['shared','shelter'], shared:true },
  { id:'rainfly', name:'Rainfly', category:'Shelter', stage:'pack', priority:'essential', why:'Pack it even under a clear forecast; it also manages dew and wind.', types:tentTypes, tags:['weather','shared'], shared:true },
  { id:'tent-poles', name:'Tent poles', category:'Shelter', stage:'pack', priority:'essential', why:'The classic trip-ending omission. Count pole sections during the test pitch.', types:tentTypes, tags:['often-forgotten','shared'], shared:true },
  { id:'tent-stakes', name:'Tent stakes', category:'Shelter', stage:'pack', priority:'essential', why:'Carry the set your shelter needs plus one or two appropriate spares.', types:tentTypes, tags:['often-forgotten','shared'], qty:8, shared:true },
  { id:'guylines', name:'Guylines and tensioners', category:'Shelter', stage:'pack', priority:'recommended', why:'Proper guylines improve rain shedding and wind stability.', types:tentTypes, tags:['weather','shared'], shared:true },
  { id:'footprint', name:'Tent footprint or groundsheet', category:'Shelter', stage:'pack', priority:'recommended', why:'Protects the tent floor; keep every edge tucked beneath the tent in rain.', types:driveTypes, tags:['shared'], shared:true },
  { id:'mallet', name:'Stake mallet', category:'Shelter', stage:'pack', priority:'recommended', why:'Useful for hard developed pads; a rock can damage stakes and hands.', types:driveTypes, tags:['shared','tool'], shared:true },
  { id:'extra-tarp', name:'Tarp with dedicated lines', category:'Shelter', stage:'pack', priority:'recommended', why:'Creates a dry living or cooking area when rain keeps the group outside the tent.', types:driveTypes, conditions:['rain'], tags:['rain','shared'], shared:true },
  { id:'snow-stakes', name:'Snow stakes or deadman anchors', category:'Shelter', stage:'pack', priority:'essential', why:'Standard stakes may not hold in snow; match anchors to expected conditions.', types:['winter'], tags:['winter','safety'], shared:true, safety:true },
  { id:'sleeping-bag', name:'Temperature-appropriate sleeping bag or quilt', category:'Sleep system', stage:'pack', priority:'essential', why:'Choose for the forecast overnight low and your own sleep comfort, not the daytime high.', types:allTypes, tags:['warmth','individual'], qtyRule:'person', safety:true },
  { id:'sleeping-pad', name:'Insulated sleeping pad', category:'Sleep system', stage:'pack', priority:'essential', why:'A pad provides crucial ground insulation as well as cushioning.', types:allTypes, tags:['warmth','individual'], qtyRule:'person', safety:true },
  { id:'pillow', name:'Camp pillow', category:'Sleep system', stage:'pack', priority:'recommended', why:'A small pillow—or clothes in a clean stuff sack—can materially improve sleep.', types:allTypes, tags:['comfort','individual'], qtyRule:'person' },
  { id:'sleep-layers', name:'Dry sleep layers', category:'Sleep system', stage:'pack', priority:'recommended', why:'Keep one base layer and socks dry for sleeping, separate from active clothing.', types:['backpacking','winter','tent'], tags:['warmth','individual'], qtyRule:'person' },
  { id:'pad-repair', name:'Sleeping-pad patch kit', category:'Sleep system', stage:'pack', priority:'recommended', why:'Confirm the adhesive suits your pad and pack it where it can be found in the dark.', types:allTypes, tags:['repair','shared'], shared:true },
  { id:'pump', name:'Air pump and correct adapter', category:'Sleep system', stage:'pack', priority:'recommended', why:'Needed for full-size airbeds; test the battery and adapter first.', types:['car','tent'], tags:['often-forgotten','shared'], shared:true },

  // LIGHT + POWER
  { id:'headlamp', name:'Headlamp', category:'Lighting & power', stage:'pack', priority:'essential', why:'Hands-free light is safer for setup, cooking and nighttime bathroom trips.', types:allTypes, tags:['individual','safety'], qtyRule:'person', safety:true },
  { id:'spare-batteries', name:'Spare headlamp batteries or charge cable', category:'Lighting & power', stage:'pack', priority:'essential', why:'Match the battery type to the actual lamps you packed.', types:allTypes, tags:['often-forgotten','safety'], safety:true },
  { id:'lantern', name:'Low-glare camp lantern', category:'Lighting & power', stage:'pack', priority:'recommended', why:'A shared light helps with cooking and tent organization after dark.', types:driveTypes, tags:['shared'], shared:true },
  { id:'power-bank', name:'Charged power bank and cables', category:'Lighting & power', stage:'pack', priority:'recommended', why:'Reserve phone power for navigation, alerts and emergencies.', types:allTypes, tags:['shared','emergency'], shared:true },
  { id:'extension', name:'Outdoor-rated extension lead', category:'Lighting & power', stage:'pack', priority:'recommended', why:'Only for confirmed powered sites; keep connections protected as locally required.', types:['car','tent','campervan'], conditions:['power'], tags:['site-specific','shared'], shared:true },

  // KITCHEN, FOOD, WATER
  { id:'menu', name:'Meal plan by day', category:'Food & water', stage:'plan', priority:'essential', why:'Plan meals before ingredients so quantities, cooler space and stove fuel are deliberate.', types:allTypes, tags:['shared','consumable'], shared:true, consumable:true },
  { id:'drinking-water', name:'Drinking, cooking and hygiene water', category:'Food & water', stage:'pack', priority:'essential', why:'Confirm potable supply. If carrying it all, use the water planner and add a sensible reserve.', types:allTypes, conditions:['no-water'], tags:['safety','consumable'], consumable:true, safety:true },
  { id:'water-bottles', name:'Refillable water bottles', category:'Food & water', stage:'pack', priority:'essential', why:'Give each person an accessible bottle rather than relying only on a bulk jug.', types:allTypes, tags:['individual'], qtyRule:'person', safety:true },
  { id:'water-jug', name:'Bulk water jug', category:'Food & water', stage:'pack', priority:'recommended', why:'Useful at camp even when a potable tap is available away from the pitch.', types:driveTypes, tags:['shared'], shared:true },
  { id:'water-treatment', name:'Water treatment plus backup method', category:'Food & water', stage:'pack', priority:'essential', why:'Untreated natural water can cause illness; choose a method suitable for local risks.', types:['backpacking','winter'], tags:['safety','shared'], shared:true, safety:true },
  { id:'cooler', name:'Cooler, ice and thermometer', category:'Food & water', stage:'pack', priority:'essential', why:'Keep perishables at 40°F / 4°C or below and raw foods separated.', types:driveTypes, conditions:['cooler'], tags:['food-safety','shared'], shared:true, safety:true },
  { id:'shelf-stable-food', name:'Shelf-stable backup meal', category:'Food & water', stage:'pack', priority:'recommended', why:'A simple no-cook option covers a stove failure, fire restriction or delayed arrival.', types:allTypes, tags:['emergency','consumable'], consumable:true },
  { id:'snacks', name:'Activity snacks', category:'Food & water', stage:'pack', priority:'recommended', why:'Pack accessible portions and include extra food for remote or strenuous plans.', types:allTypes, tags:['individual','consumable'], qtyRule:'person', consumable:true },
  { id:'stove', name:'Camp stove', category:'Camp kitchen', stage:'pack', priority:'essential', why:'A controlled stove is more reliable than planning every meal around a campfire.', types:allTypes, conditions:['stove'], tags:['shared'], shared:true, safety:true },
  { id:'stove-fuel', name:'Compatible stove fuel', category:'Camp kitchen', stage:'pack', priority:'essential', why:'Verify fuel type, test the connection and estimate use from actual cooking tasks.', types:allTypes, conditions:['stove'], tags:['often-forgotten','shared','consumable'], shared:true, consumable:true, safety:true },
  { id:'lighter', name:'Two ignition methods', category:'Camp kitchen', stage:'pack', priority:'essential', why:'Keep a lighter and backup matches dry and separate from each other.', types:allTypes, conditions:['stove','fire'], tags:['often-forgotten','shared'], shared:true, safety:true },
  { id:'cookpot', name:'Pot or pan with lid', category:'Camp kitchen', stage:'pack', priority:'essential', why:'Match cookware to the menu and stove; lids reduce fuel use.', types:allTypes, conditions:['stove','fire'], tags:['shared'], shared:true },
  { id:'cooking-tools', name:'Required cooking utensil', category:'Camp kitchen', stage:'pack', priority:'recommended', why:'Pack only what the menu uses—usually one spoon, spatula or tongs.', types:driveTypes, conditions:['stove','fire'], tags:['shared'], shared:true },
  { id:'camp-knife', name:'Food-prep knife with cover', category:'Camp kitchen', stage:'pack', priority:'recommended', why:'A protected, sharp knife is safer and more useful than an exposed dull blade.', types:driveTypes, conditions:['stove','fire'], tags:['shared'], shared:true },
  { id:'cutting-board', name:'Cutting board', category:'Camp kitchen', stage:'pack', priority:'recommended', why:'Provides a washable prep surface and helps separate raw and ready-to-eat foods.', types:driveTypes, conditions:['stove','fire'], tags:['food-safety','shared'], shared:true },
  { id:'can-opener', name:'Can opener', category:'Camp kitchen', stage:'pack', priority:'recommended', why:'Only needed if the menu includes cans—but impossible to improvise gracefully.', types:driveTypes, tags:['often-forgotten','shared'], shared:true },
  { id:'mess-kit', name:'Bowl, mug and eating utensil', category:'Camp kitchen', stage:'pack', priority:'essential', why:'A simple reusable set per person keeps serving and cleanup predictable.', types:allTypes, tags:['individual'], qtyRule:'person' },
  { id:'dish-kit', name:'Dish kit: soap, sponge, tub and towel', category:'Camp kitchen', stage:'pack', priority:'recommended', why:'Follow campsite rules for wastewater; keep soap and food residue out of natural water.', types:driveTypes, conditions:['stove','fire'], tags:['shared','leave-no-trace'], shared:true },
  { id:'trash-bags', name:'Trash and pack-out bags', category:'Camp kitchen', stage:'pack', priority:'essential', why:'Pack out food scraps and micro-trash; bring a secure bag for wet or dirty items too.', types:allTypes, tags:['often-forgotten','leave-no-trace'], qty:3, shared:true },
  { id:'food-storage', name:'Locally approved food storage', category:'Food & water', stage:'pack', priority:'essential', why:'Bear canisters, lockers or vehicle storage rules are location-specific; scented items count too.', types:allTypes, conditions:['wildlife'], tags:['site-specific','wildlife','safety'], shared:true, safety:true },
  { id:'coffee-system', name:'Coffee or hot-drink system', category:'Camp kitchen', stage:'pack', priority:'optional', why:'Count every part: coffee, filter or brewer, mug and heating fuel.', types:driveTypes, conditions:['stove'], tags:['often-forgotten','comfort'], shared:true },

  // CLOTHING
  { id:'base-tops', name:'Quick-dry tops', category:'Clothing', stage:'pack', priority:'essential', why:'Choose versatile layers rather than a complete fresh outfit for every day.', types:allTypes, tags:['individual'], qtyRule:'person' },
  { id:'bottoms', name:'Activity bottoms', category:'Clothing', stage:'pack', priority:'essential', why:'Match terrain and weather; avoid carrying duplicates that serve the same purpose.', types:allTypes, tags:['individual'], qtyRule:'person' },
  { id:'underwear', name:'Underwear', category:'Clothing', stage:'pack', priority:'essential', why:'One per day is a simple frontcountry baseline; backcountry systems may reuse.', types:allTypes, tags:['individual'], qtyRule:'day' },
  { id:'socks', name:'Socks plus one dry spare', category:'Clothing', stage:'pack', priority:'essential', why:'A dry spare matters more than multiple shirts when feet get wet.', types:allTypes, tags:['individual'], qtyRule:'person' },
  { id:'warm-layer', name:'Warm mid-layer', category:'Clothing', stage:'pack', priority:'essential', why:'Campsites cool quickly after sunset, even when daytime conditions feel mild.', types:allTypes, tags:['weather','individual'], qtyRule:'person', safety:true },
  { id:'rain-jacket', name:'Waterproof jacket', category:'Clothing', stage:'pack', priority:'essential', why:'A real shell protects from rain and wind; a hoodie alone does not.', types:allTypes, conditions:['rain'], tags:['rain','individual','safety'], qtyRule:'person', safety:true },
  { id:'rain-pants', name:'Waterproof pants', category:'Clothing', stage:'pack', priority:'recommended', why:'Especially useful for sustained rain, cold conditions and children playing on wet ground.', types:allTypes, conditions:['rain'], tags:['rain','individual'], qtyRule:'person' },
  { id:'insulated-jacket', name:'Insulated jacket', category:'Clothing', stage:'pack', priority:'essential', why:'Carry sufficient insulation for the coldest expected period, including inactivity at camp.', types:['winter','backpacking'], conditions:['cold'], tags:['cold','individual','safety'], qtyRule:'person', safety:true },
  { id:'warm-accessories', name:'Warm hat and gloves', category:'Clothing', stage:'pack', priority:'recommended', why:'Small, high-value warmth for cool mornings and evenings.', types:allTypes, conditions:['cold'], tags:['cold','individual'], qtyRule:'person' },
  { id:'sun-hat', name:'Sun hat and sunglasses', category:'Clothing', stage:'pack', priority:'recommended', why:'Useful even in cool weather when UV exposure is high.', types:allTypes, conditions:['hot','hiking','beach'], tags:['sun','individual'], qtyRule:'person' },
  { id:'camp-shoes', name:'Camp or shower shoes', category:'Clothing', stage:'pack', priority:'optional', why:'Give wet or tired feet a break; skip them if weight and space matter more.', types:driveTypes, tags:['comfort','individual'], qtyRule:'person' },
  { id:'swimwear', name:'Swimwear and quick-dry towel', category:'Clothing', stage:'pack', priority:'recommended', why:'Check water conditions and rules; pack a separate dry layer for after.', types:allTypes, conditions:['swimming','beach'], tags:['activity','individual'], qtyRule:'person' },
  { id:'dirty-bag', name:'Wet and dirty clothing bag', category:'Clothing', stage:'pack', priority:'recommended', why:'Keeps the sleep system and clean layers dry during the trip home.', types:allTypes, tags:['organization','shared'], shared:true },

  // SAFETY, HYGIENE, TOOLS
  { id:'first-aid', name:'Group first-aid kit', category:'Safety', stage:'pack', priority:'essential', why:'Check expiry dates and adapt supplies to the group, activity and distance from help.', types:allTypes, tags:['shared','safety'], shared:true, safety:true },
  { id:'medications', name:'Personal medications', category:'Safety', stage:'pack', priority:'essential', why:'Pack sufficient prescription medication where it stays dry and accessible.', types:allTypes, tags:['individual','safety'], qtyRule:'person', safety:true },
  { id:'sunscreen', name:'Broad-spectrum sunscreen', category:'Safety', stage:'pack', priority:'recommended', why:'Apply and reapply according to the label; UV exposure can be high in cool conditions.', types:allTypes, tags:['sun','shared'], shared:true },
  { id:'bug-protection', name:'Insect or tick protection', category:'Safety', stage:'pack', priority:'recommended', why:'Choose repellent and clothing measures appropriate to the place and season.', types:allTypes, conditions:['bugs'], tags:['site-specific','shared'], shared:true },
  { id:'whistle', name:'Emergency whistle', category:'Safety', stage:'pack', priority:'recommended', why:'A simple signaling tool, particularly for children and backcountry groups.', types:['backpacking','winter','tent'], tags:['individual','safety'], qtyRule:'person', safety:true },
  { id:'navigation-backup', name:'Map and compass backup', category:'Navigation', stage:'pack', priority:'essential', why:'Carry and know how to use navigation that does not depend on phone power.', types:['backpacking','winter'], tags:['offline','safety'], shared:true, safety:true },
  { id:'repair-kit', name:'Repair kit and multi-tool', category:'Tools & repair', stage:'pack', priority:'recommended', why:'Include tape, cord and repair parts that actually fit your shelter and sleep gear.', types:allTypes, tags:['shared','repair'], shared:true },
  { id:'toiletries', name:'Toothbrush and compact toiletries', category:'Hygiene', stage:'pack', priority:'essential', why:'Keep scented products with food where wildlife storage rules apply.', types:allTypes, tags:['individual'], qtyRule:'person' },
  { id:'toilet-kit', name:'Site-appropriate toilet kit', category:'Hygiene', stage:'pack', priority:'essential', why:'Bring toilet paper, sanitizer and the local method for human-waste disposal or pack-out.', types:allTypes, conditions:['no-toilet'], tags:['site-specific','leave-no-trace'], shared:true, safety:true },
  { id:'hand-cleaning', name:'Soap and hand sanitizer', category:'Hygiene', stage:'pack', priority:'essential', why:'Hand hygiene matters before food prep and after toileting; keep soap out of waterways.', types:allTypes, tags:['food-safety','shared'], shared:true },
  { id:'personal-towel', name:'Quick-dry towel', category:'Hygiene', stage:'pack', priority:'recommended', why:'Useful for rain, washing and condensation even when no shower is planned.', types:allTypes, tags:['individual'], qtyRule:'person' },

  // KIDS + PETS + ACTIVITIES
  { id:'kid-sleep', name:'Child sleep comfort item', category:'Children', stage:'pack', priority:'essential', why:'A familiar blanket or small comfort item can make an unfamiliar tent easier at bedtime.', types:allTypes, conditions:['kids'], tags:['family','individual'], qtyRule:'child' },
  { id:'kid-light', name:'Child headlamp or marker light', category:'Children', stage:'pack', priority:'recommended', why:'Choose an age-appropriate light and set clear nighttime boundaries.', types:allTypes, conditions:['kids'], tags:['family','safety'], qtyRule:'child', safety:true },
  { id:'kid-rain-play', name:'Child rain and mud layer', category:'Children', stage:'pack', priority:'recommended', why:'Keeping a child dry is often easier than trying to keep them out of mud.', types:allTypes, conditions:['kids','rain'], conditionMode:'all', tags:['family','rain'], qtyRule:'child' },
  { id:'kid-activity', name:'One quiet, weatherproof activity', category:'Children', stage:'pack', priority:'recommended', why:'Useful during meal prep, early mornings and tent-bound rain.', types:driveTypes, conditions:['kids'], tags:['family','comfort'], qtyRule:'child' },
  { id:'dog-leash', name:'Leash, harness and secure tie-out', category:'Pets', stage:'pack', priority:'essential', why:'Use a setup that meets local rules and cannot tangle around camp hazards.', types:allTypes, conditions:['dogs'], tags:['pet','safety'], qtyRule:'pet', safety:true },
  { id:'dog-food', name:'Dog food, water and bowls', category:'Pets', stage:'pack', priority:'essential', why:'Pack the normal diet plus a reserve, and include pet water in the total plan.', types:allTypes, conditions:['dogs'], tags:['pet','consumable'], qtyRule:'pet', consumable:true },
  { id:'dog-bed', name:'Dog bed or insulating mat', category:'Pets', stage:'pack', priority:'recommended', why:'Dogs also lose heat to cold ground; use familiar bedding where practical.', types:allTypes, conditions:['dogs'], tags:['pet','warmth'], qtyRule:'pet' },
  { id:'dog-waste', name:'Pet waste bags', category:'Pets', stage:'pack', priority:'essential', why:'Pack out pet waste and never leave filled bags beside a trail.', types:allTypes, conditions:['dogs'], tags:['pet','leave-no-trace'], qtyRule:'day', consumable:true },
  { id:'dog-records', name:'Dog ID and vaccination records', category:'Pets', stage:'pack', priority:'recommended', why:'Confirm collar details and keep a current photo and records offline.', types:allTypes, conditions:['dogs'], tags:['pet','emergency'], safety:true },
  { id:'daypack', name:'Daypack', category:'Activities', stage:'pack', priority:'recommended', why:'Carry water, layers, navigation and the essentials away from base camp.', types:driveTypes, conditions:['hiking'], tags:['activity'], qtyRule:'adult' },
  { id:'life-jackets', name:'Correctly fitted personal flotation devices', category:'Activities', stage:'pack', priority:'essential', why:'Use approved, activity-appropriate flotation and follow local water-safety rules.', types:allTypes, conditions:['paddling'], tags:['activity','safety'], qtyRule:'person', safety:true },
  { id:'camera', name:'Camera, battery and dry storage', category:'Activities', stage:'pack', priority:'optional', why:'Charge batteries, clear the card and keep the kit protected from rain and sand.', types:allTypes, conditions:['photography'], tags:['activity'], shared:true },
  { id:'ear-protection', name:'Earplugs', category:'Festival', stage:'pack', priority:'recommended', why:'Protect hearing near stages and improve sleep in a noisy campground.', types:['festival'], tags:['individual','safety'], qtyRule:'person', safety:true },
  { id:'festival-marker', name:'Distinctive tent marker', category:'Festival', stage:'pack', priority:'recommended', why:'A reflective, non-hazardous marker helps identify the tent after dark.', types:['festival'], tags:['shared'], shared:true },

  // AT CAMP
  { id:'arrival-check', name:'Check in and read current notices', category:'At camp', stage:'camp', priority:'essential', why:'Ask about weather, wildlife, water, closures, fire status and evacuation procedures.', types:allTypes, tags:['site-specific','safety'], shared:true, safety:true },
  { id:'site-scan', name:'Scan the site before setup', category:'At camp', stage:'camp', priority:'essential', why:'Avoid drainage channels, dead branches, unstable trees, sharp ground and traffic routes.', types:allTypes, tags:['safety','shared'], shared:true, safety:true },
  { id:'water-first', name:'Locate or stage safe water', category:'At camp', stage:'camp', priority:'essential', why:'Do this before cooking or leaving camp for an activity.', types:allTypes, tags:['safety','shared'], shared:true, safety:true },
  { id:'food-secure', name:'Secure food and scented items', category:'At camp', stage:'camp', priority:'essential', why:'Follow the local rule from the first minute—not only when going to sleep.', types:allTypes, tags:['wildlife','safety'], shared:true, safety:true },
  { id:'weather-shelter', name:'Identify severe-weather shelter', category:'At camp', stage:'camp', priority:'essential', why:'A tent is not lightning shelter. Know where and how quickly the group can move.', types:driveTypes, conditions:['storm'], tags:['weather','safety'], shared:true, safety:true },
  { id:'night-reset', name:'Nightly camp reset', category:'At camp', stage:'camp', priority:'recommended', why:'Secure food, collect loose gear, check weather and put lights and shoes within reach.', types:allTypes, tags:['routine','shared'], shared:true },

  // LEAVE + RESET
  { id:'keys', name:'Put vehicle keys in a confirmed pocket', category:'Pack up', stage:'leave', priority:'essential', why:'Do this before collapsing tents or packing the clothing that held them.', types:driveTypes, tags:['often-forgotten','shared'], shared:true },
  { id:'fire-cold', name:'Confirm fire is fully out and cold', category:'Pack up', stage:'leave', priority:'essential', why:'Use water, stir and follow local instructions; never leave heat or embers unattended.', types:allTypes, conditions:['fire'], tags:['fire','safety'], shared:true, safety:true },
  { id:'site-sweep', name:'Two-person campsite sweep', category:'Pack up', stage:'leave', priority:'essential', why:'Look under tables, around tent stakes and in the fire ring for food and micro-trash.', types:allTypes, tags:['leave-no-trace','shared'], shared:true },
  { id:'headcount', name:'People, pets and critical gear check', category:'Pack up', stage:'leave', priority:'essential', why:'Use a verbal final check before any vehicle moves.', types:allTypes, tags:['safety','shared'], shared:true, safety:true },
  { id:'checkout', name:'Complete checkout or permit close-out', category:'Pack up', stage:'leave', priority:'recommended', why:'Return tags or keys and report hazards or damaged facilities.', types:allTypes, tags:['site-specific','shared'], shared:true },
  { id:'dry-gear', name:'Dry shelter and sleep gear completely', category:'Home reset', stage:'reset', priority:'essential', why:'Damp storage encourages mildew and damages coatings and insulation.', types:allTypes, tags:['maintenance','shared'], shared:true },
  { id:'clean-repair', name:'Clean, repair and recharge gear', category:'Home reset', stage:'reset', priority:'recommended', why:'Small faults become forgotten faults unless fixed before storage.', types:allTypes, tags:['maintenance','shared'], shared:true },
  { id:'restock', name:'Restock consumables', category:'Home reset', stage:'reset', priority:'recommended', why:'Replace fuel, batteries, first-aid items and hygiene supplies while the trip is fresh.', types:allTypes, tags:['maintenance','consumable'], shared:true, consumable:true },
  { id:'review-list', name:'Record what was unused or missing', category:'Home reset', stage:'reset', priority:'recommended', why:'This is how a generic starting list becomes your reliable personal system.', types:allTypes, tags:['repeat-use','shared'], shared:true },
];

export const categories = [...new Set(checklistItems.map((item) => item.category))];
export const stages = [
  { id:'plan', label:'Plan', hint:'Decisions before packing' },
  { id:'pack', label:'Pack', hint:'Gear going with you' },
  { id:'camp', label:'At camp', hint:'Arrival and nightly checks' },
  { id:'leave', label:'Pack up', hint:'Leave safely and cleanly' },
  { id:'reset', label:'Reset', hint:'Dry, repair and learn' },
] as const;
