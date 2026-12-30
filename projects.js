// Project data for the work grid and case viewer.
// blocks: {t:'text', h, p} | {t:'video', src, poster, label, ratio} | {t:'img', src, label} | {t:'pair', label, items:[{src,poster}]}
const V = (n, label, ratio) => ({ t: 'video', src: `media/${n}.mp4`, poster: `media/${n}.jpg`, label, ratio });
const I = (n, label) => ({ t: 'img', src: `media/slide-${n}.jpg`, label });
const B = (n, label) => ({ t: 'img', src: `media/btg-${n}.jpg`, label });
const U = (n, label) => ({ t: 'img', src: `media/ua-${n}.jpg`, label });
const UD = (...x) => ({ t: 'duo', items: x.map(([n, label]) => ({ src: `media/ua-${n}.jpg`, label })) });
const D = (...x) => ({ t: 'duo', items: x.map(([n, label]) => ({ src: `media/btg-${n}.jpg`, label })) });
window.PROJECTS = [
  {
    id: 'proficorn', n: 1, title: 'Proficorn 2026', italic: 'campaign & live', cat: 'Campaign',
    client: 'Quantum Leap', year: '2025–26', role: 'Shoot support, edit, motion templates, captions, sound',
    cover: 'media/cover-proficorn.jpg', preview: 'media/pc-main-loop.mp4',
    summary: 'Campaign films before the event and same-day edits on the day for Proficorn 2026, a founder-community event by Quantum Leap.',
    blocks: [
      V('pc-main', 'Main campaign film · 0:50'),
      { t: 'text', h: 'The campaign', p: 'One campaign voice across the films released before the event: networking, sales, speakers and partner chapters.' },
      V('pc-rtkh', 'Campaign film · RT & KH · 0:50'),
      V('pc-network', 'Campaign film · Networking · 1:00'),
      V('pc-sales', 'Campaign film · Sales · 0:57'),
      V('pc-camp2', 'Campaign film · 0:54'),
      V('pc-community', 'Community · speakers mashup · 0:50'),
      V('pc-bni', 'Campaign film · BNI · 1:37'),
      I('proficorn-stage', 'On stage'),
      { t: 'text', h: 'Same-day edits', p: 'Speaker spots and highlight edits shot and cut on the day, while the event was still running.' },
      { t: 'pair', label: 'MBA 1–5 · MBA 6–10 · same-day edits', items: [{ src: 'media/pc-mba1.mp4', poster: 'media/pc-mba1.jpg' }, { src: 'media/pc-mba2.mp4', poster: 'media/pc-mba2.jpg' }] },
      V('pc-ashlesh', 'Speaker spot · Ashlesh · 0:27', '9:16'),
      I('proficorn-process', 'Process')
    ]
  },
  {
    id: 'contract-bazaar', n: 2, title: 'Contract Bazaar', italic: 'business story Reels', cat: 'Reels',
    client: 'Contract Bazaar · via Quantum Leap', year: '2025', role: 'Edit, captions, B-roll, motion graphics, outros',
    cover: 'media/cover-cb.jpg', preview: 'media/cb-netflix-loop.mp4',
    summary: 'A running Instagram Reels series for Contract Bazaar: a lawyer explains the contract and legal stories behind big brands. I cut each piece-to-camera episode with captions, B-roll, news cutaways, lower thirds and branded outros.',
    blocks: [
      V('cb-netflix', 'Netflix · 1:03', '9:16'),
      { t: 'pair', label: 'Pepsi · PepsiCo', items: [{ src: 'media/cb-pepsi.mp4', poster: 'media/cb-pepsi.jpg' }, { src: 'media/cb-pepsicos.mp4', poster: 'media/cb-pepsicos.jpg' }] },
      { t: 'pair', label: 'Mahindra BE 6E · Maaza', items: [{ src: 'media/cb-mahindrabe6e.mp4', poster: 'media/cb-mahindrabe6e.jpg' }, { src: 'media/cb-maaza.mp4', poster: 'media/cb-maaza.jpg' }] },
      { t: 'pair', label: 'Google · Instagram', items: [{ src: 'media/cb-google.mp4', poster: 'media/cb-google.jpg' }, { src: 'media/cb-instagram1.mp4', poster: 'media/cb-instagram1.jpg' }] }
    ]
  },
  {
    id: 'motion', n: 3, title: 'Motion Promos', italic: 'prompted in After Effects', cat: 'Motion',
    client: 'Quantum Leap · concept work', year: '2025', role: 'AI-prompted motion design in After Effects',
    cover: 'media/cover-motion.jpg', preview: 'media/mo-nova-loop.mp4',
    summary: 'SaaS-style product promos built from prompts in After Effects: glass UI, kinetic type and colour-driven motion. Nova is a concept product, and its figures are illustrative.',
    blocks: [
      V('mo-nova', 'Nova · premium cut · 0:22'),
      V('mo-gravity', 'Built to move · 0:20'),
      V('mo-promo', 'Meet Nova · 0:22'),
      V('mo-clean', 'Work, simplified · 0:24')
    ]
  },
  {
    id: 'stall-screens', n: 4, title: 'Stall Screens', italic: 'loops for product launch stalls', cat: 'Motion',
    client: 'Quantum Leap · Proficorn stalls', year: '2025–26', role: 'Motion graphics, product UI animation',
    cover: 'media/cover-stall.jpg', preview: 'media/mo-growth-loop.mp4',
    summary: 'Looping motion graphics for product launch stalls. They play on the stall TVs and explain the product on their own, with no sound, to people walking past.',
    blocks: [
      V('mo-growth', 'Growth OS · stall screen loop · 0:47'),
      V('cb-getpaid', 'Get Paid · product UI loop · 1:17')
    ]
  },
  {
    id: 'ai-ads', n: 5, title: 'AI Ads', italic: 'metaphor, prompted', cat: 'AI',
    client: 'Quantum Leap', year: '2025', role: 'Concept, AI visuals, edit, pipeline build',
    cover: 'media/cover-ai.jpg', preview: 'media/ai-baw-loop.mp4',
    summary: 'Two brand ads for Quantum Leap workshops: a metaphor-driven ad built from AI-generated visuals and live event footage, and a 4K brand spot.',
    blocks: [
      V('ai-baw', 'Business Accelerator · AI ad · 0:43', '9:16'),
      I('ai-03-baw-frames', 'Frames'),
      V('ai-bsw', 'Business Success Workshop · 4K spot · 0:20'),
    ]
  },
  {
    id: 'fmb', n: 6, title: 'Fix My Business', italic: 'long-form, cut for retention', cat: 'YouTube',
    client: 'Quantum Leap', year: '2025', role: 'Long-form edit, precaps, graphics, mix',
    cover: 'media/cover-fmb.jpg', preview: 'media/fmb-brijesh-loop.mp4',
    summary: 'Long-form edits and cold-open precaps for Fix My Business, Quantum Leap’s YouTube business show. Episodes include Kava Athleisure, CandidMen and Brijesh.',
    blocks: [
      V('fmb-brijesh', 'Brijesh · episode precap · 1:20'),
      I('fmb-03-beats', 'Precap beats'),
      I('fmb-04-candidmen', 'CandidMen · full episode')
    ]
  },
  {
    id: 'vedantu', n: 7, title: 'Vedantu', italic: 'learning, made watchable', cat: 'EdTech',
    client: 'Vedantu · VSK department', year: '2024', role: 'Edit, motion graphics, ad creatives',
    cover: 'media/cover-vedantu.jpg', preview: 'media/ved-showreel-loop.mp4',
    summary: 'Eight months on contract with Vedantu: Summer Camp campaign films, animated learning videos for YouTube, live-session Reels, and static and animated ad creatives, all on a high-volume schedule.',
    blocks: [
      { t: 'tabs', tabs: [
        { name: 'Motion', count: 7, blocks: [
          V('ved-showreel', 'Summer Camp · motion showreel · 0:47'),
          V('ved-numbers', 'Numbers · animated learning video · YouTube · 5:04'),
          V('ved-emotions', 'Emotions · animated learning video · YouTube · 4:12'),
          { t: 'pair', label: 'Vertical motion · pizza maths · Weekend Workshop · Summer Camp', items: [{ src: 'media/ved-pizza.mp4', poster: 'media/ved-pizza.jpg' }, { src: 'media/ved-weekend.mp4', poster: 'media/ved-weekend.jpg' }, { src: 'media/ved-vel-vert.mp4', poster: 'media/ved-vel-vert.jpg' }] },
          V('ved-superstar', 'English Superstar · ad · 0:10')
        ] },
        { name: 'Videos', count: 4, blocks: [
          V('ved-vel', 'The Great Indian Summer Camp · promo · 1:46'),
          V('ved-world', 'Summer Camp · around the world · 1:36'),
          V('ved-space', 'Space Exploration · YouTube · 1:28'),
          V('ved-sessions', 'Summer Camp · inside the sessions · 1:29')
        ] },
        { name: 'Reels', count: 3, blocks: [
          { t: 'pair', label: 'Live-session Reels · Pulkit · Collab Live 1 · Collab Live 2', items: [{ src: 'media/ved-pulkit.mp4', poster: 'media/ved-pulkit.jpg' }, { src: 'media/ved-collab1.mp4', poster: 'media/ved-collab1.jpg' }, { src: 'media/ved-collab2.mp4', poster: 'media/ved-collab2.jpg' }] }
        ] },
        { name: 'Creatives', count: 11, blocks: [
          V('ved-spelling', 'No More Spelling Mistakes · animated ad · 1200×1200'),
          { t: 'gallery', label: 'Ad statics · one idea, every format', items: [
            { src: 'media/vc-new-test-set-4_1920x1080.jpg', label: 'New Test · 16:9', r: 'wide' },
            { src: 'media/vc-new-test-set-4_1080x1080.jpg', label: 'New Test · 1:1' },
            { src: 'media/vc-new-test-set-4_1080x1920.jpg', label: 'New Test · 9:16' },
            { src: 'media/vc-new-test-set-7_1080x1080.jpg', label: 'New Test 7 · 1:1' },
            { src: 'media/vc-new-test-set-7_1080x1920.jpg', label: 'New Test 7 · 9:16' },
            { src: 'media/vc-coding-set-5_1080x1080.jpg', label: 'Coding · 1:1' },
            { src: 'media/vc-coding-set-5_1080x1920.jpg', label: 'Coding · 9:16' },
            { src: 'media/vc-ess-set-1_1080x1080.jpg', label: 'English Superstar · 1:1' }
          ] },
          { t: 'gallery', label: 'Brochures', items: [
            { src: 'media/vb-super-maths-grade-2.jpg', label: 'Super Maths · Grade 2' },
            { src: 'media/vb-early-achievers-grade-5-6-.jpg', label: 'Early Achievers · Grades 5 & 6' }
          ] }
        ] }
      ] }
    ]
  },
  {
    id: 'freelance', n: 8, title: 'Early Cuts', italic: '2022–23, freelance', cat: 'Freelance',
    client: 'Independent', year: '2022–23', role: 'Shoot, edit, grade, sound',
    cover: 'media/cover-freelance.jpg', preview: 'media/fr-ramen-loop.mp4',
    summary: 'Independent projects from concept to delivery: a food film, a riding-gear brand promo and a travel edit.',
    blocks: [
      V('fr-ramen', 'Ramen · food film · 0:30', '9:16'),
      I('freelance-05-food', 'Food'),
      V('fr-dsg', 'DSG riding gear · promo · 0:16', '9:16'),
      V('fr-castle', 'Neon Castle · travel edit', '9:16')
    ]
  },
  {
    id: 'blame-the-goat', n: 9, title: 'Blame the Goat', italic: 'coffee with an alibi', cat: 'Branding',
    client: 'Concept brand · self-initiated', year: '2026', role: 'Brand concept, art direction, AI-assisted design and 3D', tools: 'Illustrator, Photoshop, Blender',
    cover: 'media/cover-goat.jpg', preview: 'media/btg-loop.mp4',
    summary: 'A concept brand for a coffee bar, built around one idea: a goat discovered coffee, so the goat takes the blame. The name, logo, patterns, menu and packaging all come from that one line. Everything here is a concept; the store, menu and prices are illustrative.',
    blocks: [
      B('01', 'Blame the Goat brand name and logo'),
      { t: 'text', h: 'The name', p: 'An old Ethiopian legend says a goat ate some bright red cherries and danced all night, and that was the first coffee. A scapegoat takes the blame for everyone else. Put together, they give the brand its joke and its voice: late again? Blame the goat.' },
      D(['02', 'The legend'], ['03', 'The reason for the name']),
      { t: 'text', h: 'The look', p: 'The logo is a goat with a face split like a coffee bean. Flat, matte colour, one loud red, and four goat patterns that give each bag of beans its own character.' },
      D(['04', 'Logo'], ['05', 'Colour']),
      D(['06', 'Type'], ['08', 'Text placement']),
      B('07', 'Four brand patterns'),
      { t: 'text', h: 'In your hands', p: 'One big goat on one side and one quiet list on the other. The menu, bags, cups and merch all follow that rule, so every piece is easy to spot from across the street.' },
      B('10', 'Menu on the coffee table, seen from above'),
      D(['09', 'Menu card design'], ['11', 'Parcel bags']),
      B('14', 'Coffee cups on a stone table'),
      B('15', 'Bean bags: Billy, Nanny, Headbutt and Scapegoat'),
      D(['12', 'T-shirts'], ['13', 'Tote bags']),
      { t: 'text', h: 'On the street and in the store', p: 'The billboard, the shopfront and the café interior were built and lit in Blender to test the brand at full size.' },
      B('17', 'Shopfront'),
      B('19', 'Inside the store'),
      D(['16', 'Billboard'], ['18', 'Menu board design']),
      { t: 'text', h: 'How it was made', p: 'Illustrator for the logo, patterns, packaging and brand pages. Blender for the 3D scenes, dressed with that Illustrator artwork. Photoshop for the final contrast, colour and detail. These are the real working files.' },
      B('21', 'Illustrator: brand pages, open file'),
      D(['22', 'Illustrator: packaging'], ['23', 'Photoshop: shopfront']),
      B('20', 'Guilty. Closing page')
    ]
  },
  {
    id: 'under-pressure', n: 10, title: 'Under Pressure', italic: 'Under Armour concept', cat: 'Branding',
    client: 'Unofficial concept · self-initiated', year: '2026', role: 'Concept, art direction, motion, AI-assisted design and 3D', tools: 'Illustrator, Photoshop, After Effects, Blender',
    cover: 'media/cover-ua.jpg', preview: 'media/ua-loop.mp4',
    summary: 'A concept campaign for Under Armour built on one idea: a grid of dots that grows wherever the body pushes. This is an unofficial, self-initiated project. It was not made for or approved by Under Armour, and the Under Armour name and logo belong to Under Armour, Inc.',
    blocks: [
      V('ua-film', 'Opening film · 0:08'),
      U('01', 'Every push leaves a mark'),
      { t: 'text', h: 'The idea', p: 'Step on a court with a wet foot and it leaves a print. The heel and the ball of the foot press hardest, so they leave the biggest mark. That print became a dot grid, and the dot grid became the whole campaign.' },
      U('02', 'A footprint drawn in dots'),
      U('03', 'The dot rule: rest, push, full pressure'),
      U('04', 'The logo built from dots on a wall'),
      { t: 'text', h: 'Colour and type', p: 'Red, black, white and a cool grey. Headlines are squeezed or stretched until every line fills the same width, like type under a weight.' },
      U('05', 'Colour'),
      U('06', 'Type'),
      { t: 'text', h: 'On the product', p: 'The dots grow towards the hem of the T-shirt and across the lid of the shoe box. Both were modelled, draped and lit in Blender.' },
      U('07', 'Dotted T-shirt'),
      U('08', 'T-shirt details'),
      U('09', 'Shoe box'),
      { t: 'text', h: 'Out in the city', p: 'Posters, phone stories, a street billboard, a two-sided corner screen in New York with the box pushing out of its frame, and a store display.' },
      UD(['10', 'Street posters'], ['11', 'Phone stories']),
      U('13', 'New York corner screen'),
      UD(['12', 'Street billboard'], ['14', 'Store display']),
      U('15', 'Four moves from the film'),
      { t: 'text', h: 'How it was made', p: 'Illustrator for the posters, stories, box artwork and pages. Blender for the 3D scenes. Photoshop to finish every picture and build the New York composite. After Effects for the film. These are the real working files.' },
      U('19', 'After Effects: the opening film, open file'),
      UD(['17', 'Illustrator: posters and stories'], ['18', 'Photoshop: New York composite']),
      U('16', 'Push back. Closing page'),
      { t: 'text', h: 'Credit', p: 'New York street photo: <a href="https://commons.wikimedia.org/wiki/File:GIANTS_CHAMPIONS_!_(6898311066).jpg" target="_blank" rel="noopener">Giants Champions!</a> by Eric Salard, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a>, edited. The edited New York picture is shared under the same licence.' }
    ]
  },
  {
    id: 'claude-ai-video-trend', n: 11, title: 'Claude AI Video Trend', italic: 'made with Claude and Blender', cat: 'Claude AI Video Trend',
    client: 'Personal project', year: '2026', role: 'Idea, story and art direction', tools: 'Claude, Blender',
    cover: 'media/cover-claude-edit.jpg', wide: 'media/cover-claude-wide.jpg',
    summary: 'My take on the Claude AI video trend: two films made with Claude and Blender. One is a neon-lit movie teaser with a giant recovery-truck robot, the other a step-by-step engine oil change. The 3D scenes, sound effects and music were made from scratch for these films. Not affiliated with Anthropic.',
    blocks: [
      V('claude-signfall', 'Signfall · robot movie teaser · 0:48'),
      { t: 'text', h: 'Signfall', p: 'On a rainy neon street the shop signs start to fall. An old recovery truck shakes, opens up and stands as a giant robot, and one woman with a lantern faces it.' },
      V('claude-oil-change', 'DIY engine oil and filter change · 2:14'),
      { t: 'text', h: 'DIY oil change', p: 'A bike owner changes the engine oil and filter in his garage, in 12 steps, with see-through views of the oil inside the engine.' }
    ]
  }
];
