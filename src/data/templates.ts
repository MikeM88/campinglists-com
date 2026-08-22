export type Template = {
  slug: string;
  name: string;
  eyebrow: string;
  short: string;
  description: string;
  type: string;
  query: string;
  image: string;
  imageAlt: string;
  color: string;
  focus: string[];
  avoid: string[];
  faqs: { q: string; a: string }[];
};

export const templates: Template[] = [
  {
    slug: 'tent-camping-checklist', name: 'Tent camping checklist', eyebrow: 'Flexible base camp',
    short: 'Shelter components, sleep warmth, kitchen and site routines—without an RV-shaped list.',
    description: 'A complete but editable tent camping checklist for developed or semi-developed sites. It keeps every shelter component together, treats the sleeping bag and pad as one system, and adds site checks for water, toilets, food storage and fire rules.',
    type: 'tent', query: 'type=tent&nights=2&adults=2&cook=stove&conditions=bugs', image: '/images/rain-camp.jpg', imageAlt: 'Camper tensioning an olive tent guyline in steady rain', color: 'moss',
    focus: ['Every tent component, including poles and rainfly', 'Sleep system matched to overnight lows', 'A site setup and nightly reset routine'],
    avoid: ['Packing a huge comfort kit before essentials', 'Assuming clear weather means leaving the rainfly', 'Using a sleeping bag rating without an insulated pad'],
    faqs: [
      { q:'What are the true tent-camping essentials?', a:'At minimum: a complete weather-suitable shelter, sleeping bag or quilt, insulated pad, safe water and food plan, headlamp, weather layers, first aid and the navigation appropriate to the site. Local rules may add food-storage, permit or fire requirements.' },
      { q:'Should I always bring a tarp?', a:'Not always. A separate tarp earns its space when sustained rain is likely or the site has no covered living area. It does not compensate for a poorly pitched or leaking tent.' },
      { q:'Why list tent poles separately?', a:'Because “tent” is often checked off while poles, stakes or the rainfly are stored elsewhere. Critical components deserve individual checks.' }
    ]
  },
  {
    slug: 'family-camping-checklist', name: 'Family camping checklist', eyebrow: 'Less mental load',
    short: 'Shared gear, kid-specific quantities, simple meals and clear jobs for a calmer departure.',
    description: 'Family camping is an ownership problem as much as a gear problem. This template separates personal and shared items, scales quantities for children, suggests a quiet rain activity and gives setup, bedtime and pack-up routines their own place.',
    type: 'car', query: 'type=car&nights=2&adults=2&children=2&cook=stove&conditions=kids,bugs,cooler,group', image: '/images/hero-camp.jpg', imageAlt: 'Family organizing camping bins beside a car and tent at a lakeside campsite', color: 'clay',
    focus: ['One owner for every shared item', 'Child-specific sleep, light and weather needs', 'Meals simple enough to execute with kids underfoot'],
    avoid: ['A different outfit and toy box for every day', 'Giving one adult the entire planning load', 'Arriving after dark with unfamiliar gear'],
    faqs: [
      { q:'How do I avoid overpacking for children?', a:'Pack by function: sleep dry, stay warm, handle rain, eat, drink and have one independent activity. Add one full clothing contingency for young children, not a duplicate of the whole wardrobe.' },
      { q:'What is worth practicing first?', a:'Pitch the tent, inflate the beds, use the stove and test a night in the backyard. Familiar bedtime gear and a known setup reduce first-night friction.' },
      { q:'How should a family divide the list?', a:'Assign by system rather than scattered items: one owner for shelter, one for kitchen and food, and age-appropriate personal packing for children. The final sweep remains a shared job.' }
    ]
  },
  {
    slug: 'car-camping-checklist', name: 'Car camping checklist', eyebrow: 'Comfort with restraint',
    short: 'A bin-friendly car-camping system that protects space, setup time and the drive home.',
    description: 'Car access makes useful comfort possible, but it also invites unchecked volume. This checklist keeps safety and sleep essentials prominent, uses shared camp-kitchen items, and ends with a vehicle-key and load-out check.',
    type: 'car', query: 'type=car&nights=3&adults=2&cook=stove&conditions=cooler,bugs', image: '/images/gear-flatlay.jpg', imageAlt: 'Organized camping essentials laid out in modular rows on canvas', color: 'amber',
    focus: ['Pack by system and bin', 'Comfort items only after core systems fit', 'A deliberate load order and departure check'],
    avoid: ['Loose gear buried across the vehicle', 'Multiple tools for the same cooking job', 'Packing for every imaginable scenario instead of this forecast'],
    faqs: [
      { q:'What should stay in a permanent camp bin?', a:'Durable kitchen tools, dedicated dishes, lantern, repair supplies, trash bags and other stable items can stay together. Remove fuel when storage conditions require it, and restock perishables, batteries and first aid after each trip.' },
      { q:'How do I pack the car in useful order?', a:'Keep arrival essentials accessible: light, rain layer, shelter and a small food/water kit. Heavy bins sit low and secure. Anything needed before the tent is pitched should not be at the bottom.' },
      { q:'How much comfort gear is too much?', a:'If it delays setup, prevents a safe load, or returns unused on several trips, it is a candidate to remove. Record unused items after each trip rather than guessing beforehand.' }
    ]
  },
  {
    slug: 'backpacking-checklist', name: 'Backpacking checklist', eyebrow: 'Carry the decisions',
    short: 'Weight-aware essentials, water treatment, route planning and no frontcountry assumptions.',
    description: 'A backcountry-oriented list that prioritizes the Ten Essentials, a tested shelter and sleep system, safe water, location-compliant food storage, a trip plan and an honest pack shakedown. It intentionally excludes bulky frontcountry comforts.',
    type: 'backpacking', query: 'type=backpacking&nights=2&adults=2&cook=stove&conditions=hiking,wildlife,no-toilet', image: '/images/gear-flatlay.jpg', imageAlt: 'Compact backpacking equipment organized on a canvas sheet', color: 'moss',
    focus: ['Safety systems before gram counting', 'Weight, redundancy and route-specific requirements', 'Water, food storage and waste rules'],
    avoid: ['Using a car-camping list and deleting chairs', 'Depending on a phone without offline navigation', 'Trusting mapped water or fire availability without a current check'],
    faqs: [
      { q:'How heavy should my backpack be?', a:'There is no safe universal number. Total weight depends on body, route, weather, water carry and skill. Weigh the finished pack, walk with it before departure and reduce duplicate or low-value items without cutting required safety systems.' },
      { q:'Do I need two water-treatment methods?', a:'A reliable primary method plus a lightweight backup is a prudent pattern in remote settings. Treatment needs vary by source and location, so follow current land-manager guidance.' },
      { q:'Is a campfire part of the plan?', a:'Often no. Many backcountry areas prohibit fires or make them inappropriate. Carry adequate stove fuel or a no-cook plan and check current restrictions.' }
    ]
  },
  {
    slug: 'camping-with-dogs-checklist', name: 'Camping with dogs checklist', eyebrow: 'For the whole pack',
    short: 'Site rules, secure sleep, food, water, visibility and an animal-specific exit plan.',
    description: 'A dog changes site selection, water, sleeping space, food storage and emergency planning. This list adds pet quantities to a solid human camping system and prompts the local rule check that generic pet lists miss.',
    type: 'car', query: 'type=car&nights=2&adults=2&pets=1&cook=stove&conditions=dogs,cooler,wildlife', image: '/images/hero-camp.jpg', imageAlt: 'Lakeside family campsite with organized equipment and forest surroundings', color: 'clay',
    focus: ['Pet permission and wildlife rules first', 'A secure, insulated sleeping arrangement', 'Water, waste and evacuation capacity for the dog'],
    avoid: ['Assuming every trail allows dogs', 'Tethering near stoves, lines or vehicle routes', 'Forgetting that pet food is also wildlife attractant'],
    faqs: [
      { q:'Can I bring my dog to any campsite?', a:'No. Campgrounds, trails and public lands have different pet rules, and rules can change seasonally. Verify the specific campsite and every planned activity before leaving.' },
      { q:'Does dog water count in the trip total?', a:'Yes. Include normal drinking needs plus conditions, activity and cleanup. Ask a veterinarian about your dog’s needs rather than relying on a generic calculator.' },
      { q:'Where should a dog sleep?', a:'In a secure arrangement that protects the dog, wildlife and neighbours. Consider ground insulation, temperature, anxiety triggers and how the dog will remain contained if the tent opens.' }
    ]
  },
  {
    slug: 'rainy-camping-checklist', name: 'Rainy-weather camping checklist', eyebrow: 'Stay dry by system',
    short: 'Site drainage, shelter tension, dry sleep layers and a controlled wet-gear route.',
    description: 'Rain preparation is more than adding a jacket. This template reinforces shelter components, guylines, a covered living area for frontcountry trips, dry sleep layers, wet-gear storage and the safe-weather plan a tent cannot provide.',
    type: 'tent', query: 'type=tent&nights=2&adults=2&cook=stove&conditions=rain,storm,cooler', image: '/images/rain-camp.jpg', imageAlt: 'Camper in a rust waterproof jacket securing a tent in the rain', color: 'amber',
    focus: ['Keep the sleep system dry at every step', 'Choose drainage before pitching', 'Separate rain comfort from severe-weather safety'],
    avoid: ['A groundsheet protruding beyond the tent floor', 'Cooking inside a tent or closed vestibule', 'Treating a tent as lightning or high-wind shelter'],
    faqs: [
      { q:'How do I keep the inside of a tent dry?', a:'Pitch on a well-drained legal site, tension the fly, keep the footprint tucked in, ventilate, and establish a vestibule routine for wet layers. Keep bedding away from tent walls.' },
      { q:'Is a tarp essential in rain?', a:'For drive-in camping, a correctly rigged tarp can provide a valuable dry living area. It is optional if the site has shelter or rain is brief, and it must be secured for expected wind.' },
      { q:'Where is safe in a thunderstorm?', a:'A tent is not lightning shelter. If thunder is heard, seek a substantial building or hard-topped vehicle where available and follow current local weather guidance.' }
    ]
  },
  {
    slug: 'festival-camping-checklist', name: 'Festival camping checklist', eyebrow: 'Small pitch, long weekend',
    short: 'Compact shelter, hearing protection, site ID and a no-glass, no-open-flame mindset.',
    description: 'Festival sites add entry rules, small pitch limits, noise, crowds and often strict cooking restrictions. This template strips out oversized campsite furniture and adds ear protection, a tent marker and departure control.',
    type: 'festival', query: 'type=festival&nights=3&adults=2&cook=nocook&conditions=festival,no-water,no-toilet,group', image: '/images/gear-flatlay.jpg', imageAlt: 'Compact camping equipment arranged neatly before packing', color: 'clay',
    focus: ['Read the event rules before buying or packing', 'Compact, identifiable shelter and personal essentials', 'Hydration, hearing and phone-power resilience'],
    avoid: ['Glass, prohibited burners or oversized shelters', 'Valuables left unattended', 'A tent marker that creates a trip or line hazard'],
    faqs: [
      { q:'Can I bring a camping stove to a festival?', a:'Only if the event rules explicitly allow it. Many prohibit open flames, certain fuels or all cooking. Build a compliant no-cook food plan before departure.' },
      { q:'How do I find my tent?', a:'Use a distinctive, reflective marker that stays within your pitch and cannot obstruct paths. Save the location offline and identify nearby fixed landmarks in daylight.' },
      { q:'What should stay on me?', a:'Event entry, ID, essential medication, water, weather layer, phone and power as appropriate. Follow event guidance for valuables and emergency contacts.' }
    ]
  },
  {
    slug: 'winter-camping-checklist', name: 'Winter camping checklist', eyebrow: 'Cold changes the margin',
    short: 'A conservative planning pathway for trained campers—not a static permission slip.',
    description: 'Winter camping requires skills and location-specific judgement that a checklist cannot supply. This template adds cold-specific sleep insulation, shelter anchors, dry layers, navigation and a trip plan while repeatedly directing users to forecasts, avalanche information where relevant and local land managers.',
    type: 'winter', query: 'type=winter&nights=1&adults=2&cook=stove&conditions=cold,storm,no-water,no-toilet,wildlife', image: '/images/rain-camp.jpg', imageAlt: 'Weather-ready tent with secure guylines in a wet forest', color: 'moss',
    focus: ['Skills, forecast and bailout plan before equipment', 'A complete cold sleep system with safe margin', 'Fuel, water and battery performance in cold'],
    avoid: ['Using a summer list with a warmer coat', 'Entering avalanche terrain without education and current information', 'Relying on a campfire for warmth or water'],
    faqs: [
      { q:'Is this checklist enough to start winter camping?', a:'No. Winter conditions can become life-threatening. Build skills with qualified instruction or experienced partners, choose conservative conditions and routes, and obtain current local hazard information.' },
      { q:'Why are two pads sometimes used?', a:'Sleeping-pad R-values are additive. A closed-cell pad under an insulated pad can add warmth and redundancy, but the complete system must suit expected ground and air temperatures.' },
      { q:'Why does cold affect fuel planning?', a:'Cold, wind, snow melting and stove design can all change performance and consumption. Test the actual stove system, follow manufacturer guidance and carry an appropriate reserve.' }
    ]
  }
];

export const templateBySlug = new Map(templates.map((template) => [template.slug, template]));
