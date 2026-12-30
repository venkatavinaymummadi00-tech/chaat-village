/**
 * Central image and asset registry for Chaat Village.
 *
 * To replace any photograph, update the path here and place the new file in /public/images/.
 * Original unedited photographs are preserved in /public/images/ and /public/images/originals/.
 * Enhanced restaurant photographs (pending owner approval): hero.jpg, entrance-enhanced.jpg.
 * Illustrative editorial food images (replace with real kitchen photos when available): food/*.jpg.
 */

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';

function withBase(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object') {
      out[k] = typeof v.src === 'string'
        ? { ...v, src: `${BASE_URL}${v.src.replace(/^\//, '')}` }
        : withBase(v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export const IMAGES = withBase({
  logo: {
    src: '/images/logo.jpg',
    alt: 'Chaat Village',
  },
  hero: {
    src: '/images/hero.jpg',
    alt: 'Warm bamboo interior of Chaat Village in Khammam lit by hanging woven wicker lamps',
    width: 1408,
    height: 768,
  },
  interior01: {
    src: '/images/hero.jpg',
    alt: 'Chaat Village dining room with woven bamboo walls, wooden stools and warm hanging wicker lamps',
    caption: 'Warm bamboo seating & glowing wicker lamps',
    imgClass: 'photo-grade--bamboo',
  },
  interior02: {
    src: '/images/interior-02.jpg',
    alt: 'Inside Chaat Village showing the yellow vintage scooter corner, bamboo chairs and flavoured pani puri station',
    caption: 'Vintage scooter corner & flavoured pani puri station',
    imgClass: 'photo-grade--scooter',
  },
  entrance: {
    src: '/images/entrance-enhanced.jpg',
    alt: 'Welcoming green entrance of Chaat Village framed by potted plants and a wooden welcome sign',
    caption: 'Our welcoming entrance above Union Bank, Khammam',
    imgClass: 'photo-grade--entrance',
  },
  food: {
    paniPuri: {
      src: '/images/food/pani-puri.jpg',
      alt: 'Crispy Pani Puri served with mint-coriander water and tamarind chutney',
    },
    masalaSukhaPuri: {
      src: '/images/food/masala-sukha-puri.webp',
      alt: 'Crispy Masala Sukha Puri stuffed with spiced potatoes, onions, sev and coriander',
    },
    dahiPuri: {
      src: '/images/food/dahi-puri.jpg',
      alt: 'Chilled Dahi Puri topped with spiced yogurt, chutneys, sev and pomegranate',
    },
    bhelPuri: {
      src: '/images/food/bhel-puri.webp',
      alt: 'Bhel Puri tossed with puffed rice, sev, chutneys, onions and coriander',
    },
    ragadaRegular: {
      src: '/images/food/ragada-regular.webp',
      alt: 'Warm spiced Ragada topped with onions, sev and fresh coriander',
    },
    dahiRagada: {
      src: '/images/food/dahi-ragada.webp',
      alt: 'Warm spiced Ragada topped with chilled yogurt, tamarind and mint chutneys and sev',
    },
    papadiChaat: {
      src: '/images/food/papadi-chaat.webp',
      alt: 'Crisp Papadi Chaat topped with potatoes, chickpeas, chutneys, sev and pomegranate',
    },
    dahiPapadiChaat: {
      src: '/images/food/dahi-papadi-chaat.webp',
      alt: 'Crisp Dahi Papadi Chaat drenched in chilled yogurt, chutneys and fine sev',
    },
    kachoriChaat: {
      src: '/images/food/kachori-chaat.webp',
      alt: 'Crushed golden Kachori Chaat topped with spiced ragada, chutneys and crisp sev',
    },
    dahiKachoriChaat: {
      src: '/images/food/dahi-kachori-chaat.webp',
      alt: 'Flaky Dahi Kachori Chaat topped with chilled yogurt, chutneys, sev and pomegranate',
    },
    samosaChaat: {
      src: '/images/food/samosa-chaat.webp',
      alt: 'Broken crispy Samosa Chaat topped with spiced chickpeas, chutneys and crunchy sev',
    },
    dahiSamosaChaat: {
      src: '/images/food/dahi-samosa-chaat.webp',
      alt: 'Broken crispy Dahi Samosa Chaat topped with chilled yogurt, chutneys and fine sev',
    },
    pavBhaji: {
      src: '/images/food/pav-bhaji.jpg',
      alt: 'Butter-topped Pav Bhaji served with toasted pav buns and lime',
    },
    paneerPavBhaji: {
      src: '/images/food/paneer-pav-bhaji.webp',
      alt: 'Spiced Paneer Pav Bhaji served with butter-toasted pav buns and onions',
    },
    cheesePavBhaji: {
      src: '/images/food/cheese-pav-bhaji.webp',
      alt: 'Melted Cheese Pav Bhaji served with butter-toasted pav buns',
    },
    specialPavBhaji: {
      src: '/images/food/special-pav-bhaji.webp',
      alt: 'Special Pav Bhaji loaded with butter, cheese and paneer beside toasted pav buns',
    },
    extraPav: {
      src: '/images/food/extra-pav.webp',
      alt: 'Pair of warm butter-toasted pav buns',
    },
    vadaPav: {
      src: '/images/food/vada-pav.jpg',
      alt: 'Golden Mumbai-style Vada Pav served with fried green chilies and dry garlic chutney',
    },
    alooTikki: {
      src: '/images/food/aloo-tikki.webp',
      alt: 'Crispy golden Aloo Tikki served with mint and tamarind chutneys',
    },
    cheeseVadaPav: {
      src: '/images/food/cheese-vada-pav.webp',
      alt: 'Cheese Vada Pav with melted cheese and spiced batata vada in toasted pav',
    },
    vegNuggets: {
      src: '/images/food/veg-nuggets.webp',
      alt: 'Crispy golden Veg Nuggets served with dipping sauce',
    },
    saltFrenchFries: {
      src: '/images/food/salt-french-fries.webp',
      alt: 'Classic salted crispy golden French Fries served with ketchup',
    },
    vegRoll: {
      src: '/images/food/veg-roll.webp',
      alt: 'Toasted Veg Roll stuffed with spiced mixed vegetables and chutneys',
    },
    cornRoll: {
      src: '/images/food/corn-roll.webp',
      alt: 'Crispy golden Corn Roll filled with sweet corn and herbs',
    },
    chickenFingers6: {
      src: '/images/food/chicken-fingers-6.webp',
      alt: 'Six crispy golden Chicken Fingers served with dipping sauce',
    },
    chickenNuggets6: {
      src: '/images/food/chicken-nuggets-6.webp',
      alt: 'Six crispy golden Chicken Nuggets served with tangy dip',
    },
    chickenPopcorn100g: {
      src: '/images/food/chicken-popcorn-100g.webp',
      alt: '100g portion of crispy bite-sized Chicken Popcorn',
    },
    chickenPopcorn200g: {
      src: '/images/food/chicken-popcorn-200g.webp',
      alt: '200g portion of crispy golden Chicken Popcorn',
    },
    chickenPopcorn300g: {
      src: '/images/food/chicken-popcorn-300g.webp',
      alt: '300g sharing bowl of crispy golden Chicken Popcorn',
    },
    chickenFriedWings4: {
      src: '/images/food/chicken-fried-wings-4.webp',
      alt: 'Four crispy Chicken Fried Wings served with dipping sauce',
    },
    vegPizza: {
      src: '/images/food/veg-pizza.webp',
      alt: 'Freshly baked vegetarian pizza with melted cheese and bell peppers',
    },
    paneerPizza: {
      src: '/images/food/paneer-pizza.webp',
      alt: 'Blistered Paneer Tikka Pizza topped with spiced paneer cubes and melted mozzarella',
    },
    sweetCornPizza: {
      src: '/images/food/sweet-corn-pizza.webp',
      alt: 'Freshly baked Sweet Corn Pizza topped with golden corn and melted mozzarella',
    },
    cheesePizza: {
      src: '/images/food/cheese-pizza.webp',
      alt: 'Classic Cheese Pizza with bubbling golden mozzarella and oregano',
    },
    chickenPizza: {
      src: '/images/food/chicken-pizza.webp',
      alt: 'Freshly baked Chicken Pizza topped with spiced chicken chunks and mozzarella',
    },
    periPeriChickenPizza: {
      src: '/images/food/peri-peri-chicken-pizza.webp',
      alt: 'Peri Peri Chicken Pizza with spiced peri peri chicken, peppers and melted cheese',
    },
    chickenWings: {
      src: '/images/food/chicken-fried-wings-6.webp',
      alt: 'Crispy golden chicken fried wings with tangy red dipping sauce',
    },
    snacksFries: {
      src: '/images/food/snacks-fries.jpg',
      alt: 'Golden peri peri masala french fries served with dipping sauces',
    },
    onionRings: {
      src: '/images/food/onion-rings.webp',
      alt: 'Crispy golden battered Onion Rings served with dipping sauce',
    },
    vegFriedRice: {
      src: '/images/food/veg-fried-rice.webp',
      alt: 'Steaming veg fried rice with diced carrots, beans and spring onions',
    },
    cornFriedRice: {
      src: '/images/food/corn-fried-rice.webp',
      alt: 'Wok-tossed Corn Fried Rice with sweet corn, vegetables and spring onions',
    },
    paneerFriedRice: {
      src: '/images/food/paneer-fried-rice.webp',
      alt: 'Aromatic Paneer Fried Rice with golden paneer cubes and crisp vegetables',
    },
    kajuFriedRice: {
      src: '/images/food/kaju-fried-rice.webp',
      alt: 'Rich Kaju Fried Rice garnished with roasted golden cashews',
    },
    paneerKajuMixFriedRice: {
      src: '/images/food/paneer-kaju-mix-fried-rice.webp',
      alt: 'Paneer and Kaju Mix Fried Rice with toasted cashews and spiced paneer',
    },
    manchurianFriedRice: {
      src: '/images/food/manchurian-fried-rice.webp',
      alt: 'Indo-Chinese Manchurian Fried Rice tossed with crispy veg manchurian balls',
    },
    chickenFriedRice: {
      src: '/images/food/chicken-fried-rice.webp',
      alt: 'Wok-tossed Chicken Fried Rice with tender chicken pieces and spring onions',
    },
    cornKajuMixFriedRice: {
      src: '/images/food/corn-kaju-mix-fried-rice.webp',
      alt: 'Corn Kaju Mix Fried Rice with sweet corn and roasted cashews',
    },
    prawnsFriedRice: {
      src: '/images/food/prawns-fried-rice.webp',
      alt: 'Savory Prawns Fried Rice with spiced prawns and spring onions',
    },
    nonVegMixFriedRice: {
      src: '/images/food/non-veg-mix-fried-rice.webp',
      alt: 'Non Veg Mix Fried Rice with chicken, prawns and egg',
    },
    vegMixedFriedRice: {
      src: '/images/food/veg-mixed-fried-rice.webp',
      alt: 'Veg Mixed Fried Rice loaded with colourful vegetables and herbs',
    },
    vegSandwich: {
      src: '/images/food/veg-sandwich.webp',
      alt: 'Grilled Veg Sandwich layered with fresh vegetables and green chutney',
    },
    paneerSandwich: {
      src: '/images/food/paneer-sandwich.webp',
      alt: 'Toasted Paneer Sandwich filled with spiced paneer and herbs',
    },
    cornSandwich: {
      src: '/images/food/corn-sandwich.webp',
      alt: 'Golden grilled Corn Sandwich with creamy sweet corn filling',
    },
    chickenSandwich: {
      src: '/images/food/chicken-sandwich.webp',
      alt: 'Toasted Chicken Sandwich stuffed with seasoned shredded chicken',
    },
    crispyCreamyEggSandwich: {
      src: '/images/food/crispy-creamy-egg-sandwich.webp',
      alt: 'Crispy and Creamy Egg Sandwich toasted golden brown',
    },
    boiledEggManchurian: {
      src: '/images/food/boiled-egg-manchurian.webp',
      alt: 'Boiled Egg Manchurian tossed in tangy Indo-Chinese garlic sauce',
    },
    eggManchurian: {
      src: '/images/food/egg-manchurian.webp',
      alt: 'Crispy Egg Manchurian coated in glossy Indo-Chinese sauce',
    },
    vegManchurian: {
      src: '/images/food/veg-manchurian.webp',
      alt: 'Classic Veg Manchurian balls in savoury Indo-Chinese gravy',
    },
    chickenManchurian: {
      src: '/images/food/chicken-manchurian.webp',
      alt: 'Juicy Chicken Manchurian tossed with peppers and spring onions',
    },
    roseMilk: {
      src: '/images/food/rose-milk.webp',
      alt: 'Chilled pastel pink rose milk garnished with rose petals and pistachios',
    },
    strawberryShake: {
      src: '/images/food/strawberry-shake.webp',
      alt: 'Chilled thick Strawberry Milkshake garnished with fresh strawberry',
    },
    blackCurrantShake: {
      src: '/images/food/black-currant-shake.webp',
      alt: 'Rich violet Black Currant Milkshake served chilled',
    },
    brownieShake: {
      src: '/images/food/brownie-shake.webp',
      alt: 'Thick chocolate Brownie Shake topped with brownie crumbles',
    },
    vanillaKitkat: {
      src: '/images/food/vanilla-kitkat.webp',
      alt: 'Creamy Vanilla KitKat Milkshake topped with crunchy wafer pieces',
    },
    mangoShake: {
      src: '/images/food/mango-shake.webp',
      alt: 'Chilled thick golden mango milkshake garnished with fresh mango cubes and pistachios',
    },
    butterScotch: {
      src: '/images/food/butter-scotch.webp',
      alt: 'Creamy Butter Scotch Milkshake with caramel drizzle and crunch',
    },
    oreoChips: {
      src: '/images/food/oreo-chips.webp',
      alt: 'Thick Oreo Chips Milkshake topped with crushed chocolate cookies',
    },
    dryFruitsShake: {
      src: '/images/food/dry-fruits-shake.webp',
      alt: 'Rich Dry Fruits Milkshake garnished with almonds, cashews and pistachios',
    },
    vanillaChocolate: {
      src: '/images/food/vanilla-chocolate.webp',
      alt: 'Swirled Vanilla Chocolate Milkshake topped with chocolate drizzle',
    },
    belgianChocolate: {
      src: '/images/food/belgian-chocolate.webp',
      alt: 'Decadent Belgian Chocolate Milkshake with dark chocolate shavings',
    },
  },
});

export const GALLERY_ITEMS = [
  { id: 'interior-01', ...IMAGES.interior01, span: 'wide' },
  { id: 'entrance', ...IMAGES.entrance, span: 'side' },
  { id: 'interior-02', ...IMAGES.interior02, span: 'full' },
];
