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
    // Stories per day, UTC, 31 Aug to 3 Dec 2026 (Black Friday OR Cyber Monday OR holiday shopping OR holiday season OR Cyber Week). Weeks are summed from this series.
    const DAILY = [2026,2896,2817,2414,2170,1262,1325,2187,2567,2648,2729,2272,1230,1272,2809,2933,3755,7042,3228,1794,1823,3436,3519,4022,3830,2798,1726,1704,3614,4185,3749,4574,4097,2749,2412,4820,5775,5404,5541,4999,2695,2428,4966,5217,5433,6168,5751,3023,3007,5327,6635,7170,6892,6967,4062,3823,7939,9372,9974,11495,11752,7618,11361,21587,24687,26487,31571,31778,23527,21700,34162,38635,40042,44888,45378,32117,31042,50849,54983,63609,68308,71209,50080,49723,84440,92902,104480,97752,137551,76362,62214,93279,67728,54590,47778];
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dlabel = (i) => { const dt = new Date(Date.UTC(2026, 7, 31 + i)); return dt.getUTCDate() + ' ' + MON[dt.getUTCMonth()]; };
    const W = [];
    for (let i = 0; i < 14; i++) { const part = DAILY.slice(i * 7, i * 7 + 7); W.push([dlabel(i * 7) + (part.length < 7 ? '*' : ''), part.reduce((a, b) => a + b, 0), part.length]); }
    const daily = s.metric === 'daily';
    let weeks, chartGap, chartMin, chartNote;
    if (daily) {
      const dmax = Math.max.apply(null, DAILY);
      weeks = DAILY.map((v, i) => ({ week: i % 7 === 0 ? dlabel(i) : '', label: v === dmax ? fmt(v) : '', h: Math.max(2, Math.round(v / dmax * 200)), c: i >= 62 ? RED : NEP }));
      chartGap = 2; chartMin = 980;
      chartNote = 'Stories per day (UTC) matching Black Friday, Cyber Monday, holiday shopping, holiday season or Cyber Week, 31 Aug to 3 Dec. Date labels mark each Monday; the labelled bar is the peak day, Black Friday (27 Nov). Weekends dip every week. Red bars are 1 Nov onwards.';
    } else {
      const wmax = Math.max.apply(null, W.map((w) => w[1]));
      weeks = W.map((w, i) => ({ week: w[0], label: fmt(w[1]), h: Math.max(4, Math.round(w[1] / wmax * 200)), c: i >= 9 ? RED : NEP }));
      chartGap = 10; chartMin = 620;
      chartNote = 'Weekly stories (week commencing, UTC) matching Black Friday, Cyber Monday, holiday shopping, holiday season or Cyber Week, all media types. *w/c 30 Nov covers 30 Nov to 3 Dec only (4 days); switch to By day for the daily picture. Red bars are November onwards.';
    }
    const metricBtns = [['total', 'Weekly total'], ['daily', 'By day']].map((m) => btn(m[1], s.metric === m[0], () => this.setState({ metric: m[0] })));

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
      }
    };
    const rd = RD[s.rd];
    const rdMaxW = Math.max.apply(null, rd.weeks.map((w) => w[1]));
    const rdWeeks = rd.weeks.map((w) => ({ week: w[0], label: kfmt(w[1]), n: w[2] + ' articles', h: Math.max(4, Math.round(w[1] / rdMaxW * 200)), c: w[1] === rdMaxW ? RED : NEP }));
    const rdPubMax = rd.pubs[0][1];
    const rdPubs = rd.pubs.map((m) => ({ name: m[0], w: p1(m[1] / rdPubMax * 100) + '%', txt: kfmt(m[1]) + ' · ' + m[2] }));
    const rdArts = rd.arts.map((a) => ({ reach: kfmt(a[0]), title: a[1], meta: a[2], url: a[3] }));
    const rdTypes = rd.types.map((m) => ({ name: m[0], w: p1(m[1] / rd.types[0][1] * 100) + '%', txt: pct0(m[1] / rd.total * 100) }));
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
      { val: chg(681946, 655701), label: 'Black Friday week peak (655,701 vs 681,946 stories)', c: NEP },
      { val: '2.8×', label: 'social posts on BFCM (94,458 vs 34,136 in 2025)', c: DIG },
      { val: chg(8047, 14365), label: 'AI-shopping stories, non-broadcast (14,365 vs 8,047)', c: '#82DCBE' }
    ];

    // ---- key takeaways and actions (figures come from the sections above)
    const takeaways = [
      { n: '01', basis: 'Coverage volume', bg: '#6446FF', title: 'The build starts in October, so start earlier', saw: 'Weekly volume went from 40,876 stories (w/c 19 Oct) to 69,511 (w/c 26 Oct) and 181,337 (w/c 2 Nov) before peaking at 655,701 in Black Friday week. Early-access deals already appear in 25,317 non-broadcast stories.', act: 'Plan the launch calendar backwards from late October: teasers and early-access offers by the week of 19 Oct, full deal announcements by the week of 2 Nov, so you are in the conversation before the peak, not just inside it.' },
      { n: '02', basis: 'Coverage volume', bg: '#6446FF', title: 'Lead with the discount, then differentiate', saw: '"% off" language appears in 199,685 non-broadcast stories, 6.8× the next hook (doorbusters, 29,465). Bundles and BOGO (25,570), early access (25,317) and price match or record lows (22,907) are far less crowded.', act: 'Make the headline percentage and price point unmissable for deal sites and press, and add one less-crowded hook (a bundle, trade-in or price match) so your offer stands out in roundups.' },
      { n: '03', basis: 'Coverage volume', bg: '#6446FF', title: 'Last year\'s visibility is not guaranteed', saw: 'Total coverage fell 7.1% against 2025, but Apple (−31.9%), Walmart (−30.6%) and Target (−34.9%) each lost around a third while Amazon held at −6.9%. Amazon still has 2.1× the stories of second-placed Samsung.', act: 'Benchmark share of voice against 2025 before planning and set a target for 2027. Challengers should pitch product-led angles (exclusive bundles, record-low prices) to deal sites and device makers instead of competing on Amazon\'s volume.' },
      { n: '04', basis: 'Coverage volume · sentiment', bg: '#6446FF', title: 'Protect the brand while volume peaks', saw: 'Coverage is mostly warm, but Temu (14.2% negative) and Shein (10.9%) run hot, and Amazon has the most negative stories outright (3,705). Black Friday week events included strike calls at Amazon sites in Germany (57 stories), a New York ban on AI chatbot toys and retail-theft warnings.', act: 'Prepare issues lines before the season for labour, product safety, supply and security, and check sentiment daily through Black Friday week so a problem is caught while it is still small.' },
      { n: '05', basis: 'Coverage volume', bg: '#6446FF', title: 'Trust, AI and social are the fast-growing themes', saw: 'Scam and fraud warnings reached 19,855 stories (+3.1%). AI-shopping stories rose 78.5% to 14,365, and social posts on BFCM were 2.8× 2025 (94,458 vs 34,136).', act: 'Publish clear "how to spot a real deal" guidance, make product and price data easy for AI shopping tools to read, and plan creator and social content, the channel growing fastest.' },
      { n: '06', basis: 'Readership', bg: '#26292C', title: 'A few roundup publishers carry the readership', saw: 'Shopping-led articles drew 2.97M readership; BuzzFeed took 69%, and its top four guides reached 238K to 323K readers each against a median of 993 for shopping-led articles. 59% of that readership landed in Black Friday week (w/c 23 Nov).', act: 'Brief roundup and deal-guide publishers (BuzzFeed, Lifehacker, ZDNet, HuffPost) in early November so your products are ready for the guides that run in Black Friday week, and track which of your products make the lists.' }
    ];
    const plan = [
      { when: 'Mid to late October', what: 'Teasers and early-access offers. Weekly volume is still only 41K to 70K stories, so there is room to be heard.', c: NEP },
      { when: 'Early November', what: 'Volume jumps to 181K, then 266K a week (w/c 2 and 9 Nov). Announce full deals and brief roundup publishers.', c: DIG },
      { when: 'Black Friday week', what: '656K stories, with 137,551 on Black Friday itself. Monitor daily and keep your issues response ready.', c: RED },
      { when: 'Cyber Monday and after', what: 'Still 65,844 stories a day in the week of 30 Nov, above the 58,394 a day of the week of 16 Nov. Keep offers and support live into December.', c: '#82DCBE' }
    ];

    return {
      takeaways, plan,
      chartGap, chartMin, chartNote,
      yoyKpis, yoyWeeks, yoyBrands, yoyMedia,
      rdTitle: rd.title, rdIntro: rd.intro, rdKpis, rdWeeks, rdPubs, rdArts, rdTypes,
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
