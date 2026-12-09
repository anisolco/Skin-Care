/* ISOL SKIN GUIDE — skin concern questions (multi-select · combined routine)
   Pick one or more concerns in Q1 → answer the follow-ups for each → get a combined routine.
   Short lines only. Reference material, not medical advice. */

/* ---------------- question flow (one question per step + options) ---------------- */

var FLOW = {
  start: 'q1',
  steps: {
    /* Q1 — multi-select (toggle) */
    q1: {
      q: 'How is your skin right now?',
      sub: 'Choose everything that applies (one or more)',
      multi: true,
      /* The list is split into groups (ids keep their order).
         Every concern is open in this edition — no locked groups. */
      groups: [
        { id: 'acne', label: 'Acne & marks' },
        { id: 'care', label: 'Irritation · dryness · sensitivity' },
        { id: 'itch', label: 'Itching · heat' },
        { id: 'pore', label: 'Pores · texture · firmness' },
        { id: 'body', label: 'Scalp & body care' },
        { id: 'eye', label: 'Eyes & eyelids' },
        { id: 'hyd', label: 'Hydration ingredients' },
        { id: 'barrier', label: 'Barrier & oil protection ingredients' },
        { id: 'brite', label: 'Brightening & dark spots ingredients' },
        { id: 'wr', label: 'Wrinkles & firmness ingredients' },
        { id: 'ex', label: 'Exfoliating & pore ingredients' },
        { id: 'so', label: 'Soothing & sensitive skin ingredients' },
        { id: 'ao', label: 'Antioxidant & protective ingredients' },

        { id: 'wash', label: 'Cleansers' }
      ],
      options: [
        { id: 'up', label: 'A pimple came up', short: 'New pimple', icon: 'dots', group: 'acne', next: 'q2a' },
        { id: 'torn', label: 'A pimple popped', short: 'Popped pimple', icon: 'drop', group: 'acne', next: 'q2b' },
        { id: 'scar', label: 'Acne marks or dark spots', short: 'Marks & spots', icon: 'mark', group: 'acne', next: 'q2c' },
        { id: 'sting', label: 'Spot treatments sting', short: 'Stinging treatment', icon: 'spark', group: 'care', next: 'q2d' },
        { id: 'flake', label: 'My skin is flaking', short: 'Flaking', icon: 'flake', group: 'care', next: 'q2e' },
        { id: 'dryskin', label: 'Dry and tight underneath', short: 'Dry & tight', icon: 'dry', group: 'care', next: 'q2f' },
        { id: 'sensitive', label: 'Red and easily irritated', short: 'Red & sensitive', icon: 'blush', group: 'care', next: 'q2g' },
        { id: 'itchy', label: 'My skin feels itchy', short: 'Itchy', icon: 'itch', group: 'itch', next: 'q2h' },
        { id: 'heat', label: 'My skin feels hot', short: 'Heat', icon: 'heat', group: 'itch', next: 'q2i' },
        { id: 'pore', label: 'Pores and oil bother me', short: 'Pores & oil', icon: 'pores', group: 'pore', next: 'q2j' },
        { id: 'comedo', label: 'Blackheads or whiteheads', short: 'Black & white', icon: 'dots', group: 'pore', next: 'q2k' },
        { id: 'wrinkle', label: 'Fine lines and firmness', short: 'Lines & firmness', icon: 'line', group: 'pore', next: 'q2l' },
        { id: 'peachfuzz', label: 'Hair inside my pores', short: 'Pore hair', icon: 'fuzz', group: 'pore', next: 'q2m' },
        { id: 'dandruff', label: 'Scalp flakes or dandruff', short: 'Scalp flakes', icon: 'scalp', group: 'body', next: 'q2n' },
        { id: 'scalpacne', label: 'Bumps or folliculitis on my scalp', short: 'Scalp bumps', icon: 'bump', group: 'body', next: 'q2o' },
        { id: 'kp', label: 'Chicken skin on my arms or legs (KP)', short: 'Keratosis pilaris', icon: 'dots', group: 'body', next: 'q2p' },
        { id: 'callus', label: 'Calluses or cracked heels', short: 'Calluses', icon: 'foot', group: 'body', next: 'q2q' },
        { id: 'eyedry', label: 'Dry, gritty eyes (dry eye)', short: 'Dry eye care', icon: 'eye', group: 'eye', next: 'q2ed' },
        { id: 'hydcare', label: 'Which hydrating ingredient fits me?', short: 'Pick a hydrator', icon: 'drop', group: 'hyd', next: 'q2hd' },
        { id: 'barcare', label: 'Which barrier or oil ingredient fits me?', short: 'Pick a barrier', icon: 'shield', group: 'barrier', next: 'q2br' },
        { id: 'brightcare', label: 'Which brightening ingredient fits me?', short: 'Pick a brightener', icon: 'mark', group: 'brite', next: 'q2bri' },
        { id: 'wrcare', label: 'Which firmness ingredient fits me?', short: 'Pick a firming one', icon: 'line', group: 'wr', next: 'q2wr' },
        { id: 'excare', label: 'Which exfoliating ingredient fits me?', short: 'Pick an exfoliant', icon: 'flake', group: 'ex', next: 'q2ex' },
        { id: 'socare', label: 'Which soothing ingredient fits me?', short: 'Pick a soother', icon: 'blush', group: 'so', next: 'q2so' },
        { id: 'aocare', label: 'Which antioxidant fits me?', short: 'Pick an antioxidant', icon: 'shield', group: 'ao', next: 'q2ao' },
        { id: 'wash', label: 'Which cleanser should I buy?', short: 'Cleanser pick', icon: 'foam', group: 'wash', next: 'q2w' }
      ]
    },

    /* Q2-A — what the raised pimple looks like */
    q2a: {
      q: 'What does the pimple look like?',
      sub: 'Pick the one you have the most of.',
      options: [
        { id: 'blackhead', label: 'Whiteheads or blackheads', short: 'White/blackheads', icon: 'dots', next: 'q3a' },
        { id: 'red', label: 'Swollen, painful red bump', short: 'Red bump', icon: 'bump', next: 'q3a' },
        { id: 'pus', label: 'Yellow pus or a whitehead with pus', short: 'Pus-filled', icon: 'pus', next: 'q3a' },
        { id: 'mild', label: 'A small, sensitive spot', short: 'Sensitive spot', icon: 'spark', hint: 'Itchy and bumpy may be folliculitis', next: 'q3a' }
      ]
    },

    /* Q3-A — sensitivity or redness too? */
    q3a: {
      q: 'Is there redness or sensitivity too?',
      sub: 'Check whether your cheeks and forehead are also red or stinging.',
      options: [
        {
          id: 'no', label: 'No, only that spot bothers me', short: 'Only that spot', icon: 'ring',
          map: { from: 'q2a', to: { blackhead: 'blackhead', red: 'red', pus: 'pus', mild: 'mild' } }
        },
        { id: 'yes', label: 'Yes, my whole face is red and sensitive', short: 'Red all over', icon: 'spark', result: 'redness' }
      ]
    },

    /* Q2-B — state of the popped spot */
    q2b: {
      q: 'What is the wound like right now?',
      sub: 'Just check whether it is still weeping or already closed.',
      options: [
        { id: 'open', label: 'Open and weeping (blood or fluid)', short: 'Open wound', icon: 'drop', result: 'open' },
        { id: 'closed', label: 'Just closed over', short: 'Just closed', icon: 'ring', hint: 'After the scab fell off', result: 'healed' }
      ]
    },

    /* Q2-C — color of the mark */
    q2c: {
      q: 'What color are the marks?',
      sub: 'If the color stays when you press it, it is the brown kind.',
      options: [
        { id: 'pie', label: 'Red marks (PIE)', short: 'Red marks', icon: 'ring', hint: 'Pink-red cheeks and forehead', result: 'pie' },
        { id: 'pih', label: 'Brown or dark marks (PIH)', short: 'Brown marks', icon: 'mark', hint: 'Brown or dark spots', result: 'mark' }
      ]
    },

    /* Q2-D — how much the treatment stings */
    q2d: {
      q: 'How uncomfortable is it?',
      sub: 'If it is severe, wash the treatment off and see a doctor first.',
      options: [
        { id: 'dry', label: 'A little dry and flaky', short: 'Dry & flaky', icon: 'drop', result: 'dry' },
        { id: 'burn', label: 'Stinging, red and hot', short: 'Stinging & hot', icon: 'spark', result: 'burn' },
        { id: 'urgent', label: 'Blisters, intense itching or swelling', short: 'Blisters & swelling', icon: 'alert', hint: 'Wash it off now', result: 'urgent' }
      ]
    },

    /* Q2-E — kind of flaking */
    q2e: {
      q: 'What kind of flaking is it?',
      sub: 'Think about where it flakes and how it feels.',
      options: [
        { id: 'oily', label: 'Oily flakes around the T-zone and nose', short: 'T-zone flakes', icon: 'dots', hint: 'With blackheads and oil', result: 'flake-oil' },
        { id: 'white', label: 'Fine white flakes from dryness', short: 'White flakes', icon: 'flake', hint: 'With tightness', result: 'flake-dry' },
        { id: 'rough', label: 'Rough, dull, flaky texture', short: 'Rough flakes', icon: 'mark', result: 'flake-dull' }
      ]
    },

    /* Q2-F — kind of dryness */
    q2f: {
      q: 'What kind of dryness is it?',
      sub: 'Is it tight underneath, or cracking on the surface?',
      options: [
        { id: 'watery', label: 'Tight underneath but shiny on top', short: 'Oily-dehydrated', icon: 'drop', hint: 'Oily outside, dry inside', result: 'dry-watery' },
        { id: 'tight', label: 'Tight and cracking all over', short: 'Tight & dry', icon: 'dry', result: 'dry-tight' },
        { id: 'lift', label: 'Less firm, more fine lines', short: 'Firmness & lines', icon: 'line', hint: 'Lines and firmness', result: 'dry-lift' },
        { id: 'red', label: 'Red and sensitive right after washing', short: 'Sensitive dryness', icon: 'blush', result: 'dry-red' }
      ]
    },

    /* Q2-G — kind of redness */
    q2g: {
      q: 'What kind of redness is it?',
      sub: 'Does it flush with heat, or is the barrier damaged?',
      options: [
        { id: 'flush', label: 'Flushes easily with heat', short: 'Heat flushing', icon: 'heat', result: 'flush' },
        { id: 'barrier', label: 'Barrier is damaged — stings and red', short: 'Damaged barrier', icon: 'ring', hint: 'Stings and red', result: 'barrier' }
      ]
    },

    /* Q2-W — cleanser recommendation (5 skin states) */
    q2w: {
      q: 'What is your skin like right now?',
      sub: 'Start by matching the cleanser texture to your skin today.',
      options: [
        { id: 'oily', label: 'Acne, oily, T-zone shine', short: 'Oily & T-zone', icon: 'dots', hint: 'Low-pH gel or foam', result: 'wash-oily' },
        { id: 'dry', label: 'Dry, flaking, tight underneath', short: 'Dry & tight', icon: 'dry', hint: 'Milk or cream, pH 5.5', result: 'wash-dry' },
        { id: 'sensitive', label: 'Sensitive, red, itchy, hot', short: 'Sensitive & red', icon: 'blush', hint: 'Fragrance-free gel, no-rinse', result: 'wash-sensitive' },
        { id: 'blackhead', label: 'Blackheads, pores, sunscreen days', short: 'Blackheads & pores', icon: 'pores', hint: 'Oil plus a second foam', result: 'wash-blackhead' },
        { id: 'body', label: 'Body (back acne, KP) or scalp', short: 'Body & scalp', icon: 'scalp', hint: 'Body wash and shampoo', result: 'wash-body' }
      ]
    },

    /* Q2-HD — 9 hydrating ingredients (picked by concern, not by name)
       Same nine as PART 1 of the ingredient reference. The chosen result (hyd-*)
       leads to a card with description, skin types, pairings, cautions and picks. */
    q2hd: {
      q: 'What kind of hydration does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'ha', label: 'Tight underneath and I want water right now', short: 'Hyaluronic acid', icon: 'drop', hint: 'Water magnet · fills inner dryness', result: 'hyd-ha' },
        { id: 'glycerin', label: 'I need plain, gentle, everyday moisture', short: 'Glycerin', icon: 'drop', hint: 'Classic humectant that pulls in water', result: 'hyd-glycerin' },
        { id: 'panthenol', label: 'My skin is sensitive and stinging, so calm the barrier first', short: 'Panthenol', icon: 'spark', hint: 'Converts to vitamin B5 · barrier & calming', result: 'hyd-panthenol' },
        { id: 'betaglucan', label: 'Red and sensitive, and I want moisture and calming together', short: 'Beta-glucan', icon: 'ring', hint: 'Oat and yeast polysaccharide · moisture + calming', result: 'hyd-betaglucan' },
        { id: 'urea', label: 'Rough and flaky, and I want it smoothed out', short: 'Urea', icon: 'flake', hint: 'Natural moisturizing factor · hydrates low, softens high', result: 'hyd-urea' },
        { id: 'sodiumpca', label: 'Shiny on top but dries out fast — poor water retention', short: 'Sodium PCA', icon: 'dry', hint: 'Part of skin\'s own NMF · holds water in the stratum corneum', result: 'hyd-sodiumpca' },
        { id: 'trehalose', label: 'Moisture evaporates right after I apply', short: 'Trehalose', icon: 'drop', hint: 'Sugar-based humectant · slows water loss', result: 'hyd-trehalose' },
        { id: 'propanediol', label: 'I want a light, fast-absorbing finish with no stickiness', short: 'Propanediol', icon: 'spark', hint: 'Humectant and solvent · better spread and delivery', result: 'hyd-propanediol' },
        { id: 'butyleneglycol', label: 'I want a light, dewy toner to smooth texture', short: 'Butylene glycol', icon: 'ring', hint: 'Dewy feel · dissolves and disperses ingredients', result: 'hyd-butyleneglycol' }
      ]
    },

    /* Q2-BR — 9 barrier and oil-protection ingredients (picked by concern)
       Same nine as PART 2 of the ingredient reference. */
    q2br: {
      q: 'What kind of barrier or oil support does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'ceramide', label: 'My barrier is broken and I want the lipid layer rebuilt', short: 'Ceramide', icon: 'shield', hint: 'Fills stratum corneum lipids · repairs a broken barrier', result: 'barrier-ceramide' },
        { id: 'cholesterol', label: 'I want the lipid balance of a damaged barrier restored', short: 'Cholesterol', icon: 'ring', hint: 'Third barrier lipid · supports the protective film', result: 'barrier-cholesterol' },
        { id: 'fattyacids', label: 'Rough and dry — I want barrier lipids and softer texture', short: 'Fatty acids', icon: 'line', hint: 'Builds lipid structure · softens rough texture', result: 'barrier-fattyacids' },
        { id: 'squalane', label: 'I only want a light, non-greasy seal against water loss', short: 'Squalane', icon: 'drop', hint: 'Light oil film · low-stick emollient', result: 'barrier-squalane' },
        { id: 'shea', label: 'Very dry and rough — I need rich, heavy oil protection', short: 'Shea butter', icon: 'flake', hint: 'Rich plant butter · moisture seal for very dry skin', result: 'barrier-shea' },
        { id: 'phytosphingosine', label: 'Sensitive skin — I want barrier condition and balance', short: 'Phytosphingosine', icon: 'spark', hint: 'Ceramide precursor lipid · barrier and condition', result: 'barrier-phytosphingosine' },
        { id: 'petrolatum', label: 'Cracked and extremely dry — I want water locked in', short: 'Petrolatum', icon: 'alert', hint: 'Strong occlusive seal · blocks water loss', result: 'barrier-petrolatum' },
        { id: 'mineraloil', label: 'I want a mild, stable oil film over rough dry skin', short: 'Mineral oil', icon: 'drop', hint: 'Stable oil film · refined oil for moisture', result: 'barrier-mineraloil' },
        { id: 'dimethicone', label: 'I want a smooth surface and better spread with protection', short: 'Dimethicone', icon: 'line', hint: 'Smooth silicone film · spread and texture', result: 'barrier-dimethicone' }
      ]
    },

    /* Q2-BRI — 9 brightening ingredients (picked by concern) */
    q2bri: {
      q: 'What kind of brightening care does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'vitaminc', label: 'Dull and less firm — I want antioxidant plus brightening', short: 'Vitamin C', icon: 'spark', hint: 'Strong antioxidant · melanin and tone', result: 'bright-vitaminc' },
        { id: 'niacinamide', label: 'Spots plus oil control and barrier in one step', short: 'Niacinamide', icon: 'mark', hint: 'Blocks melanin transfer · oil and barrier multi-care', result: 'bright-niacinamide' },
        { id: 'arbutin', label: 'Visible spots and melasma — I want a gentle brightener', short: 'Alpha-arbutin', icon: 'mark', hint: 'Tyrosinase inhibitor · targets spots and melasma', result: 'bright-arbutin' },
        { id: 'tranexamic', label: 'Melasma and the marks left after breakouts will not fade', short: 'Tranexamic acid', icon: 'line', hint: 'Blocks inflammatory signals · melasma and marks', result: 'bright-tranexamic' },
        { id: 'azelaic', label: 'Breakouts bring red marks and dark spots together', short: 'Azelaic acid', icon: 'bump', hint: 'Normalizes shedding, anti-inflammatory · acne red marks', result: 'bright-azelaic' },
        { id: 'kojic', label: 'Overall dull tone, spots and patches', short: 'Kojic acid', icon: 'dry', hint: 'Inhibits melanin enzymes · dull tone', result: 'bright-kojic' },
        { id: 'glutathione', label: 'My skin turns dull and tired-looking easily', short: 'Glutathione', icon: 'ring', hint: 'Antioxidant found in the body · oxidative stress defense', result: 'bright-glutathione' },
        { id: 'bisabolol', label: 'Sensitive skin — I want calming and tone care without sting', short: 'Bisabolol', icon: 'blush', hint: 'Chamomile-derived calming · sensitive skin tone', result: 'bright-bisabolol' },
        { id: 'butylresorcinol', label: 'Deep, stubborn melasma and localized dark patches', short: '4-Butylresorcinol', icon: 'pores', hint: 'High-potency enzyme inhibitor · stubborn pigment', result: 'bright-butylresorcinol' }
      ]
    },

    /* Q2-WR — 8 wrinkle and firmness ingredients */
    q2wr: {
      q: 'What kind of firmness care does your skin need?',
      sub: 'The eight ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'retinol', label: 'I want to treat fine lines and texture the classic way', short: 'Retinol', icon: 'line', hint: 'Vitamin A derivative · turnover, lines and texture', result: 'wr-retinol' },
        { id: 'retinal', label: 'I want to go after lines and photoaging faster', short: 'Retinal', icon: 'spark', hint: 'One step from active vitamin A · faster lines and sun damage care', result: 'wr-retinal' },
        { id: 'retinylp', label: 'I am new to this and want a gentle vitamin A', short: 'Retinyl palmitate', icon: 'ring', hint: 'Mild vitamin A ester · early anti-aging', result: 'wr-retinylp' },
        { id: 'peptide', label: 'I want firmness and overall skin condition up together', short: 'Peptide', icon: 'drop', hint: 'Amino acid protein fragments · firmness and condition', result: 'wr-peptide' },
        { id: 'adenosine', label: 'I want the proven wrinkle-functional ingredient', short: 'Adenosine', icon: 'shield', hint: 'Wrinkle-care functional ingredient · cell signaling', result: 'wr-adenosine' },
        { id: 'bakuchiol', label: 'Retinol stings, so I need a gentler alternative', short: 'Bakuchiol', icon: 'flake', hint: 'Plant-based retinol alternative · firmness and texture', result: 'wr-bakuchiol' },
        { id: 'vitamine', label: 'I want to protect dry, aging skin with antioxidants', short: 'Vitamin E', icon: 'blush', hint: 'Oil-soluble antioxidant · limits lipid oxidation', result: 'wr-vitamine' },
        { id: 'ferulic', label: 'Photoaging and dull tone — I want antioxidant support', short: 'Ferulic acid', icon: 'mark', hint: 'Plant antioxidant · works with vitamins C and E', result: 'wr-ferulic' }
      ]
    },

    /* Q2-EX — 6 exfoliating and pore ingredients (same six as PART 5) */
    q2ex: {
      q: 'What kind of exfoliation does your skin need?',
      sub: 'The six ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'salicylic', label: 'Oil and blackheads inside my pores bother me', short: 'Salicylic acid', icon: 'pores', hint: 'Oil-soluble BHA · oil and blackheads in pores', result: 'ex-salicylic' },
        { id: 'glycolic', label: 'I want old buildup and rough texture cleared properly', short: 'Glycolic acid', icon: 'spark', hint: 'Small water-soluble AHA · buildup and texture', result: 'ex-glycolic' },
        { id: 'lactic', label: 'Dry and flaky — I want exfoliation with moisture', short: 'Lactic acid', icon: 'dry', hint: 'Hydrating AHA · gentle smoothing', result: 'ex-lactic' },
        { id: 'mandelic', label: 'I want gentle exfoliation to just refine texture', short: 'Mandelic acid', icon: 'ring', hint: 'Large-molecule AHA · slow, mild exfoliation', result: 'ex-mandelic' },
        { id: 'pha', label: 'AHA stings — I need an exfoliant sensitive skin can use', short: 'PHA', icon: 'shield', hint: 'Hydrating exfoliation · AHA alternative for sensitive skin', result: 'ex-pha' },
        { id: 'lha', label: 'I want to soften buildup and oil around my pores', short: 'LHA', icon: 'dots', hint: 'Salicylic-derived, oil-soluble · buildup around pores', result: 'ex-lha' }
      ]
    },

    /* Q2-SO — 9 soothing ingredients (same nine as PART 6) */
    q2so: {
      q: 'What kind of soothing care does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'centella', label: 'I want the classic calming ingredient for red, angry skin', short: 'Centella', icon: 'blush', hint: 'Classic soother · recovery and barrier', result: 'so-centella' },
        { id: 'madecassoside', label: 'I want the key cica compound for irritated spots', short: 'Madecassoside', icon: 'ring', hint: 'Key cica compound · calms irritation and protects', result: 'so-madecassoside' },
        { id: 'asiaticoside', label: 'I want to support recovery and overall skin condition', short: 'Asiaticoside', icon: 'spark', hint: 'Active cica component · recovery and condition', result: 'so-asiaticoside' },
        { id: 'allantoin', label: 'I want dry, irritated skin to feel comfortable and protected', short: 'Allantoin', icon: 'shield', hint: 'Protects and soothes · eases dryness and irritation', result: 'so-allantoin' },
        { id: 'greentea', label: 'Oily but sensitive — I want calming and oil control together', short: 'Green tea', icon: 'drop', hint: 'Catechin polyphenols · antioxidant, calming, oil', result: 'so-greentea' },
        { id: 'oatmeal', label: 'Very dry and itchy — I want an oat-based shield', short: 'Colloidal oatmeal', icon: 'dry', hint: 'Fine oat barrier · very dry, itchy skin', result: 'so-oatmeal' },
        { id: 'aloe', label: 'Hot and dry — I want cooling, watery relief', short: 'Aloe vera', icon: 'heat', hint: 'Polysaccharide water · heat and dryness', result: 'so-aloe' },
        { id: 'licorice', label: 'I want red tone and dull pigment calmed at once', short: 'Licorice root', icon: 'mark', hint: 'Calming plus melanin inhibition · red tone', result: 'so-licorice' },
        { id: 'bisabolol', label: 'I want chamomile-based protection for red skin', short: 'Bisabolol', icon: 'blush', hint: 'Chamomile calming · protects red, irritated skin', result: 'so-bisabolol' }
      ]
    },

    /* Q2-AO — 4 antioxidant ingredients (same four as PART 7) */
    q2ao: {
      q: 'What kind of antioxidant protection does your skin need?',
      sub: 'The four ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'q10', label: 'I want to defend aging and firmness from the cell energy side', short: 'Coenzyme Q10', icon: 'shield', hint: 'Cell energy and antioxidant · aging and firmness', result: 'ao-q10' },
        { id: 'resveratrol', label: 'Oxidative stress is making my skin look dull', short: 'Resveratrol', icon: 'ring', hint: 'Grape polyphenol · defends against oxidative stress', result: 'ao-resveratrol' },
        { id: 'astaxanthin', label: 'I want strong defense against sun damage and UV stress', short: 'Astaxanthin', icon: 'heat', hint: 'Marine carotenoid · strong photoaging defense', result: 'ao-astaxanthin' },
        { id: 'catechin', label: 'I want polyphenols against environment stress and breakouts', short: 'Green tea catechin', icon: 'drop', hint: 'Signature polyphenol · environment and breakout defense', result: 'ao-catechin' }
      ]
    },

    /* Q2-H — kind of itching */
    q2h: {
      q: 'What kind of itching is it?',
      sub: 'Does it rise up, feel tight, or follow contact?',
      options: [
        { id: 'bumps', label: 'Little bumps rise up and itch', short: 'Bumps & itch', icon: 'dots', hint: 'Itchy and bumpy — possible folliculitis', result: 'itch-follicle' },
        { id: 'tight', label: 'Tight, dry and itchy', short: 'Tight & itchy', icon: 'dry', hint: 'Dryness and barrier damage', result: 'itch-dry' },
        { id: 'contact', label: 'Itches after a new product or a mask', short: 'Itch after contact', icon: 'alert', hint: 'Possible contact dermatitis', result: 'itch-contact' }
      ]
    },

    /* Q2-J — kind of enlarged pore */
    q2j: {
      q: 'What do your enlarged pores look like?',
      sub: 'Oily and congested, or sagging and less firm?',
      options: [
        { id: 'oily', label: 'Nose and T-zone shine, pores full of oil', short: 'Oily pores', icon: 'dots', hint: 'Oil-driven', result: 'pore-oily' },
        { id: 'loose', label: 'Cheek pores look long and sagging', short: 'Sagging vertical pores', icon: 'line', hint: 'Loss of firmness', result: 'pore-loose' }
      ]
    },

    /* Q2-K — blackhead vs whitehead */
    q2k: {
      q: 'Which kind of congestion is it?',
      sub: 'Dark specks in the pore, or skin-colored bumps?',
      options: [
        { id: 'black', label: 'Dark specks on the nose and T-zone (blackheads)', short: 'Blackheads', icon: 'dots', hint: 'Open pore · oil', result: 'comedo-black' },
        { id: 'white', label: 'Skin-colored bumps on chin and cheeks (whiteheads)', short: 'Whiteheads', icon: 'bump', hint: 'Closed pore · congestion', result: 'comedo-white' }
      ]
    },

    /* Q2-L — kind of line */
    q2l: {
      q: 'Where do the lines show, and how?',
      sub: 'More visible when dry, or from sagging?',
      options: [
        { id: 'linedry', label: 'Fine lines around eyes and mouth when dry', short: 'Dry fine lines', icon: 'line', hint: 'Dehydration lines', result: 'wrinkle-dry' },
        { id: 'sag', label: 'Cheeks and smile lines sag, pores look longer', short: 'Sagging firmness', icon: 'ring', hint: 'Firmness and pore lines', result: 'wrinkle-lift' }
      ]
    },

    /* Q2-M — hair inside pores (easy to mistake for blackheads) */
    q2m: {
      q: 'How does the hair in your pores look?',
      sub: 'It is easy to confuse with blackheads. If it stays after squeezing, it is hair.',
      options: [
        { id: 'fuzz', label: 'Dark dots on nose and cheeks that do not squeeze out', short: 'Peach fuzz', icon: 'fuzz', hint: 'Hair, not oil', result: 'pore-hair' },
        { id: 'shade', label: 'The shaved area looks dark and pores stand out', short: 'Shave shadow', icon: 'mark', hint: 'Hair follicle · pores', result: 'pore-hair-shave' }
      ]
    },

    /* Q2-I — when it heats up */
    q2i: {
      q: 'When does your skin heat up?',
      sub: 'Think about what makes it flush.',
      options: [
        { id: 'outside', label: 'After sun, outdoors or exercise', short: 'Outdoors & exercise', icon: 'heat', result: 'heat-sun' },
        { id: 'indoor', label: 'Indoor heating or flushing makes it burn', short: 'Burning flush', icon: 'blush', hint: 'Flushes and feels hot easily', result: 'heat-flush' },
        { id: 'inflamed', label: 'The acne or inflamed spot feels hot', short: 'Hot inflamed spot', icon: 'bump', hint: 'Throbbing and hot', result: 'heat-inflamed' }
      ]
    },

    /* Q2-N — kind of scalp flaking */
    q2n: {
      q: 'What is the scalp flaking like?',
      sub: 'White and dry, or yellow and greasy?',
      options: [
        { id: 'white', label: 'White, powdery, dry flakes', short: 'Dry flakes', icon: 'flake', hint: 'Dry scalp', result: 'scalp-dry' },
        { id: 'yellow', label: 'Yellow, greasy flakes and buildup', short: 'Greasy flakes', icon: 'drop', hint: 'Seborrheic scalp', result: 'scalp-oily' }
      ]
    },

    /* Q2-O — scalp bumps */
    q2o: {
      q: 'What do the scalp bumps look like?',
      sub: 'Big and swollen, or small and recurring?',
      options: [
        { id: 'big', label: 'A big, swollen, painful bump', short: 'Big bump', icon: 'bump', hint: 'Can fill with pus', result: 'scalp-bump' },
        { id: 'repeat', label: 'Small bumps that keep coming back', short: 'Recurring bumps', icon: 'dots', hint: 'Possible folliculitis', result: 'scalp-folliculitis' }
      ]
    },

    /* Q2-P — keratosis pilaris */
    q2p: {
      q: 'What does the chicken skin look like?',
      sub: 'Just rough bumps, or redness and dark marks too?',
      options: [
        { id: 'rough', label: 'Rough, bumpy texture', short: 'Rough bumps', icon: 'dots', result: 'kp-rough' },
        { id: 'red', label: 'Redness or brown marks along with it', short: 'Redness & pigment', icon: 'mark', result: 'kp-red' }
      ]
    },

    /* Q2-Q — calluses and cracked heels */
    q2q: {
      q: 'What are your feet like?',
      sub: 'Thick and hard, or cracked and sore?',
      options: [
        { id: 'thick', label: 'Thick, hard callus on the soles', short: 'Thick callus', icon: 'foot', result: 'callus-thick' },
        { id: 'crack', label: 'Heels cracked, white and sore', short: 'Cracked heels', icon: 'dry', result: 'heel-crack' }
      ]
    },

    /* Q2-ED — dry eye care
       Split by whether the oil layer (warm compress) or eyelid hygiene bothers them more. */
    q2ed: {
      q: 'Which bothers you more?',
      sub: 'Gritty morning and night, or tired eyes at the screen?',
      options: [
        { id: 'mgd', label: 'Gritty morning and night, eyes sting (meibomian glands, low oil layer)', short: 'Gritty & stinging', icon: 'heat', hint: 'Warm compress first', result: 'eye-mgd' },
        { id: 'lid', label: 'Tired, crusty, red eyes in the afternoon at screens (eyelid hygiene, dry air)', short: 'Tired & crusty', icon: 'eye', hint: 'Eyelid hygiene', result: 'eye-lid' }
      ]
    }
  }
};
/* ---------------- outcomes (the cards at the end of the questions) ----------------
   act  : ingredient family (used for conflict checks)
   am/pm: one step each for the combined routine (keep it short) */

