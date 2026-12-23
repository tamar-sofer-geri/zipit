(function(){
"use strict";

var IS_DEMO = (function(){
  try { return new URLSearchParams(window.location.search).get('demo') === '1'; }
  catch (e) { return false; }
})();
var STORAGE_KEY = IS_DEMO ? 'manifest-data-v1-demo' : 'manifest-data-v1';

var PROD_DEFAULT_STATE = {"categories":["Travel Essentials","Clothes","Shoes","Toiletries","Medications","Outdoor Gear","Other"],"items":[{"id":"te-passports","category":"Travel Essentials","name":"Passports","mode":"fixed","qty":2},{"id":"te-tz","category":"Travel Essentials","name":"T.Z. (Teudat Zehut)","mode":"fixed","qty":1},{"id":"te-license","category":"Travel Essentials","name":"Driver's license","mode":"fixed","qty":1},{"id":"te-map","category":"Travel Essentials","name":"Map","mode":"fixed","qty":1},{"id":"te-eyemask","category":"Travel Essentials","name":"Eye mask","mode":"fixed","qty":1},{"id":"cl-tshirts-nice","category":"Clothes","name":"Nice t-shirts","mode":"perDay","rate":1.2},{"id":"cl-tshirts-sport","category":"Clothes","name":"Sport / Stanford t-shirts","mode":"perDay","rate":0},{"id":"cl-socks-short","category":"Clothes","name":"Short socks","mode":"perDay","rate":1.0},{"id":"cl-socks-long","category":"Clothes","name":"Long socks","mode":"perDay","rate":0.6},{"id":"cl-pants-long","category":"Clothes","name":"Long pants","mode":"perDay","rate":0.5},{"id":"cl-capris","category":"Clothes","name":"Capris","mode":"perDay","rate":0.3},{"id":"cl-jacket","category":"Clothes","name":"Jacket / sweater wrap","mode":"fixed","qty":1,"note":"Always bring one"},{"id":"cl-shirts-ls","category":"Clothes","name":"Long sleeve shirts","mode":"perDay","rate":0.6},{"id":"cl-pjs","category":"Clothes","name":"PJs","mode":"perDay","rate":0.4},{"id":"cl-underpants","category":"Clothes","name":"Underpants","mode":"perDay","rate":1.2},{"id":"cl-bras","category":"Clothes","name":"Bras","mode":"perDay","rate":0.8},{"id":"cl-swimsuit","category":"Clothes","name":"Swim suits","mode":"fixed","qty":0},{"id":"cl-swim-coverup","category":"Clothes","name":"Bathing suit cover-up","mode":"fixed","qty":0},{"id":"cl-sunglasses","category":"Clothes","name":"Sunglasses","mode":"fixed","qty":1},{"id":"cl-pilates","category":"Clothes","name":"Pilates clothes + grippy socks","mode":"fixed","qty":0,"note":"As needed \u2014 don't forget the socks!"},{"id":"ot-wallcharger","category":"Other","name":"Wall charger + USB-C cable","mode":"fixed","qty":2},{"id":"ot-carcharger","category":"Other","name":"Car charger","mode":"fixed","qty":1},{"id":"ot-converters","category":"Other","name":"Plug converters","mode":"fixed","qty":3},{"id":"ot-glasses","category":"Other","name":"Glasses","mode":"fixed","qty":2},{"id":"ot-computer","category":"Other","name":"Computer","mode":"fixed","qty":1},{"id":"ot-computercharger","category":"Other","name":"Computer charger","mode":"fixed","qty":1},{"id":"ot-laundrybag","category":"Other","name":"Laundry bags","mode":"fixed","qty":1},{"id":"ot-watch","category":"Other","name":"Watch","mode":"fixed","qty":1},{"id":"ot-earrings","category":"Other","name":"Earrings","mode":"fixed","qty":3},{"id":"ot-necklaces","category":"Other","name":"Necklaces","mode":"fixed","qty":3},{"id":"ot-headphones","category":"Other","name":"Headphones","mode":"fixed","qty":2},{"id":"ot-hairdryer","category":"Other","name":"Hair dryer + adapter","mode":"fixed","qty":0},{"id":"ot-bagplane","category":"Other","name":"Reusable bag for the plane","mode":"fixed","qty":1},{"id":"sh-boots","category":"Shoes","name":"Boots","mode":"fixed","qty":1},{"id":"sh-heels","category":"Shoes","name":"Heels","mode":"fixed","qty":0},{"id":"sh-sandals","category":"Shoes","name":"Sandals","mode":"fixed","qty":0,"note":"Required for Israel regardless of season"},{"id":"sh-flipflops","category":"Shoes","name":"Flip flops / indoor shoes","mode":"fixed","qty":1},{"id":"sh-sneakers","category":"Shoes","name":"Sneakers","mode":"fixed","qty":1},{"id":"sh-keens","category":"Shoes","name":"Keens / Chaco / Teva sandals","mode":"fixed","qty":0},{"id":"sh-halfshoes","category":"Shoes","name":"Half shoes","mode":"fixed","qty":0},{"id":"sh-hiking","category":"Shoes","name":"Hiking boots","mode":"fixed","qty":1},{"id":"sh-slipons","category":"Shoes","name":"Cloth slip-ons","mode":"fixed","qty":3},{"id":"to-toothbrush","category":"Toiletries","name":"Toothbrush","mode":"fixed","qty":1},{"id":"to-toothpaste","category":"Toiletries","name":"Toothpaste","mode":"fixed","qty":1},{"id":"to-deodorant","category":"Toiletries","name":"Deodorant","mode":"fixed","qty":1},{"id":"to-shampoo","category":"Toiletries","name":"Shampoo","mode":"fixed","qty":1},{"id":"to-conditioner","category":"Toiletries","name":"Conditioner","mode":"fixed","qty":1},{"id":"to-shapeshifter","category":"Toiletries","name":"Shape Shifter","mode":"fixed","qty":1},{"id":"to-gel","category":"Toiletries","name":"Gel","mode":"fixed","qty":1},{"id":"to-serum","category":"Toiletries","name":"Serum","mode":"fixed","qty":1},{"id":"to-hairtowels","category":"Toiletries","name":"Hair towels","mode":"fixed","qty":2},{"id":"to-facesoap","category":"Toiletries","name":"Face soap","mode":"fixed","qty":1},{"id":"to-facelotion","category":"Toiletries","name":"Face lotion","mode":"fixed","qty":1},{"id":"to-soap","category":"Toiletries","name":"Soap","mode":"fixed","qty":1},{"id":"to-rubberbands","category":"Toiletries","name":"Rubber bands","mode":"fixed","qty":3},{"id":"to-nailfile","category":"Toiletries","name":"Nail file","mode":"fixed","qty":2},{"id":"to-concealer","category":"Toiletries","name":"Concealer","mode":"fixed","qty":1},{"id":"to-chapstick","category":"Toiletries","name":"Chapstick","mode":"fixed","qty":1},{"id":"me-naratriptan","category":"Medications","name":"Naratriptan","mode":"fixed","qty":1,"unit":"pack"},{"id":"me-albuterol","category":"Medications","name":"Albuterol","mode":"fixed","qty":1,"unit":"pack"},{"id":"me-lactaid","category":"Medications","name":"Lactaid","mode":"fixed","qty":1,"unit":"pack"},{"id":"me-cymbalta","category":"Medications","name":"Cymbalta","mode":"fixed","qty":1,"unit":"bottle"},{"id":"me-advil","category":"Medications","name":"Advil","mode":"fixed","qty":1,"unit":"bottle"},{"id":"me-ozempic","category":"Medications","name":"Ozempic","mode":"fixed","qty":1},{"id":"me-statin","category":"Medications","name":"Statin","mode":"fixed","qty":1},{"id":"me-hormonepills","category":"Medications","name":"Hormone pills","mode":"fixed","qty":1},{"id":"me-hormonepatches","category":"Medications","name":"Hormone patches","mode":"fixed","qty":1,"unit":"box"},{"id":"me-xyzal","category":"Medications","name":"Xyzal / allergy meds","mode":"fixed","qty":1,"note":"Extra important for Israel & New Orleans mosquitoes","unit":"bottle"},{"id":"na-backpack","category":"Outdoor Gear","name":"Osprey backpack","mode":"fixed","qty":0},{"id":"na-gloves","category":"Outdoor Gear","name":"Gloves","mode":"fixed","qty":0},{"id":"na-headband","category":"Outdoor Gear","name":"Fleece headband","mode":"fixed","qty":0},{"id":"na-cowl","category":"Outdoor Gear","name":"Cowl","mode":"fixed","qty":1},{"id":"na-warmers","category":"Outdoor Gear","name":"Hand / foot warmers","mode":"perDay","rate":0,"note":"One per day when needed"},{"id":"na-hikingpoles","category":"Outdoor Gear","name":"Hiking poles","mode":"fixed","qty":0},{"id":"na-hikingsocks","category":"Outdoor Gear","name":"Hiking socks","mode":"fixed","qty":0},{"id":"na-picnicblanket","category":"Outdoor Gear","name":"Picnic blanket (compact, foldable)","mode":"fixed","qty":2},{"id":"na-beachblankets","category":"Outdoor Gear","name":"Beach blankets","mode":"fixed","qty":0},{"id":"na-waterbottles","category":"Outdoor Gear","name":"Water bottles","mode":"fixed","qty":1},{"id":"na-insectrepellent","category":"Outdoor Gear","name":"Insect repellent","mode":"fixed","qty":0},{"id":"na-sunscreen","category":"Outdoor Gear","name":"Sunscreen","mode":"fixed","qty":0},{"id":"na-allergymeds","category":"Outdoor Gear","name":"Allergy meds for mosquito bites","mode":"fixed","qty":0,"note":"Required anywhere there might be mosquitoes"}],"destinations":[{"key":"israel","label":"Israel","note":"Destination-specific needs for Israel."},{"key":"neworleans","label":"New Orleans","note":"Rooms run freezing indoors \u2014 thin layers you can add and shed."},{"key":"hawaii","label":"Hawaii","note":"Beach days \u2014 swimwear plus sun & bug protection."}],"tripTypes":[{"key":"city","label":"City","note":"General city trip."},{"key":"outdoors","label":"Outdoors - hiking","note":"Hiking & outdoor gear."},{"key":"beach","label":"Swim / beach","note":"Beach essentials for any warm-water trip."},{"key":"fancy","label":"Fancy","note":"Dressier occasions."},{"key":"hot","label":"Hot","note":"Hot-weather protection."},{"key":"cold","label":"Cold","note":"Cold-weather layers."},{"key":"international","label":"International","note":"Any trip outside the US."}],"savedPlans":[]};

var DEMO_STATE = {"categories":["Travel Essentials","Clothes","Shoes","Toiletries","Medications","Outdoor Gear","Other"],"items":[{"id":"te-passports","category":"Travel Essentials","name":"Passports","mode":"fixed","qty":2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"te-tz","category":"Travel Essentials","name":"T.Z. (Teudat Zehut)","mode":"fixed","qty":1,"tags":["israel"]},{"id":"te-license","category":"Travel Essentials","name":"Driver's license","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"te-map","category":"Travel Essentials","name":"Map","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"te-eyemask","category":"Travel Essentials","name":"Eye mask","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"cl-tshirts-nice","category":"Clothes","name":"Nice t-shirts","mode":"perDay","rate":1.2,"tags":["israel","neworleans","hawaii","city","hot","fancy"]},{"id":"cl-tshirts-sport","category":"Clothes","name":"Sport / Stanford t-shirts","mode":"perDay","rate":0.3,"tags":["outdoors","hot"]},{"id":"cl-socks-short","category":"Clothes","name":"Short socks","mode":"perDay","rate":1.0,"tags":["israel","neworleans","hawaii","city","outdoors","hot","fancy"]},{"id":"cl-socks-long","category":"Clothes","name":"Long socks","mode":"perDay","rate":0.6,"tags":["cold","neworleans","outdoors"]},{"id":"cl-pants-long","category":"Clothes","name":"Long pants","mode":"perDay","rate":0.5,"tags":["cold","neworleans","outdoors","city","fancy"]},{"id":"cl-capris","category":"Clothes","name":"Capris","mode":"perDay","rate":0.3,"tags":["hot","city","israel","hawaii"]},{"id":"cl-jacket","category":"Clothes","name":"Jacket / sweater wrap","mode":"fixed","qty":1,"note":"Always bring one","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"cl-shirts-ls","category":"Clothes","name":"Long sleeve shirts","mode":"perDay","rate":0.6,"tags":["cold","neworleans","outdoors"]},{"id":"cl-pjs","category":"Clothes","name":"PJs","mode":"perDay","rate":0.4,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"cl-underpants","category":"Clothes","name":"Underpants","mode":"perDay","rate":1.2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"cl-bras","category":"Clothes","name":"Bras","mode":"perDay","rate":0.8,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"cl-swimsuit","category":"Clothes","name":"Swim suits","mode":"fixed","qty":2,"tags":["hawaii","beach"]},{"id":"cl-swim-coverup","category":"Clothes","name":"Bathing suit cover-up","mode":"fixed","qty":1,"tags":["hawaii","beach"]},{"id":"cl-sunglasses","category":"Clothes","name":"Sunglasses","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"cl-pilates","category":"Clothes","name":"Pilates clothes + grippy socks","mode":"fixed","qty":0,"note":"As needed \u2014 don't forget the socks!","tags":[]},{"id":"ot-wallcharger","category":"Other","name":"Wall charger + USB-C cable","mode":"fixed","qty":2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"ot-carcharger","category":"Other","name":"Car charger","mode":"fixed","qty":1,"tags":["city","outdoors"]},{"id":"ot-converters","category":"Other","name":"Plug converters","mode":"fixed","qty":3,"tags":["israel","international"]},{"id":"ot-glasses","category":"Other","name":"Glasses","mode":"fixed","qty":2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"ot-computer","category":"Other","name":"Computer","mode":"fixed","qty":1,"tags":["city","fancy"]},{"id":"ot-computercharger","category":"Other","name":"Computer charger","mode":"fixed","qty":1,"tags":["city","fancy"]},{"id":"ot-laundrybag","category":"Other","name":"Laundry bags","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"ot-watch","category":"Other","name":"Watch","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"ot-earrings","category":"Other","name":"Earrings","mode":"fixed","qty":3,"tags":["fancy","city"]},{"id":"ot-necklaces","category":"Other","name":"Necklaces","mode":"fixed","qty":3,"tags":["fancy","city"]},{"id":"ot-headphones","category":"Other","name":"Headphones","mode":"fixed","qty":2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"ot-hairdryer","category":"Other","name":"Hair dryer + adapter","mode":"fixed","qty":0,"tags":[]},{"id":"ot-bagplane","category":"Other","name":"Reusable bag for the plane","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"sh-boots","category":"Shoes","name":"Boots","mode":"fixed","qty":1,"tags":["cold","outdoors","neworleans"]},{"id":"sh-heels","category":"Shoes","name":"Heels","mode":"fixed","qty":1,"tags":["fancy"]},{"id":"sh-sandals","category":"Shoes","name":"Sandals","mode":"fixed","qty":1,"note":"Required for Israel regardless of season","tags":["israel","hawaii","hot","beach"]},{"id":"sh-flipflops","category":"Shoes","name":"Flip flops / indoor shoes","mode":"fixed","qty":1,"tags":["israel","hawaii","beach","hot"]},{"id":"sh-sneakers","category":"Shoes","name":"Sneakers","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"sh-keens","category":"Shoes","name":"Keens / Chaco / Teva sandals","mode":"fixed","qty":1,"tags":["outdoors","hawaii","beach"]},{"id":"sh-halfshoes","category":"Shoes","name":"Half shoes","mode":"fixed","qty":0,"tags":[]},{"id":"sh-hiking","category":"Shoes","name":"Hiking boots","mode":"fixed","qty":1,"tags":["outdoors","cold"]},{"id":"sh-slipons","category":"Shoes","name":"Cloth slip-ons","mode":"fixed","qty":3,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-toothbrush","category":"Toiletries","name":"Toothbrush","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-toothpaste","category":"Toiletries","name":"Toothpaste","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-deodorant","category":"Toiletries","name":"Deodorant","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-shampoo","category":"Toiletries","name":"Shampoo","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-conditioner","category":"Toiletries","name":"Conditioner","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-shapeshifter","category":"Toiletries","name":"Shape Shifter","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-gel","category":"Toiletries","name":"Gel","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-serum","category":"Toiletries","name":"Serum","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-hairtowels","category":"Toiletries","name":"Hair towels","mode":"fixed","qty":2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-facesoap","category":"Toiletries","name":"Face soap","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-facelotion","category":"Toiletries","name":"Face lotion","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-soap","category":"Toiletries","name":"Soap","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-rubberbands","category":"Toiletries","name":"Rubber bands","mode":"fixed","qty":3,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-nailfile","category":"Toiletries","name":"Nail file","mode":"fixed","qty":2,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-concealer","category":"Toiletries","name":"Concealer","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"to-chapstick","category":"Toiletries","name":"Chapstick","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-naratriptan","category":"Medications","name":"Naratriptan","mode":"fixed","qty":1,"unit":"pack","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-albuterol","category":"Medications","name":"Albuterol","mode":"fixed","qty":1,"unit":"pack","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-lactaid","category":"Medications","name":"Lactaid","mode":"fixed","qty":1,"unit":"pack","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-cymbalta","category":"Medications","name":"Cymbalta","mode":"fixed","qty":1,"unit":"bottle","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-advil","category":"Medications","name":"Advil","mode":"fixed","qty":1,"unit":"bottle","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-ozempic","category":"Medications","name":"Ozempic","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-statin","category":"Medications","name":"Statin","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-hormonepills","category":"Medications","name":"Hormone pills","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-hormonepatches","category":"Medications","name":"Hormone patches","mode":"fixed","qty":1,"unit":"box","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"me-xyzal","category":"Medications","name":"Xyzal / allergy meds","mode":"fixed","qty":1,"note":"Extra important for Israel & New Orleans mosquitoes","unit":"bottle","tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"na-backpack","category":"Outdoor Gear","name":"Osprey backpack","mode":"fixed","qty":1,"tags":["outdoors"]},{"id":"na-gloves","category":"Outdoor Gear","name":"Gloves","mode":"fixed","qty":1,"tags":["cold"]},{"id":"na-headband","category":"Outdoor Gear","name":"Fleece headband","mode":"fixed","qty":1,"tags":["cold"]},{"id":"na-cowl","category":"Outdoor Gear","name":"Cowl","mode":"fixed","qty":1,"tags":["cold","neworleans"]},{"id":"na-warmers","category":"Outdoor Gear","name":"Hand / foot warmers","mode":"perDay","rate":1,"note":"One per day when needed","tags":["cold"]},{"id":"na-hikingpoles","category":"Outdoor Gear","name":"Hiking poles","mode":"fixed","qty":1,"tags":["outdoors"]},{"id":"na-hikingsocks","category":"Outdoor Gear","name":"Hiking socks","mode":"fixed","qty":2,"tags":["outdoors","cold"]},{"id":"na-picnicblanket","category":"Outdoor Gear","name":"Picnic blanket (compact, foldable)","mode":"fixed","qty":2,"tags":["outdoors","city"]},{"id":"na-beachblankets","category":"Outdoor Gear","name":"Beach blankets","mode":"fixed","qty":1,"tags":["hawaii","beach"]},{"id":"na-waterbottles","category":"Outdoor Gear","name":"Water bottles","mode":"fixed","qty":1,"tags":["israel","neworleans","hawaii","city","outdoors","beach","fancy","hot","cold","international"]},{"id":"na-insectrepellent","category":"Outdoor Gear","name":"Insect repellent","mode":"fixed","qty":1,"tags":["outdoors","israel","neworleans","hawaii","beach"]},{"id":"na-sunscreen","category":"Outdoor Gear","name":"Sunscreen","mode":"fixed","qty":1,"tags":["hot","hawaii","beach","israel","outdoors"]},{"id":"na-allergymeds","category":"Outdoor Gear","name":"Allergy meds for mosquito bites","mode":"fixed","qty":1,"note":"Required anywhere there might be mosquitoes","tags":["israel","neworleans","outdoors","beach"]}],"destinations":[{"key":"israel","label":"Israel","note":"Destination-specific needs for Israel."},{"key":"neworleans","label":"New Orleans","note":"Rooms run freezing indoors \u2014 thin layers you can add and shed."},{"key":"hawaii","label":"Hawaii","note":"Beach days \u2014 swimwear plus sun & bug protection."}],"tripTypes":[{"key":"city","label":"City","note":"General city trip."},{"key":"outdoors","label":"Outdoors - hiking","note":"Hiking & outdoor gear."},{"key":"beach","label":"Swim / beach","note":"Beach essentials for any warm-water trip."},{"key":"fancy","label":"Fancy","note":"Dressier occasions."},{"key":"hot","label":"Hot","note":"Hot-weather protection."},{"key":"cold","label":"Cold","note":"Cold-weather layers."},{"key":"international","label":"International","note":"Any trip outside the US."}],"savedPlans":[{"id":"demo-israel","name":"Israel Trip","startDate":"2026-09-20","days":7,"destination":"israel","tripTypes":["hot"],"packed":{"te-passports":true,"to-toothbrush":true},"manualOverrides":{},"updatedAt":1755000000000},{"id":"demo-hawaii","name":"Hawaii Trip","startDate":"2026-11-15","days":5,"destination":"hawaii","tripTypes":["beach"],"packed":{},"manualOverrides":{},"updatedAt":1755000100000}],"trip":{"startDate":"2026-09-20","days":7,"destination":"israel","tripTypes":["hot"]},"packed":{"te-passports":true,"to-toothbrush":true},"manualOverrides":{},"activePlanId":"demo-israel"};
var DEFAULT_STATE = IS_DEMO ? DEMO_STATE : PROD_DEFAULT_STATE;

function loadState(){
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredCloneState(DEFAULT_STATE);
    var parsed = JSON.parse(raw);
    if (!parsed || !parsed.items) return structuredCloneState(DEFAULT_STATE);
    return parsed;
  } catch (e){
    return structuredCloneState(DEFAULT_STATE);
  }
}

function structuredCloneState(s){
  return JSON.parse(JSON.stringify(s));
}

var DEST_KEYS = ['israel', 'neworleans', 'hawaii'];

function migrateState(state){
  var changed = false;

  if (state.rules){
    var seen = {};
    var tripTypes = [];
    state.rules.forEach(function(r){
      if (seen[r.key]) return;
      seen[r.key] = true;
      tripTypes.push({ key: r.key, label: r.label, note: r.note || '' });
    });
    state.tripTypes = tripTypes;
    delete state.rules;
    changed = true;
  }
  if (!state.tripTypes) state.tripTypes = structuredCloneState(DEFAULT_STATE.tripTypes);

  if (!state.destinations){
    var moved = state.tripTypes.filter(function(t){ return DEST_KEYS.indexOf(t.key) !== -1; });
    state.destinations = moved;
    state.tripTypes = state.tripTypes.filter(function(t){ return DEST_KEYS.indexOf(t.key) === -1; });
    changed = true;
  }

  var hasDestKey = function(key){ return state.destinations.some(function(t){ return t.key === key; }); };
  DEFAULT_STATE.destinations.forEach(function(d){
    if (!hasDestKey(d.key)){ state.destinations.push(structuredCloneState(d)); changed = true; }
  });

  var hasTypeKey = function(key){ return state.tripTypes.some(function(t){ return t.key === key; }); };
  DEFAULT_STATE.tripTypes.forEach(function(t){
    if (!hasTypeKey(t.key)){ state.tripTypes.push(structuredCloneState(t)); changed = true; }
  });

  if (!state.savedPlans){ state.savedPlans = []; changed = true; }

  if (state.trip && state.trip.tags && !state.trip.tripType && !state.trip.tripTypes){
    state.trip.tripType = state.trip.tags[0] || '';
    delete state.trip.tags;
    changed = true;
  }
  if (state.trip && state.trip.tripType !== undefined && !state.trip.tripTypes){
    state.trip.tripTypes = state.trip.tripType ? [state.trip.tripType] : [];
    delete state.trip.tripType;
    changed = true;
  }
  if (state.trip && state.trip.location){
    if (!state.trip.tripTypes) state.trip.tripTypes = [];
    if (state.trip.tripTypes.indexOf(state.trip.location) === -1) state.trip.tripTypes.push(state.trip.location);
    delete state.trip.location;
    changed = true;
  } else if (state.trip && state.trip.location === ''){
    delete state.trip.location;
    changed = true;
  }
  if (state.trip && state.trip.tripTypes && state.trip.destination === undefined && !Array.isArray(state.trip.destinations)){
    var foundDest = state.trip.tripTypes.filter(function(k){ return DEST_KEYS.indexOf(k) !== -1; })[0];
    state.trip.destination = foundDest || '';
    state.trip.tripTypes = state.trip.tripTypes.filter(function(k){ return DEST_KEYS.indexOf(k) === -1; });
    changed = true;
  }

  (state.savedPlans || []).forEach(function(plan){
    if (plan.tripTypes && plan.destination === undefined && !Array.isArray(plan.destinations)){
      var pd = plan.tripTypes.filter(function(k){ return DEST_KEYS.indexOf(k) !== -1; })[0];
      plan.destination = pd || '';
      plan.tripTypes = plan.tripTypes.filter(function(k){ return DEST_KEYS.indexOf(k) === -1; });
      changed = true;
    }
  });

  if (state.trip && normalizeDestinations(state.trip)) changed = true;
  (state.savedPlans || []).forEach(function(plan){
    if (normalizeDestinations(plan)) changed = true;
  });

  if (state.categories && state.categories.indexOf('Other') !== -1 && state.categories.indexOf('Other') !== state.categories.length - 1){
    state.categories = state.categories.filter(function(c){ return c !== 'Other'; });
    state.categories.push('Other');
    changed = true;
  }

  if (state.categories && state.categories.indexOf('Nature & Weather') !== -1){
    state.categories = state.categories.map(function(c){ return c === 'Nature & Weather' ? 'Outdoor Gear' : c; });
    state.items.forEach(function(it){ if (it.category === 'Nature & Weather') it.category = 'Outdoor Gear'; });
    changed = true;
  }

  return changed;
}

// A trip (or saved trip) holds an ordered list of destination keys plus how
// many of its days each one gets; the per-destination days always add up to
// the overall trip length. Legacy data had a single `destination` string.
function allocateDays(keys, weights, total){
  var wsum = weights.reduce(function(a, b){ return a + b; }, 0) || keys.length;
  var shares = weights.map(function(w){ return (wsum ? w / wsum : 1 / keys.length) * total; });
  var alloc = shares.map(Math.floor);
  var rest = total - alloc.reduce(function(a, b){ return a + b; }, 0);
  var order = shares.map(function(sh, i){ return i; }).sort(function(a, b){
    return (shares[b] - Math.floor(shares[b])) - (shares[a] - Math.floor(shares[a])) || a - b;
  });
  for (var n = 0; n < rest; n++) alloc[order[n % order.length]]++;
  var min = total >= keys.length ? 1 : 0;
  alloc.forEach(function(v, i){
    while (alloc[i] < min){
      var donor = -1;
      alloc.forEach(function(x, j){ if (j !== i && x > min && (donor === -1 || x > alloc[donor])) donor = j; });
      if (donor === -1) break;
      alloc[donor]--; alloc[i]++;
    }
  });
  var out = {};
  keys.forEach(function(k, i){ out[k] = alloc[i]; });
  return out;
}

function fixDestDays(o){
  var keys = o.destinations;
  var prev = (o.destDays && typeof o.destDays === 'object') ? o.destDays : {};
  var total = parseInt(o.days, 10) || 7;
  var out = {};
  if (keys.length){
    var known = keys.filter(function(k){ return prev[k] > 0; }).map(function(k){ return prev[k]; });
    var avg = known.length ? known.reduce(function(a, b){ return a + b; }, 0) / known.length : 1;
    out = allocateDays(keys, keys.map(function(k){ return prev[k] > 0 ? prev[k] : avg; }), total);
  }
  var same = Object.keys(out).length === Object.keys(prev).length && Object.keys(out).every(function(k){ return prev[k] === out[k]; });
  o.destDays = out;
  return !same;
}

function normalizeDestinations(o){
  var changed = false;
  if (Array.isArray(o.destinations)){
    // A non-empty legacy value beside a destinations list means an older copy
    // of the app (not yet refreshed) picked a destination after this one did.
    if (typeof o.destination === 'string' && o.destination && o.destinations.indexOf(o.destination) === -1){
      o.destinations = [o.destination];
      o.destDays = {};
      changed = true;
    }
  } else {
    o.destinations = o.destination ? [o.destination] : [];
    changed = true;
  }
  if ('destination' in o){ delete o.destination; changed = true; }
  if (fixDestDays(o)) changed = true;
  return changed;
}

var STATE = loadState();
if (migrateState(STATE)){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch (e){}
}

var persistTimer = null;
function persist(){
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(function(){
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch (e){}
  }, 150);
  pushCloud();
}

var trip, manualOverrides, packed, extraItems, collapsedPlan, collapsedBaseList;
var openMore = {};

function rehydrateFromState(){
  migrateState(STATE);
  trip = STATE.trip || { startDate: '', days: 7, destinations: [], destDays: {}, tripTypes: [] };
  if (trip.startDate === undefined) trip.startDate = '';
  manualOverrides = STATE.manualOverrides || {};
  packed = STATE.packed || {};
  extraItems = STATE.extraItems || [];
  collapsedPlan = STATE.collapsedPlan || {};
  collapsedBaseList = STATE.collapsedBaseList || {};
  STATE.trip = trip;
  STATE.manualOverrides = manualOverrides;
  STATE.packed = packed;
  STATE.extraItems = extraItems;
  STATE.collapsedPlan = collapsedPlan;
  STATE.collapsedBaseList = collapsedBaseList;
  if (STATE.activePlanId === undefined) STATE.activePlanId = null;
  STATE.prefs = STATE.prefs || {};
  if (!STATE.prefs.dateFormat) STATE.prefs.dateFormat = 'us';
  if (!STATE.prefs.tempUnit) STATE.prefs.tempUnit = 'f';
}
rehydrateFromState();

// ---------- Shared (cloud) sync ----------
// Reuses the same Supabase project as the sister apps. Local demo mode never
// touches this — it stays fully isolated from the real shared data.

var CLOUD_CONNECTED_KEY = 'manifest-cloud-connected-v1';
var CLOUD_ROW_ID = 'shared';
var CLOUD_ENABLED = !IS_DEMO && !!(window.ZIPIT_CONFIG && window.ZIPIT_CONFIG.supabaseUrl && window.ZIPIT_CONFIG.supabaseAnonKey);
var supa = null;
if (CLOUD_ENABLED){
  try { supa = window.supabase.createClient(window.ZIPIT_CONFIG.supabaseUrl, window.ZIPIT_CONFIG.supabaseAnonKey); }
  catch (e){ supa = null; CLOUD_ENABLED = false; }
}
var cloudConnected = CLOUD_ENABLED && localStorage.getItem(CLOUD_CONNECTED_KEY) === '1';
var cloudChannel = null;
var applyingRemote = false;
var cloudPushTimer = null;

function pushCloud(){
  if (!CLOUD_ENABLED || !cloudConnected || applyingRemote) return;
  if (cloudPushTimer) clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(pushCloudNow, 400);
}

function pushCloudNow(){
  if (!CLOUD_ENABLED || !cloudConnected) return;
  supa.from('zipit_state').upsert({ id: CLOUD_ROW_ID, data: STATE, updated_at: new Date().toISOString() })
    .then(function(res){ if (res && res.error) console.error('Zip It cloud sync: push failed', res.error); });
}

function pullCloudState(cb){
  supa.from('zipit_state').select('id, data').eq('id', CLOUD_ROW_ID).maybeSingle()
    .then(function(res){
      if (res && res.error) console.error('Zip It cloud sync: pull failed', res.error);
      cb(res && !res.error ? res.data : null);
    });
}

function subscribeRealtime(){
  if (!CLOUD_ENABLED || cloudChannel) return;
  cloudChannel = supa.channel('zipit_state_changes')
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'zipit_state', filter: 'id=eq.' + CLOUD_ROW_ID }, function(payload){
      if (!payload.new || !payload.new.data) return;
      applyingRemote = true;
      STATE = payload.new.data;
      rehydrateFromState();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch (e){}
      applyingRemote = false;
      renderAll();
    })
    .subscribe();
}

function connectCloudSync(){
  if (!CLOUD_ENABLED) return;
  pullCloudState(function(row){
    if (row && row.data){
      showConfirm('Connect to the shared list? This replaces what\'s on this device with the shared list everyone sees.', 'Connect', function(){
        applyingRemote = true;
        STATE = row.data;
        rehydrateFromState();
        applyingRemote = false;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch (e){}
        cloudConnected = true;
        try { localStorage.setItem(CLOUD_CONNECTED_KEY, '1'); } catch (e){}
        subscribeRealtime();
        renderAll();
      });
    } else {
      showConfirm('Connect to shared sync? This uploads your current list so others you share the link with can see and edit it too.', 'Connect', function(){
        cloudConnected = true;
        try { localStorage.setItem(CLOUD_CONNECTED_KEY, '1'); } catch (e){}
        pushCloudNow();
        subscribeRealtime();
        renderAll();
      });
    }
  });
}

function initCloud(){
  if (!CLOUD_ENABLED) return;
  if (cloudConnected){
    pullCloudState(function(row){
      if (row && row.data){
        applyingRemote = true;
        STATE = row.data;
        rehydrateFromState();
        applyingRemote = false;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch (e){}
      }
      subscribeRealtime();
      renderAll();
    });
  } else {
    renderSyncStatus();
  }
}

function renderSyncStatus(){
  var box = document.getElementById('sync-status');
  if (!box) return;
  box.innerHTML = '';
  if (!CLOUD_ENABLED) return;
  if (cloudConnected){
    box.appendChild(el('span', { class: 'sync-badge', title: 'Shared in real time with anyone else connected', text: '🔗 Synced' }));
  } else {
    box.appendChild(el('button', { class: 'btn ghost sync-connect-btn', type: 'button', text: '🔗 Connect shared list', onclick: connectCloudSync }));
  }
}

function renderAll(){
  renderPlan();
  renderBaseList();
  renderPlans();
  renderSyncStatus();
}

// Collapsing a category needs a long press (500ms hold), but expanding one
// back open is a quick tap — a collapsed category shows almost nothing, so
// there's no accidental-tap risk the long press is guarding against.
//
// A long press re-renders the list mid-gesture (to show the collapsed
// state), which swaps in a brand new header element under the still-down
// finger. The lift-off that follows then lands on that new element as an
// unrelated "quick tap while collapsed", which would instantly re-expand
// what the long press just collapsed. quickToggleLockedUntil is a brief,
// shared cooldown after any long-press fire that suppresses that.
var quickToggleLockedUntil = 0;

function attachCollapseToggle(target, isCollapsed, onToggle){
  var timer = null, longFired = false;
  function start(){
    longFired = false;
    clearTimeout(timer);
    timer = setTimeout(function(){
      longFired = true;
      quickToggleLockedUntil = Date.now() + 400;
      onToggle();
    }, 500);
  }
  function release(){
    clearTimeout(timer);
    if (!longFired && isCollapsed() && Date.now() > quickToggleLockedUntil) onToggle();
  }
  function cancel(){ clearTimeout(timer); }
  target.addEventListener('pointerdown', start);
  target.addEventListener('pointerup', release);
  target.addEventListener('pointerleave', cancel);
  target.addEventListener('pointercancel', cancel);
  target.addEventListener('contextmenu', function(e){ e.preventDefault(); });
}

function toggleCollapse(map, storageField, cat, renderFn){
  map[cat] = !map[cat];
  STATE[storageField] = map;
  persist();
  renderFn();
}

// Drag-to-reorder for a <ul> of <li class="item-row" data-id="..."> rows.
// Reorders the actual DOM nodes live as the pointer moves (works for mouse
// and touch via Pointer Events), then hands the final id order to onDrop
// once the drag ends. Returns a function to wire a drag-handle element to a
// given row.
function makeListDraggable(listEl, onDrop){
  var draggingRow = null;

  function rowAfterPointer(y){
    var rows = Array.prototype.slice.call(listEl.children).filter(function(r){
      return r.classList.contains('item-row') && r !== draggingRow;
    });
    var closest = { offset: -Infinity, element: null };
    rows.forEach(function(r){
      var box = r.getBoundingClientRect();
      var offset = y - (box.top + box.height / 2);
      if (offset < 0 && offset > closest.offset) closest = { offset: offset, element: r };
    });
    return closest.element;
  }

  function onMove(e){
    if (!draggingRow) return;
    e.preventDefault();
    var y = e.touches ? e.touches[0].clientY : e.clientY;
    var after = rowAfterPointer(y);
    if (after == null) listEl.appendChild(draggingRow);
    else listEl.insertBefore(draggingRow, after);
  }

  function onUp(){
    if (!draggingRow) return;
    draggingRow.classList.remove('dragging');
    var row = draggingRow;
    draggingRow = null;
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
    var newOrder = Array.prototype.slice.call(listEl.children)
      .filter(function(r){ return r.classList.contains('item-row'); })
      .map(function(r){ return r.getAttribute('data-id'); });
    onDrop(newOrder, row);
  }

  return function attachHandle(handleEl, rowEl){
    handleEl.addEventListener('pointerdown', function(e){
      e.preventDefault();
      draggingRow = rowEl;
      rowEl.classList.add('dragging');
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onUp);
    });
  };
}

// Reorders STATE.items so the given category's items follow newVisibleIdOrder,
// keeping every item currently hidden for this trip in its original relative
// slot (only the visible ones — the ones the user could actually drag — move).
function reorderCategoryItems(cat, newVisibleIdOrder){
  var queue = newVisibleIdOrder.slice();
  var visibleIds = {};
  queue.forEach(function(id){ visibleIds[id] = true; });
  STATE.items = STATE.items.map(function(it){
    if (it.category !== cat || !visibleIds[it.id]) return it;
    return itemById(queue.shift());
  });
}

function reorderExtraItems(newIdOrder){
  extraItems = newIdOrder.map(function(id){
    return extraItems.filter(function(it){ return it.id === id; })[0];
  });
  STATE.extraItems = extraItems;
}

function el(tag, attrs, children){
  var e = document.createElement(tag);
  attrs = attrs || {};
  for (var k in attrs){
    if (k === 'class') e.className = attrs[k];
    else if (k === 'html') e.innerHTML = attrs[k];
    else if (k === 'text') e.textContent = attrs[k];
    else if (k.indexOf('on') === 0 && typeof attrs[k] === 'function') e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  (children || []).forEach(function(c){ if (c) e.appendChild(c); });
  return e;
}

function itemById(id){
  for (var i = 0; i < STATE.items.length; i++) if (STATE.items[i].id === id) return STATE.items[i];
  return null;
}

function tagLabel(key){
  var all = STATE.destinations.concat(STATE.tripTypes);
  var t = all.filter(function(x){ return x.key === key; })[0];
  return t ? t.label : key;
}

var MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Built by hand (not toLocaleDateString) so the month/day order reflects the
// user's own US/European choice rather than whatever their browser's locale
// happens to default to.
function formatTripDate(iso){
  if (!iso) return '';
  var parts = iso.split('-');
  var y = Number(parts[0]), month = MONTH_ABBR[Number(parts[1]) - 1], d = Number(parts[2]);
  return STATE.prefs.dateFormat === 'eu' ? (d + ' ' + month + ' ' + y) : (month + ' ' + d + ', ' + y);
}

// Weather is always fetched in Fahrenheit (see fetchWeatherOutlook) so the
// packing-tip thresholds below stay correct regardless of display unit;
// these only convert for display.
function formatTemp(f){
  if (f == null) return '';
  if (STATE.prefs.tempUnit === 'c') return Math.round((f - 32) * 5 / 9) + '°C';
  return f + '°F';
}

function formatTempRange(lowF, highF){
  if (lowF == null || highF == null) return '';
  if (STATE.prefs.tempUnit === 'c'){
    return Math.round((lowF - 32) * 5 / 9) + '°–' + Math.round((highF - 32) * 5 / 9) + '°C';
  }
  return lowF + '°–' + highF + '°F';
}

function formatShortRange(a, b){
  var o = { month: 'short', day: 'numeric' };
  var start = a.toLocaleDateString(undefined, o);
  if (a.getTime() === b.getTime()) return start;
  var sameMonth = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
  return start + '–' + (sameMonth ? String(b.getDate()) : b.toLocaleDateString(undefined, o));
}

// ---------- Weather & packing tips ----------
// Free, keyless weather via Open-Meteo (open-meteo.com) — no account needed,
// fits this app's no-sign-in model. Built-in destinations get hardcoded
// coordinates rather than live geocoding: Open-Meteo's place search only
// indexes exact-name places, so bare "Hawaii" resolves to a random village in
// Guatemala instead of the US state (confirmed by hand) — there's no fixing
// that with a smarter query, since the state itself just isn't a geocodable
// entry there. User-added ("New…") destinations still geocode live, biased
// toward the highest-population match so "Paris" means France, not Texas.

var KNOWN_DESTINATION_COORDS = {
  israel: { lat: 32.0853, lon: 34.7818, name: 'Tel Aviv', admin1: '', country: 'Israel' },
  neworleans: { lat: 29.9511, lon: -90.0715, name: 'New Orleans', admin1: 'Louisiana', country: 'United States' },
  hawaii: { lat: 21.3099, lon: -157.8581, name: 'Honolulu', admin1: 'Hawaii', country: 'United States' }
};

var weatherCache = null; // { key, data }
var lastAutoWeatherKey = null;
var weatherFetchToken = 0;

function weatherKey(){
  return trip.destinations.map(function(k){ return k + ':' + (trip.destDays[k] || 0); }).join(',') + '|' + trip.startDate + '|' + trip.days;
}

function isoDate(d){
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function parseISODate(iso){
  var parts = iso.split('-');
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function addDaysToDate(date, n){
  var d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function isPlanPast(plan){
  if (!plan.startDate) return false;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  return parseISODate(plan.startDate) < today;
}

function pickNextUpcomingPlan(){
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var candidates = STATE.savedPlans.filter(function(p){
    return p.startDate && parseISODate(p.startDate) >= today;
  });
  if (!candidates.length) return null;
  candidates.sort(function(a, b){ return a.startDate < b.startDate ? -1 : a.startDate > b.startDate ? 1 : 0; });
  return candidates[0];
}

function geocodeDestination(label){
  var url = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(label) + '&count=10&language=en&format=json';
  return fetch(url).then(function(res){ return res.json(); }).then(function(data){
    var results = (data && data.results) || [];
    if (!results.length) return null;
    function score(r){
      var bonus = (r.feature_code === 'PCLI' || r.feature_code === 'PCL') ? 5000000 : 0;
      return (r.population || 0) + bonus;
    }
    var best = results.reduce(function(a, b){ return score(b) > score(a) ? b : a; });
    return { lat: best.latitude, lon: best.longitude, name: best.name, admin1: best.admin1 || '', country: best.country || '' };
  });
}

function resolveDestinationPlace(key){
  var known = KNOWN_DESTINATION_COORDS[key];
  if (known) return Promise.resolve(known);
  return geocodeDestination(tagLabel(key));
}

function fetchForecastOutlook(lat, lon, startISO, endISO){
  var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_mean,windspeed_10m_max' +
    '&temperature_unit=fahrenheit&windspeed_unit=mph&timezone=auto' +
    '&start_date=' + startISO + '&end_date=' + endISO;
  return fetch(url).then(function(res){ return res.json(); }).then(function(data){
    var daily = data && data.daily;
    if (!daily || !daily.time || !daily.time.length) return null;
    var highs = daily.temperature_2m_max || [];
    var lows = daily.temperature_2m_min || [];
    var rainProb = daily.precipitation_probability_mean || [];
    var wind = daily.windspeed_10m_max || [];
    return {
      mode: 'forecast',
      highF: highs.length ? Math.round(Math.max.apply(null, highs)) : null,
      lowF: lows.length ? Math.round(Math.min.apply(null, lows)) : null,
      rainPct: rainProb.length ? Math.round(rainProb.reduce(function(a, b){ return a + b; }, 0) / rainProb.length) : null,
      windMph: wind.length ? Math.round(Math.max.apply(null, wind)) : null,
      daysSampled: daily.time.length
    };
  });
}

function fetchHistoricalOutlook(lat, lon, startISO, days){
  var startDate = parseISODate(startISO);
  var endDate = addDaysToDate(startDate, Math.min(days, 10) - 1);
  var yearsAgoList = [1, 2, 3];
  var requests = yearsAgoList.map(function(yearsAgo){
    var s = new Date(startDate); s.setFullYear(s.getFullYear() - yearsAgo);
    var e = new Date(endDate); e.setFullYear(e.getFullYear() - yearsAgo);
    var url = 'https://archive-api.open-meteo.com/v1/archive?latitude=' + lat + '&longitude=' + lon +
      '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max' +
      '&temperature_unit=fahrenheit&windspeed_unit=mph&precipitation_unit=inch&timezone=auto' +
      '&start_date=' + isoDate(s) + '&end_date=' + isoDate(e);
    return fetch(url).then(function(res){ return res.json(); }).catch(function(){ return null; });
  });
  return Promise.all(requests).then(function(results){
    var allDays = [];
    results.forEach(function(data){
      var d = data && data.daily;
      if (!d || !d.time) return;
      for (var i = 0; i < d.time.length; i++){
        allDays.push({ high: d.temperature_2m_max[i], low: d.temperature_2m_min[i], precip: d.precipitation_sum[i], wind: d.windspeed_10m_max[i] });
      }
    });
    if (!allDays.length) return null;
    var highs = allDays.map(function(d){ return d.high; }).filter(function(v){ return v != null; });
    var lows = allDays.map(function(d){ return d.low; }).filter(function(v){ return v != null; });
    var winds = allDays.map(function(d){ return d.wind; }).filter(function(v){ return v != null; });
    var rainyDays = allDays.filter(function(d){ return d.precip != null && d.precip >= 0.04; }).length;
    return {
      mode: 'historical',
      highF: highs.length ? Math.round(Math.max.apply(null, highs)) : null,
      lowF: lows.length ? Math.round(Math.min.apply(null, lows)) : null,
      rainPct: Math.round((rainyDays / allDays.length) * 100),
      windMph: winds.length ? Math.round(Math.max.apply(null, winds)) : null,
      daysSampled: allDays.length
    };
  });
}

function outlookForWindow(place, startISO, days){
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var startDate = parseISODate(startISO);
  var daysFromToday = Math.round((startDate - today) / 86400000);
  if (daysFromToday >= 0 && daysFromToday <= 15){
    var forecastEnd = addDaysToDate(startDate, Math.max(0, Math.min(days - 1, 15 - daysFromToday)));
    return fetchForecastOutlook(place.lat, place.lon, startISO, isoDate(forecastEnd));
  }
  return fetchHistoricalOutlook(place.lat, place.lon, startISO, days);
}

function weatherForDestination(key, startISO, days){
  return resolveDestinationPlace(key).then(function(place){
    if (!place) return { key: key, error: 'place' };
    return outlookForWindow(place, startISO, days).then(function(outlook){
      return outlook ? { key: key, place: place, outlook: outlook, startISO: startISO, days: days } : { key: key, error: 'weather' };
    });
  }).catch(function(){ return { key: key, error: 'network' }; });
}

// One result per destination, each for its own slice of the trip's dates
// (destinations are visited in the order they're listed).
function getWeatherOutlook(){
  var offset = 0;
  return Promise.all(trip.destinations.map(function(key){
    var allotted = trip.destinations.length > 1 ? (trip.destDays[key] || 0) : trip.days;
    var startISO = isoDate(addDaysToDate(parseISODate(trip.startDate), offset));
    offset += allotted;
    return weatherForDestination(key, startISO, Math.max(1, allotted));
  }));
}

function buildPackingTips(outlook){
  var tips = [];
  if (outlook.highF != null && outlook.highF >= 85){
    tips.push({ text: 'Highs near ' + formatTemp(outlook.highF) + ' — pack light, breathable clothing and extra sunscreen.', add: 'Extra sunscreen' });
  }
  if (outlook.lowF != null && outlook.lowF <= 45){
    tips.push({ text: 'Lows near ' + formatTemp(outlook.lowF) + ' — pack a warm jacket and layers.', add: 'Warm jacket' });
  }
  if (outlook.rainPct != null && outlook.rainPct >= 40){
    var rainNote = outlook.mode === 'forecast'
      ? outlook.rainPct + '% chance of rain'
      : 'rain is common this time of year (' + outlook.rainPct + '% of similar days)';
    tips.push({ text: 'There’s ' + rainNote + ' — pack a compact umbrella or rain jacket.', add: 'Umbrella' });
  }
  if (outlook.windMph != null && outlook.windMph >= 25){
    tips.push({ text: 'Winds up to ' + outlook.windMph + ' mph — a windbreaker could help.', add: 'Windbreaker' });
  }
  if (!tips.length){
    tips.push({ text: 'Looks mild and dry — nothing extra needed beyond your usual base list.', add: null });
  }
  return tips;
}

function hasExtraNamed(name){
  var n = name.trim().toLowerCase();
  return extraItems.some(function(it){ return it.name.trim().toLowerCase() === n; });
}

function renderWeatherBlock(r, multi){
  var block = el('div', { class: 'weather-block' });
  if (r.error === 'place'){
    block.appendChild(el('p', { class: 'confirm-message', text: 'Couldn’t find "' + tagLabel(r.key) + '" on the map. You can still pack by trip type as usual.' }));
    return block;
  }
  if (r.error){
    block.appendChild(el('p', { class: 'confirm-message', text: (multi ? tagLabel(r.key) + ': ' : '') + 'Couldn’t reach the weather service right now — try again in a bit.' }));
    return block;
  }
  var place = r.place, outlook = r.outlook;
  var placeLabel = place.name + (place.admin1 && place.admin1 !== place.name ? ', ' + place.admin1 : '') + (place.country ? ', ' + place.country : '');
  var endLabel = r.days > 1 ? formatTripDate(isoDate(addDaysToDate(parseISODate(r.startISO), r.days - 1))) : null;
  var datesText = formatTripDate(r.startISO) + (endLabel ? ' – ' + endLabel : '') +
    (multi ? ' · ' + r.days + ' day' + (r.days === 1 ? '' : 's') : '');

  block.appendChild(el('div', { class: 'weather-summary' }, [
    el('div', { class: 'weather-place', text: placeLabel }),
    el('div', { class: 'weather-dates', text: datesText }),
    el('div', { class: 'weather-mode', text: outlook.mode === 'forecast' ? 'Forecast' : 'Typical for these dates, based on recent years' }),
    el('div', { class: 'weather-stats' }, [
      (outlook.highF != null && outlook.lowF != null) ? el('span', { class: 'weather-stat', text: '🌡️ ' + formatTempRange(outlook.lowF, outlook.highF) }) : null,
      outlook.rainPct != null ? el('span', { class: 'weather-stat', text: '☔ ' + outlook.rainPct + '%' }) : null,
      outlook.windMph != null ? el('span', { class: 'weather-stat', text: '💨 ' + outlook.windMph + ' mph' }) : null
    ])
  ]));

  var tipsList = el('ul', { class: 'weather-tips' });
  buildPackingTips(outlook).forEach(function(tip){
    var row = el('li', { class: 'weather-tip' }, [ el('span', { text: tip.text }) ]);
    if (tip.add){
      var already = hasExtraNamed(tip.add);
      var btn = el('button', {
        class: 'btn ghost weather-add-btn', type: 'button', text: already ? 'Added ✓' : '+ Add',
        onclick: function(e){
          if (!hasExtraNamed(tip.add)) addExtraItem(tip.add);
          e.target.textContent = 'Added ✓';
          e.target.disabled = true;
        }
      });
      if (already) btn.disabled = true;
      row.appendChild(btn);
    }
    tipsList.appendChild(row);
  });
  block.appendChild(tipsList);
  return block;
}

function renderWeatherDialog(state){
  var dialog = document.getElementById('weather-dialog');
  if (!dialog) return;
  dialog.innerHTML = '';
  dialog.appendChild(el('div', { class: 'dialog-header' }, [
    el('h2', { text: '🌦️ Weather & packing tips' }),
    el('button', { class: 'icon-btn', type: 'button', text: '✕', title: 'Close', onclick: function(){ dialog.close(); } })
  ]));

  var body = el('div', { class: 'item-editor weather-body' });

  if (state === 'loading'){
    body.appendChild(el('p', { class: 'confirm-message', text: 'Checking the weather…' }));
  } else {
    var multi = state.length > 1;
    if (multi){
      body.appendChild(el('p', { class: 'weather-note', text: 'Your trip has more than one destination, so each one below covers just the days you set for it.' }));
    }
    state.forEach(function(r){ body.appendChild(renderWeatherBlock(r, multi)); });
  }

  dialog.appendChild(body);

  dialog.appendChild(el('div', { class: 'dialog-footer' }, [
    el('button', { class: 'btn ghost', type: 'button', text: 'Refresh', onclick: function(){ openWeatherDialog(true); } }),
    el('button', { class: 'btn primary', type: 'button', text: 'Close', onclick: function(){ dialog.close(); } })
  ]));
}

function openWeatherDialog(forceRefresh){
  var dialog = document.getElementById('weather-dialog');
  if (!dialog || !trip.startDate || !trip.destinations.length) return;
  var key = weatherKey();
  if (!forceRefresh && weatherCache && weatherCache.key === key){
    renderWeatherDialog(weatherCache.data);
    dialog.showModal();
    return;
  }
  renderWeatherDialog('loading');
  dialog.showModal();
  var token = ++weatherFetchToken;
  getWeatherOutlook().then(function(result){
    if (token !== weatherFetchToken) return;
    weatherCache = { key: key, data: result };
    renderWeatherDialog(result);
  });
}

function maybeAutoShowWeather(){
  if (!trip.startDate || !trip.destinations.length) return;
  var key = weatherKey();
  if (key === lastAutoWeatherKey) return;
  lastAutoWeatherKey = key;
  openWeatherDialog(false);
}

function baseQty(item, days){
  if (days == null) days = trip.days;
  if (item.mode === 'fixed') return item.qty;
  if (item.mode === 'perWeek') return Math.ceil((item.rate || 0) * (days / 7));
  return Math.ceil((item.rate || 0) * days);
}

function computeItem(item){
  var tags = item.tags || [];
  var matchedDests = trip.destinations.filter(function(k){ return tags.indexOf(k) !== -1; });
  var typeMatch = trip.tripTypes.some(function(t){ return tags.indexOf(t) !== -1; });
  var days = trip.days;
  // With several destinations, an item that's needed only because of the
  // places it's tagged for scales by the days spent in those places.
  if (!typeMatch && matchedDests.length && trip.destinations.length > 1){
    days = matchedDests.reduce(function(sum, k){ return sum + (trip.destDays[k] || 0); }, 0);
  }
  var qty = (matchedDests.length || typeMatch) ? baseQty(item, days) : 0;
  if (manualOverrides.hasOwnProperty(item.id)) qty = manualOverrides[item.id];
  if (qty < 0) qty = 0;
  return { qty: qty };
}

function syncActivePlan(){
  if (!STATE.activePlanId) return;
  var active = findPlan(STATE.activePlanId);
  if (!active) return;
  active.startDate = trip.startDate;
  active.days = trip.days;
  active.destinations = trip.destinations.slice();
  active.destDays = JSON.parse(JSON.stringify(trip.destDays));
  delete active.destination;
  active.tripTypes = trip.tripTypes.slice();
  active.packed = JSON.parse(JSON.stringify(packed));
  active.manualOverrides = JSON.parse(JSON.stringify(manualOverrides));
  active.extraItems = JSON.parse(JSON.stringify(extraItems));
  active.updatedAt = Date.now();
}

function setStartDate(value){
  trip.startDate = value;
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
  maybeAutoShowWeather();
}

function setDays(n){
  trip.days = Math.max(1, Math.min(60, n || 1));
  fixDestDays(trip);
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function toggleTripType(key, on){
  var idx = trip.tripTypes.indexOf(key);
  if (on && idx === -1) trip.tripTypes.push(key);
  else if (!on && idx !== -1) trip.tripTypes.splice(idx, 1);
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function toggleDestination(key, on){
  var wasEmpty = trip.destinations.length === 0;
  var idx = trip.destinations.indexOf(key);
  if (on && idx === -1) trip.destinations.push(key);
  else if (!on && idx !== -1) trip.destinations.splice(idx, 1);
  fixDestDays(trip);
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
  // Only pop the weather up when the first destination is picked, not each
  // time another one is added to a trip that already has some.
  if (on && wasEmpty) maybeAutoShowWeather();
}

// Moves one day to/from this destination; the days always stay summing to
// the trip length, so the change comes out of (or goes into) another stop.
function stepDestDays(key, dir){
  var keys = trip.destinations, i = keys.indexOf(key);
  if (i === -1 || keys.length < 2) return;
  var d = trip.destDays, min = trip.days >= keys.length ? 1 : 0;
  var others = [];
  for (var n = 1; n < keys.length; n++) others.push(keys[(i + n) % keys.length]);
  if (dir > 0){
    var donor = others.filter(function(o){ return d[o] > min; })[0];
    if (!donor) return;
    d[donor]--; d[key]++;
  } else {
    if (d[key] <= min) return;
    d[key]--; d[others[0]]++;
  }
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function moveDestination(key, dir){
  var t = trip.destinations, i = t.indexOf(key), j = i + dir;
  if (i === -1 || j < 0 || j >= t.length) return;
  var tmp = t[i]; t[i] = t[j]; t[j] = tmp;
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function addDestination(onAdded){
  showPrompt('Add a destination', '', 'e.g. Portugal', function(name){
    var key = 'dest' + Math.random().toString(36).slice(2, 8);
    STATE.destinations.push({ key: key, label: name, note: '' });
    renderBaseList();
    onAdded(key);
  });
}

function deleteDestination(key){
  var dest = STATE.destinations.filter(function(d){ return d.key === key; })[0];
  if (!dest) return;
  showConfirm('Delete destination "' + dest.label + '"? It will be removed from any items tagged with it.', 'Delete', function(){
    STATE.destinations = STATE.destinations.filter(function(d){ return d.key !== key; });
    STATE.items.forEach(function(it){
      if (it.tags) it.tags = it.tags.filter(function(t){ return t !== key; });
    });
    [trip].concat(STATE.savedPlans).forEach(function(o){
      o.destinations = (o.destinations || []).filter(function(k){ return k !== key; });
      if (o.destDays) delete o.destDays[key];
      fixDestDays(o);
    });
    persist();
    renderBaseList();
    renderPlans();
    renderPlan();
  });
}

function addTripType(onAdded){
  showPrompt('Add a trip type', '', 'e.g. Business', function(name){
    var key = 'tt' + Math.random().toString(36).slice(2, 8);
    STATE.tripTypes.push({ key: key, label: name, note: '' });
    onAdded(key);
  });
}

function deleteTripType(key){
  var tt = STATE.tripTypes.filter(function(t){ return t.key === key; })[0];
  if (!tt) return;
  showConfirm('Delete trip type "' + tt.label + '"? It will be removed from any items tagged with it.', 'Delete', function(){
    STATE.tripTypes = STATE.tripTypes.filter(function(t){ return t.key !== key; });
    STATE.items.forEach(function(it){
      if (it.tags) it.tags = it.tags.filter(function(t){ return t !== key; });
    });
    persist();
    renderBaseList();
  });
}

function deleteBaseListItem(item){
  showConfirm('Delete "' + (item.name || 'this item') + '" from the base list? This can\'t be undone.', 'Delete', function(){
    STATE.items = STATE.items.filter(function(it){ return it.id !== item.id; });
    persist();
    renderBaseList();
  });
}

function adjustQty(id, delta){
  var item = itemById(id);
  var current = manualOverrides.hasOwnProperty(id) ? manualOverrides[id] : computeItem(item).qty;
  manualOverrides[id] = Math.max(0, current + delta);
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function forceAdd(id){
  var item = itemById(id);
  var base = baseQty(item);
  manualOverrides[id] = base > 0 ? base : 1;
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function addExtraItem(name){
  extraItems.push({ id: 'extra' + Math.random().toString(36).slice(2, 9), name: name, qty: 1 });
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function adjustExtraQty(id, delta){
  var item = extraItems.filter(function(it){ return it.id === id; })[0];
  if (!item) return;
  var qty = item.qty + delta;
  if (qty < 1){
    removeExtraItem(id);
    return;
  }
  item.qty = qty;
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function removeExtraItem(id){
  extraItems = extraItems.filter(function(it){ return it.id !== id; });
  STATE.extraItems = extraItems;
  delete packed[id];
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function editExtraItem(id){
  var item = extraItems.filter(function(it){ return it.id === id; })[0];
  if (!item) return;

  var dialog = document.getElementById('prompt-dialog');
  dialog.innerHTML = '';
  dialog.appendChild(el('div', { class: 'dialog-header' }, [ el('h2', { text: 'Edit item' }) ]));

  var input = el('input', { class: 'editor-input', type: 'text', value: item.name, placeholder: '' });
  var body = el('div', { class: 'item-editor' }, [ el('div', { class: 'field' }, [ input ]) ]);
  dialog.appendChild(body);

  function save(){
    var v = input.value.trim();
    dialog.close();
    if (!v) return;
    item.name = v;
    persist();
    syncActivePlan();
    renderPlans();
    renderPlan();
  }

  input.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); save(); } });

  var footer = el('div', { class: 'dialog-footer' }, [
    el('button', { class: 'btn ghost', type: 'button', text: 'Delete item', onclick: function(){ dialog.close(); removeExtraItem(id); } }),
    el('button', { class: 'btn primary', type: 'button', text: 'Save', onclick: save })
  ]);
  dialog.appendChild(footer);

  dialog.showModal();
  input.focus();
  input.select();
}

// Keeps an extra item's checked/unchecked state grouped: a just-toggled item
// lands at the boundary, so unchecked items stay clumped at the top.
function regroupExtraItem(id){
  var from = -1;
  for (var i = 0; i < extraItems.length; i++) if (extraItems[i].id === id) from = i;
  if (from === -1) return;
  var item = extraItems.splice(from, 1)[0];
  var lastUnchecked = -1;
  extraItems.forEach(function(it, i){ if (!packed[it.id]) lastUnchecked = i; });
  extraItems.splice(lastUnchecked + 1, 0, item);
  STATE.extraItems = extraItems;
}

function togglePacked(id){
  var wasFullyPacked = isFullyPacked();
  packed[id] = !packed[id];
  regroupExtraItem(id);
  persist();
  syncActivePlan();
  renderPlans();
  var row = document.querySelector('.item-row[data-id="' + cssEscape(id) + '"]');
  if (row) row.classList.toggle('packed', !!packed[id]);
  var extraIdx = -1;
  extraItems.forEach(function(it, i){ if (it.id === id) extraIdx = i; });
  if (row && extraIdx !== -1 && row.parentNode){
    var next = extraItems[extraIdx + 1];
    var nextRow = next ? row.parentNode.querySelector('.item-row[data-id="' + cssEscape(next.id) + '"]') : null;
    row.parentNode.insertBefore(row, nextRow);
  }
  updateProgress();
  if (!wasFullyPacked && isFullyPacked()) celebrateFullyPacked();
}

function isFullyPacked(){
  var rows = document.querySelectorAll('#checklist .item-row[data-id]');
  if (!rows.length) return false;
  var allPacked = true;
  rows.forEach(function(r){ if (!packed[r.getAttribute('data-id')]) allPacked = false; });
  return allPacked;
}

var celebrateTimer = null;

function celebrateFullyPacked(){
  var dialog = document.getElementById('celebrate-dialog');
  if (!dialog) return;
  dialog.innerHTML = '';

  var confettiColors = ['#3B76B8', '#7B5EA7', '#B44A3F', '#F2B705', '#E85D9E'];
  for (var i = 0; i < 90; i++){
    var piece = el('span', { class: 'confetti-piece' });
    piece.style.left = (Math.random() * 100) + 'vw';
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.width = piece.style.height = (5 + Math.random() * 5) + 'px';
    piece.style.setProperty('--fall-duration', (2.2 + Math.random() * 1.6) + 's');
    piece.style.setProperty('--fall-delay', (Math.random() * 0.5) + 's');
    piece.style.setProperty('--fall-rotate', (Math.random() * 720 - 360) + 'deg');
    dialog.appendChild(piece);
  }

  dialog.appendChild(el('div', { class: 'celebrate-card' }, [
    el('div', { class: 'celebrate-emoji', text: '🎉' }),
    el('h2', { text: 'You did it!' }),
    el('p', { text: 'Have a great trip!' }),
    el('button', { class: 'btn primary', type: 'button', text: 'Thanks!', onclick: function(){ dialog.close(); } })
  ]));

  dialog.showModal();
  clearTimeout(celebrateTimer);
  celebrateTimer = setTimeout(function(){ dialog.close(); }, 6000);
}

function cssEscape(s){ return s.replace(/[^a-zA-Z0-9_-]/g, '\\$&'); }

function showPrompt(title, defaultValue, placeholder, onConfirm){
  var dialog = document.getElementById('prompt-dialog');
  dialog.innerHTML = '';
  dialog.appendChild(el('div', { class: 'dialog-header' }, [ el('h2', { text: title }) ]));

  var input = el('input', { class: 'editor-input', type: 'text', value: defaultValue || '', placeholder: placeholder || '' });
  var body = el('div', { class: 'item-editor' }, [ el('div', { class: 'field' }, [ input ]) ]);
  dialog.appendChild(body);

  function confirm(){
    var v = input.value.trim();
    dialog.close();
    if (v) onConfirm(v);
  }

  input.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); confirm(); } });

  var footer = el('div', { class: 'dialog-footer' }, [
    el('button', { class: 'btn ghost', type: 'button', text: 'Cancel', onclick: function(){ dialog.close(); } }),
    el('button', { class: 'btn primary', type: 'button', text: 'OK', onclick: confirm })
  ]);
  dialog.appendChild(footer);

  dialog.showModal();
  input.focus();
  input.select();
}

function showConfirm(message, confirmLabel, onConfirm){
  var dialog = document.getElementById('prompt-dialog');
  dialog.innerHTML = '';
  dialog.appendChild(el('div', { class: 'dialog-header' }, [ el('h2', { text: 'Are you sure?' }) ]));
  dialog.appendChild(el('div', { class: 'item-editor' }, [ el('p', { class: 'confirm-message', text: message }) ]));

  var footer = el('div', { class: 'dialog-footer' }, [
    el('button', { class: 'btn ghost', type: 'button', text: 'Cancel', onclick: function(){ dialog.close(); } }),
    el('button', { class: 'btn primary', type: 'button', text: confirmLabel || 'OK', onclick: function(){ dialog.close(); onConfirm(); } })
  ]);
  dialog.appendChild(footer);

  dialog.showModal();
}

// ---------- Settings ----------

function renderSettings(){
  var dialog = document.getElementById('settings-dialog');
  dialog.innerHTML = '';
  dialog.appendChild(el('div', { class: 'dialog-header' }, [
    el('h2', { text: 'Settings' }),
    el('button', { class: 'icon-btn', type: 'button', text: '✕', title: 'Close', onclick: function(){ dialog.close(); } })
  ]));

  var body = el('div', { class: 'item-editor' });

  function chipRow(current, options, onPick){
    return el('div', { class: 'chip-group' }, options.map(function(opt){
      return el('button', {
        type: 'button', class: 'chip chip-sm' + (current === opt.value ? ' selected' : ''), text: opt.label,
        onclick: function(){
          onPick(opt.value);
          persist();
          renderPlan();
          renderPlans();
          renderSettings();
        }
      });
    }));
  }

  body.appendChild(el('div', { class: 'field' }, [
    el('label', { text: 'Date format' }),
    chipRow(STATE.prefs.dateFormat, [
      { value: 'us', label: 'Jun 1, 2027' },
      { value: 'eu', label: '1 Jun 2027' }
    ], function(v){ STATE.prefs.dateFormat = v; })
  ]));

  body.appendChild(el('div', { class: 'field' }, [
    el('label', { text: 'Temperature' }),
    chipRow(STATE.prefs.tempUnit, [
      { value: 'f', label: '°Fahrenheit' },
      { value: 'c', label: '°Celsius' }
    ], function(v){ STATE.prefs.tempUnit = v; })
  ]));

  dialog.appendChild(body);
}

function openSettings(){
  renderSettings();
  document.getElementById('settings-dialog').showModal();
}

function updateProgress(){
  var rows = document.querySelectorAll('#checklist .item-row[data-id]');
  var total = rows.length, done = 0;
  rows.forEach(function(r){ if (packed[r.getAttribute('data-id')]) done++; });
  var fill = document.getElementById('progress-fill');
  var label = document.getElementById('progress-label');
  if (fill) fill.style.width = (total ? (done / total * 100) : 0) + '%';
  if (label) label.textContent = done + ' / ' + total + ' packed';
}

function resetTrip(){
  manualOverrides = {};
  packed = {};
  extraItems = [];
  STATE.manualOverrides = manualOverrides;
  STATE.packed = packed;
  STATE.extraItems = extraItems;
  persist();
  syncActivePlan();
  renderPlans();
  renderPlan();
}

function resetToDefaults(){
  showConfirm('Reset the base list back to the originals? Your current trip selections and saved trips stay put.', 'Reset', function(){
    var fresh = structuredCloneState(DEFAULT_STATE);
    STATE.items = fresh.items;
    STATE.categories = fresh.categories;
    persist();
    renderPlan();
    renderBaseList();
  });
}

function resetDemo(){
  showConfirm('Reset the whole demo back to its starting point? Everything you\'ve changed here will be lost.', 'Reset demo', function(){
    STATE = structuredCloneState(DEMO_STATE);
    rehydrateFromState();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch (e){}
    renderPlan();
    renderBaseList();
    renderPlans();
  });
}

// ---------- Saved Plans ----------

function findPlan(id){
  return STATE.savedPlans.filter(function(p){ return p.id === id; })[0] || null;
}

function currentPlanSnapshot(name){
  return {
    id: 'plan' + Math.random().toString(36).slice(2, 9),
    name: name,
    startDate: trip.startDate,
    days: trip.days,
    destinations: trip.destinations.slice(),
    destDays: JSON.parse(JSON.stringify(trip.destDays)),
    tripTypes: trip.tripTypes.slice(),
    packed: JSON.parse(JSON.stringify(packed)),
    manualOverrides: JSON.parse(JSON.stringify(manualOverrides)),
    extraItems: JSON.parse(JSON.stringify(extraItems)),
    updatedAt: Date.now()
  };
}

function savePlanAs(){
  showPrompt('Name this trip', 'Trip', '', function(name){
    var plan = currentPlanSnapshot(name);
    STATE.savedPlans.push(plan);
    STATE.activePlanId = plan.id;
    persist();
    renderPlan();
    renderPlans();
  });
}

function loadPlan(id){
  var plan = findPlan(id);
  if (!plan) return;
  trip.startDate = plan.startDate || '';
  trip.days = plan.days;
  trip.destinations = (plan.destinations || []).slice();
  trip.destDays = JSON.parse(JSON.stringify(plan.destDays || {}));
  fixDestDays(trip);
  trip.tripTypes = plan.tripTypes.slice();
  packed = JSON.parse(JSON.stringify(plan.packed));
  manualOverrides = JSON.parse(JSON.stringify(plan.manualOverrides));
  extraItems = JSON.parse(JSON.stringify(plan.extraItems || []));
  STATE.trip = trip;
  STATE.packed = packed;
  STATE.manualOverrides = manualOverrides;
  STATE.extraItems = extraItems;
  STATE.activePlanId = id;
  persist();
  switchTab('plan');
  renderPlan();
  renderPlans();
}

function newPlan(){
  trip.startDate = '';
  trip.days = 7;
  trip.destinations = [];
  trip.destDays = {};
  trip.tripTypes = [];
  packed = {};
  manualOverrides = {};
  extraItems = [];
  STATE.trip = trip;
  STATE.packed = packed;
  STATE.manualOverrides = manualOverrides;
  STATE.extraItems = extraItems;
  STATE.activePlanId = null;
  persist();
  switchTab('plan');
  renderPlan();
  renderPlans();
}

function renamePlan(id){
  var plan = findPlan(id);
  if (!plan) return;
  showPrompt('Rename trip', plan.name, '', function(name){
    plan.name = name;
    persist();
    renderPlans();
    renderPlan();
  });
}

function deletePlan(id){
  var plan = findPlan(id);
  if (!plan) return;
  showConfirm('Delete "' + plan.name + '"? This can\'t be undone.', 'Delete', function(){
    STATE.savedPlans = STATE.savedPlans.filter(function(p){ return p.id !== id; });
    if (STATE.activePlanId === id) STATE.activePlanId = null;
    persist();
    renderPlans();
    renderPlan();
  });
}

// ---------- Rendering: Plan view ----------

function renderPlan(){
  var view = document.getElementById('view-plan');
  view.innerHTML = '';

  var active = STATE.activePlanId ? findPlan(STATE.activePlanId) : null;
  var planBar = el('div', { class: 'plan-bar' }, [
    el('div', { class: 'plan-name-row' }, [
      el('span', { class: 'plan-name', text: active ? active.name : 'Unsaved trip' }),
      active ? el('span', { class: 'autosave-indicator', title: 'Every change here saves automatically.' }, [
        document.createTextNode('✓ Autosaved')
      ]) : null
    ]),
    el('div', { class: 'plan-bar-actions' }, [
      !active ? el('button', { class: 'btn ghost', type: 'button', text: 'Save trip…', onclick: savePlanAs }) : null,
      active ? el('button', { class: 'btn ghost', type: 'button', text: 'Save as new…', onclick: savePlanAs }) : null,
      el('button', { class: 'btn ghost', type: 'button', text: '+ New trip', onclick: newPlan })
    ])
  ]);
  view.appendChild(planBar);

  var panel = el('div', { class: 'panel trip-panel' });

  var startDateInput = el('input', { type: 'date', class: 'editor-input', id: 'start-date-input', value: trip.startDate || '' });
  startDateInput.addEventListener('change', function(){ setStartDate(startDateInput.value); });
  panel.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Start date' }), startDateInput ]));

  var daysField = el('div', { class: 'field' }, [
    el('label', { text: 'Days' }),
    el('div', { class: 'stepper' }, [
      el('button', { type: 'button', text: '−', onclick: function(){ setDays(trip.days - 1); } }),
      el('input', { type: 'number', id: 'days-input', value: trip.days, min: '1', max: '60' }),
      el('button', { type: 'button', text: '+', onclick: function(){ setDays(trip.days + 1); } })
    ])
  ]);
  panel.appendChild(daysField);

  var destGroup = el('div', { class: 'checkbox-group' });
  STATE.destinations.forEach(function(d){
    var cbId = 'dest-' + d.key;
    var cb = el('input', { type: 'checkbox', id: cbId });
    cb.checked = trip.destinations.indexOf(d.key) !== -1;
    cb.addEventListener('change', function(){ toggleDestination(d.key, cb.checked); });
    destGroup.appendChild(el('label', { class: 'checkbox-label', for: cbId, title: d.note }, [
      cb, document.createTextNode(d.label)
    ]));
  });
  destGroup.appendChild(el('button', {
    class: 'link-btn', type: 'button', text: '+ New…',
    onclick: function(){ addDestination(function(key){ toggleDestination(key, true); }); }
  }));
  panel.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Destination' }), destGroup ]));

  if (trip.destinations.length > 1){
    var splitMin = trip.days >= trip.destinations.length ? 1 : 0;
    var split = el('div', { class: 'dest-split' });
    var offset = 0;
    trip.destinations.forEach(function(key, i){
      var n = trip.destDays[key] || 0;
      var range = '';
      if (trip.startDate && n > 0){
        var from = addDaysToDate(parseISODate(trip.startDate), offset);
        range = formatShortRange(from, addDaysToDate(from, n - 1));
      }
      offset += n;
      var canPlus = trip.destinations.some(function(o){ return o !== key && trip.destDays[o] > splitMin; });
      var minus = el('button', { type: 'button', text: '−', title: 'Fewer days here', onclick: function(){ stepDestDays(key, -1); } });
      var plus = el('button', { type: 'button', text: '+', title: 'More days here', onclick: function(){ stepDestDays(key, 1); } });
      if (n <= splitMin) minus.disabled = true;
      if (!canPlus) plus.disabled = true;
      var nameCol = el('div', { class: 'dest-split-name' }, [ el('span', { text: tagLabel(key) }) ]);
      if (range) nameCol.appendChild(el('span', { class: 'dest-split-range', text: range }));
      split.appendChild(el('div', { class: 'dest-split-row' }, [
        nameCol,
        el('div', { class: 'stepper' }, [ minus, el('input', { type: 'number', value: n, readonly: '', 'aria-label': 'Days in ' + tagLabel(key) }), plus ]),
        i > 0
          ? el('button', { class: 'dest-move-btn', type: 'button', text: '↑', title: 'Visit this one earlier', onclick: function(){ moveDestination(key, -1); } })
          : el('span', { class: 'dest-move-btn dest-move-spacer' })
      ]));
    });
    panel.appendChild(el('div', { class: 'field' }, [
      el('label', { text: 'Days in each destination (of ' + trip.days + ')' }), split
    ]));
  }

  var typeGroup = el('div', { class: 'checkbox-group' });
  STATE.tripTypes.forEach(function(t){
    var cbId = 'triptype-' + t.key;
    var cb = el('input', { type: 'checkbox', id: cbId });
    cb.checked = trip.tripTypes.indexOf(t.key) !== -1;
    cb.addEventListener('change', function(){ toggleTripType(t.key, cb.checked); });
    typeGroup.appendChild(el('label', { class: 'checkbox-label', for: cbId, title: t.note }, [
      cb, document.createTextNode(t.label)
    ]));
  });
  panel.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Trip type' }), typeGroup ]));

  if (trip.startDate && trip.destinations.length){
    panel.appendChild(el('button', {
      class: 'btn ghost weather-open-btn', type: 'button', text: '🌦️ Weather & packing tips',
      onclick: function(){ openWeatherDialog(false); }
    }));
  }

  view.appendChild(panel);

  var activeTags = trip.destinations.concat(trip.tripTypes);
  if (activeTags.length){
    var strip = el('div', { class: 'rule-strip' });
    activeTags.forEach(function(key){
      strip.appendChild(el('span', { class: 'rule-chip' }, [
        el('span', { class: 'dot' }), document.createTextNode(tagLabel(key))
      ]));
    });
    view.appendChild(strip);
  }

  var progressRow = el('div', { class: 'progress-row' }, [
    el('span', { id: 'progress-label', text: '0 / 0 packed' }),
    el('div', { class: 'progress-track' }, [ el('div', { class: 'progress-fill', id: 'progress-fill' }) ]),
    el('button', { class: 'btn ghost', type: 'button', text: 'Reset for new trip', onclick: resetTrip })
  ]);
  view.appendChild(progressRow);

  var grid = el('div', { class: 'cat-grid', id: 'checklist' });
  STATE.categories.forEach(function(cat){
    var catItems = STATE.items.filter(function(it){ return it.category === cat; });
    var visible = [], hidden = [];
    catItems.forEach(function(it){
      var r = computeItem(it);
      if (r.qty > 0) visible.push({ item: it, r: r }); else hidden.push(it);
    });

    var isCollapsed = !!collapsedPlan[cat];
    var card = el('article', { class: 'cat-card' + (isCollapsed ? ' collapsed' : '') });
    var titleEl = el('h2', {}, [
      el('span', { class: 'collapse-indicator', text: isCollapsed ? '▸' : '▾' }),
      document.createTextNode(cat)
    ]);
    attachCollapseToggle(titleEl, function(){ return !!collapsedPlan[cat]; }, function(){ toggleCollapse(collapsedPlan, 'collapsedPlan', cat, renderPlan); });
    card.appendChild(el('header', {}, [
      titleEl,
      el('span', { class: 'count mono', text: String(visible.length) })
    ]));

    var list = el('ul', { class: 'item-list' });
    var attachCatHandle = makeListDraggable(list, function(newOrder){
      reorderCategoryItems(cat, newOrder);
      persist();
      renderBaseList();
      renderPlan();
    });
    visible.forEach(function(v){
      list.appendChild(renderItemRow(v.item, v.r, attachCatHandle));
    });
    card.appendChild(list);

    if (hidden.length){
      var det = el('details', { class: 'more' });
      if (openMore[cat]) det.setAttribute('open', '');
      det.addEventListener('toggle', function(){ openMore[cat] = det.open; });
      det.appendChild(el('summary', { text: hidden.length + ' more not needed for this trip' }));
      var hlist = el('ul', { class: 'item-list' });
      hidden.forEach(function(it){
        hlist.appendChild(el('li', { class: 'item-row muted' }, [
          el('span', { class: 'item-name', text: it.name }),
          el('button', { class: 'add-btn', type: 'button', text: '+ Add', onclick: function(){ forceAdd(it.id); } })
        ]));
      });
      det.appendChild(hlist);
      card.appendChild(det);
    }

    grid.appendChild(card);
  });

  var extraCard = el('article', { class: 'cat-card' });
  extraCard.appendChild(el('header', {}, [
    el('h2', { text: 'Extra items for this trip' }),
    el('span', { class: 'count mono', text: String(extraItems.length) })
  ]));
  var extraList = el('ul', { class: 'item-list' });
  var attachExtraHandle = makeListDraggable(extraList, function(newOrder){
    reorderExtraItems(newOrder);
    persist();
    syncActivePlan();
    renderPlans();
    renderPlan();
  });
  extraItems.forEach(function(it){
    extraList.appendChild(renderExtraItemRow(it, attachExtraHandle));
  });
  extraCard.appendChild(extraList);

  var extraNameInput = el('input', { class: 'editor-input', type: 'text', placeholder: 'e.g. Dress for the wedding' });
  var addExtraBtn = el('button', { class: 'btn ghost', type: 'button', text: '+ Add', onclick: function(){
    var name = extraNameInput.value.trim();
    if (!name) return;
    addExtraItem(name);
  } });
  extraNameInput.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); addExtraBtn.click(); } });
  extraCard.appendChild(el('div', { class: 'extra-add-row' }, [ extraNameInput, addExtraBtn ]));

  grid.appendChild(extraCard);
  view.appendChild(grid);

  updateProgress();

  var daysInput = document.getElementById('days-input');
  daysInput.addEventListener('change', function(){ setDays(parseInt(daysInput.value, 10)); });
}

function renderItemRow(item, r, attachHandle){
  var row = el('li', { class: 'item-row' + (packed[item.id] ? ' packed' : ''), 'data-id': item.id });

  var cb = el('input', { type: 'checkbox' });
  cb.checked = !!packed[item.id];
  cb.addEventListener('change', function(){ togglePacked(item.id); });
  row.appendChild(el('label', { class: 'check' }, [ cb, el('span', {}) ]));

  var main = el('div', { class: 'item-main' }, [ el('span', { class: 'item-name', text: item.name }) ]);
  if (item.note) main.appendChild(el('span', { class: 'item-subnote', text: item.note }));
  row.appendChild(main);

  var qc = el('div', { class: 'qty-control' }, [
    el('button', { type: 'button', text: '−', onclick: function(){ adjustQty(item.id, -1); } }),
    el('span', { class: 'qty mono', text: String(r.qty) }),
    el('button', { type: 'button', text: '+', onclick: function(){ adjustQty(item.id, 1); } })
  ]);
  row.appendChild(qc);

  var handle = el('span', { class: 'drag-handle', title: 'Drag to reorder', text: '⠿' });
  row.appendChild(handle);
  if (attachHandle) attachHandle(handle, row);

  return row;
}

function renderExtraItemRow(item, attachHandle){
  var row = el('li', { class: 'item-row' + (packed[item.id] ? ' packed' : ''), 'data-id': item.id });

  var cb = el('input', { type: 'checkbox' });
  cb.checked = !!packed[item.id];
  cb.addEventListener('change', function(){ togglePacked(item.id); });
  row.appendChild(el('label', { class: 'check' }, [ cb, el('span', {}) ]));

  row.appendChild(el('div', {
    class: 'item-main tappable', onclick: function(){ editExtraItem(item.id); }
  }, [ el('span', { class: 'item-name', text: item.name }) ]));

  var qc = el('div', { class: 'qty-control' }, [
    el('button', { type: 'button', text: '−', title: item.qty === 1 ? 'Remove' : '', onclick: function(){ adjustExtraQty(item.id, -1); } }),
    el('span', { class: 'qty mono', text: String(item.qty) }),
    el('button', { type: 'button', text: '+', onclick: function(){ adjustExtraQty(item.id, 1); } })
  ]);
  row.appendChild(qc);

  var handle = el('span', { class: 'drag-handle', title: 'Drag to reorder', text: '⠿' });
  row.appendChild(handle);
  if (attachHandle) attachHandle(handle, row);

  return row;
}

// ---------- Rendering: Base List view ----------

function renderBaseList(){
  var view = document.getElementById('view-baselist');
  view.innerHTML = '';

  view.appendChild(el('div', { class: 'toolbar' }, [
    el('button', { class: 'btn ghost', type: 'button', text: 'Reset base list to defaults', onclick: resetToDefaults }),
    el('span', { class: 'status-msg', text: 'Changes save automatically on this device.' })
  ]));

  var destChips = STATE.destinations.map(function(d){
    return el('span', { class: 'chip chip-sm removable-chip' }, [
      el('span', { text: d.label }),
      el('button', {
        type: 'button', class: 'chip-remove', title: 'Remove destination',
        onclick: function(e){ e.stopPropagation(); deleteDestination(d.key); },
        text: '✕'
      })
    ]);
  });
  destChips.push(el('button', {
    type: 'button', class: 'chip chip-sm chip-add', text: '+ Add destination',
    onclick: function(){ addDestination(function(){ persist(); renderBaseList(); }); }
  }));
  view.appendChild(el('div', { class: 'edit-card tag-manage-card' }, [
    el('header', {}, [ el('h2', { text: 'Destinations' }) ]),
    el('div', { class: 'chip-group' }, destChips)
  ]));

  var tripTypeChips = STATE.tripTypes.map(function(t){
    return el('span', { class: 'chip chip-sm removable-chip' }, [
      el('span', { text: t.label }),
      el('button', {
        type: 'button', class: 'chip-remove', title: 'Remove trip type',
        onclick: function(e){ e.stopPropagation(); deleteTripType(t.key); },
        text: '✕'
      })
    ]);
  });
  tripTypeChips.push(el('button', {
    type: 'button', class: 'chip chip-sm chip-add', text: '+ Add trip type',
    onclick: function(){ addTripType(function(){ persist(); renderBaseList(); }); }
  }));
  view.appendChild(el('div', { class: 'edit-card tag-manage-card' }, [
    el('header', {}, [ el('h2', { text: 'Trip Types' }) ]),
    el('div', { class: 'chip-group' }, tripTypeChips)
  ]));

  STATE.categories.forEach(function(cat){
    var catItems = STATE.items.filter(function(it){ return it.category === cat; });
    var isCollapsed = !!collapsedBaseList[cat];
    var card = el('div', { class: 'edit-card' + (isCollapsed ? ' collapsed' : '') });
    var titleEl = el('h2', {}, [
      el('span', { class: 'collapse-indicator', text: isCollapsed ? '▸' : '▾' }),
      document.createTextNode(cat)
    ]);
    attachCollapseToggle(titleEl, function(){ return !!collapsedBaseList[cat]; }, function(){ toggleCollapse(collapsedBaseList, 'collapsedBaseList', cat, renderBaseList); });
    card.appendChild(el('header', {}, [ titleEl, el('span', { class: 'count mono', text: String(catItems.length) }) ]));

    var list = el('ul', { class: 'item-list edit-list' });
    catItems.forEach(function(item){
      list.appendChild(renderItemSummaryRow(item));
    });
    card.appendChild(list);

    card.appendChild(el('button', {
      class: 'btn ghost add-row-btn', type: 'button', text: '+ Add item',
      onclick: function(){
        var id = 'custom-' + Math.random().toString(36).slice(2, 9);
        var item = { id: id, category: cat, name: '', mode: 'fixed', qty: 1, tags: [] };
        STATE.items.push(item);
        persist();
        renderBaseList();
        openItemEditor(item, true);
      }
    }));

    view.appendChild(card);
  });
}

// Swiping a base list item reveals a full-width red "Delete" backing behind
// it (attachSwipeToDelete puts contentEl on top, swipe-delete-action fills
// the whole row underneath). There's no partial "reveal a button" state —
// falling short of FULL_SWIPE_RATIO just snaps back closed, and crossing it
// deletes directly (still behind the usual confirmation dialog).
function attachSwipeToDelete(rowEl, contentEl, onTap, onFullSwipe){
  var FULL_SWIPE_RATIO = 0.6;
  var startX = 0, startY = 0, dx = 0, dragging = false, decided = false, isHorizontal = false;

  function setX(x, animate){
    contentEl.style.transition = animate ? 'transform .18s ease' : 'none';
    contentEl.style.transform = 'translateX(' + x + 'px)';
  }
  function close(animate){
    setX(0, animate !== false);
  }

  rowEl.addEventListener('pointerdown', function(e){
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    startX = e.clientX; startY = e.clientY; dx = 0; dragging = true; decided = false; isHorizontal = false;
  });
  rowEl.addEventListener('pointermove', function(e){
    if (!dragging) return;
    var moveX = e.clientX - startX, moveY = e.clientY - startY;
    if (!decided){
      if (Math.abs(moveX) < 8 && Math.abs(moveY) < 8) return;
      decided = true;
      isHorizontal = Math.abs(moveX) > Math.abs(moveY);
      if (isHorizontal){
        try { rowEl.setPointerCapture(e.pointerId); } catch (err){}
      }
    }
    if (!isHorizontal) return;
    e.preventDefault();
    dx = moveX;
    var rowWidth = rowEl.getBoundingClientRect().width;
    setX(Math.max(0, Math.min(rowWidth, dx)), false);
  });
  function endDrag(){
    if (!dragging) return;
    dragging = false;
    if (!isHorizontal) return;
    var rowWidth = rowEl.getBoundingClientRect().width;
    var finalX = Math.max(0, Math.min(rowWidth, dx));
    close(true);
    if (finalX >= rowWidth * FULL_SWIPE_RATIO) onFullSwipe();
  }
  rowEl.addEventListener('pointerup', endDrag);
  rowEl.addEventListener('pointercancel', endDrag);

  contentEl.addEventListener('click', onTap);
}

function renderItemSummaryRow(item){
  if (!item.tags) item.tags = [];
  var modeMeta = item.mode === 'fixed' ? ('Fixed · ' + item.qty)
    : item.mode === 'perWeek' ? ('Per week · ' + item.rate + '/week')
    : ('Per day · ' + item.rate + '/day');
  var metaParts = [ modeMeta ];
  if (item.tags.length){
    metaParts.push(item.tags.map(tagLabel).join(', '));
  }

  var content = el('div', { class: 'item-row-content' }, [
    el('div', { class: 'item-main' }, [
      el('span', { class: 'item-name', text: item.name }),
      el('span', { class: 'item-summary-meta', text: metaParts.join(' · ') })
    ]),
    el('span', { class: 'summary-arrow', text: '›' })
  ]);

  var deleteAction = el('div', { class: 'swipe-delete-action' }, [
    el('span', { class: 'swipe-delete-label', text: 'Delete' })
  ]);

  var row = el('li', { class: 'item-row edit-summary-row swipeable' }, [ deleteAction, content ]);
  attachSwipeToDelete(row, content, function(){ openItemEditor(item); }, function(){ deleteBaseListItem(item); });
  return row;
}

function openItemEditor(item, focusName){
  var dialog = document.getElementById('item-dialog');
  dialog.innerHTML = '';
  if (!item.tags) item.tags = [];

  var header = el('div', { class: 'dialog-header' }, [
    el('h2', { text: 'Edit item' }),
    el('button', { class: 'icon-btn', type: 'button', text: '✕', title: 'Close', onclick: function(){ dialog.close(); renderBaseList(); } })
  ]);
  dialog.appendChild(header);

  var body = el('div', { class: 'item-editor' });

  var nameInput = el('input', { type: 'text', class: 'editor-input', value: item.name, placeholder: 'e.g. Toothbrush' });
  nameInput.addEventListener('input', function(){ item.name = nameInput.value; persist(); });
  body.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Name' }), nameInput ]));

  var catSelect = el('select', { class: 'select-field' });
  STATE.categories.forEach(function(c){
    var o = el('option', { value: c, text: c });
    if (item.category === c) o.setAttribute('selected', '');
    catSelect.appendChild(o);
  });
  catSelect.addEventListener('change', function(){ item.category = catSelect.value; persist(); });
  body.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Category' }), catSelect ]));

  function buildTagField(fieldLabel, list){
    var group = el('div', { class: 'chip-group' });
    list.forEach(function(t){
      var on = item.tags.indexOf(t.key) !== -1;
      var chip = el('button', {
        type: 'button', class: 'chip chip-sm' + (on ? ' selected' : ''), text: t.label,
        onclick: function(){
          var idx = item.tags.indexOf(t.key);
          if (idx === -1) item.tags.push(t.key); else item.tags.splice(idx, 1);
          chip.classList.toggle('selected');
          persist();
        }
      });
      group.appendChild(chip);
    });
    var labelRow = el('div', { class: 'field-label-row' }, [
      el('label', { text: fieldLabel }),
      el('button', {
        type: 'button', class: 'link-btn', text: 'Select all',
        onclick: function(){
          list.forEach(function(t){ if (item.tags.indexOf(t.key) === -1) item.tags.push(t.key); });
          persist();
          openItemEditor(item);
        }
      })
    ]);
    return el('div', { class: 'field' }, [ labelRow, group ]);
  }

  body.appendChild(buildTagField('Destination', STATE.destinations));
  body.appendChild(buildTagField('Trip type', STATE.tripTypes));

  var MODE_LABELS = { fixed: 'Fixed', perDay: 'Per day', perWeek: 'Per week' };
  var modeSelect = el('select', { class: 'select-field' });
  ['fixed', 'perDay', 'perWeek'].forEach(function(m){
    var opt = el('option', { value: m, text: MODE_LABELS[m] });
    if (item.mode === m) opt.setAttribute('selected', '');
    modeSelect.appendChild(opt);
  });
  modeSelect.addEventListener('change', function(){
    if (modeSelect.value === 'fixed'){ item.mode = 'fixed'; item.qty = item.qty || 1; delete item.rate; }
    else { item.mode = modeSelect.value; item.rate = item.rate || 0; delete item.qty; }
    persist();
    openItemEditor(item);
  });
  body.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Mode' }), modeSelect ]));

  var isRateMode = item.mode === 'perDay' || item.mode === 'perWeek';
  var qtyInput = el('input', { class: 'editor-input', type: 'number', step: isRateMode ? '0.1' : '1', min: '0',
    value: isRateMode ? item.rate : item.qty });
  qtyInput.addEventListener('input', function(){
    var v = parseFloat(qtyInput.value) || 0;
    if (isRateMode) item.rate = v; else item.qty = v;
    persist();
  });
  var qtyLabel = item.mode === 'perDay' ? 'Rate per day' : item.mode === 'perWeek' ? 'Rate per week' : 'Quantity';
  body.appendChild(el('div', { class: 'field' }, [ el('label', { text: qtyLabel }), qtyInput ]));

  var noteInput = el('input', { class: 'editor-input', type: 'text', value: item.note || '', placeholder: 'Optional' });
  noteInput.addEventListener('input', function(){ item.note = noteInput.value || undefined; persist(); });
  body.appendChild(el('div', { class: 'field' }, [ el('label', { text: 'Notes' }), noteInput ]));

  dialog.appendChild(body);

  var footer = el('div', { class: 'dialog-footer' }, [
    el('button', {
      class: 'btn ghost', type: 'button', text: 'Delete item',
      onclick: function(){ dialog.close(); deleteBaseListItem(item); }
    }),
    el('button', { class: 'btn primary', type: 'button', text: 'Done', onclick: function(){ dialog.close(); renderBaseList(); } })
  ]);
  dialog.appendChild(footer);

  dialog.showModal();
  if (focusName){
    nameInput.focus();
    nameInput.select();
  }
}

// ---------- Rendering: Plans view ----------

var viewingPastTrips = false;

function renderPlans(){
  var view = document.getElementById('view-plans');
  view.innerHTML = '';

  view.appendChild(el('div', { class: 'toolbar' }, [
    el('button', { class: 'btn', type: 'button', text: '+ New trip', onclick: newPlan }),
    el('button', {
      class: 'btn ghost', type: 'button',
      text: viewingPastTrips ? '◂ Upcoming trips' : 'Past trips',
      onclick: function(){ viewingPastTrips = !viewingPastTrips; renderPlans(); }
    })
  ]));

  var relevantPlans = STATE.savedPlans.filter(function(plan){
    return isPlanPast(plan) === viewingPastTrips;
  });

  if (!relevantPlans.length){
    view.appendChild(el('div', {
      class: 'empty-hint',
      text: viewingPastTrips ? 'No past trips yet.' : 'No saved trips yet. Set up a trip on Trips, then tap "Save trip…".'
    }));
    return;
  }

  relevantPlans.slice().sort(function(a, b){
    var ad = a.startDate || '', bd = b.startDate || '';
    if (viewingPastTrips){
      if (ad && bd) return ad > bd ? -1 : ad < bd ? 1 : (b.updatedAt - a.updatedAt);
      if (ad !== bd) return ad ? -1 : 1;
      return b.updatedAt - a.updatedAt;
    }
    if (ad && bd) return ad < bd ? -1 : ad > bd ? 1 : (b.updatedAt - a.updatedAt);
    if (ad !== bd) return ad ? -1 : 1;
    return b.updatedAt - a.updatedAt;
  }).forEach(function(plan){
    var isActive = STATE.activePlanId === plan.id;
    var packedCount = Object.keys(plan.packed).filter(function(k){ return plan.packed[k]; }).length;
    var meta = plan.days + ' day' + (plan.days === 1 ? '' : 's');
    if (plan.startDate) meta = formatTripDate(plan.startDate) + ' · ' + meta;
    var planTags = (plan.destinations || []).concat(plan.tripTypes);
    if (planTags.length) meta += ' · ' + planTags.map(tagLabel).join(', ');

    var card = el('div', {
      class: 'plan-card' + (isActive ? ' active' : ''), onclick: function(){ loadPlan(plan.id); }
    }, [
      el('div', { class: 'plan-card-main' }, [
        el('div', { class: 'plan-card-name', text: plan.name }),
        el('div', { class: 'item-summary-meta', text: meta })
      ]),
      el('div', { class: 'plan-card-actions' }, [
        isActive ? el('span', { class: 'plan-card-loaded', text: 'Loaded' }) : null,
        el('button', { class: 'icon-btn', type: 'button', text: '✎', title: 'Rename', onclick: function(e){ e.stopPropagation(); renamePlan(plan.id); } }),
        el('button', { class: 'icon-btn', type: 'button', text: '✕', title: 'Delete', onclick: function(e){ e.stopPropagation(); deletePlan(plan.id); } })
      ])
    ]);
    view.appendChild(card);
  });
}

// ---------- Tabs ----------

var TAB_KEY = 'zipit-tab';

function switchTab(tab){
  document.querySelectorAll('.tab').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
  document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.id === 'view-' + tab); });
  try { sessionStorage.setItem(TAB_KEY, tab); } catch (e){}
}

