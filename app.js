// Holiday Shopping & BFCM Coverage: tiny template runtime.
// All numbers live in Component.renderVals() below, grouped by section with comments.
class DCLogic {
  constructor() { this.props = {}; }
  setState(o) { Object.assign(this.state, o); window.__render(); }
}
class Component extends DCLogic {
  state = { metric: 'total', brand: 'Amazon', showAll: false, sentSort: 'neg', tab: 'deals', ev: 'All', rd: 'shop' };

  renderVals() {
    const s = this.state;
    const fmt = (n) => n.toLocaleString('en-US');
    const p1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
    const art = (id) => 'https://article.signal-ai.com/' + id + '?v=web&u=9d049fa8-b21f-4441-b907-cd999b7cbc2a&origin=signal-agent';
    const RED = '#FF585D', NEP = '#6446FF', DIG = '#AF46B4';
    const chip = (on) => on
      ? { on: true, bg: NEP, fg: '#FDFCFA', bd: NEP }
      : { on: false, bg: '#F5F4EE', fg: '#2F2F2F', bd: '#D9D6CC' };
    const btn = (label, isOn, fn) => Object.assign({ label: label, pick: fn }, chip(isOn));

    // ---- overall weekly volume
    const W = [['31 Aug', 14525, 7], ['7 Sep', 14366, 7], ['14 Sep', 22850, 7], ['21 Sep', 21043, 7], ['28 Sep', 25062, 7], ['5 Oct', 31309, 7], ['12 Oct', 33245, 7], ['19 Oct', 41249, 7], ['26 Oct', 68644, 7], ['2 Nov', 179043, 7], ['9 Nov', 266774, 7], ['16 Nov', 404885, 7], ['23 Nov', 649648, 7], ['30 Nov*', 243807, 4]];
    const daily = s.metric === 'daily';
    const wv = W.map((w) => (daily ? Math.round(w[1] / w[2]) : w[1]));
    const wmax = Math.max.apply(null, wv);
    const weeks = W.map((w, i) => ({ week: w[0], label: fmt(wv[i]), h: Math.max(4, Math.round(wv[i] / wmax * 200)), c: i >= 9 ? RED : NEP }));
    const metricBtns = [['total', 'Weekly total'], ['daily', 'Daily average']].map((m) => btn(m[1], s.metric === m[0], () => this.setState({ metric: m[0] })));

    // ---- brand leaderboard
    const L = [['Amazon', 158398], ['Samsung', 74776], ['Apple', 56979], ['Walmart', 44962], ['The Home Depot', 29646], ["Macy's", 24267], ['Sony', 17018], ['Best Buy', 13375], ['Nike', 11855], ['Costco', 9194], ['Kmart Australia', 5047], ["Lowe's", 4292], ['eBay', 4211], ['Target', 3221], ['Currys', 2125], ["Kohl's", 1929], ['Argos', 1926], ['Temu', 1485], ['Etsy', 1434], ['Shein', 1381], ['Myer', 696]];
    const shown = s.showAll ? L : L.slice(0, 10);
    const leaders = shown.map((b, i) => ({ rank: i + 1, name: b[0], count: fmt(b[1]), w: p1(b[1] / 158398 * 100) + '%' }));

    // ---- brand deep dive
    const BR = {
      'Amazon': { w: [3794, 1768, 2542, 4190, 8033, 22720, 45500, 63278, 19858], s: [87649, 72111, 3705] },
      'Apple': { w: [1414, 695, 1447, 2069, 4700, 6780, 13171, 23036, 8914], s: [16620, 36909, 2055] },
      'Walmart': { w: [1354, 581, 756, 1725, 2740, 5503, 9398, 19747, 7234], s: [23177, 21628, 765] },
      'Best Buy': { w: [573, 276, 331, 611, 1136, 1410, 2122, 6536, 2148], s: [5809, 7733, 85] },
      'Costco': { w: [178, 203, 257, 615, 1210, 1072, 2195, 3683, 1086], s: [3188, 5962, 233] },
      'Target': { w: [323, 178, 138, 227, 322, 366, 611, 1528, 378], s: [1110, 2025, 72] },
      'Shein': { w: [36, 57, 86, 266, 174, 190, 256, 563, 141], s: [632, 610, 152] },
      'Temu': { w: [23, 34, 62, 274, 139, 139, 332, 675, 138], s: [595, 689, 213] }
    };
    const BW = ['5 Oct', '12 Oct', '19 Oct', '26 Oct', '2 Nov', '9 Nov', '16 Nov', '23 Nov', '30 Nov*'];
    const sel = BR[s.brand];
    const bmax = Math.max.apply(null, sel.w);
    const peakIdx = sel.w.indexOf(bmax);
    const brandWeeks = sel.w.map((v, i) => ({ week: BW[i], label: fmt(v), h: Math.max(4, Math.round(v / bmax * 160)), c: i === peakIdx ? RED : NEP }));
    const T = sel.s[0] + sel.s[1] + sel.s[2];
    const brandBtns = Object.keys(BR).map((k) => btn(k, s.brand === k, () => this.setState({ brand: k })));

    // ---- sentiment table
    const SENT = Object.keys(BR).map((k) => [k, BR[k].s]).concat([['Samsung', [44874, 28878, 1147]], ['Home Depot', [14870, 14461, 80]]]);
    let rows = SENT.map((r) => {
      const t = r[1][0] + r[1][1] + r[1][2];
      return { name: r[0], t: t, pos: r[1][0] / t * 100, neu: r[1][1] / t * 100, neg: r[1][2] / t * 100 };
    });
    rows.sort((a, b) => (s.sentSort === 'neg' ? b.neg - a.neg : b.pos - a.pos));
    const sentRows = rows.map((r, i) => ({
      name: r.name, total: fmt(r.t), pos: p1(r.pos), neu: p1(r.neu), neg: p1(r.neg),
      posTxt: p1(r.pos) + '%', negTxt: p1(r.neg) + '%',
      bg: i % 2 === 0 ? '#FDFCFA' : '#F5F4EE',
      negBg: r.neg >= 4 ? '#FFA0A0' : 'transparent'
    }));
    const sortBtns = [['neg', 'Most negative first'], ['pos', 'Most positive first']].map((m) => btn(m[1], s.sentSort === m[0], () => this.setState({ sentSort: m[0] })));

    // ---- deals, categories, angles
    const DEALS = [['"% off" and percentage discounts', 199685], ['Doorbusters, flash and limited-time', 29465], ['BOGO and bundles', 25570], ['Early access / early Black Friday', 25317], ['Price match and record-low pricing', 22907], ['Free shipping and delivery', 21632], ['Trade-in, cashback and member perks', 13161], ['Week-long events (Black Week, Cyber Week)', 12574], ['Gift cards and free gifts', 9269], ['Buy now pay later and financing', 3701]];
    const CATS = [['Electronics and devices', 81145], ['Food and drink', 70562], ['Fashion and beauty', 62177], ['Travel', 57132], ['Home and kitchen', 50854], ['Cars and EVs', 46942], ['Gaming', 39567], ['Toys', 31720]];
    const ANG = [['Economy and spending (tariffs, inflation, confidence)', 27062], ['Scam, fraud and fake-deal warnings', 19855], ['AI shopping tools and agents', 14365]];
    const TABS = {
      deals: { label: 'Deal types', data: DEALS, c: RED, note: '"% off" framing appears in 199,685 non-broadcast stories, 6.8× the next biggest hook, doorbusters and flash sales (29,465). Buy now pay later (3,701) and gift cards or free gifts (9,269) are the least used.' },
      cats: { label: 'Categories', data: CATS, c: NEP, note: 'Electronics lead (81,145), but food and drink (70,562), fashion and beauty (62,177) and travel (57,132) show the season is not only about gadgets. Gaming (39,567) and cars (46,942) are also big draws.' },
      ang: { label: 'Surrounding themes', data: ANG, c: DIG, note: 'Alongside the promotions, three themes ran in parallel: economic pressure (27,062), scam and fraud warnings (19,855) and AI shopping tools (14,365).' }
    };
    const tab = TABS[s.tab];
    const tmax = tab.data[0][1];
    const tabItems = tab.data.map((d) => ({ name: d[0], count: fmt(d[1]), w: p1(d[1] / tmax * 100) + '%', c: tab.c }));
    const tabBtns = Object.keys(TABS).map((k) => btn(TABS[k].label, s.tab === k, () => this.setState({ tab: k })));

    // ---- headlines
    const headlines = [
      { tag: 'Percent off', title: 'Code drops 15 Nike bags as low as $17 (up to 54% off)', src: '9to5Toys · US', url: art('a23f4631-5ec7-30b8-ac67-9f30ff81135c') },
      { tag: 'Cyber Week', title: "Google's Nest Wi-Fi Pro router is 65% off in Best Buy's Cyber Week Deals, now just $70", src: '9to5Toys · US', url: art('a1c90e9f-4d3c-3e77-b080-659ca7aee43f') },
      { tag: 'Record low', title: "Samsung's 34-inch ultrawide ViewFinity S5 hits a record-low $189.99", src: 'Android Authority · US', url: art('056f9c4c-9b0c-30fc-a67b-77b074c5c2c8') },
      { tag: 'Price beat', title: 'Best Buy cuts Pixel 11 Pro XL to $517 open-box, beating the Google Black Friday deal', src: 'World Today News · Indonesia', url: art('bf692e84-6da4-3fb6-ae08-654c339ddde8') },
      { tag: 'Last chance', title: "Last day to shop! Best Buy's Cyber Monday sale ends tonight: 18 best last-minute deals on TVs, laptops, air fryers and more", src: 'Yahoo Style Canada', url: art('feab3132-9009-370d-8e84-8cb8fc4bdd89') },
      { tag: 'Travel', title: 'Decolar Cyber Week: how to make the most of discounts to travel more whilst paying less', src: 'Justmi · Brazil', url: art('ea46facb-e623-33b3-92e8-82f889802ed7') },
      { tag: 'Marketplaces', title: 'Shopee leads TV advertising spending among marketplaces on Black Friday', src: 'E-Commerce Brasil · Brazil', url: art('966024a8-c639-30b3-b4b8-3f458dffba2e') },
      { tag: 'AI shopping', title: 'Black Friday AI shopping agents post limited sales impact', src: 'Traders Union · UK', url: art('1f1f75fc-547c-31a3-a109-48896b921b08') }
    ];

    // ---- where and how
    const MT = [['Broadcast', 891676], ['News', 367748], ['Social', 94458], ['Podcast', 31032], ['Print', 26813]];
    const media = MT.map((m) => ({ name: m[0], w: p1(m[1] / 891676 * 100) + '%', txt: fmt(m[1]) + ' · ' + Math.round(m[1] / 1411727 * 100) + '%' }));
    const CT = [['United States', 457531], ['Australia', 233140], ['United Kingdom', 216693], ['Canada', 168618], ['Ireland', 37164], ['Germany', 23634], ['Brazil', 20035], ['France', 17383], ['Japan', 13508], ['Spain', 13245]];
    const countries = CT.map((m) => ({ name: m[0], w: p1(m[1] / 457531 * 100) + '%', txt: fmt(m[1]) }));
    const TP = [['Consumer Products', 155874], ['eCommerce', 145498], ['Holiday Shopping', 135104], ['Value For Money', 134834], ['Online Marketplaces', 129733], ['Promotions', 106291], ['Manufacturing', 78510], ['Engineering', 68218], ['Product Launches', 65330], ['Consumer Insights', 61117]];
    const topics = TP.map((m) => ({ name: m[0], w: p1(m[1] / 155874 * 100) + '%', txt: fmt(m[1]) }));

    // ---- events
    const EV = [
      ['Consumer outlook', '1 Dec', 'Retlia reports a +13 retail sentiment score following record Black Friday spending', '46 stories · 319 sources', '83b40661-2c24-3efd-91a8-c825f29e22d2'],
      ['Travel', '30 Nov', 'Cyber Monday travel deals that are anything but ordinary', '37 stories · 155 sources', '9c4dfe1d-d5d7-3de4-98f8-62c9ac96266f'],
      ['Promotions', '30 Nov', 'Best Cyber Monday deals 2026: shop Amazon, Walmart, Target and more (USA Today Network)', '41 stories · 152 sources', '900412ff-4807-31ce-8875-d969384ffb04'],
      ['Travel', '30 Nov', 'Allegiant launches Cyber Monday and Travel Tuesday sale on flights and rental cars', '25 stories · 201 sources', '1e22685e-6419-39ed-b2cc-592225ee1686'],
      ['Travel', '30 Nov', 'Agoda partners with OLIVE YOUNG to bring travellers more K-beauty benefits this holiday season', '24 stories · 290 sources', '09ece21b-5423-362d-8a29-c7455de0717c'],
      ['Consumer outlook', '28 Nov', 'US shoppers spent billions on Black Friday deals', '76 stories · 421 sources', '820e0ee9-e8ba-385f-a9a0-d189c83c2004'],
      ['Consumer outlook', '27 Nov', 'Explainer: Black Friday test for retailers as tight budgets meet AI-savvy shoppers', '40 stories · 171 sources', 'fe2e98d3-6d90-337b-a809-b7a6ebc14280'],
      ['Promotions', '27 Nov', "Target's Cyber Monday sale helps families save big on thousands of must-have gifts", '23 stories · 177 sources', 'ca8b8d0b-fc11-3ab2-aa80-4670211b1307'],
      ['Risk and compliance', '26 Nov', 'Verdi calls for strikes at eleven Amazon sites in Germany on Black Friday', '57 stories · 205 sources', 'e2db3bda-3fa7-3b5b-943d-5ad124b2b8a1'],
      ['Consumer outlook', '26 Nov', 'Necessities join gifts in Black Friday shopping carts as AI and higher costs steer spending', '19 stories · 193 sources', 'f8622da1-109d-3e7f-ac70-beec304b63f8'],
      ['Risk and compliance', '24 Nov', 'New York Governor Hochul signs five-year ban on AI chatbot toys as the holiday shopping season begins', '32 stories · 103 sources', '87dd77ae-2d69-3a32-b27e-20aad3381168'],
      ['Risk and compliance', '24 Nov', 'YDA Security Systems outlines anti-theft systems for New York City retail stores ahead of the holiday shopping season', '59 stories · 243 sources', 'dd390f33-bdfb-3255-9dba-2b4c698c8042'],
      ['Promotions', '24 Nov', "Dunkin' brings the Donutcracker to life for Black Friday with Free Donut Fridays and exclusive merch", '55 stories · 215 sources', 'b39059c8-28a8-33b7-81ca-73435fee266b'],
      ['Promotions', '18 Nov', 'RayNeo unveils Black Friday deals across its smart glasses portfolio', '69 stories · 307 sources', '60eb7134-48e0-34fc-836a-946f8e884d61'],
      ['Consumer outlook', '28 Oct', 'Consumers entering holiday season with improving confidence and spending intentions (Prosper Insights & Analytics)', '1 story · 186 sources', 'ef91068b-bacb-3813-8334-586f6266651a'],
      ['Risk and compliance', '28 Oct', 'Safety guidance for California retailers preparing for Black Friday, supporting SB 553 compliance (MPS)', '9 stories · 333 sources', 'cd06f2d3-0a95-3388-843e-5b2fccc335c0'],
      ['Consumer outlook', '3 Nov', 'Fiserv Small Business Index shows sales momentum heading into the holiday season', '4 stories · 114 sources', '6289791e-9d7d-3045-acbf-2116136de5ea'],
      ['Risk and compliance', '3 Nov', 'Holiday shopping surge brings renewed attention to workplace injury risks for Georgia seasonal workers', '6 stories · 213 sources', '05be2738-312e-31d5-abc3-5c9a26a83068'],
      ['Risk and compliance', '5 Nov', 'Brand-risk warning for Etsy and Amazon sellers before Black Friday (Indie Law)', '5 stories · 205 sources', 'f21d2acd-9e68-3649-816c-154ccfce41cc'],
      ['Promotions', '2 Nov', "Watches of Switzerland Group unveils 'Brilliantly Given' holiday campaign", '8 stories · 147 sources', 'c5e4d578-a417-3d79-80b6-acc2ca1842df'],
      ['Travel', '11 Nov', 'Holland America Line gives travellers early access to Black Friday savings', '8 stories · 142 sources', '1dd34816-2e61-380c-8822-b4883ab28173'],
      ['Travel', '13 Nov', "Muy'Ono Resorts announces Black Friday sale with 50% off Belize stays", '10 stories · 125 sources', 'efb18f6e-0cd1-33ff-927d-2590492a2e2a'],
      ['Promotions', '14 Nov', 'Eureka Ergonomic Royal Series Black Friday: eight leather executive chairs from $299', '4 stories · 136 sources', '1e45a22f-7ee7-315a-8fc8-7b8d6b9e1262'],
      ['Promotions', '16 Nov', 'Mall of America prepares to set a Guinness World Record this Black Friday', '1 story · 127 sources', 'cad5b398-95ca-3a2c-8729-e6724d8aad98'],
      ['Promotions', '17 Nov', '7-Eleven serves up savings for Thanksgiving, Black Friday and Cyber Monday', '9 stories · 160 sources', '3f027876-40b0-3e09-9215-cfa97a2ce719'],
      ['Consumer outlook', '17 Nov', 'Deloitte: 47% of Americans plan to travel this holiday season as travellers adapt to make trips work', '9 stories · 142 sources', 'c2088515-3b6f-3959-b7a9-022e78a9b6b8']
    ];
    const evFilters = ['All', 'Consumer outlook', 'Promotions', 'Travel', 'Risk and compliance'];
    const evBtns = evFilters.map((f) => btn(f, s.ev === f, () => this.setState({ ev: f })));
    const events = EV.filter((e) => s.ev === 'All' || e[0] === s.ev).map((e) => ({ date: e[1], title: e[2], meta: e[3], url: art(e[4]) }));

    // ---- readership (uploaded article-level export, 1 Nov to 2 Dec)
    const kfmt = (n) => (n >= 1000000 ? (n / 1000000).toFixed(2) + 'M' : n >= 1000 ? Math.round(n / 1000) + 'K' : String(n));
    const pct0 = (x) => Math.round(x) + '%';
    const RD = {
      shop: {
        label: 'Shopping-led articles',
        title: 'Shopping guides pulled 3.0M readers, and BuzzFeed took most of them',
        intro: '308 of the 642 articles in the export are shopping-led (Merchandising topics). They drew 2.97M readership, 31% of the 9.67M total, and 69% of that went to BuzzFeed. Reading was almost entirely positive and peaked in Black Friday week.',
        kpis: [['2.97M', 'readership across 308 shopping-led articles, 31% of the export total', RED], ['69%', 'of it went to BuzzFeed (2.04M across 33 articles)', NEP], ['92%', 'of shopping-led readership sat on positive-sentiment articles', '#82DCBE']],
        weeks: [['26 Oct', 34360, 3], ['2 Nov', 421143, 89], ['9 Nov', 301841, 78], ['16 Nov', 46314, 13], ['23 Nov', 1752404, 96], ['30 Nov*', 410463, 29]],
        pubs: [['BuzzFeed', 2037228, 33], ['ZDNet', 119895, 28], ['Lifehacker', 103467, 10], ['New York Post', 101913, 20], ['Huffington Post', 100534, 12], ['The Mirror', 99349, 19], ['New York Magazine', 54999, 7], ['People', 44609, 8]],
        arts: [
          [323271, '47 Extremely Useful Things To Buy On Amazon During Their Black Friday Sale', 'BuzzFeed · 26 Nov', 'https://www.buzzfeed.com/chelseastuart/useful-amazon-black-friday-deals-2026'],
          [322639, "If You're Overwhelmed By Adulthood, You'll Want To Grab These 32 Things Before Cyber Week Ends", 'BuzzFeed · 27 Nov', 'https://www.buzzfeed.com/elizabethlilly/best-adulthood-cyber-week-deals-2026'],
          [263764, '52 Things That Are Actually Worth Buying From Black Friday Sales', 'BuzzFeed · 27 Nov', 'https://www.buzzfeed.com/maitlandquitmeyer/worth-it-cyber-week-deals-2026'],
          [238190, "44 Things You'll Wanna Buy Before Cyber Week Is Over, Because You'll Actually Use Them", 'BuzzFeed · 26 Nov', 'https://www.buzzfeed.com/chelseastuart/useful-black-friday-deals-2026'],
          [118977, '61 Things That Are Actually Worth Buying From Cyber Monday Sales', 'BuzzFeed · 30 Nov', 'https://www.buzzfeed.com/maitlandquitmeyer/worth-it-cyber-monday-deals-2026'],
          [106404, 'As Someone With Multiple Cats, Here Are The 24 Cyber Week Pet Deals I Think Are Worth It', 'BuzzFeed · 26 Nov', 'https://www.buzzfeed.com/jenae_sitzes/cyber-week-deals-for-multiple-cat-owners-2026']
        ],
        total: 2966525, sent: [2725018, 224513, 6229],
        types: [['Lifestyle', 2142639], ['News', 455136], ['Tech & Science', 272324], ['Entertainment', 44609], ['Travel & Tourism', 31131], ['Business & Financial', 20686]]
      },
      all: {
        label: 'All tagged articles',
        title: '9.7M readership, but three publishers hold 83% of it',
        intro: 'All 642 articles carrying the Black Friday / Cyber Monday tag drew 9.67M readership. Fox News, BuzzFeed and the New York Post account for 83% of it, and the most-read pieces are political and outage stories rather than shopping guides. The median article reached 1,165 readers.',
        kpis: [['9.67M', 'readership across 642 articles from 56 publishers; the median article reached 1,165', RED], ['83%', 'sat with Fox News (52%), BuzzFeed (21%) and the New York Post (10%)', NEP], ['54%', 'of readership went to negative-sentiment articles, led by Fox News and New York Post stories', '#FF965A']],
        weeks: [['26 Oct', 39669, 6], ['2 Nov', 494093, 118], ['9 Nov', 385385, 115], ['16 Nov', 1203173, 51], ['23 Nov', 3973744, 233], ['30 Nov*', 3576299, 119]],
        pubs: [['Fox News', 5032544, 94], ['BuzzFeed', 2039267, 34], ['New York Post', 980409, 30], ['ZDNet', 151740, 36], ['The Mirror', 131830, 38], ['Los Angeles Times', 131688, 11], ['Huffington Post', 107005, 15], ['BBC', 106753, 4]],
        arts: [
          [707808, 'Why Chase, Microsoft and United are facing crippling outages, and why it is all likely to get worse', 'New York Post · 16 Nov', 'https://nypost.com/2026/11/16/business/why-chase-microsoft-and-united-are-facing-crippling-outages-and-why-itll-get-worse/'],
          [618206, "Americans warned to leave volatile nation 'immediately' amid terror threats", 'Fox News · 30 Nov', 'https://www.foxnews.com/travel/americans-warned-leave-volatile-nation-immediately-amid-terror-threats'],
          [407811, "Mamdani's top 4 socialist promises met with reality checks as his first year in office nears its end", 'Fox News · 27 Nov', 'https://www.foxnews.com/politics/mamdanis-top-4-socialist-promises-met-reality-checks-his-first-year-office-nears-its-end'],
          [387037, "Trump's immigration crackdown puts US on brink of historic population reversal: Study", 'Fox News · 1 Dec', 'https://www.foxnews.com/politics/trumps-immigration-crackdown-puts-us-brink-historic-population-reversal-study'],
          [381544, "US pilot tells Trump which fighter jet is 'world's greatest' during Thanksgiving phone call", 'Fox News · 27 Nov', 'https://www.foxnews.com/politics/us-pilot-tells-trump-which-fighter-jet-worlds-greatest-thanksgiving-phone-call'],
          [367835, "Iran unveils new 'troop killer' drones, including US weapon look-alike, expert warns", 'Fox News · 30 Nov', 'https://www.foxnews.com/world/iran-unveils-new-troop-killer-drones-including-one-resembling-us-weapon-expert-warns']
        ],
        total: 9672363, sent: [3664881, 756585, 5239887],
        types: [['News', 6978858], ['Lifestyle', 2167240], ['Tech & Science', 314808], ['Business & Financial', 135717], ['Entertainment', 44609], ['Travel & Tourism', 31131]]
      }
    };
    const rd = RD[s.rd];
    const rdMaxW = Math.max.apply(null, rd.weeks.map((w) => w[1]));
    const rdWeeks = rd.weeks.map((w) => ({ week: w[0], label: kfmt(w[1]), n: w[2] + ' articles', h: Math.max(4, Math.round(w[1] / rdMaxW * 200)), c: w[1] === rdMaxW ? RED : NEP }));
    const rdPubMax = rd.pubs[0][1];
    const rdPubs = rd.pubs.map((m) => ({ name: m[0], w: p1(m[1] / rdPubMax * 100) + '%', txt: kfmt(m[1]) + ' · ' + m[2] }));
    const rdArts = rd.arts.map((a) => ({ reach: kfmt(a[0]), title: a[1], meta: a[2], url: a[3] }));
    const rdTypes = rd.types.map((m) => ({ name: m[0], w: p1(m[1] / rd.types[0][1] * 100) + '%', txt: pct0(m[1] / rd.total * 100) }));
    const rdBtns = ['shop', 'all'].map((k) => btn(RD[k].label, s.rd === k, () => this.setState({ rd: k })));
    const rdKpis = rd.kpis.map((k) => ({ val: k[0], label: k[1], c: k[2] }));

    // ---- year over year (2025 same-period pulls)
    const Y25 = [13659, 14056, 18246, 19541, 28514, 37112, 35533, 48145, 80544, 204956, 301333, 453605, 681946, 282492];
    const yMax = Math.max.apply(null, Y25.concat(W.map((w) => w[1])));
    const yoyWeeks = W.map((w, i) => ({ week: w[0], h25: Math.max(2, Math.round(Y25[i] / yMax * 200)), h26: Math.max(2, Math.round(w[1] / yMax * 200)) }));
    const chg = (a, b) => { const c = (b / a - 1) * 100; return (c >= 0 ? '+' : '−') + p1(Math.abs(c)) + '%'; };
    const row = (n, a, b) => ({ name: n, a: fmt(a), b: fmt(b), chg: chg(a, b) });
    const yoyBrands = [['Amazon', 170201, 158398], ['Samsung', 78513, 74776], ['Apple', 83664, 56979], ['Walmart', 64742, 44962], ['The Home Depot', 33321, 29646], ['Sony', 20374, 17018], ['Best Buy', 14884, 13375], ['Costco', 10633, 9194], ['Target', 4944, 3221], ['Temu', 1822, 1485], ['Shein', 2038, 1381]].map((r) => row(r[0], r[1], r[2]));
    const yoyMedia = [['Broadcast', 1002217, 891676], ['News', 420811, 367748], ['Social', 34136, 94458], ['Podcast', 36017, 31032], ['Print', 26476, 26813], ['"% off" stories', 203484, 199685], ['Scam warnings', 19253, 19855], ['AI shopping', 8047, 14365]].map((r) => row(r[0], r[1], r[2]));
    const yoyKpis = [
      { val: chg(1519657, 1411727), label: 'total stories, 19 Oct to 3 Dec (1.41M vs 1.52M in 2025)', c: RED },
      { val: chg(681946, 649648), label: 'Black Friday week peak (649,648 vs 681,946 stories)', c: NEP },
      { val: '2.8×', label: 'social posts on BFCM (94,458 vs 34,136 in 2025)', c: DIG },
      { val: chg(8047, 14365), label: 'AI-shopping stories, non-broadcast (14,365 vs 8,047)', c: '#82DCBE' }
    ];

    return {
      yoyKpis, yoyWeeks, yoyBrands, yoyMedia,
      rdBtns, rdTitle: rd.title, rdIntro: rd.intro, rdKpis, rdWeeks, rdPubs, rdArts, rdTypes,
      rdPosW: p1(rd.sent[0] / rd.total * 100) + '%', rdNeuW: p1(rd.sent[1] / rd.total * 100) + '%', rdNegW: p1(rd.sent[2] / rd.total * 100) + '%',
      rdPosTxt: kfmt(rd.sent[0]) + ' · ' + p1(rd.sent[0] / rd.total * 100) + '%',
      rdNeuTxt: kfmt(rd.sent[1]) + ' · ' + p1(rd.sent[1] / rd.total * 100) + '%',
      rdNegTxt: kfmt(rd.sent[2]) + ' · ' + p1(rd.sent[2] / rd.total * 100) + '%',
      metricBtns, weeks,
      leaders, toggleAll: () => this.setState({ showAll: !s.showAll }), allLabel: s.showAll ? 'Show top 10' : 'Show all 21',
      brandBtns, brandName: s.brand, brandWeeks,
      brandPeak: 'Peak week: w/c ' + BW[peakIdx] + ' with ' + fmt(bmax) + ' stories. *w/c 30 Nov covers 30 Nov to 3 Dec only.',
      sPos: p1(sel.s[0] / T * 100) + '%', sNeu: p1(sel.s[1] / T * 100) + '%', sNeg: p1(sel.s[2] / T * 100) + '%',
      sPosTxt: fmt(sel.s[0]) + ' · ' + p1(sel.s[0] / T * 100) + '%',
      sNeuTxt: fmt(sel.s[1]) + ' · ' + p1(sel.s[1] / T * 100) + '%',
      sNegTxt: fmt(sel.s[2]) + ' · ' + p1(sel.s[2] / T * 100) + '%',
      sTotal: fmt(T),
      sentRows, sortBtns,
      tabBtns, tabItems, tabNote: tab.note,
      headlines, media, countries, topics,
      evBtns, events
    };
  }
}

(function () {
  var tpl = document.getElementById('tpl').textContent;
  var root = document.getElementById('app');
  var comp = new Component();
  var handlers = [];
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var get = function (ctx, p) { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, ctx); };
  function fill(str, ctx) {
    str = str.replace(/onClick="\{\{([\w.]+)\}\}"/g, function (m, p) { handlers.push(get(ctx, p)); return 'data-h="' + (handlers.length - 1) + '"'; });
    return str.replace(/\{\{([\w.]+)\}\}/g, function (m, p) { var v = get(ctx, p); return v == null ? '' : esc(v); });
  }
  function expand(str, ctx) {
    return str.replace(/<sc-for list="\{\{([\w.]+)\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, function (m, l, a, body) {
      return (get(ctx, l) || []).map(function (item) { var c = Object.assign({}, ctx); c[a] = item; return fill(body, c); }).join('');
    });
  }
  window.__render = function () {
    handlers = [];
    var vals = comp.renderVals();
    root.innerHTML = fill(expand(tpl, vals), vals);
  };
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-h]');
    if (b) handlers[+b.getAttribute('data-h')]();
  });
  window.__render();
})();