var RESULTS = [
  {
    id: 'blackhead', name: 'Congestion & blackheads', short: 'Congestion', badge: 'OTC active', status: 'ok',
    act: 'bha',
    oint: 'sa2',
    ing: 'Salicylic acid 2%',
    ingNote: 'Dissolves the buildup and oil plugging the pore',
    prod: 'Stridex Maximum pads (2% salicylic) or Paula\'s Choice 2% BHA',
    dose: 'Once a day · evening',
    how: ['After cleansing, a thin layer only on the congested area', 'If it dries you out, drop to every other night'],
    bans: ['Benzoyl peroxide on the same night', 'Retinoid on the same night'],
    tip: 'If it itches and rises in little bumps it may be folliculitis — skip toner pads, milky toners and sheet masks.',
    am: [], pm: ['Salicylic acid on congestion (every other night)']
  },
  {
    id: 'red', name: 'Swollen, painful red bump', short: 'Red bump', badge: 'OTC active', status: 'worse',
    act: 'nsaid',
    oint: 'bpo',
    ing: 'Benzoyl peroxide 2.5%',
    ingNote: 'Kills the acne bacteria with oxygen to bring down the swelling',
    prod: 'PanOxyl 4% wash or a 2.5% benzoyl peroxide spot gel',
    dose: 'Once at night · spot only',
    how: ['A thin dab only on the raised red spot', 'Do not spread it over the whole face'],
    bans: ['Open wound + benzoyl peroxide', 'Around eyes and mouth'],
    am: ['Benzoyl peroxide dab on the bump'], pm: []
  },
  {
    id: 'pus', name: 'Pus-filled whitehead', short: 'Pus', badge: 'OTC active', status: 'worse',
    act: 'bpo',
    oint: 'bpo',
    ing: 'Benzoyl peroxide 2.5–4%',
    ingNote: 'Reduces acne bacteria so the pus settles',
    prod: 'PanOxyl 4% Acne Creamy Wash',
    dose: 'Once at night',
    how: ['A dab only on the spot with pus', 'Beware bleaching pillows, clothes and towels'],
    bans: ['Salicylic acid on the same night', 'Retinoid on the same night'],
    am: [], pm: ['Benzoyl peroxide on the pus spot (night)']
  },
  {
    id: 'mild', name: 'Small sensitive spot', short: 'Sensitive spot', badge: 'OTC active', status: 'sensitive',
    act: 'niacinamide',
    oint: 'niacinamide',
    ing: 'Niacinamide 4–5%',
    ingNote: 'Calms oil and redness with little irritation',
    prod: 'The Ordinary Niacinamide 10% + Zinc 1% (diluted) or CeraVe PM',
    dose: 'Twice a day',
    how: ['A thin layer on the small raised spot', 'If it stings, use it once a day'],
    bans: ['Open wound + niacinamide 10%', 'Severe acne with this alone'],
    tip: 'If it itches and rises in little bumps it may be folliculitis — skip toner pads, milky toners and sheet masks.',
    am: ['Niacinamide on the spot'], pm: []
  },
  {
    id: 'redness', name: 'Breakouts with overall redness', short: 'Redness', badge: 'OTC active', status: 'sensitive',
    act: 'azelaic',
    oint: 'azelaic',
    ing: 'Azelaic acid 10–20%',
    ingNote: 'Handles breakouts, buildup and redness in one',
    prod: 'The Ordinary Azelaic Acid 10% or Paula\'s Choice 10% Azelaic',
    dose: 'Twice a day',
    how: ['A thin layer over the red and broken-out areas', 'It can sting at first, so start once a day'],
    bans: ['Salicylic acid on the same day', 'Peels with azelaic acid'],
    alt: 'If it stings: niacinamide 4–5% instead',
    am: ['Azelaic acid (thin layer)'], pm: ['Azelaic acid (thin layer)']
  },
  {
    id: 'open', name: 'Open, weeping wound', short: 'Open wound', badge: 'Patch', status: 'worse',
    act: 'patch',
    oint: 'patch',
    ing: 'Hydrocolloid patch',
    ingNote: 'Absorbs fluid and blocks bacteria so it can heal',
    prod: 'Mighty Patch Original (COSRX or Hero)',
    dose: '12–24 hours',
    how: ['Stick it on and replace as soon as it fills with fluid', 'No acne treatment on this spot'],
    bans: ['Any acne treatment on an open wound', 'Hands: squeezing or picking the scab'],
    tip: 'Do not put a steroid cream on an open wound — it can hide an infection and let it spread.',
    am: ['Patch on the popped spot'], pm: ['Change the patch']
  },
  {
    id: 'healed', name: 'Just-closed wound', short: 'Just closed', badge: 'Moisture + seal', status: 'ok',
    act: 'barrier',
    ing: 'Panthenol · ceramides',
    ingNote: 'Refills the new barrier so the spot settles',
    prod: 'La Roche-Posay Cicaplast Baume B5+ or CeraVe Moisturizing Cream',
    dose: 'Twice a day · thin',
    how: ['A thin layer over the closed spot, then cover it', 'Sunscreen SPF 30+ during the day'],
    bans: ['Acne treatment on this spot', 'Exfoliation the very next day'],
    am: ['Panthenol cream'], pm: ['Panthenol cream']
  },
  {
    id: 'pie', name: 'Red marks (PIE)', short: 'Red marks', badge: 'Moisture + seal', status: 'ok',
    act: 'soothing',
    shopIds: ['madecassoside', 'sun-cream'],
    ing: 'Soothing moisture (cica · panthenol)',
    ingNote: 'Inflammation is still there — calm and protect first',
    prod: 'Centella (cica) cream with panthenol',
    dose: 'Twice a day',
    how: ['A thin layer of moisturizer over the red marks', 'Sunscreen SPF 30+ during the day'],
    bans: ['Fading cream on red marks (it does not work here)', 'Daily exfoliation'],
    alt: 'Fading creams do nothing for red marks — sunscreen comes first',
    am: ['Moisturizer'], pm: ['Cica cream']
  },
  {
    id: 'mark', name: 'Brown or dark marks (PIH)', short: 'Brown marks', badge: 'OTC active', status: 'ok',
    act: 'hydroquinone',
    oint: 'hydroquinone',
    ing: 'Hydroquinone 2% + sunscreen',
    ingNote: 'Blocks melanin so the mark fades',
    prod: 'Ambi Fade Cream (2% hydroquinone)',
    dose: 'Twice a day · on the marks only',
    how: ['Sunscreen SPF 30+ is mandatory during the day', 'If it has not changed in 2 months, see a doctor'],
    bans: ['Hydroquinone + exfoliation', 'Going out with no sunscreen'],
    am: ['Hydroquinone on the marks'], pm: ['Hydroquinone on the marks']
  },
  {
    id: 'dry', name: 'A little dry and flaky', short: 'Dry & flaky', badge: 'Moisture', status: 'sensitive',
    act: 'barrier',
    ing: 'Ceramides · panthenol',
    ingNote: 'Fills the gaps between lifted flakes and eases tightness',
    prod: 'CeraVe Moisturizing Cream or Illiyoon Ceramide Ato Concentrate',
    dose: 'Twice a day',
    how: ['Cut the treatment back to every other night', 'Moisturize within 3 minutes of washing'],
    bans: ['Treatment + exfoliation on the same day', 'Scrub + retinol'],
    am: ['Ceramide cream'], pm: ['Ceramide cream']
  },
  {
    id: 'burn', name: 'Stinging, red and hot', short: 'Stinging & hot', badge: 'Pause the treatment', status: 'worse',
    act: 'barrier',
    ing: 'The barrier four: ceramides, panthenol, HA, squalane',
    ingNote: 'Rebuild with ceramides, panthenol, hyaluronic acid and squalane',
    prod: 'CeraVe Moisturizing Cream + La Roche-Posay Cicaplast B5+',
    dose: '2–3 times a day',
    how: ['Stop the acne treatment for now', 'Rinse with lukewarm water and moisturize right away'],
    bans: ['Treatment plus moisturizer layered together', 'Peels or exfoliation for 2 weeks'],
    am: ['Barrier cream'], pm: ['Barrier cream'],
    hold: true
  },
  {
    id: 'urgent', name: 'Blisters, intense itching or swelling', short: 'Blisters & swelling', badge: 'See a doctor today', status: 'alert', tone: 'alert',
    act: 'none',
    ing: 'A doctor comes before any ingredient now',
    ingNote: 'Blisters, intense itching and swelling can signal contact dermatitis',
    prod: 'See a dermatologist',
    dose: 'Today',
    how: ['Rinse the treatment off with lukewarm water', 'Put nothing on it after rinsing and get seen'],
    bans: ['Keeping the treatment on', 'Hot water or saunas'],
    tip: 'Do not put a steroid cream on blisters or weeping skin on your own, and tell the doctor everything you have applied so far.',
    am: ['Rinse the treatment off'], pm: ['See a dermatologist']
  },
  {
    id: 'flake-oil', name: 'Oily flakes on the T-zone', short: 'T-zone flakes', badge: 'Gentle exfoliation', status: 'ok', cat: 'flake',
    act: 'bha',
    ing: 'BHA (salicylic) · LHA',
    ingNote: 'Dissolves oil and old buildup inside the pore',
    prod: 'Paula\'s Choice 2% BHA or a salicylic toner',
    dose: '2–3 times a week · evening',
    how: ['A thin layer only on the T-zone and around the nose', 'No retinol or vitamin C on the same day'],
    bans: ['BHA + retinol on the same day', 'BHA + scrub on the same day'],
    am: [], pm: ['T-zone BHA (2–3× a week)']
  },
  {
    id: 'flake-dry', name: 'Fine white flakes', short: 'White flakes', badge: 'Gentle exfoliation', status: 'sensitive', cat: 'flake',
    act: 'pha',
    shopIds: ['pha-toner', 'lha-pad'],
    ing: 'PHA (gluconolactone) + ceramides',
    ingNote: 'Smooths flakes without irritation and refills the moisture film',
    prod: 'A PHA toner plus CeraVe Moisturizing Cream',
    dose: '2–3 times a week · night',
    how: ['Press gently over the flaky area', 'Seal it with a moisturizer afterwards'],
    bans: ['Scrub + PHA on the same day', 'High-strength AHA on dry flakes'],
    am: [], pm: ['PHA toner (2–3× a week)']
  },
  {
    id: 'flake-dull', name: 'Rough, dull flakes', short: 'Rough flakes', badge: 'Texture & glow', status: 'ok', cat: 'flake',
    act: 'aha',
    shopIds: ['aha-toner', 'sun-cream'],
    ing: 'AHA (glycolic · lactic)',
    ingNote: 'Clears surface buildup for smoother, brighter skin',
    prod: 'The Ordinary Glycolic Acid 7% Toner',
    dose: '2–3 times a week · night only',
    how: ['Sweep a thin layer at night only', 'Sunscreen SPF 30+ the next morning'],
    bans: ['AHA + retinol on the same day', 'AHA during the day'],
    am: [], pm: ['AHA toner (2–3× a week)']
  },
  {
    id: 'dry-watery', name: 'Oily outside, dry inside', short: 'Oily-dehydrated', badge: 'Hydration', status: 'sensitive', cat: 'dry',
    act: 'ha',
    ing: 'Hyaluronic acid + panthenol B5',
    ingNote: 'Pulls light water in to release the tight feeling underneath',
    prod: 'The Ordinary Hyaluronic Acid 2% + B5 and a panthenol lotion',
    dose: 'Twice a day',
    how: ['Apply right after washing, before it dries', 'Always seal it with a moisturizer on top'],
    bans: ['Alcohol toners', 'Hyaluronic acid with nothing on top'],
    am: ['HA serum + lotion'], pm: ['HA serum + lotion']
  },
  {
    id: 'dry-tight', name: 'Tight, cracking dryness', short: 'Tight & dry', badge: 'Barrier moisture', status: 'sensitive', cat: 'dry',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'squalane'],
    ing: 'Ceramides + squalane',
    ingNote: 'Fills the gaps in the barrier and stops water loss',
    prod: 'CeraVe Moisturizing Cream + The Ordinary 100% Squalane',
    dose: '2–3 times a day',
    how: ['Seal it thin as the last step', 'Give exfoliation a 2-week break'],
    bans: ['Squalane on an oily T-zone', 'Daily exfoliation on dry skin'],
    am: ['Ceramide cream'], pm: ['Seal with squalane']
  },
  {
    id: 'dry-lift', name: 'Dryness with less firmness and fine lines', short: 'Firmness & lines', badge: 'Firmness care', status: 'sensitive', cat: 'dry',
    act: 'bakuchiol',
    ing: 'Bakuchiol + EGF',
    ingNote: 'A gentle retinol alternative plus a recovery protein for firmness and moisture',
    prod: 'A bakuchiol serum + an EGF cream',
    dose: 'Twice a day',
    how: ['Bakuchiol at night, a thin EGF cream in the morning', 'Avoid retinol and acids on the same day'],
    bans: ['Retinol + bakuchiol on the same day', 'Exfoliation + bakuchiol on the same day'],
    am: ['EGF cream'], pm: ['Bakuchiol serum']
  },
  {
    id: 'dry-red', name: 'Red, sensitive dryness after washing', short: 'Sensitive dryness', badge: 'Soothing moisture', status: 'sensitive', cat: 'dry',
    act: 'soothing',
    ing: 'Madecassoside + panthenol',
    ingNote: 'Calms irritated skin and restores the moisture barrier',
    prod: 'A cica and panthenol calming cream',
    dose: 'Twice a day',
    how: ['A thin layer on the red areas after washing', 'Use fragrance-free products'],
    bans: ['Fragranced products on sensitive areas', 'High-strength acids on the same day'],
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'flush', name: 'Flushing with heat', short: 'Heat flushing', badge: 'Flush care', status: 'sensitive', cat: 'sensitive',
    act: 'azelaic',
    ing: 'Azelaic acid 10–20% + centella',
    ingNote: 'Calms redness and heat and evens the tone',
    prod: 'The Ordinary Azelaic Acid 10% + a cica serum',
    dose: 'Once or twice a day',
    how: ['A thin layer on the areas that flush', 'Start with once a day'],
    bans: ['Hot water washing', 'High-strength AHA or BHA with flushing'],
    am: ['Azelaic acid (thin)'], pm: ['Cica serum']
  },
  {
    id: 'barrier', name: 'Damaged barrier (stings and red)', short: 'Damaged barrier', badge: 'Barrier repair', status: 'worse', cat: 'sensitive',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'egf-cream'],
    ing: 'Panthenol + ceramides + madecassoside',
    ingNote: 'Protect the broken barrier and focus on calming',
    prod: 'CeraVe Moisturizing Cream + a cica ampoule',
    dose: '2–3 times a day',
    how: ['Pause retinol and vitamin C for now', 'Rinse with lukewarm water and moisturize right away'],
    bans: ['Retinol or vitamin C right now', 'Exfoliation for 2 weeks'],
    am: ['Barrier cream'], pm: ['Cica ampoule + barrier cream'],
    hold: true
  },

  /* ---- itching ---- */
  {
    id: 'itch-follicle', name: 'Itchy little bumps (possible folliculitis)', short: 'Itchy bumps', badge: 'OTC active', status: 'sensitive', cat: 'itch',
    act: 'niacinamide', prodK: 'OTC pick',
    oint: 'niacinamide',
    ing: 'Niacinamide 4–5%',
    ingNote: 'Calms oil and redness with little irritation',
    prod: 'CeraVe PM or The Ordinary Niacinamide 10% (diluted)',
    dose: 'Twice a day',
    how: ['A thin layer only on the itchy area', 'If it stings, use it once a day'],
    bans: ['Toner pads or milky toners', 'Occlusive sheet masks'],
    tip: 'If new bumps keep rising after 3 days it may be folliculitis — a dermatologist is a good next step.',
    am: ['Niacinamide on itchy spots'], pm: []
  },
  {
    id: 'itch-dry', name: 'Dry, barrier-damaged itching', short: 'Dry itch', badge: 'Barrier moisture', status: 'sensitive', cat: 'itch',
    act: 'barrier',
    ing: 'Ceramides + panthenol',
    ingNote: 'Refills the stripped barrier to reduce the itch',
    prod: 'CeraVe Moisturizing Cream',
    dose: '2–3 times a day',
    how: ['Seal a thin layer on within 3 minutes of washing', 'Pause exfoliation and retinol for now'],
    bans: ['Scrub or exfoliation', 'Strongly fragranced products right now'],
    am: ['Ceramide cream'], pm: ['Ceramide cream']
  },
  {
    id: 'itch-contact', name: 'Itching after contact (suspected)', short: 'Itch after contact', badge: 'Reduce first', status: 'worse', cat: 'itch',
    act: 'soothing',
    ing: 'Cica and panthenol calming cream',
    ingNote: 'Calms the irritated area and covers the barrier',
    prod: 'La Roche-Posay Cicaplast B5+',
    dose: 'Twice a day · thin',
    how: ['Stop the new product immediately', 'Swelling or blisters means see a doctor'],
    bans: ['Continuing the new product', 'Fragrance and essential oils'],
    tip: 'Do not add another new product for 2 weeks, and get seen first if it spreads. Do not use a steroid cream if there is oozing, blistering or infection.',
    am: ['Calming cream'], pm: ['Calming cream']
  },

  /* ---- heat ---- */
  {
    id: 'heat-sun', name: 'Flushed after sun or exercise', short: 'Heat after outdoors', badge: 'Cooling + calming', status: 'sensitive', cat: 'heat',
    act: 'soothing',
    shopIds: ['madecassoside', 'allantoin', 'sun-cream', 'cotton-pad'],
    ing: 'Centella · madecassoside',
    ingNote: 'Cools hot skin quickly',
    prod: 'A soothing gel or cica serum',
    dose: 'Whenever it heats up',
    how: ['Cool with a cold wet towel for 2–3 minutes', 'Never put ice directly on the skin'],
    bans: ['Ice directly on skin', 'Hot water washing when flushed'],
    am: [], pm: ['Thin soothing gel']
  },
  {
    id: 'heat-flush', name: 'Burning from heating or flushing', short: 'Burning flush', badge: 'Flush calming', status: 'sensitive', cat: 'heat',
    act: 'soothing',
    ing: 'Panthenol + madecassoside',
    ingNote: 'Settles the burning flush and covers the barrier',
    prod: 'A calming cream',
    dose: 'Twice a day',
    how: ['A thin layer whenever it flushes', 'If it stings, rinse with lukewarm water'],
    bans: ['Hot water or saunas', 'High-strength acids on flushed areas'],
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'heat-inflamed', name: 'Hot, inflamed spot', short: 'Hot inflamed spot', badge: 'OTC active', status: 'worse', cat: 'heat',
    act: 'nsaid', prodK: 'OTC pick',
    oint: 'bpo',
    ing: 'Benzoyl peroxide 2.5%',
    ingNote: 'Brings down hot, swollen inflammation',
    prod: 'A 2.5% benzoyl peroxide spot gel',
    dose: 'Spot only',
    how: ['A thin layer only on the hot spot', 'Do not spread it over the whole face'],
    bans: ['Benzoyl peroxide over the whole face', 'Around eyes and mouth'],
    tip: 'If the swelling grows and you feel feverish, do not squeeze it at home — get seen.',
    am: ['Benzoyl peroxide dab on the hot spot'], pm: []
  },

  /* ---- pores · texture · firmness ---- */
  {
    id: 'pore-oily', name: 'Pores widened by oil', short: 'Oily pores', badge: 'Oil & pore care', status: 'ok', cat: 'pore',
    act: 'niacinamide', acts: ['niacinamide', 'bha'],
    shopIds: ['niacinamide', 'bha', 'cleansing-oil', 'pillowcase'],
    ing: 'Niacinamide + BHA',
    ingNote: 'Reduces oil and clears the buildup at the pore opening',
    prod: 'The Ordinary Niacinamide 10% + Zinc 1%',
    dose: 'Twice a day · BHA twice a week',
    how: ['Spread the serum thin over the T-zone and nose', 'BHA at night only, 2–3 times a week'],
    bans: ['BHA + retinol on the same day', 'Squeezing oil out with your hands'],
    tip: 'If oil keeps refilling, retinol helps the pore wall over time.',
    am: ['Niacinamide serum'], pm: ['T-zone BHA (2–3× a week)']
  },
  {
    id: 'pore-loose', name: 'Sagging, elongated pores', short: 'Vertical pores', badge: 'Firmness & pores', status: 'sensitive', cat: 'pore',
    act: 'bakuchiol', acts: ['bakuchiol', 'niacinamide'],
    shopIds: ['bakuchiol', 'niacinamide'],
    ing: 'Gentle retinol · bakuchiol',
    ingNote: 'Supports the pore wall to tighten stretched pores',
    prod: 'A gentle retinol or bakuchiol serum',
    dose: 'Once at night · every other night to start',
    how: ['Spread a thin layer over the cheek pores', 'Only every other night for the first 2 weeks'],
    bans: ['Retinol + BHA on the same day', 'Daytime use without sunscreen'],
    tip: 'Use retinol at night only and wear sunscreen the next morning.',
    am: [], pm: ['Retinol pore serum (every other night)']
  },
  {
    id: 'comedo-black', name: 'T-zone blackheads', short: 'Blackheads', badge: 'Buildup & oil care', status: 'ok', cat: 'comedo',
    act: 'bha', acts: ['bha', 'niacinamide'],
    shopIds: ['bha', 'niacinamide', 'cleansing-oil'],
    ing: 'BHA (salicylic acid 2%)',
    ingNote: 'Dissolves oxidized oil at the pore opening',
    prod: 'Paula\'s Choice 2% BHA Liquid Exfoliant',
    dose: '2–3 times a week · evening',
    how: ['Sweep a cotton pad over the nose and T-zone only', 'Moisturize 3 minutes after applying'],
    bans: ['BHA + retinol on the same day', 'Pore strips and hand squeezing'],
    alt: 'A 2% salicylic pad from the drugstore is the same family',
    tip: 'If it will not squeeze out and stays put, it is hair in the pore, not oil.',
    am: [], pm: ['T-zone BHA (2–3× a week)']
  },
  {
    id: 'comedo-white', name: 'Closed whiteheads', short: 'Whiteheads', badge: 'Congestion care', status: 'sensitive', cat: 'comedo',
    act: 'pha', acts: ['pha', 'azelaic'],
    shopIds: ['azelaic', 'niacinamide', 'pha-toner'],
    ing: 'PHA + azelaic acid',
    ingNote: 'Loosens old buildup without irritation to settle the congestion',
    prod: 'A PHA toner + The Ordinary Azelaic Acid 10%',
    dose: 'PHA twice a week · azelaic at night',
    how: ['Press gently over chin and cheek congestion', 'If it stings, start azelaic once a day'],
    bans: ['Picking with a needle', 'PHA + AHA on the same day'],
    tip: 'Squeezing congestion easily turns into scarring and folliculitis, so leave it alone.',
    am: ['Azelaic acid (thin)'], pm: ['PHA toner (twice a week)']
  },
  {
    id: 'wrinkle-dry', name: 'Dry fine lines', short: 'Dry fine lines', badge: 'Moisture & firmness', status: 'ok', cat: 'wrinkle',
    act: 'barrier', acts: ['barrier', 'ha'],
    shopIds: ['ceramide', 'panthenol', 'sun-cream', 'humidifier'],
    ing: 'Ceramides + hyaluronic acid',
    ingNote: 'Plumps the dry layer so fine lines look softer',
    prod: 'CeraVe Moisturizing Cream + The Ordinary HA 2% + B5',
    dose: '2–3 times a day · thin',
    how: ['HA serum within 3 minutes of washing', 'One more layer of cream around eyes and mouth'],
    bans: ['Exfoliation around eyes and mouth', 'Strongly fragranced products around the eyes'],
    tip: 'Lines that deepen when dry respond to moisture first.',
    am: ['HA serum + cream'], pm: ['One more layer of cream']
  },
  {
    id: 'wrinkle-lift', name: 'Sagging firmness and pore lines', short: 'Sagging firmness', badge: 'Firmness & lines', status: 'ok', cat: 'wrinkle',
    act: 'bakuchiol', acts: ['bakuchiol', 'barrier'],
    shopIds: ['bakuchiol', 'sun-cream', 'egf-cream'],
    ing: 'Gentle retinol · peptides',
    ingNote: 'Builds firmness in sagging cheeks and smile lines',
    prod: 'A retinol or bakuchiol serum + an EGF cream',
    dose: 'Once at night · every other night to start',
    how: ['Sweep upward along the cheeks and smile lines', 'Sunscreen SPF 30+ the next morning'],
    bans: ['Retinol + BHA on the same day', 'Daytime retinol before going outside'],
    tip: 'Firmness does not change overnight — give it 3 months.',
    am: ['EGF cream'], pm: ['Retinol serum (every other night)']
  },
  {
    id: 'pore-hair', name: 'Hair inside pores (peach fuzz)', short: 'Pore hair', badge: 'Identify first', status: 'sensitive', cat: 'pore',
    act: 'pha', acts: ['pha', 'soothing'],
    shopIds: ['panthenol', 'bha', 'cleansing-oil', 'face-towel'],
    ing: 'PHA · mild BHA softening',
    ingNote: 'Loosens buildup at the pore opening so hair stands out less',
    prod: 'A PHA toner + Anua cleansing oil',
    dose: 'PHA twice a week · oil for 1 minute',
    how: ['Emulsify the cleansing oil gently for a minute', 'Rinse with lukewarm water and moisturize'],
    bans: ['Pulling with tweezers', 'Pore strips and hand squeezing'],
    cmp: {
      head: 'Blackhead vs hair in the pore',
      rows: [
        { k: 'Blackhead', v: 'Squeezing brings out oil and the pore empties' },
        { k: 'Pore hair', v: 'Squeezing or pulling changes nothing and only stretches the pore' },
        { k: 'How to check', v: 'Hold it at an angle in bright light — hair shows' }
      ]
    },
    tip: 'Squeezing or pore strips will not remove hair, only enlarge the pore.',
    am: [], pm: ['Oil cleanse → PHA (twice a week)']
  },
  {
    id: 'pore-hair-shave', name: 'Shave shadow and dark hair spots', short: 'Shave shadow', badge: 'Hair-follicle care', status: 'sensitive', cat: 'pore',
    act: 'soothing', acts: ['soothing', 'pha'],
    shopIds: ['madecassoside', 'panthenol', 'shave-gel'],
    ing: 'Panthenol + madecassoside',
    ingNote: 'Calms pores irritated by shaving',
    prod: 'A calming cream + a mild PHA toner',
    dose: 'After shaving · PHA twice a week',
    how: ['Only a thin calming cream right after shaving', 'Start PHA toner twice a week from the next day'],
    bans: ['Exfoliation right after shaving', 'Waxing or plucking on the same day'],
    tip: 'The dark look is usually the follicle showing through — calming first, not plucking.',
    am: ['Calming cream'], pm: ['Calming cream + PHA (twice a week)']
  },

  /* ---- scalp · body ---- */
  {
    id: 'scalp-dry', name: 'Dry white flakes (dry scalp)', short: 'Dry flakes', badge: 'Scalp moisture', status: 'sensitive', cat: 'scalp',
    act: 'scalpbarrier', acts: ['scalpbarrier'],
    shopIds: ['acid-shampoo'],
    ing: 'Low-pH shampoo + a panthenol scalp tonic',
    ingNote: 'Adds moisture without stripping scalp oil, which reduces flakes',
    prod: 'A low-pH shampoo + a hydrating scalp tonic', prodK: 'Scalp care', dose: 'Shampoo daily · tonic every day',
    how: ['Lather with lukewarm water and rinse within a minute', '3–4 drops of hydrating tonic on the scalp'],
    bans: ['Hot water on the scalp', 'Daily scalp scrubs'],
    tip: 'Scratching flakes off easily leads to wounds and folliculitis.',
    am: [], pm: ['Scalp shampoo (lukewarm, 1 minute)']
  },
  {
    id: 'scalp-oily', name: 'Greasy yellow flakes (seborrheic scalp)', short: 'Greasy flakes', badge: 'Pharmacy shampoo', status: 'worse', cat: 'scalp',
    act: 'ketoconazole', acts: ['ketoconazole', 'scalpbha'],
    shopIds: [],
    ing: 'Ketoconazole shampoo (e.g. Nizoral)',
    ingNote: 'Reduces the yeast behind dandruff, calming yellow flakes and itch',
    prod: 'Nizoral A-D (1% ketoconazole)', prodK: 'Pharmacy shampoo', dose: '2–3 times a week',
    how: ['Lather and leave on the scalp 3–5 minutes, then rinse', 'Use it instead of your regular shampoo that day'],
    bans: ['Getting lather on face and neck', 'Using it every day (dries the scalp)'],
    alt: 'Zinc pyrithione or salicylic acid shampoo is the same family',
    tip: 'If nothing changes in 2–4 weeks, have a dermatologist look at the scalp.',
    am: [], pm: ['Ketoconazole shampoo (2–3× a week)']
  },
  {
    id: 'scalp-bump', name: 'Swollen, painful scalp bump', short: 'Large bump', badge: 'Doctor recommended', status: 'worse', cat: 'scalp',
    act: 'scalpcare', acts: ['scalpcare', 'scalpbha'],
    shopIds: [],
    ing: 'Prescription or pharmacy topical (antibiotic, etc.)',
    ingNote: 'Calms the inflamed follicle — the ingredient comes after a visit',
    prod: 'See a dermatologist · prescription topical', prodK: 'Rx or pharmacy', dose: 'As directed after the visit',
    how: ['Leave it alone', 'Keep conditioner and oil off the scalp'],
    bans: ['Squeezing or scratching', 'Leaving the scalp wet after washing'],
    tip: 'If the swelling grows and you feel feverish, do not squeeze it — get seen. Use a prescription topical only for the prescribed period.',
    am: [], pm: ['Gentle soothing shampoo']
  },
  {
    id: 'scalp-folliculitis', name: 'Recurring scalp folliculitis', short: 'Recurring bumps', badge: 'Scalp exfoliation', status: 'sensitive', cat: 'scalp',
    act: 'scalpbha', acts: ['scalpbha', 'scalpbarrier'],
    shopIds: ['bha', 'dandruff-shampoo'],
    ing: 'Salicylic acid (BHA) scalp toner',
    ingNote: 'Clears buildup and oil at the follicle to reduce recurring bumps',
    prod: 'A scalp BHA toner or topical', prodK: 'Scalp topical', dose: '2–3 times a week · scalp only',
    how: ['Apply lightly to the scalp after shampooing', 'Keep conditioner and oil on the ends only'],
    bans: ['Getting it on face or back', 'Picking scabs with your hands'],
    alt: 'A face BHA works on the scalp only with a thin cotton pad — a scalp topical is better',
    tip: 'Change pillowcases often and dry the scalp right after washing.',
    am: [], pm: ['Scalp BHA toner (2–3× a week)']
  },
  {
    id: 'kp-rough', name: 'Chicken skin (keratosis pilaris)', short: 'Keratosis pilaris', badge: 'Body exfoliation', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea', 'barrier'],
    shopIds: ['urea-lotion', 'ceramide'],
    ing: 'Urea 10% + lactic acid (AHA)',
    ingNote: 'Softens hard keratin and refills moisture with ceramides',
    prod: 'Eucerin Roughness Relief (10% urea) or CeraVe SA lotion', prodK: 'Body care', dose: 'Once or twice a day · after showering',
    how: ['Spread over arms and legs within 3 minutes of showering', 'Skip urea on red areas and just moisturize'],
    bans: ['Scrub mitts and coarse scrubs', 'Picking the bumps by hand'],
    tip: 'Keep 10% urea off your face — arms and legs only.',
    am: [], pm: ['Urea body lotion (3 minutes after showering)']
  },
  {
    id: 'kp-red', name: 'Keratosis pilaris with redness', short: 'KP with redness', badge: 'Gentle body exfoliation', status: 'sensitive', cat: 'body',
    act: 'bodyacid', acts: ['bodyacid', 'barrier'],
    shopIds: ['ceramide', 'panthenol'],
    ing: 'PHA or lactic acid + ceramides',
    ingNote: 'Loosens buildup with gentle acids and calms the redness',
    prod: 'A PHA or lactic body lotion', prodK: 'Body care', dose: 'Once a day · night',
    how: ['Spread thin over red areas after showering', 'If it stings, drop to every other night'],
    bans: ['High-strength urea on red areas', 'Scrub mitts and coarse scrubs'],
    tip: 'When redness is strong, calming moisture comes before exfoliating.',
    am: [], pm: ['PHA or lactic body lotion (thin)']
  },
  {
    id: 'callus-thick', name: 'Thick calluses on the soles', short: 'Thick callus', badge: 'Foot care', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea'],
    shopIds: ['urea-foot'],
    ing: 'Urea 10–20% foot cream',
    ingNote: 'Softens thick keratin to thin it and prevent cracking',
    prod: 'Kerasal Intensive Foot Repair or Eucerin 10% urea foot cream', prodK: 'Foot cream', dose: 'Once or twice a day',
    how: ['Soak 5 minutes in warm water, then apply while damp', 'Cotton socks over the cream overnight'],
    bans: ['Cutting dry feet with a blade', 'Daily filing with an aggressive buffer'],
    tip: 'With diabetes, do not shave calluses yourself — get them looked at.',
    am: [], pm: ['Urea foot cream + cotton socks']
  },
  {
    id: 'heel-crack', name: 'Cracked heels', short: 'Cracked heels', badge: 'Foot moisture', status: 'sensitive', cat: 'body',
    act: 'occlusive', acts: ['occlusive', 'urea'],
    shopIds: ['urea-foot', 'vaseline'],
    ing: 'Urea foot cream + petrolatum',
    ingNote: 'Urea softens the keratin, petrolatum locks the water in',
    prod: 'Eucerin 10% urea foot cream + Vaseline Healing Jelly', prodK: 'Foot cream', dose: 'Twice a day',
    how: ['Thick cream after soaking, then petrolatum on top', 'Cotton socks for 30 minutes'],
    bans: ['Pulling the cracks open', 'Shaving dry skin with a blade'],
    tip: 'If a crack is deep enough to bleed or will not heal, get it looked at.',
    am: [], pm: ['Urea cream + petrolatum seal']
  },
  {
    id: 'wash-oily', name: 'Cleanser for acne, oil and T-zone shine', short: 'Cleanser · oily', badge: 'Cleanser guide', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-oily',
    shopIds: ['cleanser-acne'],
    ing: 'Low-pH to neutral gel or a low-pH foam',
    ingNote: 'Amino-acid surfactants for a gentler wash',
    prod: 'CeraVe Foaming Facial Cleanser or La Roche-Posay Effaclar', dose: 'Twice a day · 30 seconds',
    how: ['Lather well in your hands, start at the T-zone', 'Rinse within 30 seconds with lukewarm water'],
    bans: ['Harsh alkaline foams that leave skin tight', 'Bead scrubs and hot water'],
    why: 'A broken barrier makes oil come back faster',
    tip: 'Seal with a moisturizer within 3 minutes of washing.',
    am: [], pm: []
  },
  {
    id: 'wash-dry', name: 'Cleanser for dryness and tightness', short: 'Cleanser · dry', badge: 'Cleanser guide', status: 'sensitive', kind: 'wash', cat: 'dry',
    act: 'cleanser-dry',
    shopIds: ['cleanser-dry'],
    ing: 'Low-pH (5.5) milk or cream cleanser',
    ingNote: 'A texture with almost no foam',
    prod: 'CeraVe Hydrating Facial Cleanser or Cetaphil Gentle Skin Cleanser', dose: 'Once or twice a day',
    how: ['30 seconds at night, just lukewarm water in the morning', 'Press with a towel to take off water only'],
    bans: ['Frequent double cleansing and hot water', 'High-detergent foaming washes'],
    why: 'It strips barrier lipids too, which makes tightness worse',
    tip: 'Spread moisturizer within 3 minutes, before the water dries.',
    am: [], pm: []
  },
  {
    id: 'wash-sensitive', name: 'Cleanser for sensitivity, redness and heat', short: 'Cleanser · sensitive', badge: 'Cleanser guide', status: 'sensitive', kind: 'wash', cat: 'heat',
    act: 'cleanser-sensitive',
    shopIds: ['cleanser-dry'],
    ing: 'Fragrance-free, dye-free low-pH gel',
    ingNote: 'A low-foam gel — a no-rinse water cleanser also works',
    prod: 'La Roche-Posay Toleriane Hydrating Gentle Cleanser', dose: 'Once a day',
    how: ['Apply lather and leave 20 seconds, no rubbing', 'Keep water at 32–34 °C (90–93 °F)'],
    bans: ['Menthol, citrus or lavender fragrance', 'Cleansers with high-strength AHA or BHA'],
    why: 'Hand friction and fragrance feed the redness',
    tip: 'After washing, press a towel to take off water only.',
    am: [], pm: []
  },
  {
    id: 'wash-blackhead', name: 'Cleanser for blackheads, pores and sunscreen', short: 'Cleanser · pores', badge: 'Cleanser guide', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-pore',
    shopIds: ['cleansing-oil'],
    ing: 'Cleansing oil + a low-pH second foam',
    ingNote: 'At night only, on sunscreen or makeup days',
    prod: 'Anua Heartleaf Pore Control Cleansing Oil', dose: 'Once at night',
    how: ['2–3 pumps of oil on dry hands, emulsify 30 seconds', 'A 10-second second cleanse is enough'],
    bans: ['Oils high in mineral oil', 'Pore strips and physical scrubs'],
    why: 'Pore-clogging oils end up adding congestion',
    tip: 'On days without sunscreen, a foam cleanser alone is fine.',
    am: [], pm: []
  },
  {
    id: 'wash-body', name: 'Cleanser for body and scalp', short: 'Cleanser · body', badge: 'Cleanser guide', status: 'ok', kind: 'wash', cat: 'body',
    act: 'cleanser-body',
    shopIds: ['body-wash', 'acid-shampoo', 'dandruff-shampoo'],
    ing: 'Low-pH body wash · scalp shampoo',
    ingNote: 'Pick separately for each area',
    prod: 'CeraVe SA Body Wash for Rough & Bumpy Skin', dose: 'Once a day',
    how: ['Body: lather in your hands, 30 seconds', 'Scalp: leave the lather 2–3 minutes, then rinse'],
    bans: ['Coarse scrub mitts and shower puffs', 'Leaving conditioner on the scalp'],
    why: 'Rubbing makes the skin around the follicles redder',
    tip: 'Dry off right after washing and moisturize within 3 minutes.',
    am: [], pm: []
  },
  {
    id: 'eye-mgd', name: 'Gritty morning and night dry eye (warm compress)', short: 'Gritty eyes', badge: 'Eye care guide', status: 'sensitive', kind: 'eye', cat: 'eye',
    act: 'eyecare',
    shopIds: ['eye-warm-mask', 'eye-lid-cleanser'],
    ing: 'Warm compress at 40 °C for 10–15 minutes',
    ingNote: 'A compress melts thickened oil to restore the tear film\'s oil layer',
    diff: 'Here the meibomian glands do not supply enough oil, so tears evaporate fast. That is a different cause from aqueous-deficient dry eye.',
    device: 'Recommended temperature and time differ by device — stay within the stated range (usually 40–45 °C, 10–15 minutes) and do not use it while falling asleep or pressing on the eye.',
    prod: 'A warm eye compress + eyelid cleanser', prodK: 'Care tool', dose: 'Once or twice a day · morning and night',
    how: ['Compress at 40 °C for 10–15 minutes', 'Afterwards wipe only the lid margin with a cotton swab', 'Keep wind and heating vents off your eyes'],
    bans: ['Rinsing eyelids with tap water', 'Rubbing eyes or very hot compresses'],
    why: 'Without enough oil in the tear film, eyes dry overnight and feel gritty in the morning',
    tip: 'Preservative-free single-use artificial tears are a pharmacy or prescription matter, so no link is attached. If discharge is heavy or vision blurs, an eye doctor comes first.',
    am: [], pm: []
  },
  {
    id: 'eye-lid', name: 'Tired afternoon eyes at screens (eyelid hygiene)', short: 'Tired & crusty', badge: 'Eye care guide', status: 'sensitive', kind: 'eye', cat: 'eye',
    act: 'eyecare',
    shopIds: ['eye-warm-mask', 'eye-lid-cleanser'],
    ing: 'Eyelid hygiene + environment care',
    ingNote: 'Cleaning debris and discharge at the lash line reduces irritation',
    diff: 'Here eyelid hygiene and dry air matter more than the oil layer. It often overlaps with dry eye.',
    device: 'If you also use a warm compress, follow the device\'s stated temperature and time, remove contact lenses first and keep it to 10–15 minutes.',
    prod: 'Eyelid cleansing wipes + a warm compress', prodK: 'Care tool', dose: 'Once a day · evening',
    how: ['Wipe the lash roots with an eyelid cleanser', 'Every 20 minutes look far away and blink fully 5 times', 'Keep indoor humidity at 45–50%'],
    bans: ['Overusing multi-use preserved drops', 'Rubbing eyes or washing with tap water'],
    why: 'Debris on the lids and dry indoor air both add to the fatigue',
    tip: 'Preservative-free single-use artificial tears are a pharmacy or prescription matter, so no link is attached. If redness or discharge lasts more than 2 weeks, see an eye doctor.',
    am: [], pm: []
  },
  /* ---- hydration ingredients (Q2-HD → result) ----
     Same nine ingredients as PART 1 (HYDRATION). Description, skin type, pairings and
     cautions are pulled from HYDRATION by hydId so the card and the reference agree. */
  {
    id: 'hyd-ha', name: 'Hyaluronic acid hydration', short: 'Hyaluronic acid', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'ha', act: 'ha',
    shopIds: ['ha-serum'],
    ing: 'Hyaluronic acid', ingNote: 'Water magnet · fills inner dryness',
    prod: 'The Ordinary Hyaluronic Acid 2% + B5 or Torriden Dive-In', dose: '2–3 drops after cleansing',
    how: ['Spread thin while the skin is still damp', 'Seal with a cream on top to hold the water in'],
    bans: ['HA with nothing on top', 'Applying only once a day in dry indoor air'],
    tip: 'Always seal it with a moisturizer. If it dries down, skin feels tighter, not softer.',
    am: ['HA serum', 'Moisturizer'], pm: ['HA serum', 'Moisturizer']
  },
  {
    id: 'hyd-glycerin', name: 'Glycerin basic moisture', short: 'Glycerin', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'glycerin', act: 'glycerin',
    shopIds: ['glycerin-serum'],
    ing: 'Glycerin', ingNote: 'The classic humectant that pulls in nearby water',
    prod: 'A glycerin-based hydrating serum or lotion', dose: 'Twice a day, thin',
    how: ['Apply to damp skin right after showering', 'Build it up in two thin layers'],
    bans: ['High-strength glycerin on its own', 'Washing with hot water and applying right away'],
    tip: 'In dry winter air, add a cream layer on top.',
    am: ['Hydrating serum', 'Moisturizer'], pm: ['Moisturizer']
  },
  {
    id: 'hyd-panthenol', name: 'Panthenol barrier calming', short: 'Panthenol', badge: 'Hydration ingredient', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'panthenol', act: 'barrier',
    shopIds: ['panthenol'],
    ing: 'Panthenol', ingNote: 'Converts to vitamin B5 · barrier and calming',
    prod: 'La Roche-Posay Cicaplast Baume B5+', dose: 'Twice a day, thin',
    how: ['Spread thin over stinging or red areas', 'Add another layer once it sinks in'],
    bans: ['Pairing with fragranced products', 'Exfoliating while it stings'],
    tip: 'Skip fragranced products, and rinse with lukewarm water if it stings.',
    am: ['Panthenol cream'], pm: ['Panthenol cream']
  },
  {
    id: 'hyd-betaglucan', name: 'Beta-glucan moisture and calming', short: 'Beta-glucan', badge: 'Hydration ingredient', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'betaglucan', act: 'betaglucan',
    shopIds: ['betaglucan'],
    ing: 'Beta-glucan', ingNote: 'Oat and yeast polysaccharide · moisture plus calming',
    prod: 'A beta-glucan hydrating serum', dose: 'Twice a day',
    how: ['Apply thin over red areas first', 'Cover with a moisturizer on top'],
    bans: ['Exfoliating while relying on calming alone', 'Starting two new products in the same week'],
    tip: 'If redness spreads for more than 3 days, get it looked at first.',
    am: ['Hydrating serum', 'Moisturizer'], pm: ['Hydrating serum', 'Moisturizer']
  },
  {
    id: 'hyd-urea', name: 'Urea for texture and moisture', short: 'Urea', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'urea', act: 'urea',
    shopIds: ['urea-lotion'],
    ing: 'Urea', ingNote: 'Natural moisturizing factor · hydrates at low %, softens at high %',
    prod: 'Eucerin Roughness Relief 10% urea lotion', dose: 'Twice a day · arms and legs',
    how: ['Keep 10% products on arms and legs', 'Apply generously within 3 minutes of showering'],
    bans: ['Applying 10–20% urea on the face', 'Pulling cracked skin open'],
    tip: 'On the face use 5% or less; if very flaky, add one more layer at night.',
    am: ['Body lotion'], pm: ['Urea lotion']
  },
  {
    id: 'hyd-sodiumpca', name: 'Sodium PCA water retention', short: 'Sodium PCA', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'sodiumpca', act: 'sodiumpca',
    shopIds: ['sodium-pca'],
    ing: 'Sodium PCA', ingNote: 'Part of skin\'s own NMF · holds water in the stratum corneum',
    prod: 'Cetaphil Daily Hydrating Lotion', dose: 'Twice a day',
    how: ['Spread thin after cleansing, before it dries', 'Use less on a shiny T-zone'],
    bans: ['Wiping first with an alcohol toner', 'Sunscreen with no moisturizer underneath'],
    tip: 'For shiny-outside, dry-inside skin, hydrating lotion first and cream only on the cheeks.',
    am: ['Hydrating lotion', 'Moisturizer'], pm: ['Hydrating lotion', 'Moisturizer']
  },
  {
    id: 'hyd-trehalose', name: 'Trehalose water retention', short: 'Trehalose', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'trehalose', act: 'trehalose',
    shopIds: ['trehalose'],
    ing: 'Trehalose', ingNote: 'Sugar-based humectant · slows water loss',
    prod: 'A trehalose hydrating ampoule', dose: 'Twice a day',
    how: ['2–3 drops on dry skin and spread', 'Cover with a cream right away'],
    bans: ['Ampoule with nothing on top', 'Sitting in front of a heater afterwards'],
    tip: 'In dry indoor air, always follow the ampoule with a cream.',
    am: ['Hydrating ampoule', 'Moisturizer'], pm: ['Hydrating ampoule', 'Moisturizer']
  },
  {
    id: 'hyd-propanediol', name: 'Propanediol light moisture', short: 'Propanediol', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'propanediol', act: 'propanediol',
    shopIds: ['propanediol'],
    ing: 'Propanediol', ingNote: 'Humectant and solvent · better spread and delivery',
    prod: 'A propanediol-based moisturizing cream', dose: 'Twice a day',
    how: ['Spread thin and light', 'Start on the cheeks if it feels sticky'],
    bans: ['Skipping moisture because you dislike stickiness', 'Layering several products at once'],
    tip: 'If you dislike the stickiness, keep the cream thin and on the cheeks only.',
    am: ['Moisturizing cream'], pm: ['Moisturizing cream']
  },
  {
    id: 'hyd-butyleneglycol', name: 'Butylene glycol toner', short: 'Butylene glycol', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'butyleneglycol', act: 'butyleneglycol',
    shopIds: ['butylene-glycol'],
    ing: 'Butylene glycol', ingNote: 'Dewy feel · dissolves and disperses ingredients',
    prod: 'Round Lab 1025 Dokdo Toner', dose: 'Twice a day',
    how: ['Press the toner in with your palms after cleansing', 'Cover with a moisturizer once absorbed'],
    bans: ['Toner with no moisturizer after', 'Rubbing it off with a cotton pad'],
    tip: 'To smooth texture, press it in with your hands instead of wiping.',
    am: ['Toner', 'Moisturizer'], pm: ['Toner', 'Moisturizer']
  },

  /* ---- barrier and oil-protection ingredients (Q2-BR → result) ----
     Same nine as PART 2 (BARRIER). */
  {
    id: 'barrier-ceramide', name: 'Ceramide barrier repair', short: 'Ceramide', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'ceramide', act: 'barrier',
    shopIds: ['ceramide'],
    ing: 'Ceramide', ingNote: 'Fills stratum corneum lipids · repairs a broken barrier',
    prod: 'CeraVe Moisturizing Cream or Illiyoon Ceramide Ato Concentrate', dose: 'Twice a day · within 3 minutes of washing',
    how: ['Spread thin within 3 minutes of washing', 'Add another layer on dry areas'],
    bans: ['Layering it over exfoliation on the same day', 'Pairing with strongly fragranced products'],
    tip: 'When the barrier is broken, stop retinol and exfoliation first.',
    am: ['Ceramide cream'], pm: ['Ceramide cream']
  },
  {
    id: 'barrier-cholesterol', name: 'Cholesterol lipid balance', short: 'Cholesterol', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'cholesterol', act: 'barrier',
    shopIds: ['cholesterol'],
    ing: 'Cholesterol', ingNote: 'Third barrier lipid · supports the protective film',
    prod: 'A ceramide, cholesterol and fatty acid lipid serum', dose: 'Twice a day · before cream',
    how: ['Layer a thin amount with a ceramide product', '2–3 drops before the cream step'],
    bans: ['Lipid serum with the cream skipped', 'Stacking several lipid products at once'],
    tip: 'The classic balance is ceramides, cholesterol and fatty acids at roughly 3:1:1.',
    am: ['Lipid serum', 'Moisturizer'], pm: ['Lipid serum', 'Moisturizer']
  },
  {
    id: 'barrier-fattyacids', name: 'Fatty acids for soft texture', short: 'Fatty acids', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'fattyacids', act: 'barrier',
    shopIds: ['fatty-acids'],
    ing: 'Fatty acids (linoleic acid)', ingNote: 'Builds lipid structure · softens rough texture',
    prod: 'A rosehip or linoleic-rich facial oil', dose: '2–3 drops at night',
    how: ['Mix 1–2 drops into the cream', 'A thin layer only on rough cheeks and around the mouth'],
    bans: ['Pouring oil generously over the whole face', 'Using oil opened more than 6 months ago'],
    tip: 'Use oil within 6 months of opening and throw it out if it smells rancid.',
    am: ['Moisturizer'], pm: ['1 drop oil + cream']
  },
  {
    id: 'barrier-squalane', name: 'Squalane light oil film', short: 'Squalane', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'squalane', act: 'barrier',
    shopIds: ['squalane'],
    ing: 'Squalane', ingNote: 'Light oil film · low-stick emollient',
    prod: 'The Ordinary 100% Plant-Derived Squalane', dose: 'Twice a day',
    how: ['Spread thin after a hydrating serum', 'Skip the T-zone if it looks shiny'],
    bans: ['Skipping oil because you dislike stickiness', 'Layering several oils'],
    tip: 'A thin layer over a hydrating serum gives an oil film without stickiness.',
    am: ['Hydrating serum', 'Squalane'], pm: ['Hydrating serum', 'Squalane', 'Moisturizer']
  },
  {
    id: 'barrier-shea', name: 'Shea butter seal for very dry skin', short: 'Shea butter', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'shea', act: 'barrier',
    shopIds: ['shea-butter'],
    ing: 'Shea butter', ingNote: 'Rich plant butter · moisture seal for very dry skin',
    prod: 'The Body Shop Shea Body Butter', dose: 'Twice a day · arms and legs',
    how: ['Apply generously within 3 minutes of showering', 'On the face use only what is left on your fingers'],
    bans: ['A thick layer on the face overnight', 'Generous amounts on back acne'],
    tip: 'On the face use a small amount on the cheeks; arms and legs can take plenty.',
    am: ['Body lotion'], pm: ['Shea body butter']
  },
  {
    id: 'barrier-phytosphingosine', name: 'Phytosphingosine barrier care', short: 'Phytosphingosine', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'phytosphingosine', act: 'barrier',
    shopIds: ['phytosphingosine'],
    ing: 'Phytosphingosine', ingNote: 'Ceramide precursor lipid · barrier and condition',
    prod: 'A low-pH barrier cream with phytosphingosine', dose: 'Twice a day',
    how: ['Spread thin before the skin dries', 'Start on the sensitive cheeks'],
    bans: ['Exfoliating while it stings', 'Starting two new products in the same week'],
    tip: 'If redness spreads for more than 3 days, get it looked at first.',
    am: ['Barrier cream'], pm: ['Barrier cream']
  },
  {
    id: 'barrier-petrolatum', name: 'Petrolatum occlusive seal', short: 'Petrolatum', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'petrolatum', act: 'occlusive',
    shopIds: ['vaseline'],
    ing: 'Petrolatum (Vaseline)', ingNote: 'Strong occlusive seal · blocks water loss',
    prod: 'Vaseline Healing Jelly', dose: 'Twice a day on cracked areas',
    how: ['A thin layer over the moisturizer', 'Thicker on cracked areas'],
    bans: ['A thick layer over the whole face', 'Covering a pimple or breakout with it'],
    tip: 'Thin over the whole face, thicker only on cracks.',
    am: ['Moisturizer'], pm: ['Moisturizer', 'Vaseline']
  },
  {
    id: 'barrier-mineraloil', name: 'Mineral oil mild film', short: 'Mineral oil', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'mineraloil', act: 'occlusive',
    shopIds: ['mineral-oil'],
    ing: 'Mineral oil', ingNote: 'Stable oil film · refined oil for moisture',
    prod: 'Johnson\'s Baby Oil (fragrance-free if you prefer)', dose: 'Once or twice a day',
    how: ['Spread with your palms over damp skin', 'Start on dry areas after showering'],
    bans: ['A heavy layer on the face', 'Strongly fragranced oil on a sensitive face'],
    tip: 'If the fragrance bothers you, switch to a fragrance-free baby oil.',
    am: ['Body lotion'], pm: ['Baby oil']
  },
  {
    id: 'barrier-dimethicone', name: 'Dimethicone smooth film', short: 'Dimethicone', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'dimethicone', act: 'barrier',
    shopIds: ['dimethicone'],
    ing: 'Dimethicone', ingNote: 'Smooth silicone film · spread and texture',
    prod: 'Cetaphil Moisturizing Cream', dose: 'Twice a day',
    how: ['Spread thin and let it absorb after cleansing', 'Before makeup, follow the direction of the skin'],
    bans: ['Layering acids over silicone products', 'Leaving it on more than a day without washing'],
    tip: 'Keep the silicone layer thin and wash it off cleanly with lukewarm water at night.',
    am: ['Moisturizer'], pm: ['Moisturizer']
  },

  /* ---- brightening ingredients (Q2-BRI → result) ----
     Same nine as PART 3 (BRIGHT). */
  {
    id: 'bright-vitaminc', name: 'Vitamin C antioxidant brightening', short: 'Vitamin C', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'vitaminc', act: 'vitaminc',
    shopIds: ['vitaminc'],
    ing: 'Vitamin C', ingNote: 'Strong antioxidant · melanin and tone',
    prod: 'COSRX The Vitamin C 23 Serum or Timeless 20% C + E Ferulic', dose: 'Morning · 2–3 drops',
    how: ['2–3 drops on dry skin after cleansing', 'Always cover with sunscreen afterwards'],
    bans: ['Layering exfoliation over vitamin C', 'Using a bottle left out in the light'],
    tip: 'Morning vitamin C only works on marks together with sunscreen.',
    am: ['Vitamin C serum', 'Moisturizer'], pm: ['Moisturizer']
  },
  {
    id: 'bright-niacinamide', name: 'Niacinamide for spots and oil', short: 'Niacinamide', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'niacinamide', act: 'niacinamide',
    shopIds: ['niacinamide'],
    ing: 'Niacinamide', ingNote: 'Blocks melanin transfer · oil and barrier multi-care',
    prod: 'The Ordinary Niacinamide 10% + Zinc 1%', dose: 'Twice a day',
    how: ['Spread thin over cheeks and forehead', 'Start with a small amount once a day'],
    bans: ['Stacking several high-strength products', 'Exfoliating while it stings'],
    tip: 'If 10% stings, start with 5%.',
    am: ['Niacinamide serum', 'Moisturizer'], pm: ['Niacinamide serum', 'Moisturizer']
  },
  {
    id: 'bright-arbutin', name: 'Alpha-arbutin for spots', short: 'Alpha-arbutin', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'arbutin', act: 'niacinamide',
    shopIds: ['alpha-arbutin'],
    ing: 'Alpha-arbutin', ingNote: 'Tyrosinase inhibitor · targets spots and melasma',
    prod: 'COSRX Alpha-Arbutin 2 Discoloration Care Serum', dose: 'Twice a day · spots only',
    how: ['A thin layer on spots and melasma', 'Finish with sunscreen during the day'],
    bans: ['Rubbing the spot area', 'Skipping sunscreen during the day'],
    tip: 'Pigment comes back with UV exposure. Sunscreen is half the job.',
    am: ['Arbutin serum', 'Moisturizer'], pm: ['Arbutin serum', 'Moisturizer']
  },
  {
    id: 'bright-tranexamic', name: 'Tranexamic acid for melasma and marks', short: 'Tranexamic acid', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'tranexamic', act: 'niacinamide',
    shopIds: ['tranexamic'],
    ing: 'Tranexamic acid', ingNote: 'Blocks inflammatory signals · melasma and marks',
    prod: 'A 5% tranexamic acid serum', dose: 'Twice a day',
    how: ['Spread thin over melasma and marks', 'Use less if there is redness'],
    bans: ['Layering it over irritated skin', 'Ampoule with no moisturizer after'],
    tip: 'Melasma needs at least 8 weeks of steady use to show a change.',
    am: ['Toning ampoule', 'Moisturizer'], pm: ['Toning ampoule', 'Moisturizer']
  },
  {
    id: 'bright-azelaic', name: 'Azelaic acid for acne marks', short: 'Azelaic acid', badge: 'Brightening ingredient', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'azelaic', act: 'azelaic',
    shopIds: ['azelaic'],
    ing: 'Azelaic acid', ingNote: 'Normalizes shedding, anti-inflammatory · acne red marks',
    prod: 'The Ordinary Azelaic Acid 10% or Paula\'s Choice 10%', dose: 'Once or twice a day',
    how: ['A thin layer on the marks only', 'Start every other day'],
    bans: ['Increasing the amount when it stings', 'Layering with AHA or BHA on the same day'],
    tip: 'If it stings, moisturize first and apply it thin on top.',
    am: ['Moisturizer'], pm: ['Azelaic acid cream', 'Moisturizer']
  },
  {
    id: 'bright-kojic', name: 'Kojic acid for overall tone', short: 'Kojic acid', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'kojic', act: 'niacinamide',
    shopIds: ['kojic-acid'],
    ing: 'Kojic acid', ingNote: 'Inhibits melanin enzymes · dull tone',
    prod: 'A kojic acid and niacinamide tone serum', dose: 'Once or twice a day',
    how: ['Spread thin over dull cheeks and forehead', 'Add sunscreen on top during the day'],
    bans: ['Using it as usual on a sensitive day', 'Layering with exfoliation on the same day'],
    tip: 'For sensitive skin, start once a day.',
    am: ['Tone serum', 'Moisturizer'], pm: ['Tone serum', 'Moisturizer']
  },
  {
    id: 'bright-glutathione', name: 'Glutathione tone care', short: 'Glutathione', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'glutathione', act: 'niacinamide',
    shopIds: ['glutathione'],
    ing: 'Glutathione', ingNote: 'Antioxidant found in the body · oxidative stress defense',
    prod: 'A glutathione and vitamin C ampoule', dose: 'Twice a day',
    how: ['Spread thin over the whole face after cleansing', 'Cover with a moisturizer'],
    bans: ['Ampoule with no moisturizer after', 'Staying up late and relying on antioxidants'],
    tip: 'Sleep and sun protection have to come with it for tone to look clearer.',
    am: ['Glutathione ampoule', 'Moisturizer'], pm: ['Glutathione ampoule', 'Moisturizer']
  },
  {
    id: 'bright-bisabolol', name: 'Alpha-bisabolol calming tone care', short: 'Bisabolol', badge: 'Brightening ingredient', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'bisabolol', act: 'soothing',
    shopIds: [],
    ing: 'Alpha-bisabolol', ingNote: 'Chamomile-derived calming · sensitive skin tone',
    prod: 'A calming cream with bisabolol in the formula', dose: 'Twice a day',
    how: ['Spread thin over sensitive areas', 'Only one new product every 3 days'],
    bans: ['Pairing with strongly fragranced products', 'Exfoliating while it stings'],
    tip: 'Bisabolol is often sold as a raw material — pick a calming cream that lists it in the ingredients.',
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'bright-butylresorcinol', name: '4-Butylresorcinol for stubborn pigment', short: '4-Butylresorcinol', badge: 'Brightening ingredient', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'butylresorcinol', act: 'soothing',
    shopIds: [],
    ing: '4-Butylresorcinol', ingNote: 'High-potency enzyme inhibitor · stubborn pigment',
    prod: 'A pigmentation-care cream with 4-butylresorcinol', dose: 'Once a day · spot only',
    how: ['A small amount only on deep spots', 'Stop right away if it irritates'],
    bans: ['Spreading over the whole face', 'Layering with other brightening products'],
    tip: 'This is for localized pigment. If it irritates, get it looked at first.',
    am: ['Moisturizer'], pm: ['Pigment cream', 'Moisturizer']
  },
  /* ---- wrinkle and firmness ingredients (Q2-WR → result) ----
     Same eight as PART 4 (WRINKLE). */
  {
    id: 'wr-retinol', name: 'Retinol for lines and turnover', short: 'Retinol', badge: 'Firmness ingredient', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'retinol', act: 'bakuchiol',
    shopIds: ['retinol'],
    ing: 'Retinol', ingNote: 'Vitamin A derivative · turnover, lines and texture',
    prod: 'The Ordinary Retinol 0.3% in Squalane or Differin Gel (adapalene)', dose: 'Night · 2–3 times a week',
    how: ['Apply a thin moisturizer first after cleansing', 'A pea-sized amount on top, spread thin'],
    bans: ['Layering with AHA or BHA on the same day', 'Daytime use before going out'],
    tip: 'If it stings or peels, rest a week and restart at twice a week.',
    am: ['Moisturizer'], pm: ['Retinol serum', 'Moisturizer']
  },
  {
    id: 'wr-retinal', name: 'Retinal for faster line care', short: 'Retinal', badge: 'Firmness ingredient', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'retinal', act: 'bakuchiol',
    shopIds: ['retinal'],
    ing: 'Retinal', ingNote: 'One step from active vitamin A · faster lines and sun damage care',
    prod: 'A 0.05% retinal serum', dose: 'Night · 1–2 times a week',
    how: ['Apply a small amount once the skin is fully dry', 'Cover with a thick moisturizer'],
    bans: ['Using it every day from the start', 'Using it on the same day as exfoliation'],
    tip: 'It acts faster than retinol, so start with 1–2 times a week.',
    am: ['Moisturizer'], pm: ['Retinal serum', 'Moisturizer']
  },
  {
    id: 'wr-retinylp', name: 'Retinyl palmitate starter care', short: 'Retinyl palmitate', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'retinylp', act: 'bakuchiol',
    shopIds: [],
    ing: 'Retinyl palmitate', ingNote: 'Mild vitamin A ester · early anti-aging',
    prod: 'An anti-aging cream with retinyl palmitate in the formula', dose: 'Once or twice a day',
    how: ['Spread thin over the whole face', 'One more layer around eyes and mouth'],
    bans: ['Stacking with a high-strength retinol', 'Daytime use without sunscreen'],
    tip: 'Retinyl palmitate is also sold as a raw material — pick a cream that lists it in the ingredients.',
    am: ['Anti-aging cream'], pm: ['Anti-aging cream']
  },
  {
    id: 'wr-peptide', name: 'Peptide firmness care', short: 'Peptide', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'peptide', act: 'barrier',
    shopIds: ['peptide'],
    ing: 'Peptide', ingNote: 'Amino acid protein fragments · firmness and condition',
    prod: 'COSRX The 6 Peptide Skin Booster Serum', dose: 'Twice a day · 3–4 drops',
    how: ['3–4 drops over the whole face after cleansing', 'One more layer on cheeks and smile lines'],
    bans: ['Serum with no moisturizer after', 'Stacking several peptide products'],
    tip: 'Peptides need consistency — keep going for 8 weeks.',
    am: ['Peptide serum', 'Moisturizer'], pm: ['Peptide serum', 'Moisturizer']
  },
  {
    id: 'wr-adenosine', name: 'Adenosine wrinkle care', short: 'Adenosine', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'adenosine', act: 'barrier',
    shopIds: ['adenosine'],
    ing: 'Adenosine', ingNote: 'Wrinkle-care functional ingredient · cell signaling',
    prod: 'An adenosine and vitamin C ampoule serum', dose: 'Once or twice a day',
    how: ['Spread thin over eye and mouth lines', 'Cover with a moisturizer'],
    bans: ['Confusing it with products that carry no functional claim', 'Layering with exfoliation on the same day'],
    tip: 'Adenosine is a recognized wrinkle-care functional ingredient in Korea, where most of this evidence comes from.',
    am: ['Adenosine serum', 'Moisturizer'], pm: ['Adenosine serum', 'Moisturizer']
  },
  {
    id: 'wr-bakuchiol', name: 'Bakuchiol gentle firmness care', short: 'Bakuchiol', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'bakuchiol', act: 'bakuchiol',
    shopIds: ['bakuchiol-b5'],
    ing: 'Bakuchiol', ingNote: 'Plant-based retinol alternative · firmness and texture',
    prod: 'A 5% bakuchiol ampoule', dose: 'Night · once a day',
    how: ['Spread thin over the whole face after cleansing', 'Cover with a moisturizer once absorbed'],
    bans: ['Using it with retinol on the same day', 'Layering with AHA or BHA'],
    tip: 'If retinol stung, start with bakuchiol instead.',
    am: ['Moisturizer'], pm: ['Bakuchiol ampoule', 'Moisturizer']
  },
  {
    id: 'wr-vitamine', name: 'Vitamin E antioxidant protection', short: 'Vitamin E', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'vitamine', act: 'barrier',
    shopIds: ['vitamin-e'],
    ing: 'Vitamin E', ingNote: 'Oil-soluble antioxidant · limits lipid oxidation',
    prod: 'A tocopherol vitamin E ampoule', dose: 'Once or twice a day · a small amount',
    how: ['1–2 drops on dry cheeks and around the mouth', 'Layer it after a vitamin C serum'],
    bans: ['A thick layer of oil over the whole face', 'Generous amounts on breakout areas'],
    tip: 'It is oil-soluble, so keep it to a small amount at the last step.',
    am: ['Vitamin C serum', 'Moisturizer'], pm: ['Vitamin E oil', 'Moisturizer']
  },
  {
    id: 'wr-ferulic', name: 'Ferulic acid antioxidant synergy', short: 'Ferulic acid', badge: 'Firmness ingredient', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'ferulic', act: 'vitaminc',
    shopIds: ['ferulic'],
    ing: 'Ferulic acid', ingNote: 'Plant antioxidant · works with vitamins C and E',
    prod: 'Timeless 20% Vitamin C + E Ferulic or a C-E-ferulic ampoule', dose: 'Morning · 2–3 drops',
    how: ['2–3 drops on dry skin after cleansing', 'Cover with sunscreen afterwards'],
    bans: ['Layering with exfoliation on the same day', 'Using an ampoule left out in the light'],
    tip: 'Ferulic acid keeps antioxidant activity going longer when paired with vitamins C and E.',
    am: ['Ferulic ampoule', 'Moisturizer'], pm: ['Moisturizer']
  },

  /* ---- exfoliating and pore ingredients (Q2-EX → result) ---- */
  {
    id: 'ex-salicylic', name: 'Salicylic acid for pore oil', short: 'Salicylic acid', badge: 'Exfoliating ingredient', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'salicylic', act: 'bha',
    shopIds: ['bha'],
    ing: 'Salicylic acid', ingNote: 'Oil-soluble BHA · oil and blackheads in pores',
    prod: 'Paula\'s Choice Skin Perfecting 2% BHA Liquid', dose: 'Evening · 2–3 times a week',
    how: ['Soak a cotton pad and wipe the T-zone only', 'Cover with a moisturizer once absorbed'],
    bans: ['Wiping the whole face every day', 'Daytime use without sunscreen'],
    tip: 'BHA at night, 2–3 times a week to start. Sunscreen the next day is a must.',
    am: ['Moisturizer'], pm: ['BHA toner', 'Moisturizer']
  },
  {
    id: 'ex-glycolic', name: 'Glycolic acid for texture', short: 'Glycolic acid', badge: 'Exfoliating ingredient', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'glycolic', act: 'aha',
    shopIds: ['aha-toner'],
    ing: 'Glycolic acid', ingNote: 'Small water-soluble AHA · buildup and texture',
    prod: 'The Ordinary Glycolic Acid 7% Exfoliating Toner', dose: 'Night · twice a week',
    how: ['Sweep a thin layer with a cotton pad after cleansing at night', 'Sunscreen generously the next morning'],
    bans: ['Using it with retinol or bakuchiol on the same day', 'Peeling flakes off by hand'],
    tip: 'The molecule is small and acts fast. Do not go beyond twice a week.',
    am: ['Moisturizer', 'Sunscreen'], pm: ['AHA toner', 'Moisturizer']
  },
  {
    id: 'ex-lactic', name: 'Lactic acid hydrating exfoliation', short: 'Lactic acid', badge: 'Exfoliating ingredient', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'lactic', act: 'aha',
    shopIds: ['lactic'],
    ing: 'Lactic acid', ingNote: 'Hydrating AHA · gentle smoothing',
    prod: 'The Ordinary Lactic Acid 5% + HA', dose: 'Night · 2–3 times a week',
    how: ['2–3 drops on cheeks and forehead at night', 'A thick moisturizer on top'],
    bans: ['Using it as usual on a very dry day', 'Stacking another AHA the same day'],
    tip: 'It hydrates as it exfoliates, so it suits dry skin well.',
    am: ['Moisturizer'], pm: ['Lactic serum', 'Moisturizer']
  },
  {
    id: 'ex-mandelic', name: 'Mandelic acid slow exfoliation', short: 'Mandelic acid', badge: 'Exfoliating ingredient', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'mandelic', act: 'aha',
    shopIds: ['mandelic'],
    ing: 'Mandelic acid', ingNote: 'Large-molecule AHA · slow, mild exfoliation',
    prod: 'The Ordinary Mandelic Acid 10% + HA', dose: 'Night · 1–2 times a week',
    how: ['Spread a thin layer at night', 'Start once a week'],
    bans: ['Using it every day', 'Stacking it with other AHA or BHA products on the same day'],
    tip: 'The molecule is large and acts slowly — start once a week and build up.',
    am: ['Moisturizer'], pm: ['Mandelic serum', 'Moisturizer']
  },
  {
    id: 'ex-pha', name: 'PHA gentle exfoliation', short: 'PHA', badge: 'Exfoliating ingredient', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'pha', act: 'pha',
    shopIds: ['pha-toner'],
    ing: 'PHA', ingNote: 'Hydrating exfoliation · AHA alternative for sensitive skin',
    prod: 'A gluconolactone PHA toner', dose: 'Once or twice a day',
    how: ['Sweep a cotton pad along the texture after cleansing', 'Cover with a moisturizer once absorbed'],
    bans: ['Stacking with AHA or BHA on the same day', 'Increasing the amount when it stings'],
    tip: 'If AHA stung, start with PHA.',
    am: ['PHA toner', 'Moisturizer'], pm: ['PHA toner', 'Moisturizer']
  },
  {
    id: 'ex-lha', name: 'LHA around the pores', short: 'LHA', badge: 'Exfoliating ingredient', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'lha', act: 'bha',
    shopIds: ['lha-pad'],
    ing: 'LHA', ingNote: 'Salicylic-derived, oil-soluble · buildup around pores',
    prod: 'LHA pore pads (Abib or similar)', dose: 'Evening · 2–3 times a week',
    how: ['Swipe gently over the nose and T-zone with the pad', 'Press instead of rubbing'],
    bans: ['Rubbing the whole cheek area', 'Stacking with other exfoliating products on the same day'],
    tip: 'LHA is in the salicylic family, so do not stack it with BHA on the same day.',
    am: ['Moisturizer'], pm: ['LHA pad', 'Moisturizer']
  },

  /* ---- soothing ingredients (Q2-SO → result) ---- */
  {
    id: 'so-centella', name: 'Centella calming and barrier', short: 'Centella', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'centella', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: 'Centella asiatica extract', ingNote: 'Classic soother · recovery and barrier',
    prod: 'SKIN1004 Madagascar Centella Ampoule or a cica cream', dose: 'Twice a day',
    how: ['Spread thin over red areas', 'Keep it in the fridge if it stings'],
    bans: ['Pairing with strongly fragranced products', 'Exfoliating while relying on calming alone'],
    tip: 'If redness spreads for more than 3 days, get it looked at first.',
    am: ['Cica cream'], pm: ['Cica cream']
  },
  {
    id: 'so-madecassoside', name: 'Madecassoside for irritation', short: 'Madecassoside', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'madecassoside', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: 'Madecassoside', ingNote: 'Key cica compound · calms irritation and protects',
    prod: 'A madecassoside cica cream', dose: 'Twice a day',
    how: ['Apply to irritated areas first', 'Cover with a moisturizer on top'],
    bans: ['Starting two new products in the same week', 'Rubbing it in when it stings'],
    tip: 'Check the ingredient list for madecassoside in cica products.',
    am: ['Cica cream'], pm: ['Cica cream']
  },
  {
    id: 'so-asiaticoside', name: 'Asiaticoside recovery care', short: 'Asiaticoside', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'asiaticoside', act: 'soothing',
    shopIds: [],
    ing: 'Asiaticoside', ingNote: 'Active cica component · recovery and condition',
    prod: 'A cica (centella) calming cream', dose: 'Twice a day',
    how: ['Spread thin over sensitive areas', 'Add another layer once absorbed'],
    bans: ['Using raw powder directly on the face', 'Exfoliating while the skin is sensitive'],
    tip: 'Asiaticoside is widely sold as a raw material — check the cica cream\'s ingredient list.',
    am: ['Cica cream'], pm: ['Cica cream']
  },
  {
    id: 'so-allantoin', name: 'Allantoin calming and protection', short: 'Allantoin', badge: 'Soothing ingredient', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'allantoin', act: 'soothing',
    shopIds: ['allantoin'],
    ing: 'Allantoin', ingNote: 'Protects and soothes · eases dryness and irritation',
    prod: 'A barrier calming cream with allantoin', dose: 'Twice a day',
    how: ['Apply over dry, irritated areas', 'Thin layers, several times, on flaky spots'],
    bans: ['A thick layer over an open wound', 'Pairing with fragranced products'],
    tip: 'Allantoin appears in many calming creams and ointments.',
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'so-greentea', name: 'Green tea antioxidant calming', short: 'Green tea', badge: 'Soothing ingredient', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'greentea', act: 'soothing',
    shopIds: ['green-tea'],
    ing: 'Green tea extract', ingNote: 'Catechin polyphenols · antioxidant, calming, oil',
    prod: 'Innisfree Green Tea Seed Hyaluronic Serum', dose: 'Twice a day',
    how: ['Spread thin over the whole face after cleansing', 'Use less on an oily T-zone'],
    bans: ['Using green tea powder directly on the face', 'Squeezing breakouts and relying on calming alone'],
    tip: 'Green tea is good when you want calming and oil control together.',
    am: ['Green tea serum', 'Moisturizer'], pm: ['Green tea serum', 'Moisturizer']
  },
  {
    id: 'so-oatmeal', name: 'Oatmeal for very dry, itchy skin', short: 'Colloidal oatmeal', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'oatmeal', act: 'soothing',
    shopIds: ['oatmeal'],
    ing: 'Colloidal oatmeal', ingNote: 'Fine oat barrier · very dry, itchy skin',
    prod: 'Aveeno Skin Relief Moisturizing Lotion', dose: '2–3 times a day',
    how: ['A thick layer within 3 minutes of showering', 'Add more on itchy areas'],
    bans: ['Substituting a fragranced lotion', 'Rubbing scratched areas'],
    tip: 'Choose a fragrance-free colloidal oatmeal product.',
    am: ['Oatmeal lotion'], pm: ['Oatmeal lotion']
  },
  {
    id: 'so-aloe', name: 'Aloe vera for heat and water', short: 'Aloe vera', badge: 'Soothing ingredient', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'aloe', act: 'soothing',
    shopIds: ['aloe'],
    ing: 'Aloe vera', ingNote: 'Polysaccharide water · heat and dryness',
    prod: 'A 90%+ aloe soothing gel', dose: 'Whenever needed, thin',
    how: ['Spread thin over hot areas', 'Cover with a moisturizer once absorbed'],
    bans: ['Gel with nothing on top, left to dry', 'Gels with a lot of alcohol'],
    tip: 'Gel only adds water, so always seal it with a cream.',
    am: ['Watery gel', 'Moisturizer'], pm: ['Watery gel', 'Moisturizer']
  },
  {
    id: 'so-licorice', name: 'Licorice root for red tone', short: 'Licorice root', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'licorice', act: 'soothing',
    shopIds: ['licorice'],
    ing: 'Licorice root extract', ingNote: 'Calming plus melanin inhibition · red tone',
    prod: 'A licorice and hyaluronic soothing ampoule', dose: 'Twice a day',
    how: ['Spread thin over red cheeks and marks', 'Add sunscreen during the day'],
    bans: ['Layering it over irritated areas', 'Rubbing pigment areas'],
    tip: 'Good when you see red tone and marks together. Sunscreen is half the job.',
    am: ['Licorice ampoule', 'Moisturizer'], pm: ['Licorice ampoule', 'Moisturizer']
  },
  {
    id: 'so-bisabolol', name: 'Bisabolol protection for red skin', short: 'Bisabolol', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'bisabolol', act: 'soothing',
    shopIds: [],
    ing: 'Bisabolol', ingNote: 'Chamomile calming · protects red, irritated skin',
    prod: 'A calming cream with bisabolol in the formula', dose: 'Twice a day',
    how: ['Spread thin over red, irritated areas', 'Only one new product every 3 days'],
    bans: ['Pairing with strongly fragranced products', 'Exfoliating while it stings'],
    tip: 'Bisabolol is sold as a raw material — pick a calming cream that lists it.',
    am: ['Calming cream'], pm: ['Calming cream']
  },

  /* ---- antioxidant ingredients (Q2-AO → result) ---- */
  {
    id: 'ao-q10', name: 'Coenzyme Q10 aging defense', short: 'Coenzyme Q10', badge: 'Antioxidant ingredient', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'q10', act: 'barrier',
    shopIds: ['coq10'],
    ing: 'Coenzyme Q10', ingNote: 'Cell energy and antioxidant · aging and firmness',
    prod: 'A coenzyme Q10 ampoule serum', dose: 'Once or twice a day',
    how: ['2–3 drops over the whole face after cleansing', 'Cover with a moisturizer'],
    bans: ['Stacking with retinol on the same day', 'Ampoule with nothing on top, left to dry'],
    tip: 'Q10 works well when you want antioxidant and firmness care together.',
    am: ['Q10 serum', 'Moisturizer'], pm: ['Q10 serum', 'Moisturizer']
  },
  {
    id: 'ao-resveratrol', name: 'Resveratrol oxidative defense', short: 'Resveratrol', badge: 'Antioxidant ingredient', status: 'sensitive', kind: 'ao', cat: 'wrinkle',
    aoId: 'resveratrol', act: 'barrier',
    shopIds: ['resveratrol'],
    ing: 'Resveratrol', ingNote: 'Grape polyphenol · defends against oxidative stress',
    prod: 'The Ordinary Resveratrol 3% + Ferulic Acid 3%', dose: 'Night · 2–3 drops',
    how: ['2–3 drops over the whole face in the evening', 'Cover with a moisturizer'],
    bans: ['Keeping it in a bright spot for months', 'Layering with vitamin C on the same day'],
    tip: 'It is sensitive to light and heat — keep it cool and use within 3 months.',
    am: ['Moisturizer'], pm: ['Resveratrol serum', 'Moisturizer']
  },
  {
    id: 'ao-astaxanthin', name: 'Astaxanthin photoaging defense', short: 'Astaxanthin', badge: 'Antioxidant ingredient', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'astaxanthin', act: 'barrier',
    shopIds: ['astaxanthin'],
    ing: 'Astaxanthin', ingNote: 'Marine carotenoid · strong photoaging defense',
    prod: 'An astaxanthin capsule serum', dose: 'Once or twice a day',
    how: ['2–3 drops in the morning', 'Cover with sunscreen afterwards'],
    bans: ['Relying on astaxanthin instead of sunscreen', 'Getting a heavily colored product on white clothes'],
    tip: 'It is an antioxidant, not a sunscreen. Sunscreen goes on separately.',
    am: ['Astaxanthin serum', 'Moisturizer'], pm: ['Moisturizer']
  },
  {
    id: 'ao-catechin', name: 'Green tea catechin breakout defense', short: 'Green tea catechin', badge: 'Antioxidant ingredient', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'catechin', act: 'soothing',
    shopIds: ['catechin'],
    ing: 'Green tea catechin', ingNote: 'Signature polyphenol · environment and breakout defense',
    prod: 'A green tea catechin serum', dose: 'Twice a day',
    how: ['Spread thin over the whole face after cleansing', 'One more layer on oily areas'],
    bans: ['Squeezing a breakout and applying over it', 'Using green tea powder directly on the face'],
    tip: 'A product that states its catechin content is easier to manage.',
    am: ['Green tea serum', 'Moisturizer'], pm: ['Green tea serum', 'Moisturizer']
  }
];
/* ---------------- red flags — signs that a doctor comes first ----------------
   Shown at the very top of the first screen. If even one applies, a visit comes before home care. */

