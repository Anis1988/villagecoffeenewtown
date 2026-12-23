(() => {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const IS_SCREENSHOT = params.get('screenshot') === '1';
  const FORCED_P = params.has('p') ? Math.max(0, Math.min(1, parseFloat(params.get('p')) || 0)) : null;
  const REDUCED_MOTION =
    params.get('reducedMotion') === '1' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COARSE_POINTER = window.matchMedia('(pointer: coarse)').matches;

  if (IS_SCREENSHOT) {
    document.body.classList.add('screenshot-mode');
  }

  /* ----------------------------------------------------------------
     1. SHOP DATA (Verified Newtown, OH hours, offerings & reviews)
     ---------------------------------------------------------------- */
  const SHOP_HOURS = [
    { day: 'Sunday', open: 7.5, close: 15, label: '7:30 AM to 3:00 PM' },
    { day: 'Monday', open: null, close: null, label: 'Closed' },
    { day: 'Tuesday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
    { day: 'Wednesday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
    { day: 'Thursday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
    { day: 'Friday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
    { day: 'Saturday', open: 7, close: 15, label: '7:00 AM to 3:00 PM' }
  ];

  const MENU_DATA = [
    {
      cat: 'Hot coffee & espresso',
      name: 'Fresh Brewed House Coffee',
      summary: 'Full-flavored drip coffee brewed fresh every morning, available in cup sizes up to 20 oz.',
      meta: 'Popular',
      note: 'Praised by regulars for rich, full flavor and fair local pricing (20 oz around $3.50).',
      pairing: 'Homemade Blueberry Muffin or Sausage, Egg & Cheese English Muffin.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Hot coffee & espresso',
      name: 'Toffee Nut & Vanilla Lattes',
      summary: 'Smooth handcrafted espresso lattes balanced with warm toffee nut or classic vanilla.',
      meta: 'Popular · Dairy-free option',
      note: 'Served hot or iced with dairy or plant-based milk alternatives on request.',
      pairing: 'Moist homemade blueberry muffin.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Hot coffee & espresso',
      name: 'Mocha Latte',
      summary: 'Rich espresso melted with chocolate and velvety steamed milk.',
      meta: 'Popular · Dairy-free option',
      note: 'A standout among Newtown locals who like balanced chocolate richness without syrupy sweetness.',
      pairing: 'Bacon, Egg & Cheese Croissant.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Hot coffee & espresso',
      name: 'Turtle Sundae & Banana Bread Specialties',
      summary: 'Rotating bakery-inspired and dessert-style signature coffee drinks crafted to order.',
      meta: 'House specialty',
      note: 'Check the front chalkboard or our Facebook page for the current seasonal rotation.',
      pairing: 'Egg White, Tomato & Mozzarella English Muffin.',
      dairyFree: true,
      gf: false
    },
    {
      cat: 'Hot coffee & espresso',
      name: 'Spiced Chai Latte & Loose-Leaf Tea',
      summary: 'Aromatic chai latte (regular or dirty with espresso) alongside a curated hot tea selection.',
      meta: 'Dairy-free & GF option',
      note: 'Customizable with plant-based milks and available hot or iced.',
      pairing: 'Cheese Croissant.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Hot coffee & espresso',
      name: 'Classic Espresso Bar',
      summary: 'Hand-pulled espresso, Americanos, cappuccinos, and cortados crafted fresh at the bar.',
      meta: 'Dairy-free & GF',
      note: 'Made quickly even during busy Main Street morning rushes.',
      pairing: 'Toasted Breakfast Bagel.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Cold craft & Lotus',
      name: 'Lotus Plant Energy Refreshers',
      summary: 'Bright, plant-based Lotus Energy drinks blended with real fruit puree over ice.',
      meta: 'Popular · Dairy-free & GF',
      note: 'A warm-weather favorite featured on our storefront banner with rotating fruit blends.',
      pairing: 'Croissant BLT or Chicken Salad Sandwich.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Cold craft & Lotus',
      name: 'Iced Lattes & Cold Brew',
      summary: 'Crisp iced coffee, cold brew, and seasonal flavored cold creations tailored to your taste.',
      meta: 'Dairy-free & GF option',
      note: 'Choose your preferred sweetness and dairy or plant-based milk right at the counter.',
      pairing: 'Homemade Breakfast Burrito.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Cold craft & Lotus',
      name: 'Nourishing Fruit Smoothies',
      summary: 'Freshly blended fruit smoothies crafted to order for a refreshing caffeine-free boost.',
      meta: 'Caffeine-free · GF',
      note: 'Family-friendly choice for kids, afternoon stops, and sunny patio visits.',
      pairing: 'Ham & Cheese Sandwich.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Cold craft & Lotus',
      name: 'Iced Chai & Iced Teas',
      summary: 'Chilled spiced chai lattes and crisp brewed iced teas over crystal ice.',
      meta: 'Dairy-free & GF',
      note: 'Refreshing afternoon companion while working on free Wi-Fi or relaxing on the patio.',
      pairing: 'Daily counter pastry.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Breakfast & lunch',
      name: 'Homemade Breakfast Burritos',
      summary: 'Warm, hearty breakfast burritos made fresh and served all day.',
      meta: 'Most mentioned favorite',
      note: 'One of the most praised menu staples across Newtown customer reviews, brought hot to your table.',
      pairing: 'Fresh Brewed House Coffee or Iced Latte.',
      dairyFree: false,
      gf: false
    },
    {
      cat: 'Breakfast & lunch',
      name: 'Egg White, Tomato & Mozzarella English Muffin',
      summary: 'Savory egg whites with ripe tomato and melted mozzarella on a piping-hot English muffin.',
      meta: 'Popular',
      note: 'Praised by visitors for arriving piping hot with bright, balanced flavor.',
      pairing: 'Turtle Sundae Coffee or Vanilla Latte.',
      dairyFree: false,
      gf: false
    },
    {
      cat: 'Breakfast & lunch',
      name: 'Sausage or Bacon, Egg & Cheese Sandwiches',
      summary: 'Classic hot breakfast sandwiches built on toasted English muffins, buttery croissants, or bagels.',
      meta: 'Served all day',
      note: 'Made fresh to order for dine-in or quick takeaway on your commute.',
      pairing: 'Mocha Latte or House Coffee.',
      dairyFree: false,
      gf: false
    },
    {
      cat: 'Breakfast & lunch',
      name: 'Croissant BLT',
      summary: 'Crisp bacon, lettuce, and tomato stacked on a flaky croissant for an easy midday lunch.',
      meta: 'Lunch favorite',
      note: 'Served alongside our all-day menu at welcoming neighborhood prices.',
      pairing: 'Lotus Plant Energy Refresher.',
      dairyFree: false,
      gf: false
    },
    {
      cat: 'Breakfast & lunch',
      name: 'Homemade Chicken Salad & Ham & Cheese',
      summary: 'Fresh lunch sandwiches made in-house for relaxed midday catch-ups on Main Street.',
      meta: 'Lunch staple',
      note: 'Ask at the counter about bread choices and gluten-free friendly adaptations.',
      pairing: 'Iced Tea or Fruit Smoothie.',
      dairyFree: false,
      gf: true
    },
    {
      cat: 'Bakery & local market',
      name: 'Homemade Blueberry Muffins',
      summary: 'Moist, tender bakery-style blueberry muffins baked fresh and stocked in the front case.',
      meta: 'Popular',
      note: 'A top repeat order alongside morning lattes and drip coffee.',
      pairing: 'Toffee Nut Latte.',
      dairyFree: false,
      gf: false
    },
    {
      cat: 'Bakery & local market',
      name: 'Cheese Croissants & Daily Baked Goods',
      summary: 'Flaky cheese croissants and rotating homemade pastries displayed daily at the counter.',
      meta: 'Rotates daily',
      note: 'Follow our Facebook page to catch fresh bakery drops before they sell out.',
      pairing: 'Spiced Chai Latte.',
      dairyFree: false,
      gf: false
    },
    {
      cat: 'Bakery & local market',
      name: 'Celiac & Gluten-Free Friendly Options',
      summary: 'Dedicated attention to gluten-free and celiac needs across drinks and select kitchen items.',
      meta: 'Gluten-free friendly',
      note: 'Weekly regulars with celiac sensitivities highlight our staff for careful, attentive service.',
      pairing: 'Any espresso drink, Lotus Refresher, or smoothie.',
      dairyFree: true,
      gf: true
    },
    {
      cat: 'Bakery & local market',
      name: 'Always Canning Jellies, Bagged Coffee & Local Honey',
      summary: 'Take-home local goods including Always Canning handmade fresh jellies, bagged coffee, honey, and gifts.',
      meta: 'Local Newtown makers',
      note: 'Browse our market shelves right inside Suite H while waiting for your drink.',
      pairing: 'A thoughtful gift to bring home from Newtown.',
      dairyFree: true,
      gf: true
    }
  ];

  const REVIEWS = [
    {
      quote: '"The food and coffee has always been amazing, especially for my celiac wife. They were so kind and on top of it. We come here every week and stuff like this is exactly why."',
      attr: '5 out of 5 on Google, weekly Newtown regular'
    },
    {
      quote: '"Toffee Nut latte was perfect and the blueberry muffin was delicious, moist, and tasty. I will be back for sure next time I am on the Eastside."',
      attr: '5 out of 5 on Google, first-time Eastside visitor'
    },
    {
      quote: '"Great atmosphere with fun coffee decor, great coffee, and delicious sandwiches. The egg white, tomato, and mozzarella English muffin came out piping hot, and the Turtle Sundae coffee was just as yummy."',
      attr: '5 out of 5 on Google, local guide'
    },
    {
      quote: '"What a nice cozy place. The ladies working the counter were sweet and accommodating. I like full-flavor hot coffee, not light brown water, and $3.50 for a 20 oz has my business."',
      attr: '5 out of 5 on Google, morning coffee regular'
    }
  ];

  /* ----------------------------------------------------------------
     2. PARALLAX STAGE ENGINE (Pure Reversible Function of p)
     Timeline:
       Scene 1 (Cover)       : 0.00 -> 0.14 rest | 0.14 -> 0.22 Zoom through foliage
       Scene 2 (Espresso Bar): 0.22 -> 0.36 rest | 0.36 -> 0.44 Solid beam clip wipe
       Scene 3 (Kitchen)     : 0.44 -> 0.58 rest | 0.58 -> 0.66 Vertical upward crane tilt
       Scene 4 (Family/Local): 0.66 -> 0.78 rest | 0.78 -> 0.86 Symmetrical café doors
       Scene 5 (Finale)      : 0.86 -> 1.00 rest
     ---------------------------------------------------------------- */
  const el = {
    loader: document.getElementById('stage-loader'),
    header: document.getElementById('cornerHeader'),
    s1: document.getElementById('scene-1'),
    s1Scene: document.getElementById('s1-scene'),
    s1Title: document.getElementById('s1-title'),
    s1Mid: document.getElementById('s1-mid'),
    s1Near: document.getElementById('s1-near'),
    s2: document.getElementById('scene-2'),
    s2Scene: document.getElementById('s2-scene'),
    s2Mid: document.getElementById('s2-mid'),
    s2Near: document.getElementById('s2-near'),
    s2Copy: document.getElementById('s2-copy'),
    s3: document.getElementById('scene-3'),
    s3Scene: document.getElementById('s3-scene'),
    s3Mid: document.getElementById('s3-mid'),
    s3Near: document.getElementById('s3-near'),
    s3Copy: document.getElementById('s3-copy'),
    s4: document.getElementById('scene-4'),
    s4Scene: document.getElementById('s4-scene'),
    s4Mid: document.getElementById('s4-mid'),
    s4Near: document.getElementById('s4-near'),
    s4Copy: document.getElementById('s4-copy'),
    s5: document.getElementById('scene-5'),
    s5Scene: document.getElementById('s5-scene'),
    s5Mid: document.getElementById('s5-mid'),
    s5Near: document.getElementById('s5-near'),
    s5Copy: document.getElementById('s5-copy'),
    beam: document.getElementById('t23-beam'),
    doors: document.getElementById('t45-doors'),
    doorLeft: document.getElementById('door-left'),
    doorRight: document.getElementById('door-right')
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const seg = (p, a, b) => clamp01((p - a) / (b - a));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function setVisible(node, visible) {
    node.style.visibility = visible ? 'visible' : 'hidden';
    node.style.pointerEvents = visible ? 'auto' : 'none';
    if (!visible) {
      node.style.willChange = 'auto';
      node.style.filter = 'none';
    }
  }

  let pointerX = 0;
  let pointerY = 0;
  let smoothPX = 0;
  let smoothPY = 0;
  let targetP = FORCED_P !== null ? FORCED_P : 0;
  let currentP = targetP;

  if (!COARSE_POINTER && !REDUCED_MOTION && !IS_SCREENSHOT) {
    window.addEventListener('pointermove', (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  function renderAt(p, px, py) {
    const mx = REDUCED_MOTION ? 0 : px;
    const my = REDUCED_MOTION ? 0 : py;

    // 0. Minimal corner header: hidden & inert at p = 0, visible once scrolled
    const showHeader = p >= 0.035;
    el.header.classList.toggle('visible', showHeader);
    if (showHeader) {
      el.header.removeAttribute('inert');
    } else {
      el.header.setAttribute('inert', '');
    }

    // ---------------- SCENE 1: Opening Cover ----------------
    const s1Active = p <= 0.22;
    setVisible(el.s1, s1Active);
    if (s1Active) {
      const rest = seg(p, 0.0, 0.14);
      const t12 = easeInOut(seg(p, 0.14, 0.22));
      const sceneScale = 1.0 + rest * 0.04 + t12 * 0.16;
      const midTx = rest * 3.5 + t12 * 38;
      const midTy = rest * 2.5 + t12 * 34;
      const nearScale = 1.0 + rest * 0.09 + t12 * 0.95;

      el.s1.style.opacity = String(1 - clamp01((t12 - 0.55) / 0.45));
      el.s1Scene.style.transform = `translate3d(${(-mx * 8).toFixed(2)}px, ${(-my * 6 - rest * 1.4).toFixed(2)}px, 0) scale(${sceneScale.toFixed(4)})`;
      el.s1Title.style.transform = `translate3d(${(-mx * 16).toFixed(2)}px, ${(-my * 10 - rest * 6 - t12 * 22).toFixed(2)}%, 0) scale(${(1 + t12 * 0.12).toFixed(4)})`;
      el.s1Title.style.opacity = String(clamp01(1 - seg(p, 0.06, 0.17)));
      el.s1Mid.style.transform = `translate3d(${(midTx + mx * 18).toFixed(2)}%, ${(midTy + my * 12).toFixed(2)}%, 0) scale(${(1 + rest * 0.05 + t12 * 0.22).toFixed(4)})`;
      el.s1Near.style.transform = `translate3d(${(mx * 28).toFixed(2)}px, ${(my * 16 - t12 * 18).toFixed(2)}%, 0) scale(${nearScale.toFixed(4)})`;

      // Selective optical defocus on near foliage as camera pushes past into Scene 2
      const blurPx = REDUCED_MOTION ? 0 : t12 * 10;
      el.s1Near.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
    }

    // ---------------- SCENE 2: Espresso Bar ----------------
    // Strict boundary: active strictly once t12 begins (0.14) and culled right after beam clears (0.44)
    const s2Active = p >= 0.14 && p <= 0.44;
    setVisible(el.s2, s2Active);
    if (s2Active) {
      const enter = easeOut(seg(p, 0.14, 0.22));
      const drift = seg(p, 0.22, 0.36);
      const t23 = easeInOut(seg(p, 0.36, 0.44));

      el.s2.style.opacity = String(enter);
      el.s2.style.clipPath = 'none';
      el.s2Scene.style.transform = `translate3d(${(-drift * 2.4 - t23 * 5 - mx * 8).toFixed(2)}%, ${(-my * 6).toFixed(2)}px, 0) scale(${(1.06 - enter * 0.04 + drift * 0.03).toFixed(4)})`;
      el.s2Mid.style.transform = `translate3d(${((1 - enter) * 18 - drift * 4 - t23 * 12 + mx * 16).toFixed(2)}%, ${((1 - enter) * 14 + my * 10).toFixed(2)}%, 0)`;
      el.s2Near.style.transform = `translate3d(${(-drift * 8 - t23 * 24 + mx * 26).toFixed(2)}%, ${(-(1 - enter) * 16 + my * 12).toFixed(2)}%, 0)`;

      const copyIn = easeOut(seg(p, 0.18, 0.24));
      const copyOut = 1 - seg(p, 0.35, 0.39);
      el.s2Copy.style.opacity = String(Math.min(copyIn, copyOut));
      el.s2Copy.style.transform = `translate3d(${(-t23 * 40).toFixed(1)}px, ${((1 - copyIn) * 24).toFixed(1)}px, 0)`;
    }

    // ---------------- TRANSITION 2 -> 3: Solid Walnut Beam Wipe ----------------
    // Scene 3 stays at opacity 1 and is clipped strictly behind the opaque beam spine (zero flash!)
    const beamActive = p >= 0.36 && p <= 0.44;
    setVisible(el.beam, beamActive);
    const t23Raw = seg(p, 0.36, 0.44);
    const t23Ease = easeInOut(t23Raw);
    if (beamActive) {
      // Beam moves strictly right-to-left from +100vw to -26vw
      const beamLeftVw = 100 - t23Ease * 126;
      el.beam.style.transform = `translate3d(${beamLeftVw.toFixed(2)}vw, 0, 0)`;
    }

    // ---------------- SCENE 3: All-Day Kitchen & Lotus ----------------
    // Strictly inactive until p >= 0.36 so it never flashes unclipped before wipe
    const s3Active = p >= 0.36 && p <= 0.66;
    setVisible(el.s3, s3Active);
    if (s3Active) {
      const drift = seg(p, 0.44, 0.58);
      const t34 = easeInOut(seg(p, 0.58, 0.66));

      // Clip-path left inset tracks exact center spine of the beam during [0.36..0.44]
      if (p < 0.44) {
        const clipLeftPct = Math.max(0, Math.min(100, 112 - t23Ease * 126));
        el.s3.style.clipPath = `inset(0 0 0 ${clipLeftPct.toFixed(2)}%)`;
      } else {
        el.s3.style.clipPath = 'none';
      }

      // Vertical continuous crane tilt off top edge during [0.58..0.66]
      el.s3.style.transform = t34 > 0 ? `translate3d(0, ${(-t34 * 100).toFixed(2)}%, 0)` : 'none';
      el.s3Scene.style.transform = `translate3d(${(-mx * 8).toFixed(2)}px, ${(-drift * 2.5 - my * 6).toFixed(2)}%, 0) scale(${(1.02 + drift * 0.03).toFixed(4)})`;
      el.s3Mid.style.transform = `translate3d(${(-drift * 3 + mx * 16).toFixed(2)}%, ${(-drift * 5 + my * 10).toFixed(2)}%, 0)`;
      el.s3Near.style.transform = `translate3d(${(-drift * 7 + mx * 24).toFixed(2)}%, ${(-drift * 10 + my * 14).toFixed(2)}%, 0)`;

      const copyIn = easeOut(seg(p, 0.41, 0.46));
      const copyOut = 1 - seg(p, 0.57, 0.61);
      el.s3Copy.style.opacity = String(Math.min(copyIn, copyOut));
      el.s3Copy.style.transform = `translate3d(0, ${((1 - copyIn) * 24).toFixed(1)}px, 0)`;
    } else {
      el.s3.style.transform = 'none';
      el.s3.style.clipPath = 'none';
    }

    // ---------------- SCENE 4: Family Roots & Local Makers ----------------
    // Enters from bottom during upward crane tilt [0.58..0.66], swaps behind closed doors at p = 0.82
    const s4Active = p >= 0.58 && p <= 0.822;
    setVisible(el.s4, s4Active);
    if (s4Active) {
      const enterTilt = easeInOut(seg(p, 0.58, 0.66));
      const drift = seg(p, 0.66, 0.78);

      el.s4.style.transform = enterTilt < 1 ? `translate3d(0, ${((1 - enterTilt) * 100).toFixed(2)}%, 0)` : 'none';
      el.s4Scene.style.transform = `translate3d(${(-drift * 2 - mx * 8).toFixed(2)}%, ${(-my * 6).toFixed(2)}px, 0) scale(${(1.02 + drift * 0.035).toFixed(4)})`;
      el.s4Mid.style.transform = `translate3d(${(drift * 3.5 + mx * 16).toFixed(2)}%, ${((1 - enterTilt) * 10 - drift * 2 + my * 10).toFixed(2)}%, 0)`;
      el.s4Near.style.transform = `translate3d(${(-drift * 6 + mx * 26).toFixed(2)}%, ${(my * 14).toFixed(2)}px, 0)`;

      const copyIn = easeOut(seg(p, 0.63, 0.68));
      const copyOut = 1 - seg(p, 0.77, 0.805);
      el.s4Copy.style.opacity = String(Math.min(copyIn, copyOut));
      el.s4Copy.style.transform = `translate3d(0, ${((1 - copyIn) * 22).toFixed(1)}px, 0)`;
    } else {
      el.s4.style.transform = 'none';
    }

    // ---------------- TRANSITION 4 -> 5: Symmetrical Parting Café Doors ----------------
    // Closes completely to center seam [0.78..0.82], swaps Scene 4->5 at 0.82, opens offscreen [0.82..0.86]
    const doorsActive = p >= 0.78 && p <= 0.86;
    setVisible(el.doors, doorsActive);
    if (doorsActive) {
      let openFrac = 1;
      if (p <= 0.82) {
        openFrac = 1 - easeInOut(seg(p, 0.78, 0.82));
      } else {
        openFrac = easeInOut(seg(p, 0.82, 0.86));
      }
      const shiftPct = openFrac * 104;
      el.doorLeft.style.transform = `translate3d(${(-shiftPct).toFixed(2)}%, 0, 0)`;
      el.doorRight.style.transform = `translate3d(${shiftPct.toFixed(2)}%, 0, 0)`;
    }

    // ---------------- SCENE 5: Twilight Patio Finale ----------------
    // Strictly visible only once doors are fully shut at p >= 0.82
    const s5Active = p >= 0.82;
    setVisible(el.s5, s5Active);
    if (s5Active) {
      const reveal = easeOut(seg(p, 0.82, 0.88));
      const settle = seg(p, 0.86, 1.0);

      el.s5Scene.style.transform = `translate3d(${(-mx * 7).toFixed(2)}px, ${(-my * 5).toFixed(2)}px, 0) scale(${(1.06 - reveal * 0.04 + settle * 0.025).toFixed(4)})`;
      el.s5Mid.style.transform = `translate3d(${((1 - reveal) * 14 + settle * 2 + mx * 16).toFixed(2)}%, ${((1 - reveal) * 10 + my * 10).toFixed(2)}%, 0)`;
      el.s5Near.style.transform = `translate3d(${(settle * 4 + mx * 24).toFixed(2)}%, ${(-(1 - reveal) * 14 + my * 12).toFixed(2)}%, 0)`;

      const copyIn = easeOut(seg(p, 0.835, 0.89));
      el.s5Copy.style.opacity = String(copyIn);
      el.s5Copy.style.transform = `translate3d(0, calc(-48% + ${((1 - copyIn) * 20).toFixed(1)}px), 0)`;
    }
  }

  function readScrollP() {
    if (FORCED_P !== null) return FORCED_P;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp01(window.scrollY / maxScroll);
  }

  window.addEventListener('scroll', () => {
    targetP = readScrollP();
  }, { passive: true });

  function tick() {
    if (IS_SCREENSHOT || REDUCED_MOTION) {
      currentP = targetP;
      smoothPX = 0;
      smoothPY = 0;
    } else {
      currentP += (targetP - currentP) * 0.14;
      if (Math.abs(targetP - currentP) < 0.00015) currentP = targetP;
      smoothPX += (pointerX - smoothPX) * 0.08;
      smoothPY += (pointerY - smoothPY) * 0.08;
    }
    renderAt(currentP, smoothPX, smoothPY);
    requestAnimationFrame(tick);
  }

  // Return-to-top wordmark
  document.getElementById('returnTopBtn').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  });

  /* ----------------------------------------------------------------
     3. LIVE NEWTOWN, OH HOURS TELEMETRY
     ---------------------------------------------------------------- */
  function updateHours() {
    const now = new Date();
    const nyDate = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
    const dayIdx = nyDate.getDay();
    const hourDecimal = nyDate.getHours() + nyDate.getMinutes() / 60;
    const today = SHOP_HOURS[dayIdx];
    const isOpen = today.open !== null && hourDecimal >= today.open && hourDecimal < today.close;

    let msg = '';
    if (isOpen) {
      msg = `Open now in Newtown until 3:00 PM Eastern (${today.label})`;
    } else if (today.open !== null && hourDecimal < today.open) {
      const openAt = today.label.split(' to ')[0];
      msg = `Closed right now. Opens today at ${openAt} Eastern.`;
    } else {
      for (let offset = 1; offset <= 7; offset++) {
        const nextDay = SHOP_HOURS[(dayIdx + offset) % 7];
        if (nextDay.open !== null) {
          const openAt = nextDay.label.split(' to ')[0];
          msg = offset === 1
            ? `Closed right now. Opens tomorrow at ${openAt} Eastern.`
            : `Closed right now. Opens ${nextDay.day} at ${openAt} Eastern.`;
          break;
        }
      }
    }

    const finaleStatus = document.getElementById('finaleStatus');
    const modalStatus = document.getElementById('modalVisitStatus');
    if (finaleStatus) finaleStatus.textContent = msg;
    if (modalStatus) {
      modalStatus.textContent = msg;
      modalStatus.classList.toggle('closed', !isOpen);
    }

    const order = [1, 2, 3, 4, 5, 6, 0];
    const tbody = document.getElementById('hoursBody');
    if (tbody) {
      tbody.innerHTML = order.map((idx) => {
        const row = SHOP_HOURS[idx];
        const isToday = idx === dayIdx;
        const isClosed = row.open === null;
        return `<tr class="${isToday ? 'today' : ''} ${isClosed ? 'closed-day' : ''}"><td>${row.day}${isToday ? ' (Today)' : ''}</td><td>${row.label}</td></tr>`;
      }).join('');
    }
  }
  updateHours();
  setInterval(updateHours, 60000);

  /* ----------------------------------------------------------------
     4. INTERACTIVE MODALS, SLIDING TABS, MENU LEDGER & DRINK FINDER
     ---------------------------------------------------------------- */
  const menuState = {
    activeTab: 'Hot coffee & espresso',
    diet: 'all',
    search: '',
    expanded: null,
    finder: { style: 'warm', mood: 'sweet', food: 'breakfast' },
    reviewIdx: 0
  };

  function positionIndicator(tabListEl, indicatorEl) {
    if (!tabListEl || !indicatorEl) return;
    const active = tabListEl.querySelector('[aria-selected="true"]');
    if (!active) return;
    indicatorEl.style.width = `${active.offsetWidth}px`;
    indicatorEl.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  const menuTabList = document.getElementById('menuTabList');
  const menuTabIndicator = document.getElementById('menuTabIndicator');
  const menuLedgerPane = document.getElementById('menuLedgerPane');
  const drinkFinderPane = document.getElementById('drinkFinderPane');
  const menuLedger = document.getElementById('menuLedger');
  const menuSearch = document.getElementById('menuSearch');

  function renderMenuLedger() {
    const query = menuState.search.trim().toLowerCase();
    const items = MENU_DATA.filter((item) => {
      if (!query && item.cat !== menuState.activeTab) return false;
      if (menuState.diet === 'dairyFree' && !item.dairyFree) return false;
      if (menuState.diet === 'gf' && !item.gf) return false;
      if (query) {
        const hay = `${item.name} ${item.summary} ${item.note} ${item.cat}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!items.length) {
      menuLedger.innerHTML = '<div class="ledger-empty">No menu items match that filter. Try switching categories or clearing your search.</div>';
      return;
    }

    menuLedger.innerHTML = items.map((item) => {
      const isExpanded = menuState.expanded === item.name;
      return `
        <div class="ledger-row ${isExpanded ? 'expanded' : ''}">
          <button type="button" class="ledger-trigger" aria-expanded="${isExpanded}" data-item="${item.name.replace(/"/g, '&quot;')}">
            <span>
              <span class="ledger-title">${item.name}</span>
              <span class="ledger-summary">${item.summary}</span>
            </span>
            <span class="ledger-meta">${query ? item.cat : item.meta}</span>
            <span class="ledger-plus" aria-hidden="true">+</span>
          </button>
          <div class="ledger-detail">
            <div class="ledger-detail-inner">
              <div class="ledger-detail-box">
                <div><strong>Counter note:</strong> ${item.note}</div>
                <div><strong>Great paired with:</strong> ${item.pairing}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    menuLedger.querySelectorAll('.ledger-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.item;
        menuState.expanded = menuState.expanded === name ? null : name;
        renderMenuLedger();
      });
    });
  }

  function selectMenuTab(catName) {
    menuState.activeTab = catName;
    menuState.search = '';
    menuSearch.value = '';
    menuState.expanded = null;

    menuTabList.querySelectorAll('.ledger-tab').forEach((tab) => {
      const isMatch = tab.dataset.cat === catName;
      tab.setAttribute('aria-selected', String(isMatch));
      if (isMatch) tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });

    const isFinder = catName === 'Drink finder';
    menuLedgerPane.hidden = isFinder;
    drinkFinderPane.hidden = !isFinder;
    if (!isFinder) renderMenuLedger();
    requestAnimationFrame(() => positionIndicator(menuTabList, menuTabIndicator));
  }

  menuTabList.querySelectorAll('.ledger-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectMenuTab(tab.dataset.cat));
  });

  document.querySelectorAll('input[name="dietFilter"]').forEach((r) => {
    r.addEventListener('change', () => {
      menuState.diet = r.value;
      menuState.expanded = null;
      renderMenuLedger();
    });
  });

  menuSearch.addEventListener('input', () => {
    menuState.search = menuSearch.value;
    menuState.expanded = null;
    renderMenuLedger();
  });

  // Drink & Bite Finder logic
  const finderResult = document.getElementById('finderResult');
  function updateFinder() {
    const { style, mood, food } = menuState.finder;
    let drink = {
      note: 'Customer favorite',
      title: 'Toffee Nut Latte',
      desc: 'Smooth handcrafted espresso balanced with roasted toffee nut sweetness, available with dairy or plant-based milk.'
    };

    if (style === 'energy') {
      drink = {
        note: 'Plant-based refresher',
        title: 'Lotus Plant Energy Refresher',
        desc: 'Made with Lotus Plant Energy and real fruit puree over ice. Bright, dairy-free, and naturally gluten-free.'
      };
    } else if (mood === 'tea') {
      drink = style === 'iced'
        ? {
            note: 'Caffeine-free or lightly spiced',
            title: 'Nourishing Fruit Smoothie or Iced Chai',
            desc: 'Choose a freshly blended fruit smoothie for a cool pick-me-up, or an iced spiced chai latte with plant milk.'
          }
        : {
            note: 'Warm & aromatic',
            title: 'Spiced Chai Latte (Regular or Dirty)',
            desc: 'Fragrant spiced chai steamed smooth. Ask for an espresso shot if you want a dirty chai.'
          };
    } else if (mood === 'classic') {
      drink = style === 'iced'
        ? {
            note: 'Crisp & bold',
            title: 'Cold Brew or Iced Coffee',
            desc: 'Smooth, full-bodied cold coffee tailored to your sweetness and milk preference at the counter.'
          }
        : {
            note: 'Newtown morning staple',
            title: 'Fresh Brewed House Coffee (up to 20 oz)',
            desc: 'Bold, full-flavored drip coffee brewed fresh every morning and praised by regulars for real richness and fair pricing.'
          };
    } else if (style === 'iced') {
      drink = {
        note: 'Sweet & chilled',
        title: 'Iced Mocha or Turtle Sundae Coffee',
        desc: 'Rich chocolate and specialty sweetness poured over ice, customizable with lactose-free or plant-based milks.'
      };
    } else {
      drink = {
        note: 'Bakery-inspired favorite',
        title: 'Banana Bread Latte or Mocha Latte',
        desc: 'Cozy espresso favorites that Newtown locals rave about. Ask what seasonal flavor is featured on today\'s board.'
      };
    }

    const foods = {
      breakfast: {
        title: 'Homemade Breakfast Burrito or Egg White English Muffin',
        desc: 'Made fresh in our kitchen and brought piping hot straight to your table.'
      },
      bakery: {
        title: 'Homemade Blueberry Muffin or Cheese Croissant',
        desc: 'Moist, tender counter bakes made fresh. Ask our staff about current gluten-free options too.'
      },
      lunch: {
        title: 'Croissant BLT or Homemade Chicken Salad Sandwich',
        desc: 'Fresh, reasonably priced midday sandwiches available alongside our all-day menu.'
      }
    };

    finderResult.classList.add('updating');
    setTimeout(() => {
      document.getElementById('finderDrinkNote').textContent = drink.note;
      document.getElementById('finderDrinkTitle').textContent = drink.title;
      document.getElementById('finderDrinkDesc').textContent = drink.desc;
      document.getElementById('finderFoodTitle').textContent = foods[food].title;
      document.getElementById('finderFoodDesc').textContent = foods[food].desc;
      finderResult.classList.remove('updating');
    }, 120);
  }

  document.querySelectorAll('input[name="finderStyle"]').forEach((r) => r.addEventListener('change', () => { menuState.finder.style = r.value; updateFinder(); }));
  document.querySelectorAll('input[name="finderMood"]').forEach((r) => r.addEventListener('change', () => { menuState.finder.mood = r.value; updateFinder(); }));
  document.querySelectorAll('input[name="finderFood"]').forEach((r) => r.addEventListener('change', () => { menuState.finder.food = r.value; updateFinder(); }));

  // Reviews Modal Spotlight Tabs
  const reviewTabList = document.getElementById('reviewTabList');
  const reviewTabIndicator = document.getElementById('reviewTabIndicator');
  const reviewSpotlight = document.getElementById('reviewSpotlight');

  reviewTabList.querySelectorAll('.ledger-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      reviewTabList.querySelectorAll('.ledger-tab').forEach((t) => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');
      menuState.reviewIdx = Number(tab.dataset.review);
      positionIndicator(reviewTabList, reviewTabIndicator);
      reviewSpotlight.classList.add('updating');
      setTimeout(() => {
        document.getElementById('reviewQuote').textContent = REVIEWS[menuState.reviewIdx].quote;
        document.getElementById('reviewAttr').textContent = REVIEWS[menuState.reviewIdx].attr;
        reviewSpotlight.classList.remove('updating');
      }, 120);
    });
  });

  // Native <dialog> open / close wiring
  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-dialog');
      const dlg = document.getElementById(id);
      if (!dlg || typeof dlg.showModal !== 'function') return;
      dlg.showModal();

      if (id === 'menu-dialog') {
        const targetTab = btn.getAttribute('data-menu-tab');
        if (targetTab) selectMenuTab(targetTab);
        else requestAnimationFrame(() => positionIndicator(menuTabList, menuTabIndicator));
      } else if (id === 'reviews-dialog') {
        requestAnimationFrame(() => positionIndicator(reviewTabList, reviewTabIndicator));
      }
    });
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = btn.closest('dialog');
      if (dlg) dlg.close();
    });
  });

  document.querySelectorAll('dialog.modal-sheet').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // Copy Address helper
  let toastTimer;
  function showToast(msg) {
    const elToast = document.getElementById('toast');
    elToast.textContent = msg;
    elToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove('show'), 2400);
  }

  document.getElementById('copyAddressBtn').addEventListener('click', async () => {
    const addr = '7397 Main St, Suite H, Newtown, OH 45244';
    try {
      await navigator.clipboard.writeText(addr);
      showToast('Address copied to clipboard');
    } catch {
      showToast(addr);
    }
  });

  window.addEventListener('resize', () => {
    positionIndicator(menuTabList, menuTabIndicator);
    positionIndicator(reviewTabList, reviewTabIndicator);
  });

  renderMenuLedger();

  /* ----------------------------------------------------------------
     5. BOOT LOADER, OFF-SCREEN IMAGE WARMUP & QA HOOKS
     ---------------------------------------------------------------- */
  function waitForBeatZero() {
    const imgs = Array.from(document.querySelectorAll('#scene-1 img'));
    return Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 2500);
        });
      })
    );
  }

  function warmOffscreenLayers() {
    const imgs = Array.from(document.querySelectorAll('#parallaxStage img'));
    imgs.forEach((img) => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }

  function populateQaBoxes() {
    const boxes = [];
    const selectors = [
      '.cover-title', '.cover-sub', '.corner-wordmark', '.corner-btn',
      '.copy-pocket h2', '.copy-pocket p', '.stage-cta', '.finale-links a'
    ];
    document.querySelectorAll(selectors.join(',')).forEach((node) => {
      const style = getComputedStyle(node);
      if (style.visibility === 'hidden' || parseFloat(style.opacity) < 0.25) return;
      const rect = node.getBoundingClientRect();
      if (rect.width < 4 || rect.height < 4) return;
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      boxes.push({
        label: (node.textContent || '').trim().slice(0, 40),
        color: style.color,
        fontSize: parseFloat(style.fontSize),
        fontWeight: style.fontWeight,
        x0: Math.round(rect.left),
        y0: Math.round(rect.top),
        x1: Math.round(rect.right),
        y1: Math.round(rect.bottom)
      });
    });
    window.__QA_TEXT_BOXES__ = boxes;
  }

  // Initial synchronous render so first paint is never blank
  renderAt(currentP, 0, 0);
  requestAnimationFrame(tick);

  const fontReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.all([waitForBeatZero(), fontReady]).then(() => {
    if (el.loader) el.loader.classList.add('hidden');
    warmOffscreenLayers();
    if (IS_SCREENSHOT) {
      renderAt(currentP, 0, 0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          populateQaBoxes();
          document.body.id = 'screenshot-ready';
        });
      });
    }
  });
})();
