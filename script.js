/* ============================================================
   NutriVerse AI — script.js
   ============================================================ */

'use strict';

/* ---- DATA ---- */

const MEALS = [
  {
    name: 'Quinoa Power Bowl',
    desc: 'Ancient grain base with roasted veggies, chickpeas, tahini drizzle, and hemp seeds.',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
    cal: 420, protein: 18, carbs: 52, fat: 14,
    category: 'Vegan', tags: ['vegan','weight-loss','protein'],
  },
  {
    name: 'Grilled Salmon & Asparagus',
    desc: 'Omega-3 rich Atlantic salmon with lemon herb asparagus and brown rice.',
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80',
    cal: 510, protein: 42, carbs: 28, fat: 22,
    category: 'High Protein', tags: ['protein','muscle','keto'],
  },
  {
    name: 'Açaí Protein Smoothie Bowl',
    desc: 'Blended açaí, banana, protein powder topped with granola, chia, fresh berries.',
    img: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db?w=500&q=80',
    cal: 340, protein: 24, carbs: 45, fat: 8,
    category: 'Breakfast', tags: ['protein','weight-loss','vegan'],
  },
  {
    name: 'Chicken Avocado Lettuce Wraps',
    desc: 'Lean grilled chicken, creamy avocado, and crisp lettuce — zero-carb muscle fuel.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
    cal: 380, protein: 35, carbs: 12, fat: 20,
    category: 'Keto', tags: ['keto','muscle','protein'],
  },
  {
    name: 'Greek Yogurt Parfait',
    desc: 'Layered strained yogurt, raw honey, mixed berries, and toasted almonds.',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80',
    cal: 290, protein: 20, carbs: 34, fat: 7,
    category: 'Snack', tags: ['snacks','weight-loss','protein'],
  },
  {
    name: 'Tofu Stir-Fry with Brown Rice',
    desc: 'Crispy tofu, seasonal vegetables, sesame-ginger sauce over nutty brown rice.',
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80',
    cal: 390, protein: 22, carbs: 48, fat: 11,
    category: 'Vegan', tags: ['vegan','muscle','weight-loss'],
  },
];

const PLANS = [
  {
    icon: '⚡',
    name: 'Weight Loss',
    desc: 'Calorie-deficit protocol with nutrient-dense foods, balanced macros, and metabolism-boosting meal timing.',
    features: ['1,400–1,600 kcal/day', 'High protein (30%)', 'Complex carbs only', 'Weekly meal prep guide'],
    price: 'Free',
    accent: 'linear-gradient(135deg,#00e87a,#00c6ff)',
    popular: true,
  },
  {
    icon: '💪',
    name: 'Muscle Gain',
    desc: 'Hypertrophy-focused nutrition with timed protein intake, strategic carb loading, and recovery meals.',
    features: ['2,800–3,200 kcal/day', 'Protein every 3 hrs', 'Pre/post workout meals', 'Supplement stack guide'],
    price: 'Free',
    accent: 'linear-gradient(135deg,#a78bfa,#00c6ff)',
  },
  {
    icon: '🥦',
    name: 'Vegetarian',
    desc: 'Plant-powered meal plan with complete amino acid profiles, iron-rich sources, and balanced B12 intake.',
    features: ['Balanced macros', 'Complete proteins', 'Iron & B12 focused', 'Meat-free recipes'],
    price: 'Free',
    accent: 'linear-gradient(135deg,#00e87a,#a78bfa)',
  },
  {
    icon: '🥑',
    name: 'Keto',
    desc: 'Ultra-low carb ketogenic protocol designed to shift metabolism into a fat-burning state within days.',
    features: ['< 25g net carbs/day', '70% healthy fats', 'Electrolyte balance', 'Keto macro tracker'],
    price: 'Free',
    accent: 'linear-gradient(135deg,#f97316,#ec4899)',
  },
  {
    icon: '🩺',
    name: 'Diabetic Friendly',
    desc: 'Low-GI meal framework crafted to stabilise blood sugar, reduce insulin spikes, and support metabolic health.',
    features: ['Low glycaemic index', 'Portion-controlled', 'Fibre-rich base', 'Blood sugar tracking'],
    price: 'Free',
    accent: 'linear-gradient(135deg,#00c6ff,#a78bfa)',
  },
  {
    icon: '🔥',
    name: 'High Protein',
    desc: 'Maximum protein protocol for lean body composition, satiety, and muscle preservation during any goal phase.',
    features: ['2g protein/kg body wt', '5–6 meals/day', 'Lean protein sources', 'Recovery optimised'],
    price: 'Free',
    accent: 'linear-gradient(135deg,#ec4899,#f97316)',
  },
];