var RED_FLAGS = {
  skin: {
    k: 'RED FLAG',
    t: 'Stop the treatment and home care and see a dermatologist',
    items: [
      'You have a fever of 38 °C (100.4 °F) or higher',
      'Redness or swelling is spreading fast',
      'Severe pain, pus or oozing is getting worse',
      'Blisters have formed'
    ],
    sub: 'If even one applies, a visit today comes first. Wash the treatment off and put nothing else on.'
  },
  eye: {
    k: 'RED FLAG',
    t: 'Stop the warm compress and see an eye doctor',
    items: [
      'Your eye hurts and feels strongly irritated',
      'Your vision is blurred or looks different',
      'Redness or discharge has clearly increased'
    ],
    sub: 'If any of these apply, see an eye doctor today. Take out contact lenses and do not rub your eyes.'
  }
};

/* "What bothers you most today" chips in the My Log tab */
var LOG_STATES = ['blackhead', 'red', 'pus', 'mild', 'redness', 'open', 'mark', 'flake-dry', 'dry-watery', 'flush', 'itch-follicle', 'heat-flush', 'pore-oily', 'comedo-black', 'wrinkle-dry', 'pore-hair', 'scalp-dry', 'scalp-oily', 'kp-rough', 'callus-thick', 'eye-mgd', 'eye-lid'];

