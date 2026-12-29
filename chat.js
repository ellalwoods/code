/* What Poppy asks in the Chat pane. Every prompt is used once.
   q     what Poppy says
   from  words already on the paper, for you to finish
   ok    optional rule, given your answer (s) and the Morse table (M)
   spell whether Poppy flags words she doesn't know. A ~ in front of a prompt turns that off, for names and made-up words.
   A level's own rule is `fits`, and `miss` is what Poppy says when an answer breaks it.
   `per` is how many prompts make a class. */
const CHAT = (() => {
  const S = s => s.split('|');
  const open = s => S(s).map(q => q[0] === '~' ? { q: q.slice(1), spell: false } : { q });
  const finish = s => S(s).map(from => ({ q: 'Finish it however you like.', from }));
  /* deal one from each pile in turn, so every class has a mix */
  const mix = (...piles) => piles[0].flatMap((_, i) => piles.map(p => p[i]));
  const count = s => s.split(' ').length;
  const near = (c, a) => Math.abs(c.charCodeAt(0) - a.charCodeAt(0)) === 1;

  return [
    { part: 'Letters', name: 'Pick a letter', eg: 'Any letter in POPPY', per: 4, max: 1, fits: s => /^[A-Z]$/.test(s), miss: 'Just one letter for this one.',
      spell: false, asks: mix(
        S('POPPY|TEA|MAIN|DUCK|WHALE|FROG|VIOLET|JAM|QUIZ|ZEBRA').map(w => ({ q: `Any letter in ${w}`, ok: s => w.includes(s) })),
        open('The first letter of your name|Your favourite letter|The last letter of your name|The first letter of your street|A letter you find easy|The first letter of a friend’s name|A letter you keep forgetting|The first letter of what you last ate|The first letter of today|The first letter of where you live'),
        [
          { q: 'A letter before E', ok: s => s < 'E' }, { q: 'A letter after T', ok: s => s > 'T' },
          { q: 'A letter between F and L', ok: s => s > 'F' && s < 'L' }, { q: 'A letter right next to N', ok: s => near(s, 'N') },
          { q: 'A letter before H', ok: s => s < 'H' }, { q: 'A letter after P', ok: s => s > 'P' },
          { q: 'A letter between M and S', ok: s => s > 'M' && s < 'S' }, { q: 'A letter right next to B', ok: s => near(s, 'B') },
          { q: 'A letter right next to K', ok: s => near(s, 'K') }, { q: 'A letter after V', ok: s => s > 'V' }
        ],
        [
          { q: 'A vowel', ok: s => /[AEIOU]/.test(s) }, { q: 'A letter made only of dots', ok: (s, M) => !M[s].includes('-') },
          { q: 'A letter made only of dashes', ok: (s, M) => !M[s].includes('.') }, { q: 'A letter with just one mark', ok: (s, M) => M[s].length === 1 },
          { q: 'A letter with two marks', ok: (s, M) => M[s].length === 2 }, { q: 'A letter that starts with a dash', ok: (s, M) => M[s][0] === '-' },
          { q: 'A letter that starts with a dot', ok: (s, M) => M[s][0] === '.' }, { q: 'A letter with three marks', ok: (s, M) => M[s].length === 3 },
          { q: 'A letter that ends with a dash', ok: (s, M) => M[s].endsWith('-') }, { q: 'A letter with four marks', ok: (s, M) => M[s].length === 4 }
        ]) },

    { part: 'Letters', name: 'Pick a pair', eg: 'Your initials', per: 4, max: 2, fits: s => /^[A-Z]{2}$/.test(s), miss: 'Two letters for this one.',
      spell: false, asks: mix(
        open('Your initials|The first two letters of your name|A friend’s initials|The last two letters of your name|The first two letters of your town|Two letters you like together|The first two letters of today|Someone famous, just their initials'),
        S('STATION|GARDEN|PLANET|ORANGE|WINTER|MARKET|CASTLE|BISCUIT').map(w => ({ q: `Any two letters from ${w}`, ok: s => [...s].every(c => w.includes(c)) })),
        S('CA|ST|BL|MO|TR|HO|WI|FL').map(from => ({ q: 'Finish the word with two letters.', from, join: true, spell: true })),
        [
          { q: 'Two vowels', ok: s => /^[AEIOU]{2}$/.test(s) }, { q: 'The same letter twice', ok: s => s[0] === s[1] },
          { q: 'A letter and the one after it', ok: s => s.charCodeAt(1) - s.charCodeAt(0) === 1 }, { q: 'A two-letter word that starts with A', spell: true, ok: s => s[0] === 'A' },
          { q: 'A two-letter word that ends in O', spell: true, ok: s => s[1] === 'O' }, { q: 'An all-dots letter, then an all-dashes letter', ok: (s, M) => !M[s[0]].includes('-') && !M[s[1]].includes('.') },
          { q: 'A vowel, then any letter', ok: s => /^[AEIOU]/.test(s) }, { q: 'Any letter, then a vowel', ok: s => /[AEIOU]$/.test(s) }
        ]) },

    { part: 'Letters', name: 'Pick three', eg: 'A three-letter animal', per: 4, max: 3, fits: s => /^[A-Z]{3}$/.test(s), miss: 'Three letters for this one.',
      asks: mix(
        open('A three-letter animal|Three letters you can wear|A three-letter part of the body|Three letters you find in a kitchen|A three-letter way to travel|Three letters you can eat|Something in the sky, in three letters|~A name with three letters'),
        S('AT|IN|UG|OT|EN|AP|IT|AY').map(e => ({ q: `A three-letter word ending in ${e}`, ok: s => s.endsWith(e) })),
        S('BUT|WIN|CAR|GAR|KIT|ROC|PEN|MAR').map(from => ({ q: 'Finish the word with three letters.', from, join: true })),
        S('B|S|C|T|M|P|H|D').map(a => ({ q: `A three-letter word starting with ${a}`, ok: s => s[0] === a }))) },

    { part: 'Words', name: 'Any word', eg: 'Name an animal', per: 4, fits: s => /^[A-Z]{2,}$/.test(s), miss: 'One whole word for this one.',
      asks: mix(
        open('Name an animal|What’s your favourite snack?|Name a colour|What’s in your bag?|Name a fruit|What’s the weather doing?|Name something soft|What do you drink in the morning?|~Name a dog|Name something in the sea|What’s for dinner?|Name a flower|Name something loud|What’s on your feet?|Name something round'),
        open('~Name a country|How are you feeling?|Name something you can hear|Name something green|Name a sport|Name a job|Name a month|What makes you laugh?|Name something tiny|Name a game|Name something old|Name a drink|Name something cold|Name a bird|Name a vegetable'),
        open('Describe Poppy in a word|Where would you rather be?|~Name a song in one word|Describe today in a word|What do you collect?|Name something in a park|What’s your favourite smell?|Name something you lose a lot|Name a cake|Describe your best friend in a word|What would you save from a fire?|Name something that flies|What’s your favourite room?|Name something you can climb|~Make up a word'),
        S('DOG|RAIN|CAKE|BOAT|SNOW|LAMP|BEACH|TRAIN|FROG|STAR|PLUM|CLOUD|SPOON|HAT|KITE').map(w => ({ q: `Word chain. I say ${w}. You say a word starting with ${w.at(-1)}.`, ok: s => s[0] === w.at(-1) }))) },

    { part: 'Words', name: 'A longer word', eg: 'Six letters or more', per: 3, fits: s => /^[A-Z]{6,}$/.test(s), miss: 'One word, with six letters or more.',
      asks: mix(
        open('A long word for an animal|~A place you’d like to go|Something you find in a kitchen|A long word for happy|Something you’d pack for a trip|~A person’s name|Something in the garden|A long word for bad weather|Something you can cook|A musical instrument|Something in a library|A long word you love the sound of'),
        open('Something you’d find in a museum|A long word for tired|Something with wheels|A subject at school|Something you’d see from a train|A long word for big|Something you’d give as a present|A kind of building|Something sticky|A person’s job|Something you’d find in a shed|The longest word you dare'),
        S('S|C|P|M|B|T|R|H|D|F|G|W').map(a => ({ q: `A long word starting with ${a}`, ok: s => s[0] === a }))) },

    { part: 'In between', name: 'Numbers and punctuation', eg: 'How many pets?', per: 3, space: true, fits: s => /[^A-Z ]/.test(s), miss: 'This one needs a number or a mark.',
      asks: mix(
        open('How many cups of tea is too many?|What’s your lucky number?|What time did you get up? Just the numbers|How many pets would you like?|What’s today’s date? Just the number|How many books are by your bed?|What year were you born?|What number is on your door?|How many hours did you sleep?|Pick a number from 1 to 100|What year is it?|What temperature is it, roughly?').map(a => ({ ...a, ok: s => /\d/.test(s) })),
        S('One word that needs a question mark|Ask me my name|Ask what’s for lunch|Ask where I’m going|Ask who’s there|Ask if I’m hungry|Ask what time it is|Ask how far it is|Ask why, however you like|Ask me to play|Ask where the biscuits went|Ask me anything').map(q => ({ q: q + '. Use a question mark.', ok: s => s.endsWith('?') })),
        [
          { q: 'Two colours with a comma between', ok: s => /,/.test(s) }, { q: 'One word and a full stop', ok: s => s.endsWith('.') },
          { q: 'Today’s date with a slash, like 4/7', ok: s => /\d\/\d/.test(s) }, { q: 'Three numbers with commas between', ok: s => /\d.*,.*\d.*,.*\d/.test(s) },
          { q: 'A number, then what there are that many of', ok: s => /\d.*[A-Z]/.test(s) }, { q: 'Yes or no, with a slash for not sure', ok: s => /YES|NO|\//.test(s) },
          { q: 'Two animals with a comma between', ok: s => /,/.test(s) }, { q: 'A sum for me to do, like 2, 2?', ok: s => /\d.*\d/.test(s) },
          { q: 'A time, then a full stop', ok: s => /\d.*\.$/.test(s) }, { q: 'A shopping list with one comma', ok: s => /,/.test(s) },
          { q: 'Your score out of ten for today, like 8/10', ok: s => /\d\/10/.test(s) }, { q: 'A two-word sentence with a full stop', ok: s => / .*\.$/.test(s) }
        ]) },

    { part: 'Sentences', name: 'Finish my phrase', eg: 'I WANT A …', per: 3, space: true, fits: s => s.length > 1, miss: 'A little more than that.',
      asks: mix(
        finish('I WANT A|ON THE WAY HOME I SAW|MY FAVOURITE DAY IS|DO NOT FORGET THE|I AM VERY GOOD AT|IN THE BOX THERE WAS|TONIGHT I WILL|THE BEST CAKE IS|I ONCE MET|UNDER THE BED IS|IF I HAD A BOAT|THE DOG ATE MY|IT SMELLS LIKE|I CANNOT FIND MY|NEXT YEAR I WILL'),
        finish('MEET ME AT|PLEASE BRING|THE SECRET IS|I AM SCARED OF|IT IS TIME TO|MY HOUSE IS|LAST NIGHT I DREAMT OF|POPPY WANTS|NEVER TRUST A|I WOULD LIKE TO THANK|THE MOON LOOKS LIKE|ALL I NEED IS|BEHIND THE DOOR WAS|WE SHOULD GO TO|I LAUGHED WHEN'),
        open('Say good morning your own way|Say goodbye without saying goodbye|~Name a boat|Say sorry for eating the last biscuit|~Name your band|Cheer someone up|Tell Poppy to drop the sock|~Name a racehorse|Give a compliment|Say you’re running late|Write a sign for your door|~Name a cafe for dogs|Say thank you for a jumper|Warn someone about a goose|Give your day a title').map(a => ({ ...a, ok: s => count(s) > 1, miss: 'Two words or more for this one.' }))) },

    { part: 'Sentences', name: 'Answer me', eg: 'What did you do today?', per: 2, space: true, fits: s => count(s) > 2, miss: 'Three words or more for this one.',
      asks: mix(
        open('What did you do today?|What can you see right now?|What’s the best thing about where you live?|What did you last cook?|Who makes you laugh, and how?|What are you putting off?|What’s the best present you’ve been given?|What did you want to be when you were small?|What’s a smell you remember?|What would you do with a free day?|What’s the worst meal you’ve had?|What’s something you’re proud of?|What would you teach a dog to say?|What’s outside your window?|What’s your perfect breakfast?|What did you learn this week?|What’s a small thing that annoys you?|Where’s the furthest you’ve been?|What’s the last thing you lost?|What are you looking forward to?'),
        S('CAT RAIN HAT|TEA MOON DOG|BUS CAKE SEA|KING SOCK TREE|BIRD MAP SOUP|SNOW KEY FROG|TRAIN PIE HILL|DUCK BOOK MUD|LAMP GHOST JAM|BOAT NIGHT EGG|FOX DOOR BELL|SHIP CHEESE STAR|SHOE PARK WIND|BEAR TENT TOAST|CLOCK MOUSE GOLD|ROAD PIG SONG|LAKE LETTER BEE|COAT BEACH OWL|TAXI ROSE GOAT|KITE LION BATH').map(t => { const w = t.split(' '); return { q: `One sentence, using ${w[0]}, ${w[1]} and ${w[2]}`, ok: s => w.every(x => s.split(/[^A-Z]+/).some(y => y.startsWith(x))) } })) },

    { part: 'Open prompts', name: 'Over to you', eg: 'Write a postcard home', per: 1, space: true, free: true, fits: s => count(s) > 2, miss: 'Three words or more for this one.',
      asks: open('Write a postcard to your family from Paris|Leave a note for whoever finds this bottle|Tell Poppy about your day|Write a postcard to a friend from the moon|Write the first line of a novel|Send news from a ship in a storm|Write a postcard from your own kitchen|Leave a note for tomorrow’s you|Review the last thing you ate|Write a postcard to your family from Antarctica|Complain politely about a seagull|Write a tiny love letter|Report a sighting of something strange|Write a postcard from the bottom of the sea|Invite someone to a party for a dog|Give directions to somewhere you love|Write a postcard to your family from Tasmania|Tell a secret, real or not|Write the weather forecast for your mood|Send word that you’ve found treasure|Write a postcard from a very small island|Explain Morse code to a cat|Write a thank you to a teacher|Describe your home to someone who’s never seen it|Write a postcard to your family from Japan|Tell a ghost story in one breath|Write to someone you miss|Ask for help from a tall tower|Write a postcard from a train that never stops|Advertise a used broomstick|Describe a colour without naming it|Tell the crew why there’s no more tea|Write a postcard to your family from the year 3000|Write a short poem about rain|Send a message to the first person on Mars|Write Poppy’s diary for today|Write a postcard from a holiday that went wrong|Tell someone about a dream you had|Write the last line of a novel|Say anything you like') }
  ];
})();
