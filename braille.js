/* Braille content, in Unified English Braille (the standard in Australia).
   A cell is written as its dots: 1 2 3 down the left, 4 5 6 down the right. A unit is one cell and what it stands for: {l: label, c: dots}. */
const BRL = (() => {
  const S = s => s.split('|');
  const LETTER = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' };
  const NUM = '3456', CAP = '6', DIGIT = Object.fromEntries([...'1234567890'].map((d, i) => [d, LETTER['abcdefghij'[i]]]));
  const MARK = { ',': '2', '.': '256', '?': '236', '!': '235', '’': '3', '-': '36' };
  /* a letter on its own stands for a whole word */
  const ONE = { but: 'b', can: 'c', do: 'd', every: 'e', from: 'f', go: 'g', have: 'h', just: 'j', knowledge: 'k', like: 'l', more: 'm', not: 'n', people: 'p', quite: 'q', rather: 'r', so: 's', that: 't', us: 'u', very: 'v', will: 'w', it: 'x', you: 'y', as: 'z' };
  const STRONG = { and: '12346', for: '123456', of: '12356', the: '2346', with: '23456' };
  const CHUNK = { ch: '16', sh: '146', th: '1456', wh: '156', gh: '126', st: '34', ou: '1256', ow: '246', ar: '345', er: '12456', ed: '1246', ing: '346', in: '35', en: '26' };
  const WHOLE = { child: '16', shall: '146', this: '1456', which: '156', out: '1256', still: '34' };
  const LOW = { be: '23', were: '2356', his: '236', was: '356' };
  const SIGN = { ...Object.fromEntries(Object.entries(ONE).map(([w, l]) => [w, LETTER[l]])), ...STRONG, ...WHOLE, ...LOW, in: CHUNK.in };

  /* fewest cells wins; on a tie the five strong signs win, so THEN is THE + N */
  const shorten = w => {
    const signs = { ...CHUNK, ...STRONG }, best = Array(w.length + 1).fill(null); best[w.length] = { n: 0, u: [] };
    for (let i = w.length - 1; i >= 0; i--) {
      const opts = [[w[i], LETTER[w[i]], 0]];
      for (const [s, c] of Object.entries(signs)) if (w.startsWith(s, i) && !(s === 'ing' && i === 0)) opts.push([s, c, STRONG[s] ? .1 : 0]);
      for (const [l, c, bonus] of opts) { const r = best[i + l.length], n = r.n + 1 - bonus; if (!best[i] || n < best[i].n - 1e-9) best[i] = { n, u: [{ l, c }, ...r.u] }; }
    }
    return best[0].u;
  };
  /* text to words of units. short: use the shortcuts */
  const encode = (text, short) => text.split(' ').map(tok => {
    const [, pre, body, post] = /^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/.exec(tok), marks = s => [...s].map(l => ({ l, c: MARK[l] })), out = marks(pre);
    if (/^\d+$/.test(body)) out.push({ l: 'num', c: NUM }, ...[...body].map(l => ({ l, c: DIGIT[l] })));
    else if (body) {
      const w = body.toLowerCase(), cap = short !== 'plain' && /^[A-Z]/.test(body), units = short === true && SIGN[w] && !(LOW[w] && (pre || post)) ? [{ l: w, c: SIGN[w] }] : short === true && /^[a-z]+$/.test(w) ? shorten(w) : [...w].map(l => ({ l, c: LETTER[l] || MARK[l] }));
      if (cap) { out.push({ l: 'cap', c: CAP }); units[0] = { ...units[0], l: units[0].l[0].toUpperCase() + units[0].l.slice(1) }; }
      if (short === 'plain') for (const u of units) u.l = u.l.toUpperCase();
      out.push(...units);
    }
    return [...out, ...marks(post)];
  });

  const one = (t, c) => ({ t, w: [[{ l: t, c }]] });
  return {
    LETTER, DIGIT, MARK, NUM, CAP, STRONG, CHUNK, WHOLE, LOW, ONE, encode,
    letters: Object.entries(LETTER).map(([l, c]) => one(l.toUpperCase(), c)),
    digits: [...'1234567890'].map(t => ({ t, w: encode(t) })), numSign: one('num', NUM), capSign: one('cap', CAP),
    marks: Object.entries(MARK).map(([l, c]) => one(l, c)),
    ones: Object.keys(ONE).map(w => one(w, SIGN[w])),
    littles: ['and', 'the', 'for', 'of', 'with', 'be', 'was', 'were', 'his', 'this', 'which', 'out', 'child', 'still', 'shall'].map(w => one(w, SIGN[w])),
    chunks: Object.entries(CHUNK).map(([l, c]) => one(l, c)),
    caps: S('Hi, Sam.|Is it you?|Stop!|Yes, Mum.|Hello, Poppy!|It’s me.|Run, Max!|Who is it?|Tea, Gran?|Sit, Rex.|Let’s go!|Ha-ha!|Not now, Ben.|Where to?|Come in, Jo.|Oh no, rain!'),
    chunkWords: 'ship fish chat wheel thing sing king star cart cloud house owl cow town red bed oven ten pin winter garden kitchen finger sting shout laugh night bath teeth hand sand land fork fort soft often without them then other wash shark chest swing tower flower shower stand shed branch'.split(' '),
    phrases: S('cup of tea|fish and chips|out of town|the red door|for the dog|with the child|this is it|go for it|you and us|salt and pepper|the big ship|in the shed|still warm|not for the cat|more of this|a child and a dog|his old hat|it was fun|the king and I|wind and rain|down the road|up the stairs|which way|hot soup for you|over the hill|as you like|but not the owl|just a walk|can you swim|the last bus|rather cold|people like it|a very old map|every fish|so will you|follow the star'),
    sentences: S('The dog will not go out.|Can you swim with us?|This fish is for the cat.|It was cold and wet.|You can have more soup.|The child has his red kite.|Will you go with Sam?|The king sat in the garden.|Do not go in the shed.|Every star is still out.|We will go down the road.|Which owl was that?|I like fish and chips.|The bus was very slow.|People like the king.|Just go with it.|The wind was rather cold.|You can do it.|Have you got a map?|She sat with the old dog.|It is so hot in the kitchen.|The ship will not stop.|He ran from the cow.|I will have soup, not fish.|That is quite a hat.|As you can see, it is wet.|Is this for us?|You and I will win.')
  };
})();