function resultById(id) {
  for (var i = 0; i < RESULTS.length; i++) {
    if (RESULTS[i].id === id) return RESULTS[i];
  }
  return null;
}

/* Every ingredient family a result touches — main act plus any co-acts */
function actsOf(r) {
  if (!r) return [];
  if (r.acts && r.acts.length) return r.acts.slice();
  return (r.act && r.act !== 'none') ? [r.act] : [];
}

/* Entries saved by older versions (sg_log_*) still resolve the same way */
function stateById(id) {
  return resultById(id);
}

/* ---------------- home care rules (3 lines per result id) ----------------
   Real-world habits that ingredients alone cannot replace. Shown with results and combined plans. */

var HOME = {
  blackhead: ['Do not squeeze by hand or scrub with a pad', 'Change the pillowcase once a week', 'Cleanse for 30 seconds with lukewarm water'],
  red: ['Leave it alone', 'A cool saline compress for 5 minutes on the bump', 'Change the pillowcase daily'],
  pus: ['Wash your hands afterwards and do not touch it again', 'Change the pillowcase daily', 'If it swells or you feel feverish, get seen'],
  mild: ['Skip toner pads, milky toners and sheet masks', 'Pat off water only, then moisturize right away', 'One new product every 3 days'],
  redness: ['Do not rub the red areas', 'Sunscreen SPF 30+ during the day', 'One new product every 3 days'],
  open: ['Do not touch it — just keep a patch on', 'Change the patch as soon as it fills', 'Skip the sauna and workouts for a day'],
  healed: ['Do not pick the scab — let it come off', 'Keep that spot out of the sun', 'A thin layer of moisturizer twice a day'],
  pie: ['Sunscreen and a hat during the day', 'Leave the marks alone', 'Do not add another exfoliating product'],
  mark: ['Sunscreen even indoors', 'Avoid 11 a.m. to 3 p.m. sun', 'If nothing changes in 2 months, get seen'],
  dry: ['Thin layers of moisturizer 2–3 times a day', 'Do not peel flakes by hand', 'Do not add a new exfoliant'],
  burn: ['Wash the treatment off and apply nothing', 'Cool with a chilled saline compress', 'Blisters mean get seen'],
  urgent: ['Rinse the rest of the treatment off with lukewarm water', 'Do not scratch or rub', 'See a dermatologist today'],
  'flake-oil': ['Do not squeeze the T-zone', 'Do not overuse cleansing oil', 'Exfoliate 2–3 times a week at most'],
  'flake-dry': ['Soak flakes rather than peeling them', 'Cover flakes with a moisturizer', 'Pause retinol and scrubs'],
  'flake-dull': ['Exfoliate at night only', 'Avoid rubbing cleansers', 'Keep it to 2–3 times a week'],
  'dry-watery': ['Avoid alcohol toners', 'Do not double cleanse with a stripping wash', 'Seal a hydrating serum with cream'],
  'dry-tight': ['Thick moisturizer, 2–3 times a day', 'Leave flakes alone for 2 weeks', 'Keep baths under 10 minutes'],
  'dry-lift': ['Get to sleep before 11 p.m.', 'Daily sunscreen is the first line against lines', 'One new product every 3 days'],
  'dry-red': ['Fragrance-free products only', 'Rinse it off as soon as it reddens', 'One new product every 2 weeks'],
  flush: ['Avoid hot water, saunas and steam rooms', 'Cut back on alcohol and spicy food for now', 'Cool the neck and wrists when it flushes'],
  barrier: ['Stop retinol, vitamin C and exfoliation', 'One new product every 2 weeks', 'Rinse with lukewarm water if it stings'],
  'itch-follicle': ['Skip toner pads, milky toners and sheet masks', 'Change and wash the pillowcase', 'Do not scratch — moisturize instead'],
  'itch-dry': ['Pause exfoliation and retinol', 'Thick moisturizer 2–3 times a day', 'Cover scratched spots with moisturizer'],
  'itch-contact': ['Stop the new product immediately', 'Rinse gently with lukewarm water', 'Add no new products for 2 weeks'],
  'heat-sun': ['Rinse with lukewarm water as soon as you are home', 'Thin chilled aloe or water gel', 'Reapply sunscreen every 2–3 hours'],
  'heat-flush': ['Keep off heater vents and the room at 20–22 °C', 'Cut back on alcohol and spicy food for now', 'Cool the neck and wrists to bring the heat down'],
  'heat-inflamed': ['Leave the bump alone', 'A chilled saline compress for 5 minutes', 'If it swells with fever, do not squeeze — get seen'],
  'pore-oily': ['Do not squeeze oil out by hand', 'Cleanse the T-zone 30 seconds with lukewarm water', 'Change the pillowcase once a week'],
  'pore-loose': ['Apply to the cheeks in upward strokes', 'Daily sunscreen helps prevent pore sagging', 'Start new retinol every other night'],
  'comedo-black': ['No pore strips or hand squeezing', 'BHA at night, 2–3 times a week only', 'Keep the nose area to a 30-second cleanse'],
  'comedo-white': ['Do not squeeze with needles or hands', 'Soften with warm water for a minute, then wash', 'One new exfoliant every 3 days'],
  'wrinkle-dry': ['Moisturize within 3 minutes of washing', 'One more layer of cream around eyes and mouth', 'Use a humidifier in winter'],
  'wrinkle-lift': ['Sweep cheeks up and chin down', 'Get to sleep before 11 p.m.', 'Daily sunscreen is the first line against lines'],
  'pore-hair': ['Do not squeeze or pull with tweezers', 'Emulsify cleansing oil for a minute, then rinse lukewarm', 'Check in bright light whether it is hair'],
  'pore-hair-shave': ['Shave once, in the direction of hair growth', 'No exfoliation right after shaving', 'Give plucking and waxing 2 weeks off'],
  'scalp-dry': ['Lukewarm water, rinse within a minute', 'Use fingertips only on the scalp', 'Dry the scalp right after washing'],
  'scalp-oily': ['Leave the lather on the scalp 3–5 minutes', 'Put conditioner on the ends only', 'Change the pillowcase once a week'],
  'scalp-bump': ['Do not squeeze or scratch the bump', 'Dry the scalp right after washing', 'Give hats and headsets a day off'],
  'scalp-folliculitis': ['Keep conditioner and oil off the scalp', 'Change the pillowcase twice a week', 'Dry the scalp right after washing'],
  'kp-rough': ['No scrub mitts or coarse scrubs', 'Body lotion within 3 minutes of showering', 'Do not pick the bumps'],
  'kp-red': ['Avoid hot water and saunas', 'A thin layer within 3 minutes of showering', 'Exfoliate every other day to start'],
  'callus-thick': ['No blades or razors on dry feet', 'Soak in warm water, then apply cream', 'Cotton socks over the cream overnight'],
  'wash-oily': ['Lather fully in your hands', 'Start at the T-zone and rinse within 30 seconds', 'Moisturize within 3 minutes of washing'],
  'wash-dry': ['In the morning, water only', 'Keep the evening wash to 30 seconds', 'Moisturize within 3 minutes'],
  'wash-sensitive': ['Fragrance-free cleansers only', 'Keep water at 32–34 °C (90–93 °F)', 'Calm and moisturize within 3 minutes'],
  'wash-blackhead': ['Oil cleanse only on sunscreen days', '2–3 pumps of oil on dry hands', 'Keep the second cleanse to 10 seconds'],
  'wash-body': ['Wash with your hands instead of a scrub mitt', 'Moisturize within 3 minutes of showering', 'Conditioner on the ends below the ears only'],
  'eye-mgd': ['Warm compress at about 40 °C for up to 15 minutes', 'Afterwards wipe only the lid margin', 'Keep heater air off your eyes'],
  'eye-lid': ['Every 20 minutes look far away and blink', 'Remove eye makeup cleanly at night', 'Keep humidity at 45–50%'],
  'heel-crack': ['Do not pull the cracks open', 'Petrolatum and socks after soaking', 'Do not walk barefoot on dry floors'],
  'hyd-ha': ['Apply while the skin is still damp', 'Seal it with a cream', 'One more layer in dry indoor air'],
  'hyd-glycerin': ['Apply within 3 minutes of showering', 'Build up two thin layers', 'Add a cream layer in winter'],
  'hyd-panthenol': ['Fragrance-free products only', 'Rinse right away if it stings', 'One new product every 2 weeks'],
  'hyd-betaglucan': ['Start on red areas with a thin layer', 'Pause exfoliation for now', 'If it spreads for more than 3 days, get seen'],
  'hyd-urea': ['10% products on arms and legs only', 'A thick layer within 3 minutes of showering', 'Do not pull cracks open'],
  'hyd-sodiumpca': ['Apply before the skin dries', 'Use less on the T-zone', 'No alcohol toners'],
  'hyd-trehalose': ['Cover the ampoule with a cream', 'Do not sit in front of heater air', 'Keep indoor humidity at 45–50%'],
  'hyd-propanediol': ['Start thin on the cheeks', 'Never skip moisturizer', 'One new product at a time'],
  'hyd-butyleneglycol': ['Press the toner in with your palms', 'Do not stop at the toner', 'Do not wipe with a cotton pad'],
  'barrier-ceramide': ['A thin layer within 3 minutes of washing', 'Pause retinol and exfoliation', 'Keep off heater vents'],
  'barrier-cholesterol': ['Pair lipid products with ceramides', 'One new product every 2 weeks', 'Avoid strongly fragranced products'],
  'barrier-fattyacids': ['Use oil within 6 months of opening', 'Throw it out if it smells rancid', 'Small amounts on breakout areas'],
  'barrier-squalane': ['One thin layer after the serum', 'Skip the T-zone if it looks shiny', 'Add a cream layer in winter'],
  'barrier-shea': ['A thick layer within 3 minutes of showering', 'Small amounts on the cheeks only', 'Avoid back-acne areas'],
  'barrier-phytosphingosine': ['Fragrance-free products only', 'Rinse right away if it stings', 'If red for more than 3 days, get seen'],
  'barrier-petrolatum': ['Thin over the whole face, thick on cracks', 'Do not pull cracks open', 'Do not cover breakouts with it'],
  'barrier-mineraloil': ['Spread with your palms over damp skin', 'Small amounts on the face, generous on the body', 'Avoid fragranced oil on the face'],
  'barrier-dimethicone': ['Wash it off cleanly with lukewarm water at night', 'Do not layer acids on the same day', 'Spread thin and let it absorb'],
  'bright-vitaminc': ['Vitamin C in the morning, with sunscreen', 'Keep the serum in the fridge', 'Use within 3 months of opening'],
  'bright-niacinamide': ['Start with a small amount once a day', 'Switch to 5% if it stings', 'Do not layer acids on the same day'],
  'bright-arbutin': ['Sunscreen comes first for marks', 'Keep arbutin going for 8 weeks', 'One new brightening product at a time'],
  'bright-tranexamic': ['Leave marks alone apart from applying', 'Sunscreen and a hat during the day', 'If nothing changes in 2 months, get seen'],
  'bright-azelaic': ['Split morning and evening, thin layers', 'Moisturize first if it stings', 'Pause AHA and BHA'],
  'bright-kojic': ['Once a day on sensitive days', 'Sunscreen on top during the day', 'Rinse right away if irritated'],
  'bright-glutathione': ['Get to sleep before 11 p.m.', 'Sunscreen even indoors', 'Smoking and alcohol cost you tone'],
  'bright-bisabolol': ['Fragrance-free products only', 'Rinse with lukewarm water if it stings', 'One new product every 3 days'],
  'bright-butylresorcinol': ['Small amounts on the spot only', 'Stop right away if irritated', 'If unchanged after 2 months, get seen'],
  'wr-retinol': ['Night only, after a moisturizer', 'Sunscreen generously the next day', 'Rest a week if it stings'],
  'wr-retinal': ['Start with small amounts 1–2 times a week', 'Avoid AHA and BHA on the same day', 'A thick moisturizer on the night you use it'],
  'wr-retinylp': ['Do not stack with high-strength retinol', 'Daily sunscreen is the first line against lines', 'A thin extra layer around eyes and mouth'],
  'wr-peptide': ['Cover the serum with a moisturizer', 'Keep it up for 8 weeks', 'One new product every 2 weeks'],
  'wr-adenosine': ['Focus on eye and mouth lines', 'Avoid the same day as exfoliation', 'Sunscreen even indoors'],
  'wr-bakuchiol': ['A thin layer at night only', 'Do not stack with retinol on the same day', 'One new product every 3 days'],
  'wr-vitamine': ['A small amount at the last step', 'Layer it after vitamin C', 'Use oil within 6 months of opening'],
  'wr-ferulic': ['Morning, followed by sunscreen', 'Keep the ampoule in the fridge', 'Avoid the same day as exfoliation'],
  'ex-salicylic': ['Evenings, 2–3 times a week only', 'Sunscreen the next day', 'Do not rub around the nose'],
  'ex-glycolic': ['No more than twice a week', 'Avoid retinol on the same day', 'Sunscreen generously the next day'],
  'ex-lactic': ['Start with twice a week', 'A thick moisturizer on top', 'Rinse right away if it stings'],
  'ex-mandelic': ['Start once a week', 'Do not stack with other AHAs', 'Skip it on sensitive days'],
  'ex-pha': ['You can use it in the morning too', 'Avoid the same day as AHA or BHA', 'Do not peel flakes by hand'],
  'ex-lha': ['Wipe the T-zone gently only', 'Do not stack with BHA on the same day', 'Seal the pads and keep them cool'],
  'so-centella': ['Do not rub red areas', 'Fragrance-free products only', 'If it spreads for more than 3 days, get seen'],
  'so-madecassoside': ['Start on irritated areas', 'One new product every 2 weeks', 'Rinse with lukewarm water if it stings'],
  'so-asiaticoside': ['No raw powder directly on the face', 'Check cica creams by ingredient list', 'Stop right away if it stings'],
  'so-allantoin': ['Thin layers, several times, on flaky spots', 'Avoid fragranced products', 'Do not cover open wounds'],
  'so-greentea': ['Use less on the T-zone', 'Do not squeeze and rely on calming alone', 'One new product every 3 days'],
  'so-oatmeal': ['A thick layer within 3 minutes of showering', 'Add more when it itches', 'Do not rub scratched areas'],
  'so-aloe': ['Seal the gel with a cream', 'Keep it chilled when it flushes', 'Avoid gels with a lot of alcohol'],
  'so-licorice': ['Sunscreen and a hat during the day', 'Do not rub pigment areas', 'If nothing changes in 2 months, get seen'],
  'so-bisabolol': ['Fragrance-free products only', 'Rinse with lukewarm water if it stings', 'One new product every 3 days'],
  'ao-q10': ['A thin layer morning and evening', 'Avoid the same day as retinol', 'Cover with a moisturizer'],
  'ao-resveratrol': ['Keep it somewhere cool', 'Use within 3 months of opening', 'Space it out from vitamin C'],
  'ao-astaxanthin': ['Sunscreen separately, always', 'Small amounts of a strongly colored product', 'Apply in the morning before going out'],
  'ao-catechin': ['Do not squeeze breakouts', 'Pick a product that states catechin content', 'One new product every 3 days'],
};