const PRODUCTS = [
  { icon: '🥛', name: 'Whey Protein Isolate', sub: 'Zero-lactose, 27g protein per serving', tag: 'Best Seller', price: '$49' },
  { icon: '⚡', name: 'Pre-Workout Energy', sub: 'Clean energy with B-vitamins & citrulline', tag: 'Top Rated', price: '$35' },
  { icon: '🌿', name: 'Plant Protein Blend', sub: 'Pea + rice protein, 23g per scoop', tag: 'Vegan', price: '$42' },
  { icon: '🧬', name: 'Daily Multivitamin', sub: 'Complete micronutrient profile for athletes', tag: 'Essential', price: '$24' },
  { icon: '🍫', name: 'Protein Energy Bars', sub: '20g protein, < 5g sugar, 12 flavors', tag: 'Snack', price: '$29' },
  { icon: '💊', name: 'Omega-3 Fish Oil', sub: 'Ultra-pure EPA/DHA for recovery & heart', tag: 'Recovery', price: '$22' },
  { icon: '🌙', name: 'Casein Night Protein', sub: 'Slow-release overnight muscle repair', tag: 'Night', price: '$45' },
  { icon: '🧪', name: 'Creatine Monohydrate', sub: 'Clinically dosed strength & power boost', tag: 'Strength', price: '$19' },
];

const FITNESS_CATS = [
  {
    icon: '🏋️',
    name: 'Gym Training',
    tip: 'Pre-workout carbs + post-workout protein for max muscle protein synthesis.',
    foods: ['Banana', 'Whey Shake', 'Sweet Potato', 'Chicken'],
  },
  {
    icon: '🏃',
    name: 'Running',
    tip: 'Carb-load before long runs; replenish electrolytes and glycogen after.',
    foods: ['Oats', 'Sports Drink', 'Rice Cakes', 'Bananas'],
  },
  {
    icon: '🧘',
    name: 'Yoga',
    tip: 'Light, easily digestible meals 1–2 hours before practice. Focus on hydration.',
    foods: ['Smoothie', 'Almonds', 'Hummus', 'Dates'],
  },
  {
    icon: '🔥',
    name: 'CrossFit',
    tip: 'High-intensity demands require dense carbs pre-WOD and protein within 30 min post.',
    foods: ['Eggs', 'Protein Bar', 'Quinoa', 'Greek Yogurt'],
  },
  {
    icon: '⚽',
    name: 'Sports Training',
    tip: 'Sustained energy from complex carbs; BCAAs for muscle endurance during sessions.',
    foods: ['Pasta', 'BCAAs', 'Orange', 'Chocolate Milk'],
  },
];

const TESTIMONIALS = [
  {
    stars: '★★★★★',
    text: '"I lost 12kg in 4 months following the AI Weight Loss plan. The personalized recommendations kept me on track even when traveling. Best nutrition tool I\'ve ever used."',
    avatar: '👩',
    name: 'Priya Sharma',
    meta: 'Lost 12kg in 4 months',
    badge: '⚡ -12 kg',
  },
  {
    stars: '★★★★★',
    text: '"The muscle gain plan gave me my best bulk ever. 8kg of lean mass in 5 months with zero guesswork on nutrition. The macro breakdown is incredibly precise."',
    avatar: '👨',
    name: 'James O\'Brien',
    meta: 'Gained 8kg lean mass',
    badge: '💪 +8 kg',
  },
  {
    stars: '★★★★★',
    text: '"As a diabetic, finding meal plans was always stressful. NutriVerse AI completely changed that. My HbA1c dropped from 7.8 to 6.2 in three months."',
    avatar: '👩‍⚕️',
    name: 'Dr. Meena Nair',
    meta: 'Managed blood sugar naturally',
    badge: '🩺 HbA1c ↓',
  },
  {
    stars: '★★★★★',
    text: '"Switched to the Vegan plan and I\'ve never felt more energetic. The meal variety is amazing — I never thought plant-based eating could be this delicious."',
    avatar: '🧑',
    name: 'Arjun Mehta',
    meta: 'Vegan athlete, 6 months',
    badge: '🌱 Vegan',
  },
  {
    stars: '★★★★★',
    text: '"The calorie calculator is shockingly accurate. I cross-checked with my dietitian and NutriVerse was only 40 calories off from the professional calculation!"',
    avatar: '👩',
    name: 'Sofia Rossi',
    meta: 'Fitness coach & nutritionist',
    badge: '🎯 Pro Pick',
  },
];