const BRL_CHAT = (() => {
  const open = s => s.split('|').map(q => q[0] === '~' ? { q: q.slice(1), spell: false } : { q });
  const use = s => s.split('|').map(w => ({ q: `Say something that uses ${w}`, ok: t => t.split(/[^A-Z]+/).some(x => w.length < 4 && !['THE', 'AND', 'FOR', 'YOU', 'BUT', 'CAN'].includes(w) ? x.includes(w) : x === w), miss: `I can’t see ${w} in there.` }));
  const count = s => s.split(' ').length, word = s => /^[A-Z]{2,}$/.test(s);
  return [
    { part: 'Letters', name: 'Pick a letter', eg: 'Your initials', per: 3, max: 3, spell: false, fits: s => /^[A-Z]{1,3}$/.test(s), miss: 'One, two or three letters.',
      asks: open('Your initials|The first letter of your name|A letter you like the look of|The first letter of today|A friend’s initials|The letter you find hardest|The first letter of your street|Three letters you find easy|The last letter of your name|The first letter of what you last ate|Two letters that are mirror images|The first two letters of this month|A letter with only one or two dots|The first letter of your favourite place|Any three vowels') },
    { part: 'Words', name: 'Any word', eg: 'Name an animal', per: 3, fits: word, miss: 'One whole word for this one.',
      asks: open('Name an animal with four legs|What’s in the fridge?|Name a colour you’d paint a door|What’s the sky doing?|Name something you can hold in one hand|Name a fruit with a stone|~What’s your first name?|Name something in a shed|How did you sleep, in a word?|Name something with buttons|What’s nearest to your left hand?|Name a vegetable you’d ban|~Name a town|What would you have on toast?|Name something in the bathroom|~Name a pet you’ve known|Name something round and soft|What do you drink most?|Name something that smells good|Name something you’d find on a beach|What’s your favourite meal?|Name something made of wood|Name a sound|Name something you wear in winter|Name a thing with wings|What’s on the table?|~Make up a word for a sleepy dog|Name something you can fold|Name a tree or a flower|What’s the best day of the week?') },
    { part: 'In between', name: 'Numbers', eg: 'How many spoons?', per: 2, space: true, spell: false, fits: s => /\d/.test(s), miss: 'This one needs a number. Start with the number sign, dots 3, 4, 5 and 6.',
      asks: open('How many spoons do you own?|What day of the month is it?|How many stairs are there where you live?|Your favourite number|How many teaspoons of sugar?|What year is it?|How many windows can you see?|A number bigger than 100|How many dots are in a braille cell?|What number would you wear on a team?') },
    { part: 'Shortcuts', name: 'Use a shortcut', eg: 'Something with THE', per: 2, space: true, fits: s => s.length > 1, miss: 'A little more than that.',
      asks: use('THE|AND|YOU|CAN|WITH|FOR|THIS|NOT|WILL|ING|OUT|SH|ST|WAS|LIKE|CH|HAVE|ER|EVERY|OW') },
    { part: 'Sentences', name: 'Answer me', eg: 'What’s out the window?', per: 2, space: true, fits: s => count(s) > 1, miss: 'Two words or more for this one.',
      asks: open('What’s out the window?|What are you doing after this?|What should Poppy have for dinner?|What did you laugh at last?|What’s the best thing in your kitchen?|Where do you go to think?|What would you do with a boat?|What’s your worst habit?|Who would you ring first with good news?|What’s the oldest thing you own?|What’s a sound you hate?|What do you do when it rains?|What would you grow in a garden?|What’s under your bed?|What did you eat as a kid?|What’s a rule you’d make?|What makes a good dog?|What do you always forget?|What would you put in a museum about you?|What’s the plan for tomorrow?') },
    { part: 'Open prompts', name: 'Over to you', eg: 'Write a postcard', per: 1, space: true, free: true, fits: s => count(s) > 1, miss: 'Two words or more for this one.',
      asks: open('Write a postcard to your family from a lighthouse|Leave a note on the fridge|Label a jar with something surprising in it|Write a postcard from a very long train ride|Tell Poppy a secret|Write a sign for a garden gate|Send a note to your neighbour about the noise|Write a postcard to your family from your favourite place|Write a tiny story about a dog|Say anything you like') }
  ];
})();