/* Everyday home care for everyone — shown with every result and on the ingredient tab.
   t: one-line title, d: the reason and how-to in one line */
var HOMECARE_BASE = [
  {
    t: 'Chilled saline instead of ice',
    d: 'Ice irritates capillaries and worsens flushing · soak a cotton pad in pharmacy saline and chill it 5–10 minutes',
    shops: ['cotton-pad']
  },
  {
    t: 'Lukewarm 1-minute cleanse, water only in the morning',
    d: 'Hot water damages barrier lipids and sets oil off · keep it lukewarm or slightly cool, under a minute'
  },
  {
    t: 'Paper towel instead of a bath towel, plus a towel on the pillow',
    d: 'Use disposable paper instead of a damp bathroom towel · cover the pillow with a clean towel every night',
    shops: ['face-towel', 'pillowcase']
  },
  {
    t: 'Keep indoor humidity at 45–50%',
    d: 'When winter heating dries the air, use a humidifier or a wet towel to hold humidity',
    shops: ['humidifier']
  },
  {
    t: 'Two thin layers within 3 minutes of washing',
    d: 'Cut back on concentrated ampoules and oils — apply a hydrating or panthenol cream in two thin layers'
  }
];

function homeOf(id) {
  return HOME[id] || [];
}

/* ---------------- ingredient conflicts (combined plans) ----------------
   a·b: act names. When both are selected, show the "do not layer" tag.
   line: one line under the routine (only the first hit is used) */