const AI_RECS = {
  'weight-loss': {
    'vegan':      [{ icon:'🥗', t:'Low-Cal Buddha Bowl', d:'400 kcal | High fiber keeps hunger at bay through sustained satiety', b:'1,400 kcal/day' },
                   { icon:'🍵', t:'Matcha Chia Pudding', d:'180 kcal | Antioxidant-rich with metabolism-boosting caffeine', b:'Snack' },
                   { icon:'🥦', t:'Tofu Veggie Stir-Fry', d:'320 kcal | Complete plant protein with thermogenic ginger', b:'Lunch' }],
    'keto':       [{ icon:'🥑', t:'Avocado & Egg Fat Bomb', d:'350 kcal | Ketogenic breakfast to enter fat-burn mode fast', b:'Keto' },
                   { icon:'🐟', t:'Salmon & Zucchini Noodles', d:'430 kcal | Omega-3 boost with zero-carb pasta alternative', b:'Dinner' },
                   { icon:'🧀', t:'Brie & Nut Snack Plate', d:'220 kcal | Satisfying fat-rich snack; zero glycaemic impact', b:'Snack' }],
    default:      [{ icon:'🍗', t:'Grilled Chicken Salad', d:'380 kcal | Lean protein with mixed greens and lemon vinaigrette', b:'Recommended' },
                   { icon:'🥚', t:'Egg White Omelette', d:'210 kcal | High-protein, low-cal breakfast to ignite metabolism', b:'Breakfast' },
                   { icon:'🍓', t:'Berry Protein Smoothie', d:'280 kcal | Antioxidant-rich with 24g whey protein', b:'Post-Workout' }],
  },
  'muscle-gain': {
    'vegan':      [{ icon:'🌱', t:'Tempeh & Rice Power Bowl', d:'680 kcal | Complete amino acids from fermented soy protein', b:'2,800 kcal/day' },
                   { icon:'🫘', t:'Lentil Dal & Quinoa', d:'520 kcal | Iron-rich legume base with all essential aminos', b:'Lunch' },
                   { icon:'🧃', t:'Green Muscle Smoothie', d:'440 kcal | Spirulina, hemp seed, banana — vegan mass builder', b:'Post-Workout' }],
    default:      [{ icon:'🥩', t:'Lean Beef & Sweet Potato', d:'620 kcal | Creatine-rich beef with glycogen-replenishing carbs', b:'2,800 kcal/day' },
                   { icon:'🍳', t:'5-Egg Protein Scramble', d:'480 kcal | Complete amino spectrum; perfect post-lift meal', b:'Breakfast' },
                   { icon:'🥛', t:'Cottage Cheese Night Bowl', d:'350 kcal | Casein protein for overnight muscle recovery', b:'Night Snack' }],
  },
  'maintenance': {
    default:      [{ icon:'🍱', t:'Mediterranean Plate', d:'520 kcal | Balanced macros: 35% carb | 30% protein | 35% fat', b:'Balanced' },
                   { icon:'🫐', t:'Overnight Oats Supreme', d:'380 kcal | Beta-glucan oats with mixed berries and nut butter', b:'Breakfast' },
                   { icon:'🥜', t:'Trail Mix & Fruit Plate', d:'260 kcal | Energy-balanced snack with healthy fats & natural sugar', b:'Snack' }],
  },
};