/* the two things you can write with. `on` is the dots down, `last` the newest, `hint` the dots to show */
const BRL_TOOL = (() => {
  const O = '#a8134c', Y = '#ffd94d', P = '#f0432a', C = '#fff5f8', V = '#d9ccf7', V2 = '#b5a1e6', DR = '#f57fab';
  const num = (x, y, d, c = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="700" fill="${c}" stroke="none" style="font-family:var(--fd)">${d}</text>`;
  const tag = (d, on, s) => `<g data-dot="${d}" role="button" tabindex="0" aria-label="Dot ${d}" aria-pressed="${on}">${s}</g>`;
  const dev = (h, s) => `<svg class="dev" viewBox="0 0 354 ${h}" stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
  return {
    stylus: (on, last, hint = '') => {
      const pos = d => [122 + (d > 3 ? 106 : 0), 64 + ((d - 1) % 3) * 90], [px, py] = pos(last || 5);
      return dev(316, `<rect x="62" y="14" width="236" height="302" rx="14" fill="${DR}" stroke="none"/><rect x="56" y="4" width="236" height="302" rx="14" fill="#fffdf8"/><path d="M56 24h236" stroke="#f3bfd0"/><circle cx="76" cy="14" r="3"/><circle cx="272" cy="14" r="3"/>` +
        [1, 2, 3, 4, 5, 6].map(d => { const [x, y] = pos(d), o = on.includes(d), h = !o && hint.includes(d); return tag(d, o, `<rect class="hit" x="${x - 52}" y="${y - 44}" width="104" height="88" fill="transparent" stroke="none"/><rect x="${x - 33}" y="${y - 33}" width="66" height="66" rx="18" fill="${h ? '#ffe88f' : '#fff0f5'}" stroke="${h ? P : '#e7a9bf'}" stroke-width="${h ? 4 : 2}"/>${o ? `<g class="${last === d ? 'plop' : ''}"><circle cx="${x}" cy="${y + 4}" r="21" fill="${O}" stroke="none"/><circle cx="${x}" cy="${y}" r="21" fill="${P}"/><path d="M${x - 10} ${y - 4}q3-8 10-8" fill="none" stroke="#ffc3b3" stroke-width="4"/></g>` : num(x, y + 7, d, h ? O : '#a85a7c')}`); }).join('') +
        `<g transform="translate(${px + 4} ${py + 4})" pointer-events="none"><path d="M0 0l10 26 8-5z" fill="#7fbce3"/><path d="M8 26l12-8 14 20q14 22 4 30t-22-12z" fill="${Y}"/><path d="M20 34q10 12 14 24" stroke="#fff5cf" stroke-width="4" fill="none"/></g>`);
    },
    machine: (on, last, hint = '') => dev(292, `<path d="M34 40h286q22 0 23 22l6 194q0 26-26 26H31q-26 0-26-26l6-194q1-22 23-22z" fill="${DR}" stroke="none" transform="translate(4 9)"/><rect x="2" y="4" width="24" height="36" rx="9" fill="${Y}"/><rect x="328" y="4" width="24" height="36" rx="9" fill="${Y}"/><rect x="24" y="8" width="306" height="30" rx="10" fill="${V2}"/><path d="M34 38h286q22 0 23 22l6 196q0 26-26 26H31q-26 0-26-26l6-196q1-22 23-22z" fill="${V}"/><path d="M6 252l-1 4q0 26 26 26h292q26 0 26-26l-1-4q-2 18-25 18H31q-23 0-25-18z" fill="${V2}"/>` +
      [[3, 14, 82], [2, 66, 70], [1, 118, 58], [4, 189, 58], [5, 241, 70], [6, 293, 82]].map(([d, x, y]) => { const o = on.includes(d), h = !o && hint.includes(d); return tag(d, o, `<rect x="${x}" y="${y + 10}" width="47" height="150" rx="16" fill="${O}"/><rect class="hit" x="${x}" y="${y + (o ? 8 : 0)}" width="47" height="150" rx="16" fill="${o ? P : h ? '#ffe88f' : C}" ${h ? `stroke="${P}" stroke-width="5"` : ''}/>${num(x + 23.5, y + 84 + (o ? 8 : 0), d, o ? '#fff' : O)}`); }).join('') +
      `<g data-next pointer-events="none"><rect x="169" y="128" width="16" height="92" rx="8" fill="${O}"/><rect x="169" y="121" width="16" height="92" rx="8" fill="${Y}"/></g>`)
  };
})();