var CONFLICTS = [
  { a: 'bha', b: ['bpo'], kind: 'schedule', tag: 'Salicylic × benzoyl peroxide', line: 'Do not use salicylic acid and benzoyl peroxide on the same day — alternate days.' },
  { a: 'aha', b: ['bha', 'pha'], kind: 'schedule', tag: 'AHA × BHA/PHA', line: 'Do not overlap AHA with BHA or PHA on the same day — one acid per day.' },
  { a: 'bha', b: ['pha'], kind: 'schedule', tag: 'BHA × PHA', line: 'Do not overlap BHA and PHA on the same day — one acid per day.' },
  { a: 'pha', b: ['bpo'], kind: 'schedule', tag: 'PHA × benzoyl peroxide', line: 'Skip the exfoliating toner on the same day as benzoyl peroxide and alternate.' },
  { a: 'aha', b: ['bpo'], kind: 'schedule', tag: 'AHA × benzoyl peroxide', line: 'Skip the exfoliating toner on the same day as benzoyl peroxide and alternate.' },
  { a: 'hydroquinone', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: 'Hydroquinone × exfoliation', line: 'Do not use hydroquinone and exfoliation on the same day, even at night.' },
  { a: 'bakuchiol', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: 'Retinoid/bakuchiol × exfoliation', line: 'Keep retinoids and exfoliation on different days.' },
  { a: 'azelaic', b: ['bha', 'aha', 'bpo'], tag: 'Azelaic × acids and peroxide', line: 'Split azelaic acid and acids or peroxide between morning and evening.' },
  { a: 'nsaid', b: ['bpo'], tag: 'Spot treatment × benzoyl peroxide', line: 'Do not layer two spot treatments on the same spot.' },
  { a: 'patch', b: ['bha', 'aha', 'pha', 'bpo', 'nsaid', 'azelaic', 'niacinamide', 'hydroquinone'], tag: 'Patch × any treatment', line: 'Put nothing but a patch on an open wound.' }
];

/* ---------------- combined-plan rules (top to bottom, first match wins) ----------------
   c.has(q1 id) · c.hasRes(result id) · c.actCount([act,...]) */

var MIX_RULES = [
  {
    id: 'urgent',
    test: function (c) { return c.hasRes('urgent'); },
    title: 'A doctor comes first right now',
    body: ['Blisters and severe swelling can signal contact dermatitis.', 'Stop every treatment and rinse with lukewarm water.'],
    short: 'Stop all treatments and acids today'
  },
  {
    id: 'open-wound',
    test: function (c) { return c.hasRes('open') && c.otherThan('open'); },
    title: 'Cover the popped area with a patch only',
    body: ['Put no treatment of any kind on the weeping spot.', 'Apply treatment only to the spots that have not popped.'],
    short: 'No treatment on open wounds — patch only'
  },
  {
    id: 'scalp-separate',
    test: function (c) {
      return (c.has('dandruff') || c.has('scalpacne')) &&
        (c.has('up') || c.has('torn') || c.has('flake') || c.has('comedo') || c.has('pore'));
    },
    title: 'Keep scalp products off your face',
    body: ['Scalp shampoo and tonic can sting if they reach face or back.', 'Keep face exfoliants and scalp products separate, and wash your hands.'],
    short: 'Keep scalp products off face and back'
  },
  {
    id: 'body-separate',
    test: function (c) {
      return (c.has('kp') || c.has('callus')) &&
        (c.has('up') || c.has('flake') || c.has('comedo') || c.has('pore') || c.has('wrinkle') || c.has('dryskin'));
    },
    title: 'Keep body exfoliants off your face',
    body: ['Do not put urea or lactic body lotion on your face.', 'Use separate products from your face AHA and BHA.'],
    short: 'Separate face and body exfoliants'
  },
  {
    id: 'hair-vs-plug',
    test: function (c) { return c.has('peachfuzz') && (c.has('comedo') || c.has('pore') || c.has('up')); },
    title: 'Hair does not squeeze out',
    body: ['Blackheads and pore hair need different care.', 'Stop plucking and pore strips — soften and calm first.'],
    short: 'Do not pull — identify, soften, calm'
  },
  {
    id: 'dry-flake',
    test: function (c) { return c.has('dryskin') && c.has('flake'); },
    title: 'Soak flakes instead of peeling them',
    body: ['PHA twice a week only, then seal with moisture.', 'Give scrubs a break for now.'],
    short: 'Exfoliate twice a week only'
  },
  {
    id: 'barrier',
    test: function (c) {
      return (c.has('up') || c.has('flake')) && (c.has('sting') || c.has('sensitive') || c.has('dryskin'));
    },
    title: 'Protect the barrier first',
    body: ['Fill the skin with moisture and calming first, then treat.', 'Keep treatments and exfoliation to twice a week or less, on spots only.'],
    short: 'Treatments twice a week or less, spot only'
  },
  {
    id: 'retinol-acne',
    test: function (c) { return c.has('wrinkle') && (c.has('up') || c.has('flake') || c.has('comedo') || c.has('pore')); },
    title: 'Split retinoids and acids across days',
    body: ['Retinol and bakuchiol at night only, BHA and AHA on other days.', 'Overlapping them stings and adds flakes.'],
    short: 'Retinoid at night · acids on alternate days'
  },
  {
    id: 'pore-clear-tighten',
    test: function (c) { return c.has('pore') && c.has('comedo'); },
    title: 'Separate the clearing day from the firming day',
    body: ['Clear pores with BHA one day and firm with retinol another.', 'Overlapping just adds irritation.'],
    short: 'Clear and firm on alternate days'
  },
  {
    id: 'acid',
    test: function (c) { return c.actCount(['bha', 'aha', 'pha', 'bpo']) > 1; },
    title: 'One acid or treatment per day',
    body: ['Do not overlap AHA, BHA and benzoyl peroxide on the same day.', 'One each evening, and rotate the rest on alternate days.'],
    short: 'Rotate acids on alternate days'
  },
  {
    id: 'pigment',
    test: function (c) { return c.has('scar') && (c.has('up') || c.has('flake') || c.has('torn')); },
    title: 'Sunscreen is first priority in the day',
    body: ['Brightening and exfoliation at night only, nothing overlapping in the day.', 'Do not skimp on SPF 30+ over the marks.'],
    short: 'Night care for marks + morning sunscreen'
  },
  {
    id: 'acne-red',
    test: function (c) { return c.has('sensitive') && c.has('up'); },
    title: 'Azelaic acid for both at once',
    body: ['For breakouts plus redness, azelaic acid covers both.', 'Do not layer spot treatments — pick one.'],
    short: 'Breakouts plus redness: azelaic acid alone'
  },
  {
    id: 'contact-stop',
    test: function (c) { return c.hasRes('itch-contact'); },
    title: 'Stop the new product first',
    body: ['Stop the product or mask that may be the cause right away.', 'Swelling, blisters or oozing means see someone today.'],
    short: 'Stop the suspect product, then calm'
  },
  {
    id: 'heat-itch',
    test: function (c) { return c.has('heat') && c.has('itchy'); },
    title: 'Cool it first, do not scratch',
    body: ['Cool with a cold wet towel for 2–3 minutes, then just moisturize.', 'Ice directly or scratching makes it more sensitive.'],
    short: 'Cool → moisturize → hands off'
  },
  {
    id: 'itch-active',
    test: function (c) {
      return c.has('itchy') && (c.has('flake') || c.has('up') || c.has('sting') || c.has('dryskin'));
    },
    title: 'When it itches, take the irritants out',
    body: ['Pause exfoliation, retinol and high-strength vitamin C.', 'Change the pillowcase and wash with lukewarm water within a minute.'],
    short: 'Pause acids, retinol and vitamin C'
  },
  {
    id: 'heat-acne',
    test: function (c) { return c.has('heat') && (c.has('up') || c.has('torn')); },
    title: 'Calm hot breakouts first',
    body: ['Do not layer treatments on hot spots — use one.', 'Cool with a cold towel, then apply to the spot only.'],
    short: 'Calm hot breakouts, then treat the spot'
  },
  {
    id: 'body-wash-first',
    test: function (c) { return c.has('dandruff') || c.has('scalpacne') || c.has('kp') || c.has('callus'); },
    title: 'The 3 minutes after washing matter most',
    body: ['Pat off a little water and apply within 3 minutes of showering.', 'Soak feet first, then apply a thick cream.'],
    short: 'Moisturize within 3 minutes of washing'
  },
  {
    id: 'base',
    test: function (c) { return true; },
    title: 'Do not start everything at once',
    body: ['Add one new product every 3 days.', 'Stop right away if it stings or reddens.'],
    short: 'One new product every 3 days'
  }
];
/* ---------------- OTC active reference (Ingredients tab) ----------------
   Global products you can actually buy in the US, not Korean pharmacy-only ointments. */

var OINTMENTS = [
  {
    id: 'sa2',
    name: 'Salicylic acid 2%',
    ing: 'Salicylic acid USP 2%',
    when: 'Congestion · blackheads',
    use: 'Once a day',
    key: 'Dissolves keratin and oil inside the pore',
    ban: 'Benzoyl peroxide · retinoid on the same day',
    cls: 'Non-steroidal · keratolytic',
    area: 'Face, spot only · not near eyes',
    term: 'Short term, 2–4 weeks',
    warn: 'Dryness and stinging · leave-on overuse irritates'
  },
  {
    id: 'bpo',
    name: 'Benzoyl peroxide 2.5–4%',
    ing: 'Benzoyl peroxide 2.5% (wash up to 4%)',
    when: 'Red, painful or pus-filled bumps',
    use: 'Once at night',
    key: 'Kills C. acnes with oxygen without antibiotics',
    ban: 'Salicylic acid · retinoid on the same day',
    cls: 'Antimicrobial (benzoyl peroxide) · not an antibiotic',
    area: 'Face, spot only · not near eyes',
    term: '2–4 weeks · not long term on its own',
    warn: 'Dryness, peeling, bleaching of fabric · ask a doctor in pregnancy'
  },
  {
    id: 'adapalene',
    name: 'Adapalene 0.1% (Differin Gel)',
    ing: 'Adapalene 0.1%',
    when: 'Recurring congestion and mild acne',
    use: 'Night · 2–3 times a week to start',
    key: 'Normalizes cell turnover so pores stay clear',
    ban: 'AHA · BHA · benzoyl peroxide on the same night',
    cls: 'OTC retinoid (third-generation)',
    area: 'Face, thin layer · not near eyes or mouth',
    term: '8–12 weeks, then reassess',
    warn: 'Dryness, flaking, sun sensitivity · use SPF daily'
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide 4–5%',
    ing: 'Niacinamide (vitamin B3)',
    when: 'Sensitive breakouts · oil and redness',
    use: 'Twice a day',
    key: 'Calms oil and redness with little irritation',
    ban: 'Open wounds · stacking high-strength acids',
    cls: 'Non-steroidal · vitamin B3 derivative',
    area: 'Face, full face is fine · not near eyes',
    term: 'Reassess after 4 weeks',
    warn: 'Stinging is uncommon · avoid 10%+ on sensitive skin'
  },
  {
    id: 'azelaic',
    name: 'Azelaic acid 10–20%',
    ing: 'Azelaic acid 10% (Rx up to 20%)',
    when: 'Breakouts with redness or marks',
    use: 'Once or twice a day',
    key: 'Handles bacteria, keratin and redness together',
    ban: 'AHA · BHA · benzoyl peroxide on the same day',
    cls: 'Non-steroidal · dicarboxylic acid',
    area: 'Face, spot or full face · not near eyes',
    term: 'Up to 8 weeks, then reassess',
    warn: 'Early stinging and redness are common'
  },
  {
    id: 'hydroquinone',
    name: 'Hydroquinone 2%',
    ing: 'Hydroquinone 2%',
    when: 'Brown or dark marks',
    use: 'Twice a day · marks only',
    key: 'Suppresses melanin production to fade marks',
    ban: 'Exfoliation · peels',
    cls: 'Skin-lightening agent · not a steroid',
    area: 'Marks only · not near eyes',
    term: 'Up to 2 months at a time',
    warn: 'Long-term use can cause rebound darkening · sunscreen mandatory'
  },
  {
    id: 'patch',
    name: 'Hydrocolloid patch',
    ing: 'Hydrocolloid dressing',
    when: 'Popped or weeping spot',
    use: '12–24 hours',
    key: 'Absorbs fluid and blocks outside bacteria and friction',
    ban: '—',
    cls: 'Medical device · hydrocolloid',
    area: 'The popped spot · not near eyes',
    term: 'Replace every 12–24 hours',
    warn: 'Heavy oozing, swelling or fever means get seen'
  }
];

/* ---------------- OTC active principles (safety note on the Ingredients tab) ----------------
   Only the shared principles from the AAD acne guideline and Korean dermatology guidance, one line each.
   The same principles apply to prescription or pharmacy products not listed here. */

var OINT_RULES = [
  { k: 'Antibiotics', v: 'Long-term use alone risks resistance — pair with benzoyl peroxide and keep the course short as prescribed' },
  { k: 'Steroids', v: 'Do not apply to infected areas (oozing, pus, fungal) or open wounds — they can hide and worsen an infection' },
  { k: 'Face and eyes', v: 'Only mild potencies, short term (1–2 weeks) — skin thinning and broken capillaries; long use near eyes needs an eye doctor' },
  { k: 'Duration', v: 'If it is unchanged or worse after 2 weeks, get seen — do not keep using the same product for months' }
];

/* Evidence and review date — the note under the treatments and ingredient reference */
var REVIEW_NOTE = 'References: American Academy of Dermatology (AAD) acne guidelines and Korean Dermatological Association guidance · last reviewed 2026-12-08';

/* ---------------- key ingredients by concern (Ingredients tab, lower section) ---------------- */

var CARE = [
  {
    id: 'bha', name: 'BHA · salicylic acid', for: 'T-zone and pore buildup',
    key: 'Dissolves oil and old keratin inside the pore',
    note: '2–3 times a week · no retinol or vitamin C on the same day'
  },
  {
    id: 'lha', name: 'LHA', for: 'Buildup around sensitive pores',
    key: 'Clears pores with less irritation than BHA',
    note: '2–3 times a week · stop right away if it stings'
  },
  {
    id: 'pha', name: 'PHA · gluconolactone', for: 'Dry white flakes',
    key: 'Smooths only the surface layer without irritation',
    note: '2–3 times a week · do not combine with a scrub'
  },
  {
    id: 'aha', name: 'AHA · glycolic and lactic acid', for: 'Rough, dull texture',
    key: 'Clears surface buildup for smoother, brighter skin',
    note: 'Night only · sunscreen the next day is a must'
  },
  {
    id: 'ha', name: 'Hyaluronic acid', for: 'Tight, oily-dehydrated skin',
    key: 'Pulls water in and holds it there',
    note: 'Always seal it with a moisturizer'
  },
  {
    id: 'panthenol', name: 'Panthenol (B5)', for: 'Red, sensitive skin that lacks water',
    key: 'Calms and restores the moisture barrier',
    note: 'Avoid fragranced products'
  },
  {
    id: 'ceramide', name: 'Ceramides', for: 'Dry skin and a broken barrier',
    key: 'Fills barrier gaps and blocks water loss',
    note: 'Apply within 3 minutes of washing'
  },
  {
    id: 'squalane', name: 'Squalane', for: 'Dry skin that cracks',
    key: 'Covers the skin with an oil close to your own sebum',
    note: 'Keep it thin on oily areas'
  },
  {
    id: 'madecassoside', name: 'Madecassoside', for: 'Red, stinging skin',
    key: 'Cica-derived calming for irritated skin',
    note: 'Do not layer with high-strength acids'
  },
  {
    id: 'bakuchiol', name: 'Bakuchiol', for: 'Lines and firmness',
    key: 'A plant-based, gentler alternative to retinol for firmness',
    note: 'Night only · not with retinol or acids on the same day'
  },
  {
    id: 'egf', name: 'EGF', for: 'Moisture and recovery',
    key: 'A growth-factor-related protein — used in recovery and moisturizing creams',
    note: 'Step after bakuchiol, sealed with a cream'
  },
  {
    id: 'oatmeal', name: 'Colloidal oatmeal', for: 'Itching and dryness',
    key: 'Oat-derived calming for itch',
    note: 'Moisturize within 5 minutes of a lukewarm wash'
  },
  {
    id: 'allantoin', name: 'Allantoin · bisabolol', for: 'Stinging, itchy irritation',
    key: 'Settles irritated skin',
    note: 'Use a fragrance-free calming cream'
  },
  {
    id: 'aloe', name: 'Aloe vera', for: 'Hot skin',
    key: 'Cools and hydrates to bring heat down',
    note: 'Chill it, apply thin, never use ice'
  },
  {
    id: 'urea', name: 'Urea (10–20%)', for: 'Keratosis pilaris and calluses',
    key: 'Softens hard keratin and adds moisture',
    note: 'Arms, legs and feet only · never on the face'
  },
  {
    id: 'lactic', name: 'Lactic acid (AHA)', for: 'KP with redness',
    key: 'A gentler acid that loosens buildup and draws water in',
    note: 'Within 3 minutes of showering · avoid broken skin'
  },
  {
    id: 'ketoconazole', name: 'Ketoconazole', for: 'Seborrheic dandruff',
    key: 'Reduces the yeast behind dandruff',
    note: 'Pharmacy shampoo · 2–3 times a week, leave 3–5 minutes'
  },
  {
    id: 'zincpyrithione', name: 'Zinc pyrithione · salicylic acid', for: 'Greasy flakes and scalp buildup',
    key: 'Handles dandruff yeast and old buildup together',
    note: 'Scalp only · keep off face and neck'
  },
  {
    id: 'vaseline', name: 'Petrolatum (occlusive)', for: 'Cracked heels',
    key: 'Seals water in so it cannot escape',
    note: 'Thin over cream, then cotton socks'
  }
];