const SEARCH_DATA = [
  { name:'Grilled Salmon Bowl', cal:510, protein:42, category:'High Protein', img:'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&q=70', tags:['protein','muscle','keto'] },
  { name:'Açaí Smoothie Bowl', cal:320, protein:18, category:'Vegan', img:'https://images.unsplash.com/photo-1494390248081-4e521a5940db?w=300&q=70', tags:['vegan','weight-loss'] },
  { name:'Keto Avocado Wrap', cal:380, protein:28, category:'Keto', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=70', tags:['keto','weight-loss'] },
  { name:'Protein Oatmeal', cal:290, protein:24, category:'Breakfast', img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=70', tags:['protein','weight-loss'] },
  { name:'Tofu Power Stir-Fry', cal:360, protein:20, category:'Vegan', img:'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&q=70', tags:['vegan','muscle'] },
  { name:'Muscle Gain Shake', cal:480, protein:45, category:'Supplement', img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=70', tags:['protein','muscle','snacks'] },
];


/* ================================================================
   RENDER FUNCTIONS
================================================================ */

function renderMeals() {
  const grid = document.getElementById('mealsGrid');
  if (!grid) return;
  grid.innerHTML = MEALS.map(m => `
    <article class="meal-card reveal">
      <div class="meal-img-wrap">
        <img src="${m.img}" alt="${m.name}" class="meal-img" loading="lazy" />
        <div class="meal-cat-badge">${m.category}</div>
      </div>
      <div class="meal-info">
        <h3 class="meal-name">${m.name}</h3>
        <p class="meal-desc">${m.desc}</p>
        <div class="meal-macros">
          <div class="macro-item kcal"><span class="macro-val">${m.cal}</span><span class="macro-lbl">kcal</span></div>
          <div class="macro-item prot"><span class="macro-val">${m.protein}g</span><span class="macro-lbl">protein</span></div>
          <div class="macro-item carb"><span class="macro-val">${m.carbs}g</span><span class="macro-lbl">carbs</span></div>
          <div class="macro-item fat2"><span class="macro-val">${m.fat}g</span><span class="macro-lbl">fat</span></div>
        </div>
      </div>
    </article>
  `).join('');
}

function renderPlans() {
  const grid = document.getElementById('plansGrid');
  if (!grid) return;
  grid.innerHTML = PLANS.map(p => `
    <article class="plan-card ${p.popular ? 'popular' : ''} reveal" style="--card-accent:${p.accent}">
      ${p.popular ? '<div class="plan-badge">Most Popular</div>' : ''}
      <div class="plan-icon">${p.icon}</div>
      <h3 class="plan-name">${p.name}</h3>
      <p class="plan-desc">${p.desc}</p>
      <ul class="plan-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <div class="plan-cta">
        <div class="plan-price">${p.price} <span>/ month</span></div>
        <button class="plan-btn">Start Plan</button>
      </div>
    </article>
  `).join('');
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="product-card reveal">
      <span class="product-icon">${p.icon}</span>
      <div class="product-name">${p.name}</div>
      <div class="product-sub">${p.sub}</div>
      <div class="product-tag">${p.tag}</div>
      <div class="product-price">${p.price}</div>
    </article>
  `).join('');
}

function renderFitness() {
  const grid = document.getElementById('fitnessGrid');
  if (!grid) return;
  grid.innerHTML = FITNESS_CATS.map(c => `
    <article class="fitness-card reveal">
      <span class="fitness-icon">${c.icon}</span>
      <div class="fitness-name">${c.name}</div>
      <p class="fitness-tip">${c.tip}</p>
      <div class="fitness-foods">${c.foods.map(f => `<span class="fitness-food-tag">${f}</span>`).join('')}</div>
    </article>
  `).join('');
}

function renderTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dots  = document.getElementById('testimonialDots');
  if (!track || !dots) return;

  track.innerHTML = TESTIMONIALS.map(t => `
    <article class="testimonial-card">
      <div class="t-stars">${t.stars}</div>
      <p class="t-text">${t.text}</p>
      <div class="t-author">
        <div class="t-avatar">${t.avatar}</div>
        <div>
          <div class="t-name">${t.name}</div>
          <div class="t-meta">${t.meta}</div>
        </div>
        <div class="t-badge">${t.badge}</div>
      </div>
    </article>
  `).join('');

  dots.innerHTML = TESTIMONIALS.map((_, i) =>
    `<button class="t-dot ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="Slide ${i+1}"></button>`
  ).join('');

  let current = 0;
  const cardW = () => track.querySelector('.testimonial-card')?.offsetWidth + 24 || 384;

  function goTo(i) {
    current = i;
    track.style.transform = `translateX(-${i * cardW()}px)`;
    dots.querySelectorAll('.t-dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
  }

  dots.addEventListener('click', e => {
    if (e.target.classList.contains('t-dot')) goTo(+e.target.dataset.i);
  });

  // Auto-advance
  let autoSlide = setInterval(() => goTo((current + 1) % TESTIMONIALS.length), 4500);
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => { autoSlide = setInterval(() => goTo((current + 1) % TESTIMONIALS.length), 4500); });
}


/* ================================================================
   SEARCH FUNCTIONALITY
================================================================ */

function initSearch() {
  const input   = document.getElementById('searchInput');
  const btn     = document.getElementById('searchBtn');
  const results = document.getElementById('searchResults');
  const tags    = document.querySelectorAll('.search-tags .tag');

  let activeTag = 'all';

  function doSearch() {
    const q = input.value.trim().toLowerCase();
    const filtered = SEARCH_DATA.filter(item => {
      const matchTag = activeTag === 'all' || item.tags.includes(activeTag);
      const matchQ   = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchTag && matchQ;
    });

    if (!q && activeTag === 'all') { results.innerHTML = ''; return; }

    if (filtered.length === 0) {
      results.innerHTML = `<p style="color:var(--text-2);grid-column:1/-1;">No results found. Try a different search.</p>`;
      return;
    }

    results.innerHTML = filtered.map(item => `
      <div class="search-result-card">
        <img src="${item.img}" alt="${item.name}" class="src-img" loading="lazy" />
        <div class="src-info">
          <div class="src-name">${item.name}</div>
          <div class="src-meta">
            <span style="color:var(--green)">${item.cal} kcal</span>
            <span>${item.protein}g protein</span>
            <span>${item.category}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  btn.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

  tags.forEach(tag => {
    tag.addEventListener('click', () => {
      tags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      activeTag = tag.dataset.tag;
      doSearch();
    });
  });
}


/* ================================================================
   AI RECOMMENDATION
================================================================ */

function initAIRec() {
  const selections = { goal:'weight-loss', age:'18-25', diet:'omnivore', activity:'sedentary' };
  const grids = {
    goalGrid:     'goal',
    ageGrid:      'age',
    dietGrid:     'diet',
    activityGrid: 'activity',
  };

  Object.entries(grids).forEach(([gridId, key]) => {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.addEventListener('click', e => {
      const btn = e.target.closest('.opt-btn');
      if (!btn) return;
      grid.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selections[key] = btn.dataset.val;
    });
  });

  document.getElementById('generateBtn')?.addEventListener('click', () => {
    generateRecs(selections);
  });
}

function generateRecs(sel) {
  const container = document.getElementById('aiResults');
  if (!container) return;

  container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-2)">
    <div style="font-size:2rem;animation:aipulse 1s ease infinite">⚙️</div>
    <p style="margin-top:12px">Generating your personalized plan…</p>
  </div>`;

  setTimeout(() => {
    const goalData = AI_RECS[sel.goal] || AI_RECS['maintenance'];
    const recs = goalData[sel.diet] || goalData['default'] || AI_RECS['maintenance']['default'];

    const extras = getExtraRecs(sel);

    container.innerHTML = `
      <h3 style="font-family:var(--font-d);font-size:1.1rem;font-weight:800;margin-bottom:4px;">Your AI Plan 🤖</h3>
      <p style="font-size:.82rem;color:var(--text-2);margin-bottom:20px;">
        ${capitalise(sel.goal.replace('-',' '))} • ${sel.age} yrs • ${capitalise(sel.diet)} • ${capitalise(sel.activity)}
      </p>
      ${[...recs, ...extras].map(r => `
        <div class="ai-rec-card">
          <span class="ai-rec-icon">${r.icon}</span>
          <div>
            <div class="ai-rec-title">${r.t}</div>
            <div class="ai-rec-desc">${r.d}</div>
          </div>
          <div class="ai-rec-badge">${r.b}</div>
        </div>
      `).join('')}
    `;
  }, 900);
}

function getExtraRecs(sel) {
  const extras = [];
  if (sel.activity === 'athlete' || sel.activity === 'active') {
    extras.push({ icon:'⚡', t:'Electrolyte Recovery Drink', d:'Replenish sodium, potassium & magnesium after intense sessions', b:'Post-Workout' });
  }
  if (sel.age === '45+') {
    extras.push({ icon:'🧬', t:'Collagen & Vitamin D Protocol', d:'Joint support and bone density maintenance for active aging', b:'Daily' });
  }
  return extras;
}

function capitalise(s) { return s.charAt(0).toUpperCase() + s.slice(1); }


/* ================================================================
   CALORIE CALCULATOR
================================================================ */

function initCalculator() {
  let gender = 'male';
  const genderBtns = document.querySelectorAll('.gender-btn');

  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      gender = btn.dataset.gender;
    });
  });

  document.getElementById('calcBtn')?.addEventListener('click', () => {
    const age      = parseFloat(document.getElementById('calcAge')?.value);
    const height   = parseFloat(document.getElementById('calcHeight')?.value);
    const weight   = parseFloat(document.getElementById('calcWeight')?.value);
    const activity = parseFloat(document.getElementById('calcActivity')?.value);

    const results = document.getElementById('calcResults');

    if (!age || !height || !weight || isNaN(activity)) {
      showCalcError(results, 'Please fill in all fields to calculate your calories.');
      return;
    }
    if (age < 1 || age > 120 || height < 50 || height > 250 || weight < 20 || weight > 300) {
      showCalcError(results, 'Please enter realistic values for age, height, and weight.');
      return;
    }

    // Mifflin-St Jeor Formula
    let bmr;
    if (gender === 'male') {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    const tdee = Math.round(bmr * activity);

    animateCalcResult(results, tdee);
  });
}

function showCalcError(el, msg) {
  el.innerHTML = `<div class="calc-placeholder"><span class="calc-emoji">⚠️</span><p style="color:var(--orange)">${msg}</p></div>`;
}

function animateCalcResult(el, tdee) {
  el.innerHTML = `
    <div class="calc-result-title">Your Daily Calorie Target</div>
    <div class="calorie-display">
      <div class="calorie-big">
        <span id="calCounter">0</span>
        <span class="kcal-unit"> kcal</span>
      </div>
      <div class="calorie-label">Total Daily Energy Expenditure (TDEE)</div>
    </div>
    <div class="goal-cals">
      <div class="goal-row loss">
        <span class="goal-name">⚡ Weight Loss</span>
        <span class="goal-val">${tdee - 500} kcal</span>
      </div>
      <div class="goal-row main">
        <span class="goal-name">🎯 Maintenance</span>
        <span class="goal-val">${tdee} kcal</span>
      </div>
      <div class="goal-row gain">
        <span class="goal-name">💪 Muscle Gain</span>
        <span class="goal-val">${tdee + 400} kcal</span>
      </div>
    </div>
  `;

  animateCount(document.getElementById('calCounter'), tdee, 1200);
}


/* ================================================================
   ANIMATED COUNTERS
================================================================ */

function animateCount(el, target, duration = 1500) {
  if (!el) return;
  const start = Date.now();
  const step = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(eased * target);
    el.textContent = val >= 1000 ? val.toLocaleString() : val;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initStatsCounter() {
  const statEls = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        animateCount(entry.target, +entry.target.dataset.target, 2000);
        // append suffix for large numbers
        const target = +entry.target.dataset.target;
        if (target >= 1000) {
          setTimeout(() => {
            const raw = +entry.target.textContent.replace(/,/g,'');
            if (target >= 1000000) entry.target.textContent = (raw/1000000).toFixed(1)+'M+';
            else if (target >= 1000) entry.target.textContent = Math.round(raw/1000)+'K+';
          }, 2050);
        }
      }
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
}


/* ================================================================
   NAVBAR
================================================================ */

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('fab')?.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close nav on link click
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger?.querySelectorAll('span');
      if (spans) spans.forEach(s => { s.style.transform=''; s.style.opacity=''; });
    });
  });
}