// ---------- Back-gesture guard (Android) ----------
// A page with no browser-history entries makes Android's back button/edge-swipe
// close the app outright instead of doing anything in-page. Keeping one extra
// history entry armed means that gesture always lands on us as a popstate
// event instead — closing an open dialog first, or returning to the Trips tab.

var BACK_DEFAULT_TAB = 'plan';

function armBackGuard(){
  try { history.pushState({ zipitGuard: true }, ''); } catch (e){}
}

function closeOpenDialogs(){
  var open = document.querySelectorAll('dialog[open]');
  if (!open.length) return false;
  open.forEach(function(d){ d.close(); });
  return true;
}

window.addEventListener('popstate', function(){
  if (!closeOpenDialogs()) switchTab(BACK_DEFAULT_TAB);
  armBackGuard();
});

// ---------- Boot ----------

function boot(){
  var root = document.getElementById('root');
  root.innerHTML =
    '<header class="topbar">' +
      '<div class="brand"><img class="brand-mark" src="logo-mark.png?v=1" alt="Zip It!" /><div><h1>Zip It!</h1><p class="eyebrow">packing, calculated</p></div></div>' +
      '<nav class="tabs" role="tablist">' +
        '<button class="tab active" data-tab="plan">Trips</button>' +
        '<button class="tab" data-tab="plans">Saved Trips</button>' +
        '<button class="tab" data-tab="baselist">Base List</button>' +
      '</nav>' +
      '<div class="topbar-actions">' +
        '<div class="sync-status" id="sync-status"></div>' +
        '<button id="settings-btn" class="icon-btn" type="button" title="Settings">⚙️</button>' +
      '</div>' +
    '</header>' +
    (IS_DEMO ?
      '<div class="demo-banner">' +
        '<span>🎮 <strong>Demo mode</strong> — play freely! Nothing here is connected to the real app.</span>' +
        '<button id="demo-reset-btn" class="btn ghost" type="button">Reset demo</button>' +
      '</div>' : '') +
    '<main>' +
      '<section id="view-plan" class="view active"></section>' +
      '<section id="view-plans" class="view"></section>' +
      '<section id="view-baselist" class="view"></section>' +
    '</main>' +
    '<dialog id="item-dialog" class="item-dialog"></dialog>' +
    '<dialog id="prompt-dialog" class="item-dialog prompt-dialog"></dialog>' +
    '<dialog id="celebrate-dialog" class="celebrate-dialog"></dialog>' +
    '<dialog id="weather-dialog" class="item-dialog weather-dialog"></dialog>' +
    '<dialog id="settings-dialog" class="item-dialog"></dialog>';

  document.querySelectorAll('.tab').forEach(function(b){
    b.addEventListener('click', function(){ switchTab(b.getAttribute('data-tab')); });
  });

  if (IS_DEMO) document.getElementById('demo-reset-btn').addEventListener('click', resetDemo);

  document.getElementById('item-dialog').addEventListener('close', function(){ renderBaseList(); });
  document.getElementById('settings-btn').addEventListener('click', openSettings);

  // Pull-to-refresh reloads the page, which would otherwise dump you back on
  // Trips. sessionStorage (not localStorage) survives a reload but not closing
  // the app, so a fresh launch still starts on Trips. Read before the
  // next-trip auto-load below (which switches to Trips and would overwrite
  // it), applied after.
  var savedTab = null;
  try { savedTab = sessionStorage.getItem(TAB_KEY); } catch (e){}

  var nextPlan = pickNextUpcomingPlan();
  if (nextPlan && nextPlan.id !== STATE.activePlanId) loadPlan(nextPlan.id);

  if (savedTab && document.getElementById('view-' + savedTab)) switchTab(savedTab);

  renderPlan();
  renderBaseList();
  renderPlans();
  renderSyncStatus();
  initCloud();
  armBackGuard();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();