/* ---------------- PART 1. Hydration ingredients (9) ----------------
   role = one-line core role (card header badge), desc = explanation,
   for = recommended skin types, pairs = good pairings, shop = SHOP_LINKS id. */
var HYDRATION = [
  {
    id: 'ha', name: 'Hyaluronic acid', en: 'Hyaluronic Acid',
    role: 'Water magnet · fills inner dryness',
    for: 'Dry · combination · tight underneath',
    desc: 'The best-known hydrating ingredient. It attracts and holds water, and its molecular size and formula decide how it acts on the skin.',
    pairs: ['Glycerin', 'Panthenol', 'Ceramide'],
    note: 'Always seal it with a moisturizer.',
    shop: 'ha-serum'
  },
  {
    id: 'glycerin', name: 'Glycerin', en: 'Glycerin',
    role: 'The classic humectant that pulls in nearby water',
    for: 'All skin types',
    desc: 'The most widely used moisturizing ingredient in cosmetics. It draws water from the air and skin around it to raise water content in the outer layer and keep skin soft.',
    pairs: ['Hyaluronic acid', 'Ceramide'],
    shop: 'glycerin-serum'
  },
  {
    id: 'panthenol', name: 'Panthenol', en: 'Panthenol',
    role: 'Converts to vitamin B5 · barrier and calming',
    for: 'Dry · sensitive · damaged barrier',
    desc: 'It converts to pantothenic acid (vitamin B5) in the skin. It helps retain water and supports barrier function, and is used to calm dry or irritated skin.',
    pairs: ['Ceramide', 'Madecassoside'],
    note: 'Avoid fragranced products',
    shop: 'panthenol'
  },
  {
    id: 'betaglucan', name: 'Beta-glucan', en: 'Beta-Glucan',
    role: 'Oat and yeast polysaccharide · moisture plus calming',
    for: 'Dry · sensitive',
    desc: 'A polysaccharide from oats or yeast. It supplies water while supporting barrier care and calming at the same time.',
    pairs: ['Panthenol', 'Hyaluronic acid'],
    shop: 'betaglucan'
  },
  {
    id: 'urea', name: 'Urea', en: 'Urea',
    role: 'Natural moisturizing factor · hydrates low, softens high',
    for: 'Dry · rough · very flaky skin',
    desc: 'A natural moisturizing factor that already exists in the outer skin layer. At low levels it holds water; at high levels it softens keratin much more strongly.',
    pairs: ['Glycerin', 'Ceramide'],
    note: 'Keep 10–20% products on arms, legs and feet — never on the face',
    shop: 'urea-lotion'
  },
  {
    id: 'sodiumpca', name: 'Sodium PCA', en: 'Sodium PCA',
    role: 'Part of skin\'s own NMF · holds water in the stratum corneum',
    for: 'Dry · combination',
    desc: 'A component of the skin\'s natural moisturizing factor. It holds water in the outer layer and keeps skin comfortable and supple.',
    pairs: ['Glycerin', 'Hyaluronic acid'],
    shop: 'sodium-pca'
  },
  {
    id: 'trehalose', name: 'Trehalose', en: 'Trehalose',
    role: 'Sugar-based humectant · slows water loss',
    for: 'Dry · sensitive',
    desc: 'A sugar used in cosmetics to hold water and protect the skin. It helps limit dryness and keeps a moisturized feel.',
    pairs: ['Hyaluronic acid', 'Panthenol'],
    shop: 'trehalose'
  },
  {
    id: 'propanediol', name: 'Propanediol', en: 'Propanediol',
    role: 'Humectant and solvent · better spread and delivery',
    for: 'Most skin types',
    desc: 'It works as both a humectant and a solvent. It improves how a product spreads and feels, and helps the skin hold water.',
    pairs: ['Glycerin', 'Hyaluronic acid'],
    shop: 'propanediol'
  },
  {
    id: 'butyleneglycol', name: 'Butylene glycol', en: 'Butylene Glycol',
    role: 'Dewy feel · dissolves and disperses ingredients',
    for: 'Most skin types',
    desc: 'A moisturizing ingredient that also dissolves and disperses other ingredients. It appears in serums, toners and many other formulas.',
    pairs: ['Hyaluronic acid', 'Niacinamide'],
    shop: 'butylene-glycol'
  }
];

/* ---------------- PART 2. Barrier and oil-protection ingredients (9) ---------------- */
var BARRIER = [
  {
    id: 'ceramide', name: 'Ceramide', en: 'Ceramide',
    role: 'Fills stratum corneum lipids · repairs a broken barrier',
    for: 'Dry · sensitive · damaged barrier',
    desc: 'A major lipid in the outer skin layer. It supports the lipid structure between cells and reduces water loss.',
    pairs: ['Cholesterol', 'Fatty acids', 'Panthenol'],
    note: 'Thin layer within 3 minutes of washing, twice a day',
    shop: 'ceramide'
  },
  {
    id: 'cholesterol', name: 'Cholesterol', en: 'Cholesterol',
    role: 'Third barrier lipid · supports the protective film',
    for: 'Dry · damaged barrier',
    desc: 'Along with ceramides and fatty acids it builds the barrier\'s lipid structure, supporting the protective film and reducing water loss.',
    pairs: ['Ceramide', 'Fatty acids'],
    shop: 'cholesterol'
  },
  {
    id: 'fattyacids', name: 'Fatty acids', en: 'Fatty Acids',
    role: 'Builds lipid structure · softens rough texture',
    for: 'Dry · rough skin',
    desc: 'Linoleic, oleic and stearic acid are the best known. They form the barrier\'s lipid structure and keep skin supple.',
    pairs: ['Ceramide', 'Cholesterol'],
    note: 'Use oils within 6 months of opening',
    shop: 'fatty-acids'
  },
  {
    id: 'squalane', name: 'Squalane', en: 'Squalane',
    role: 'Light oil film · low-stick emollient',
    for: 'Dry · combination · dehydrated',
    desc: 'An emollient that softens the surface and reduces water loss. It is relatively light and works across many skin types.',
    pairs: ['Ceramide', 'Hyaluronic acid'],
    shop: 'squalane'
  },
  {
    id: 'shea', name: 'Shea butter', en: 'Shea Butter',
    role: 'Rich plant butter · moisture seal for very dry skin',
    for: 'Dry · very dry skin',
    desc: 'A plant fat that wraps the surface and reduces water loss, protecting dry and rough skin.',
    pairs: ['Ceramide', 'Glycerin'],
    note: 'Small amounts on the cheeks, generous on arms and legs',
    shop: 'shea-butter'
  },
  {
    id: 'phytosphingosine', name: 'Phytosphingosine', en: 'Phytosphingosine',
    role: 'Ceramide precursor lipid · barrier and condition',
    for: 'Sensitive · dry skin',
    desc: 'A lipid-related ingredient tied to ceramide structure, used in products for barrier and skin condition.',
    pairs: ['Ceramide', 'Cholesterol'],
    shop: 'phytosphingosine'
  },
  {
    id: 'petrolatum', name: 'Petrolatum', en: 'Petrolatum',
    role: 'Strong occlusive seal · blocks water loss',
    for: 'Very dry · damaged skin',
    desc: 'It forms a strong film on the surface and greatly reduces water loss, which helps dry or cracked skin.',
    pairs: ['Glycerin', 'Panthenol'],
    note: 'Thin over the whole face, thick on cracks only',
    shop: 'vaseline'
  },
  {
    id: 'mineraloil', name: 'Mineral oil', en: 'Mineral Oil',
    role: 'Stable oil film · refined oil for moisture',
    for: 'Dry · very dry skin',
    desc: 'It forms an oil film on the surface to reduce water loss and keep skin soft. Cosmetic-grade refined mineral oil is generally well tolerated.',
    pairs: ['Glycerin', 'Ceramide'],
    shop: 'mineral-oil'
  },
  {
    id: 'dimethicone', name: 'Dimethicone', en: 'Dimethicone',
    role: 'Smooth silicone film · spread and texture',
    for: 'Dry · sensitive · rough skin',
    desc: 'A classic ingredient that forms a thin film on the surface, reduces water loss and improves spread, leaving skin smooth.',
    pairs: ['Glycerin', 'Panthenol'],
    shop: 'dimethicone'
  }
];

/* ---------------- PART 3. Brightening and dark spot ingredients (9) ---------------- */
var BRIGHT = [
  {
    id: 'vitaminc', name: 'Vitamin C', en: 'Vitamin C',
    role: 'Strong antioxidant · melanin and tone',
    for: 'Spots · dullness · loss of firmness',
    desc: 'A strong antioxidant that acts on melanin production and supports collagen synthesis, used for dull tone, dark spots and aging.',
    pairs: ['Vitamin E', 'Ferulic acid'],
    note: 'Apply in the morning and always follow with sunscreen',
    shop: 'vitaminc'
  },
  {
    id: 'niacinamide', name: 'Niacinamide', en: 'Niacinamide',
    role: 'Blocks melanin transfer · oil and barrier multi-care',
    for: 'Combination · oily · spot-prone',
    desc: 'A form of vitamin B3. It limits melanosome transfer to keratinocytes and also supports barrier function and oil control.',
    pairs: ['Ceramide', 'Vitamin C', 'Panthenol'],
    shop: 'niacinamide'
  },
  {
    id: 'arbutin', name: 'Alpha-arbutin', en: 'Alpha-Arbutin',
    role: 'Tyrosinase inhibitor · targets spots and melasma',
    for: 'Spots and melasma',
    desc: 'It limits tyrosinase activity involved in melanin production, used for dull tone and dark spots.',
    pairs: ['Niacinamide', 'Vitamin C'],
    note: 'High concentrations can irritate — start small',
    shop: 'alpha-arbutin'
  },
  {
    id: 'tranexamic', name: 'Tranexamic acid', en: 'Tranexamic Acid',
    role: 'Blocks inflammatory signals · melasma and marks',
    for: 'Melasma · spots · dark patches',
    desc: 'It acts on inflammatory signaling linked to pigment production, used for melasma and post-inflammatory dark spots.',
    pairs: ['Niacinamide', 'Alpha-arbutin'],
    shop: 'tranexamic'
  },
  {
    id: 'azelaic', name: 'Azelaic acid', en: 'Azelaic Acid',
    role: 'Normalizes shedding, anti-inflammatory · acne red marks',
    for: 'Acne · redness · dark spots',
    desc: 'It helps normalize keratinization and has anti-inflammatory and tyrosinase-inhibiting action, used for acne, red marks and dark spots.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'Start every other day with a small amount',
    shop: 'azelaic'
  },
  {
    id: 'kojic', name: 'Kojic acid', en: 'Kojic Acid',
    role: 'Inhibits melanin enzymes · dull tone',
    for: 'Dullness · dark spots',
    desc: 'It limits tyrosinase activity involved in melanin production, used in spot and pigmentation products.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'For sensitive skin, start once a day',
    shop: 'kojic-acid'
  },
  {
    id: 'glutathione', name: 'Glutathione', en: 'Glutathione',
    role: 'Antioxidant found in the body · oxidative stress defense',
    for: 'Dull skin · antioxidant support',
    desc: 'An antioxidant that occurs in the body. It protects cells from oxidative stress and is used in skin tone products.',
    pairs: ['Vitamin C', 'Vitamin E'],
    shop: 'glutathione'
  },
  {
    id: 'bisabolol', name: 'Alpha-bisabolol', en: 'Bisabolol',
    role: 'Chamomile-derived calming · sensitive skin tone',
    for: 'Sensitive · dull skin',
    desc: 'Found in chamomile and known for calming and anti-inflammatory action. It is also used as a tone-care ingredient.',
    pairs: ['Panthenol', 'Centella'],
    note: 'Look for it in the ingredient list of a calming cream'
  },
  {
    id: 'butylresorcinol', name: '4-Butylresorcinol', en: '4-Butylresorcinol',
    role: 'High-potency enzyme inhibitor · stubborn pigment',
    for: 'Pigmentation and melasma',
    desc: 'It limits tyrosinase and related enzyme activity involved in melanin production, used in melasma and spot products.',
    pairs: ['Panthenol', 'Ceramide'],
    note: 'Small amounts on localized pigment, after a patch test'
  }
];

/* ---------------- PART 4. Wrinkle and firmness ingredients (8) ---------------- */
var WRINKLE = [
  {
    id: 'retinol', name: 'Retinol', en: 'Retinol',
    role: 'Vitamin A derivative · turnover, lines and texture',
    for: 'Fine lines · loss of firmness',
    desc: 'The best-known vitamin A derivative. It supports cell turnover for fine lines and texture. It can irritate, so start small and build to twice a week.',
    pairs: ['Ceramide', 'Panthenol'],
    note: 'Night only · avoid in pregnancy and breastfeeding',
    shop: 'retinol'
  },
  {
    id: 'retinal', name: 'Retinal', en: 'Retinal',
    role: 'One step from active vitamin A · faster lines and sun damage care',
    for: 'Loss of firmness · fine lines',
    desc: 'A vitamin A one step closer to the active form than retinol, so it acts faster on lines and photoaging. It can also irritate faster.',
    pairs: ['Ceramide', 'Panthenol'],
    note: 'Start with 1–2 times a week, small amounts',
    shop: 'retinal'
  },
  {
    id: 'retinylp', name: 'Retinyl palmitate', en: 'Retinyl Palmitate',
    role: 'Mild vitamin A ester · early anti-aging',
    for: 'Early anti-aging',
    desc: 'A milder vitamin A ester found in many early anti-aging products. Effects are gradual but irritation is low, which suits beginners.',
    pairs: ['Ceramide', 'Glycerin'],
    note: 'Look for it in a cream or essence formula rather than on its own'
  },
  {
    id: 'peptide', name: 'Peptide', en: 'Peptide',
    role: 'Amino acid protein fragments · firmness and condition',
    for: 'Loss of firmness · fine lines',
    desc: 'Short protein fragments of a few amino acids that support skin condition and firmness. There are many kinds, so check the peptide blend on the label.',
    pairs: ['Niacinamide', 'Hyaluronic acid'],
    shop: 'peptide'
  },
  {
    id: 'adenosine', name: 'Adenosine', en: 'Adenosine',
    role: 'Wrinkle-care functional ingredient · cell signaling',
    for: 'Fine lines · loss of firmness',
    desc: 'A recognized functional ingredient for wrinkle care that works through cell signaling to support firmness and lines. It is on Korea\'s functional cosmetic ingredient list.',
    pairs: ['Peptide', 'Ceramide'],
    shop: 'adenosine'
  },
  {
    id: 'bakuchiol', name: 'Bakuchiol', en: 'Bakuchiol',
    role: 'Plant-based retinol alternative · firmness and texture',
    for: 'Loss of firmness · texture',
    desc: 'A plant-derived alternative to retinol for firmness and texture. It is less irritating than retinol, so sensitive skin can try it too.',
    pairs: ['Hyaluronic acid', 'Ceramide'],
    note: 'Do not overlap with retinol on the same day',
    shop: 'bakuchiol-b5'
  },
  {
    id: 'vitamine', name: 'Vitamin E', en: 'Tocopherol',
    role: 'Oil-soluble antioxidant · limits lipid oxidation',
    for: 'Dry · aging concerns',
    desc: 'An oil-soluble antioxidant that protects skin lipids from oxidizing. Paired with vitamin C and ferulic acid, the antioxidant effect lasts longer.',
    pairs: ['Vitamin C', 'Ferulic acid'],
    note: 'Keep oil capsules somewhere cool after opening',
    shop: 'vitamin-e'
  },
  {
    id: 'ferulic', name: 'Ferulic acid', en: 'Ferulic Acid',
    role: 'Plant antioxidant · works with vitamins C and E',
    for: 'Photoaging · dullness',
    desc: 'An antioxidant found in plant cell walls that stabilizes vitamins C and E and works with them. It is used for photoaging and dull tone.',
    pairs: ['Vitamin C', 'Vitamin E'],
    shop: 'ferulic'
  }
];

/* ---------------- PART 5. Exfoliating and pore ingredients (6) ---------------- */
var EXFOL = [
  {
    id: 'salicylic', name: 'Salicylic acid', en: 'Salicylic Acid',
    role: 'Oil-soluble BHA · oil and blackheads in pores',
    for: 'Oily · blackheads · acne',
    desc: 'An oil-soluble BHA that dissolves oil and keratin inside the pore, used for blackheads and congestion. It is the classic exfoliant for oily, acne-prone skin.',
    pairs: ['Panthenol', 'Niacinamide'],
    note: 'Start with 2–3 evenings a week, sunscreen by day',
    shop: 'bha'
  },
  {
    id: 'glycolic', name: 'Glycolic acid', en: 'Glycolic Acid',
    role: 'Small water-soluble AHA · buildup and texture',
    for: 'Dullness · rough texture',
    desc: 'A small-molecule water-soluble AHA that clears old buildup quickly for smoother texture. It irritates more, so start small.',
    pairs: ['Hyaluronic acid', 'Panthenol'],
    note: 'Night only · sunscreen the next day is a must',
    shop: 'aha-toner'
  },
  {
    id: 'lactic', name: 'Lactic acid', en: 'Lactic Acid',
    role: 'Hydrating AHA · gentle smoothing',
    for: 'Dry · rough skin',
    desc: 'An AHA that also adds moisture, so it smooths buildup gently and tightens less. It suits dry and rough skin.',
    pairs: ['Ceramide', 'Glycerin'],
    note: 'For sensitive skin, start at 5% or lower',
    shop: 'lactic'
  },
  {
    id: 'mandelic', name: 'Mandelic acid', en: 'Mandelic Acid',
    role: 'Large-molecule AHA · slow, mild exfoliation',
    for: 'Texture · dullness',
    desc: 'A larger-molecule AHA that penetrates slowly, so it treats buildup and texture gently.',
    pairs: ['Panthenol', 'Hyaluronic acid'],
    note: 'Start once a week',
    shop: 'mandelic'
  },
  {
    id: 'pha', name: 'PHA', en: 'Polyhydroxy Acid',
    role: 'Hydrating exfoliation · AHA alternative for sensitive skin',
    for: 'Dry · sensitive · rough skin',
    desc: 'A large polysaccharide-derived exfoliant that draws water in while smoothing buildup. It is the alternative for skin that stings with AHA.',
    pairs: ['Panthenol', 'Ceramide'],
    shop: 'pha-toner'
  },
  {
    id: 'lha', name: 'LHA', en: 'Capryloyl Salicylic Acid',
    role: 'Salicylic-derived, oil-soluble · buildup around pores',
    for: 'Oily · pores · texture',
    desc: 'An oil-soluble exfoliant derived from salicylic acid that gently clears old buildup and oil around the pores.',
    pairs: ['Panthenol', 'Niacinamide'],
    shop: 'lha-pad'
  }
];

/* ---------------- PART 6. Soothing and sensitive skin ingredients (9) ---------------- */
var SOOTHE = [
  {
    id: 'centella', name: 'Centella asiatica extract', en: 'Centella Asiatica Extract',
    role: 'Classic soother · recovery and barrier',
    for: 'Sensitive · reddened skin',
    desc: 'The classic cica soother. It supports recovery and barrier care in irritated skin and is the key ingredient in cica creams.',
    pairs: ['Panthenol', 'Ceramide'],
    shop: 'madecassoside'
  },
  {
    id: 'madecassoside', name: 'Madecassoside', en: 'Madecassoside',
    role: 'Key cica compound · calms irritation and protects',
    for: 'Sensitive · irritated skin',
    desc: 'One of the key compounds in centella. It calms irritation and helps protect the skin.',
    pairs: ['Panthenol', 'Allantoin'],
    shop: 'madecassoside'
  },
  {
    id: 'asiaticoside', name: 'Asiaticoside', en: 'Asiaticoside',
    role: 'Active cica component · recovery and condition',
    for: 'Sensitive · barrier care',
    desc: 'An active centella compound that supports recovery and skin condition. It commonly appears alongside madecassoside in cica products.',
    pairs: ['Madecassoside', 'Panthenol'],
    note: 'Check for a cica or centella product by its ingredient list'
  },
  {
    id: 'allantoin', name: 'Allantoin', en: 'Allantoin',
    role: 'Protects and soothes · eases dryness and irritation',
    for: 'Sensitive · dry',
    desc: 'It protects and calms the skin, making dry and irritated skin more comfortable. It is common in calming creams and ointments.',
    pairs: ['Panthenol', 'Beta-glucan'],
    shop: 'allantoin'
  },
  {
    id: 'greentea', name: 'Green tea extract', en: 'Green Tea Extract',
    role: 'Catechin polyphenols · antioxidant, calming, oil',
    for: 'Oily · sensitive · breakout-prone',
    desc: 'An antioxidant and calming ingredient rich in catechin polyphenols, used for skin with oil and breakouts.',
    pairs: ['Niacinamide', 'Panthenol'],
    shop: 'green-tea'
  },
  {
    id: 'oatmeal', name: 'Colloidal oatmeal', en: 'Colloidal Oatmeal',
    role: 'Fine oat barrier · very dry, itchy skin',
    for: 'Very dry · sensitive',
    desc: 'Finely milled oats form a protective film that eases extreme dryness and itch. It is the classic ingredient in eczema and sensitive skin lotions.',
    pairs: ['Ceramide', 'Panthenol'],
    note: 'Choose a fragrance-free colloidal oatmeal product',
    shop: 'oatmeal'
  },
  {
    id: 'aloe', name: 'Aloe vera', en: 'Aloe Vera',
    role: 'Polysaccharide water · heat and dryness',
    for: 'Heat · dryness',
    desc: 'Rich in polysaccharides, it supplies water and calms heat and dryness. It is the base of water gels and soothing gels.',
    pairs: ['Hyaluronic acid', 'Panthenol'],
    shop: 'aloe'
  },
  {
    id: 'licorice', name: 'Licorice root extract', en: 'Licorice Root Extract',
    role: 'Calming plus melanin inhibition · red tone',
    for: 'Sensitive · dullness · dark spots',
    desc: 'A calming extract from licorice that also limits melanin production, so it is used for red tone and dark spots together.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'Sometimes listed as diglycyrrhizate on the label',
    shop: 'licorice'
  },
  {
    id: 'bisabolol', name: 'Bisabolol', en: 'Bisabolol',
    role: 'Chamomile calming · protects red, irritated skin',
    for: 'Sensitive · red skin',
    desc: 'A calming compound in chamomile that protects red and irritated skin. It is a soothing ingredient, not a fragrance.',
    pairs: ['Allantoin', 'Panthenol'],
    note: 'Look for it in the ingredient list of a calming cream'
  }
];

/* ---------------- PART 7. Antioxidant and protective ingredients (4) ---------------- */
var ANTIOX = [
  {
    id: 'q10', name: 'Coenzyme Q10', en: 'Coenzyme Q10',
    role: 'Cell energy and antioxidant · aging and firmness',
    for: 'Aging · loss of firmness',
    desc: 'It is involved in cellular energy metabolism and antioxidant defense, protecting against aging and loss of firmness. Levels fall with age, which is why it is used in skin care.',
    pairs: ['Vitamin E', 'Vitamin C'],
    shop: 'coq10'
  },
  {
    id: 'resveratrol', name: 'Resveratrol', en: 'Resveratrol',
    role: 'Grape polyphenol · defends against oxidative stress',
    for: 'Aging · dullness',
    desc: 'A polyphenol found in grape skin and similar plants. It defends against oxidative stress for aging and dull tone.',
    pairs: ['Vitamin C', 'Vitamin E'],
    note: 'Sensitive to light and heat — store somewhere cool',
    shop: 'resveratrol'
  },
  {
    id: 'astaxanthin', name: 'Astaxanthin', en: 'Astaxanthin',
    role: 'Marine carotenoid · strong photoaging defense',
    for: 'Aging · photoaging',
    desc: 'A carotenoid from marine microalgae that defends skin from UV and oxidative stress.',
    pairs: ['Vitamin E', 'Squalane'],
    note: 'Strongly orange — use small amounts',
    shop: 'astaxanthin'
  },
  {
    id: 'catechin', name: 'Green tea catechin', en: 'Green Tea Catechin',
    role: 'Signature polyphenol · environment and breakout defense',
    for: 'Oily · breakout-prone · aging',
    desc: 'The signature green tea polyphenol. It defends against environmental stress and breakouts and helps oil condition.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'A product that states its catechin content is easiest to manage',
    shop: 'catechin'
  }
];
/* Combinations to never use together */
var BANS = [
  { a: 'Salicylic acid 2%', b: 'Benzoyl peroxide', why: 'Dryness, flakes and stinging stack up' },
  { a: 'Salicylic acid 2%', b: 'Retinoid · adapalene', why: 'Irritation accumulates' },
  { a: 'Benzoyl peroxide', b: 'Retinoid', why: 'Irritation, and it can inactivate the retinoid' },
  { a: 'Hydroquinone', b: 'Exfoliation · peels', why: 'Irritates the pigmented area' },
  { a: 'Open wound', b: 'Any acne treatment', why: 'Worsens inflammation and scarring' },
  { a: 'AHA', b: 'Retinol', why: 'Irritation stacks and flaking gets worse' },
  { a: 'BHA', b: 'Retinol · bakuchiol', why: 'Same-day overlap dries and irritates' },
  { a: 'Azelaic acid', b: 'BHA · AHA', why: 'Stinging and redness stack' },
  { a: 'BHA', b: 'High-strength vitamin C', why: 'Irritation overlaps on the same day' },
  { a: 'AHA · BHA', b: 'No sunscreen the next day', why: 'Dark spots and redness' },
  { a: 'Urea · lactic body lotion', b: 'Face', why: 'Keep products for each area separate' },
  { a: 'Scalp shampoo · tonic', b: 'Left on face or back', why: 'Stings and dries where it touches' },
  { a: 'Shaving calluses', b: 'Dry feet', why: 'Raises the risk of wounds and infection' }
];