/* ================================================================
   HERO 3D CARD TILT
================================================================ */

function init3DTilt() {
  const card = document.querySelector('.hero-card-3d .card-inner');
  const wrap = document.querySelector('.hero-card-3d');
  if (!card || !wrap) return;

  wrap.addEventListener('mousemove', e => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  });

  wrap.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
}


/* ================================================================
   SCROLL REVEAL
================================================================ */

function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .section-title, .section-sub, .section-label, .stat-card, .meal-card, .plan-card, .product-card, .fitness-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}


/* ================================================================
   NEWSLETTER
================================================================ */

function initNewsletter() {
  const form   = document.getElementById('nlForm');
  const input  = document.getElementById('nlEmail');
  const submit = document.getElementById('nlSubmit');

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const email = input.value.trim();
    if (!email || !email.includes('@')) return;

    submit.textContent = '✓ Subscribed!';
    submit.style.background = 'linear-gradient(135deg,#00e87a,#0af0b0)';
    input.value = '';
    input.placeholder = 'Welcome aboard! 🎉';

    setTimeout(() => {
      submit.textContent = 'Subscribe Free';
      submit.style.background = '';
      input.placeholder = 'your@email.com';
    }, 4000);
  });
}


/* ================================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
================================================================ */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


/* ================================================================
   INIT
================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderMeals();
  renderPlans();
  renderProducts();
  renderFitness();
  renderTestimonials();

  initNavbar();
  initSearch();
  initAIRec();
  initCalculator();
  initStatsCounter();
  init3DTilt();
  initScrollReveal();
  initNewsletter();
  initSmoothScroll();
});