/* ---------------- My Shelf (products you already own) ----------------
   acts: same names as the result cards' act — links what you own to the recommendation.
   group: the heading used on My Shelf, use: one-line purpose */

var PRODUCTS = [
  { id: 'sa2', name: 'Salicylic acid 2% (Stridex / Paula\'s Choice)', ing: 'Salicylic acid 2%', acts: ['bha'], group: 'OTC actives', use: 'Thin layer on congestion and blackheads' },
  { id: 'bpo', name: 'Benzoyl peroxide 2.5–4% (PanOxyl)', ing: 'Benzoyl peroxide', acts: ['bpo'], group: 'OTC actives', use: 'A dab on a red or pus-filled spot at night' },
  { id: 'adapalene', name: 'Adapalene 0.1% (Differin Gel)', ing: 'Adapalene', acts: ['bakuchiol'], group: 'OTC actives', use: 'Night, thin layer over congestion' },
  { id: 'niacinamide', name: 'Niacinamide 4–10% serum', ing: 'Niacinamide', acts: ['niacinamide'], group: 'OTC actives', use: 'Twice a day on oil and redness' },
  { id: 'azelaic', name: 'Azelaic acid 10% cream', ing: 'Azelaic acid', acts: ['azelaic'], group: 'OTC actives', use: 'Breakouts with redness and marks' },
  { id: 'hydroquinone', name: 'Hydroquinone 2% (Ambi Fade)', ing: 'Hydroquinone 2%', acts: ['hydroquinone'], group: 'OTC actives', use: 'On brown marks only' },
  { id: 'acne-patch', name: 'Hydrocolloid patches', ing: 'Hydrocolloid', acts: ['patch'], group: 'OTC actives', use: 'On a popped or weeping spot' },
  { id: 'panthenol', name: 'Panthenol (B5) cream', ing: 'Panthenol', acts: ['barrier'], group: 'Skincare', use: 'Twice a day on dry or stinging areas' },
  { id: 'cica', name: 'Cica cream', ing: 'Madecassoside', acts: ['soothing'], group: 'Skincare', use: 'On red, stinging areas' },
  { id: 'ceramide', name: 'Ceramide barrier cream', ing: 'Ceramides', acts: ['barrier'], group: 'Skincare', use: 'Thin layer within 3 minutes of washing' },
  { id: 'bha-toner', name: 'BHA toner or serum', ing: 'Salicylic acid', acts: ['bha'], group: 'Skincare', use: 'T-zone and pores, 2–3 times a week' },
  { id: 'aha-toner', name: 'AHA toner or serum', ing: 'Glycolic · lactic acid', acts: ['aha'], group: 'Skincare', use: 'Night only, 2–3 times a week' },
  { id: 'pha-toner', name: 'PHA toner', ing: 'Gluconolactone', acts: ['pha'], group: 'Skincare', use: 'Gently over white flakes' },
  { id: 'niacinamide-serum', name: 'Niacinamide serum', ing: 'Niacinamide', acts: ['niacinamide'], group: 'Skincare', use: 'Twice a day on oil and redness' },
  { id: 'retinol', name: 'Retinol or bakuchiol serum', ing: 'Retinol · bakuchiol', acts: ['bakuchiol'], group: 'Skincare', use: 'Night only, alternate days from acids' },
  { id: 'vitc', name: 'High-strength vitamin C serum', ing: 'Ascorbic acid', acts: ['vitaminc'], group: 'Skincare', use: 'Morning, followed by sunscreen' },
  { id: 'oat', name: 'Colloidal oatmeal lotion', ing: 'Oat extract', acts: ['soothing', 'barrier'], group: 'Skincare', use: 'Twice a day when itchy and dry' },
  { id: 'aloe', name: 'Aloe or water gel', ing: 'Aloe · hyaluronic acid', acts: ['soothing', 'ha'], group: 'Skincare', use: 'Thin layer when the skin heats up' },
  { id: 'ha-serum', name: 'Hyaluronic acid serum', ing: 'Hyaluronic acid', acts: ['ha'], group: 'Skincare', use: 'Right after washing, before it dries' }
];

function productById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}

/* Reads the ingredient family from a product name typed by the user (for conflicts and matching) */
var ACT_WORDS = [
  { act: 'bha', re: /salicylic|BHA|betaine salicylate/i },
  { act: 'aha', re: /AHA|glycolic|lactic|mandelic/i },
  { act: 'pha', re: /PHA|gluconolactone/i },
  { act: 'bpo', re: /benzoyl|peroxide|panoxyl/i },
  { act: 'nsaid', re: /ibuprofen|nsaid|spot treatment/i },
  { act: 'azelaic', re: /azelaic/i },
  { act: 'niacinamide', re: /niacinamide|nicotinamide|vitamin\s*B3/i },
  { act: 'hydroquinone', re: /hydroquinone|fade cream/i },
  { act: 'bakuchiol', re: /retinol|retinal|bakuchiol|adapalene|retinoid|differin/i },
  { act: 'vitaminc', re: /vitamin\s*C|ascorbic/i },
  { act: 'barrier', re: /panthenol|ceramide|barrier|squalane|B5/i },
  { act: 'soothing', re: /cica|centella|madeca|aloe|oat|soothing|calming/i },
  { act: 'ha', re: /hyaluronic|hydrating|aqua/i },
  { act: 'patch', re: /patch/i }
];

function guessActs(name) {
  var s = String(name || ''), out = [];
  for (var i = 0; i < ACT_WORDS.length; i++) {
    if (ACT_WORDS[i].re.test(s) && out.indexOf(ACT_WORDS[i].act) === -1) out.push(ACT_WORDS[i].act);
  }
  return out;
}

/* ---------------- ingredient conflict warnings (red badge on the result) ----------------
   If either side of a·b is active, warn. why: one-line reason, tip: how to split them */

var CONFLICT_WARN = [
  {
    a: ['bha', 'aha'], b: ['bakuchiol'],
    tag: 'BHA/AHA × retinol or bakuchiol',
    why: 'Exfoliation plus a retinoid on the same day adds dryness and irritation.',
    tip: 'Put them on alternate days, and use only one on any given day.'
  },
  {
    a: ['bpo'], b: ['bakuchiol'],
    tag: 'Benzoyl peroxide × retinoid',
    why: 'Benzoyl peroxide can reduce how well retinoids work.',
    tip: 'Split it: benzoyl peroxide in the morning, retinoid at night.'
  },
  {
    a: ['bpo'], b: ['bha', 'aha', 'vitaminc'],
    tag: 'Benzoyl peroxide × acids or vitamin C',
    why: 'Dryness and stinging overlap and damage the barrier.',
    tip: 'Do not overlap them on the same day — alternate.'
  },
  {
    a: ['azelaic'], b: ['aha', 'bha'],
    tag: 'Azelaic acid × strong exfoliation',
    why: 'Stinging and redness overlap and make skin sensitive.',
    tip: 'Split across morning and evening and keep layers thin.'
  },
  {
    a: ['vitaminc'], b: ['aha', 'bha'],
    tag: 'High-strength vitamin C × AHA or BHA',
    why: 'Acids on the same day push irritation up.',
    tip: 'Vitamin C in the morning, exfoliation at night.'
  }
];

/* ---------------- Amazon picks (Ingredients tab, My Shelf, result cards) ----------------
   Every entry is a real Amazon.com search. The Associates tag is added automatically
   by amzUrl() in app.js once AMAZON_TAG is filled in.
   q: search query · ing: ingredient label · product: product line shown to the reader
   acts: same family as the result card · care/kit/…: ids on the tabs that link here */

var SHOP_NOTE = 'As an Amazon Associate, I earn from qualifying purchases. Product links are for ingredient reference only, not medical advice.';

var SHOP_LINKS = [
  {
    id: 'panthenol', ing: 'Panthenol',
    product: 'La Roche-Posay Cicaplast Baume B5+', q: 'La Roche-Posay Cicaplast Baume B5+',
    acts: ['barrier'], care: ['panthenol'], kit: ['panthenol'], hyd: ['panthenol']
  },
  {
    id: 'madecassoside', ing: 'Centella · madecassoside',
    product: 'SKIN1004 Madagascar Centella Ampoule', q: 'SKIN1004 Madagascar Centella Ampoule',
    so: ['centella', 'madecassoside'],
    acts: ['soothing'], care: ['madecassoside'], kit: ['cica']
  },
  {
    id: 'ceramide', ing: 'Ceramides',
    product: 'CeraVe Moisturizing Cream', q: 'CeraVe Moisturizing Cream',
    acts: ['barrier'], care: ['ceramide'], kit: ['ceramide'], bar: ['ceramide']
  },
  {
    id: 'niacinamide', ing: 'Niacinamide',
    product: 'The Ordinary Niacinamide 10% + Zinc 1%', q: 'The Ordinary Niacinamide 10% Zinc 1%',
    acts: ['niacinamide'], care: [], kit: ['niacinamide'], bri: ['niacinamide']
  },
  {
    id: 'bha', ing: 'BHA (salicylic acid)',
    product: 'Paula\'s Choice 2% BHA Liquid Exfoliant', q: 'Paulas Choice 2% BHA Liquid Exfoliant',
    ex: ['salicylic'],
    acts: ['bha'], care: ['bha'], kit: ['bha-toner']
  },
  {
    id: 'bakuchiol', ing: 'Bakuchiol · gentle retinol',
    product: 'A bakuchiol serum (5%)', q: 'bakuchiol serum 5%',
    acts: ['bakuchiol'], care: ['bakuchiol'], kit: ['retinol'], wr: ['bakuchiol']
  },
  {
    id: 'oatmeal', ing: 'Colloidal oatmeal',
    product: 'Aveeno Skin Relief Moisturizing Lotion', q: 'Aveeno Skin Relief Moisturizing Lotion',
    so: ['oatmeal'],
    acts: [], care: ['oatmeal'], kit: ['oat']
  },
  {
    id: 'azelaic', ing: 'Azelaic acid',
    product: 'The Ordinary Azelaic Acid Suspension 10%', q: 'The Ordinary Azelaic Acid Suspension 10%',
    acts: ['azelaic'], care: [], kit: []
  },
  {
    id: 'aloe', ing: 'Aloe · water gel',
    product: 'A 90%+ aloe soothing gel', q: 'aloe vera soothing gel 92',
    so: ['aloe'],
    acts: [], care: ['aloe'], kit: ['aloe']
  },
  {
    id: 'patch', ing: 'Hydrocolloid spot patches',
    product: 'Mighty Patch Original (Hero Cosmetics)', q: 'Mighty Patch Original hydrocolloid',
    acts: ['patch'], care: [], kit: []
  },
  {
    id: 'urea-lotion', ing: 'Urea 10% body lotion',
    product: 'Eucerin Roughness Relief Lotion', q: 'Eucerin Roughness Relief 10% urea lotion',
    acts: ['urea'], care: ['urea'], kit: [], hyd: ['urea']
  },
  {
    id: 'urea-foot', ing: 'Urea 10–20% foot cream',
    product: 'Kerasal Intensive Foot Repair', q: 'Kerasal Intensive Foot Repair urea',
    acts: ['urea'], care: ['urea'], kit: []
  },
  {
    id: 'vaseline', ing: 'Petrolatum (occlusive)',
    product: 'Vaseline Healing Jelly', q: 'Vaseline Healing Jelly original',
    acts: ['occlusive'], care: ['vaseline'], kit: []
  },
  {
    id: 'acid-shampoo', ing: 'Low-pH scalp shampoo',
    product: 'A low-pH scalp shampoo', q: 'low pH scalp shampoo',
    acts: ['scalpbarrier'], care: [], kit: []
  },
  {
    id: 'ha-serum', ing: 'Hyaluronic acid serum',
    product: 'The Ordinary Hyaluronic Acid 2% + B5', q: 'The Ordinary Hyaluronic Acid 2% B5',
    acts: ['ha'], care: ['ha'], kit: ['ha-serum'], hyd: ['ha']
  },
  {
    id: 'egf-cream', ing: 'EGF recovery cream',
    product: 'An EGF recovery cream', q: 'EGF cream skin recovery',
    acts: [], care: ['egf'], kit: []
  },
  {
    id: 'squalane', ing: 'Squalane',
    product: 'The Ordinary 100% Plant-Derived Squalane', q: 'The Ordinary 100% Plant Derived Squalane',
    acts: [], care: ['squalane'], kit: [], bar: ['squalane']
  },
  {
    id: 'allantoin', ing: 'Allantoin calming cream',
    product: 'A barrier calming cream with allantoin', q: 'allantoin soothing barrier cream',
    so: ['allantoin'],
    acts: ['soothing'], care: ['allantoin'], kit: []
  },
  {
    id: 'vitaminc', ing: 'High-strength vitamin C serum',
    product: 'COSRX The Vitamin C 23 Serum', q: 'COSRX Vitamin C 23 serum',
    acts: ['vitaminc'], care: [], kit: ['vitc'], bri: ['vitaminc']
  },
  {
    id: 'aha-toner', ing: 'AHA toner',
    product: 'The Ordinary Glycolic Acid 7% Toner', q: 'The Ordinary Glycolic Acid 7% Exfoliating Toner',
    ex: ['glycolic'],
    acts: ['aha'], care: ['aha'], kit: ['aha-toner']
  },
  {
    id: 'pha-toner', ing: 'PHA toner',
    product: 'A gluconolactone PHA toner', q: 'PHA toner gluconolactone',
    ex: ['pha'],
    acts: ['pha'], care: ['pha'], kit: ['pha-toner']
  },
  {
    id: 'lha-pad', ing: 'LHA pore pads',
    product: 'LHA pore pads (Abib Green LHA)', q: 'LHA pore pad',
    ex: ['lha'],
    acts: [], care: ['lha'], kit: []
  },
  {
    id: 'cleansing-oil', ing: 'Cleansing oil for pores',
    product: 'Anua Heartleaf Pore Control Cleansing Oil', q: 'Anua Heartleaf Pore Control Cleansing Oil',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-cream', ing: 'Gentle sunscreen SPF 50',
    product: 'La Roche-Posay Anthelios Melt-in Milk SPF 60', q: 'La Roche-Posay Anthelios sunscreen SPF 50',
    acts: [], care: [], kit: []
  },
  {
    id: 'dandruff-shampoo', ing: 'Seborrheic scalp shampoo',
    product: 'Nizoral A-D (1% ketoconazole)', q: 'Nizoral A-D ketoconazole shampoo',
    acts: [], care: ['zincpyrithione', 'ketoconazole'], kit: []
  },
  {
    id: 'cleanser-acne', ing: 'Low-pH gel cleanser for oily skin',
    product: 'CeraVe Foaming Facial Cleanser', q: 'CeraVe Foaming Facial Cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-dry', ing: 'Gentle milk or cream cleanser',
    product: 'CeraVe Hydrating Facial Cleanser', q: 'CeraVe Hydrating Facial Cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-wash', ing: 'SA body wash for body acne and KP',
    product: 'CeraVe SA Body Wash for Rough & Bumpy Skin', q: 'CeraVe SA Body Wash Rough Bumpy Skin',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-warm-mask', ing: 'Warm eye compress',
    product: 'Bruder Moist Heat Eye Compress', q: 'Bruder Moist Heat Eye Compress',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-lid-cleanser', ing: 'Eyelid cleansing wipes',
    product: 'Ocusoft Lid Scrub Plus wipes', q: 'Ocusoft Lid Scrub eyelid cleanser',
    acts: [], care: [], kit: []
  },

  /* ---- everyday home items ---- */
  {
    id: 'face-towel', ing: 'Disposable cotton face towels', tag: 'Face towels', home: true,
    product: 'Disposable cotton face towels', q: 'disposable cotton face towel',
    acts: [], care: [], kit: []
  },
  {
    id: 'cotton-pad', ing: '5-layer cotton pads', tag: 'Cotton pads', home: true,
    product: 'Multi-layer cotton pads', q: 'cotton pads 5 layer',
    acts: [], care: [], kit: []
  },
  {
    id: 'humidifier', ing: 'Small humidifier', tag: 'Humidifier', home: true,
    product: 'A small cool-mist humidifier', q: 'small cool mist humidifier bedroom',
    acts: [], care: [], kit: []
  },
  {
    id: 'pillowcase', ing: 'Cotton pillowcase', tag: 'Pillowcase', home: true,
    product: 'Cotton pillowcase (2-pack)', q: 'cotton pillowcase 2 pack',
    acts: [], care: [], kit: []
  },
  {
    id: 'shave-gel', ing: 'Gentle shaving gel', tag: 'Shaving gel', home: true,
    product: 'Gillette Series Sensitive Shave Gel', q: 'Gillette Series Sensitive Skin Shave Gel',
    acts: [], care: [], kit: []
  },

  /* ---- hydration ingredients ---- */
  {
    id: 'glycerin-serum', ing: 'Glycerin serum', hyd: ['glycerin'],
    product: 'A glycerin-based hydrating serum', q: 'glycerin hydrating serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'betaglucan', ing: 'Beta-glucan serum', hyd: ['betaglucan'],
    product: 'A beta-glucan hydrating serum', q: 'beta glucan serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'sodium-pca', ing: 'Sodium PCA lotion', hyd: ['sodiumpca'],
    product: 'Cetaphil Daily Hydrating Lotion', q: 'Cetaphil Daily Hydrating Lotion',
    acts: [], care: [], kit: []
  },
  {
    id: 'trehalose', ing: 'Trehalose ampoule', hyd: ['trehalose'],
    product: 'A trehalose hydrating ampoule', q: 'trehalose hydrating ampoule',
    acts: [], care: [], kit: []
  },
  {
    id: 'butylene-glycol', ing: 'Butylene glycol toner', hyd: ['butyleneglycol'],
    product: 'Round Lab 1025 Dokdo Toner', q: 'Round Lab 1025 Dokdo Toner',
    acts: [], care: [], kit: []
  },
  {
    id: 'propanediol', ing: 'Propanediol cream', hyd: ['propanediol'],
    product: 'A propanediol moisturizing cream', q: 'propanediol moisturizing cream',
    acts: [], care: [], kit: []
  },
  /* ---- barrier ingredients ---- */
  {
    id: 'cholesterol', ing: 'Cholesterol', bar: ['cholesterol'],
    product: 'A ceramide, cholesterol and fatty acid lipid serum', q: 'cholesterol ceramide fatty acid skin barrier serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'fatty-acids', ing: 'Linoleic acid (rosehip oil)', bar: ['fattyacids'],
    product: 'A rosehip seed oil', q: 'rosehip seed oil cold pressed',
    acts: [], care: [], kit: []
  },
  {
    id: 'shea-butter', ing: 'Shea butter', bar: ['shea'],
    product: 'The Body Shop Shea Body Butter', q: 'The Body Shop Shea Body Butter',
    acts: [], care: [], kit: []
  },
  {
    id: 'phytosphingosine', ing: 'Phytosphingosine', bar: ['phytosphingosine'],
    product: 'A barrier cream with phytosphingosine', q: 'phytosphingosine barrier cream',
    acts: [], care: [], kit: []
  },
  {
    id: 'mineral-oil', ing: 'Mineral oil', bar: ['mineraloil'],
    product: 'Johnson\'s Baby Oil', q: 'Johnsons Baby Oil',
    acts: [], care: [], kit: []
  },
  {
    id: 'dimethicone', ing: 'Dimethicone', bar: ['dimethicone'],
    product: 'Cetaphil Moisturizing Cream', q: 'Cetaphil Moisturizing Cream',
    acts: [], care: [], kit: []
  },
  /* ---- brightening ingredients ---- */
  {
    id: 'tranexamic', ing: 'Tranexamic acid', bri: ['tranexamic'],
    product: 'A 5% tranexamic acid serum', q: 'tranexamic acid 5% serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'alpha-arbutin', ing: 'Alpha-arbutin', bri: ['arbutin'],
    product: 'COSRX Alpha-Arbutin 2 Discoloration Care Serum', q: 'COSRX Alpha Arbutin 2 Discoloration Care Serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'kojic-acid', ing: 'Kojic acid', bri: ['kojic'],
    product: 'A kojic acid and niacinamide serum', q: 'kojic acid niacinamide serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'glutathione', ing: 'Glutathione', bri: ['glutathione'],
    product: 'A glutathione and vitamin C ampoule', q: 'glutathione vitamin C ampoule',
    acts: [], care: [], kit: []
  },
  /* ---- wrinkle ingredients ---- */
  {
    id: 'retinol', ing: 'Retinol', wr: ['retinol'],
    product: 'The Ordinary Retinol 0.3% in Squalane', q: 'The Ordinary Retinol 0.3% in Squalane',
    acts: [], care: [], kit: []
  },
  {
    id: 'retinal', ing: 'Retinal', wr: ['retinal'],
    product: 'A 0.05% retinal serum', q: 'retinal 0.05 serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'bakuchiol-b5', ing: 'Bakuchiol', wr: ['bakuchiol'],
    product: 'A 5% bakuchiol serum', q: 'bakuchiol 5% serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'peptide', ing: 'Peptide', wr: ['peptide'],
    product: 'COSRX The 6 Peptide Skin Booster Serum', q: 'COSRX The 6 Peptide Skin Booster Serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'adenosine', ing: 'Adenosine', wr: ['adenosine'],
    product: 'An adenosine and vitamin C ampoule', q: 'adenosine ampoule serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'vitamin-e', ing: 'Vitamin E (tocopherol)', wr: ['vitamine'],
    product: 'A tocopherol vitamin E serum', q: 'tocopherol vitamin E serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'ferulic', ing: 'Ferulic acid', wr: ['ferulic'],
    product: 'Timeless 20% Vitamin C + E Ferulic', q: 'Timeless 20% Vitamin C E Ferulic Acid Serum',
    acts: [], care: [], kit: []
  },
  /* ---- exfoliating ingredients ---- */
  {
    id: 'lactic', ing: 'Lactic acid', ex: ['lactic'],
    product: 'The Ordinary Lactic Acid 5% + HA', q: 'The Ordinary Lactic Acid 5% HA',
    acts: [], care: ['lactic'], kit: []
  },
  {
    id: 'mandelic', ing: 'Mandelic acid', ex: ['mandelic'],
    product: 'The Ordinary Mandelic Acid 10% + HA', q: 'The Ordinary Mandelic Acid 10% HA',
    acts: [], care: [], kit: []
  },
  /* ---- soothing ingredients ---- */
  {
    id: 'green-tea', ing: 'Green tea extract', so: ['greentea'],
    product: 'Innisfree Green Tea Seed Hyaluronic Serum', q: 'Innisfree Green Tea Seed Hyaluronic Serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'catechin', ing: 'Green tea catechin', so: ['catechin'], ao: ['catechin'],
    product: 'A green tea catechin serum', q: 'green tea catechin serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'licorice', ing: 'Licorice root extract', so: ['licorice'],
    product: 'A licorice and hyaluronic soothing ampoule', q: 'licorice root extract ampoule',
    acts: [], care: [], kit: []
  },
  /* ---- antioxidant ingredients ---- */
  {
    id: 'coq10', ing: 'Coenzyme Q10', ao: ['q10'],
    product: 'A coenzyme Q10 serum', q: 'coenzyme Q10 serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'resveratrol', ing: 'Resveratrol', ao: ['resveratrol'],
    product: 'The Ordinary Resveratrol 3% + Ferulic Acid 3%', q: 'The Ordinary Resveratrol 3% Ferulic Acid 3%',
    acts: [], care: [], kit: []
  },
  {
    id: 'astaxanthin', ing: 'Astaxanthin', ao: ['astaxanthin'],
    product: 'An astaxanthin capsule serum', q: 'astaxanthin serum',
    acts: [], care: [], kit: []
  }
];

/* Default routine for days with no saved concern */
var ROUTINE_BASE = {
  am: ['Lukewarm water rinse', 'Moisturizer', 'Sunscreen SPF 30+'],
  pm: ['Cleanse', 'Moisturizer']
};
