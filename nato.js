/* NATO alphabet content. Words, wrong answers for them, and what Poppy asks in its Chat pane (see chat.js for how prompts work). */
const NATO = { A: 'ALFA', B: 'BRAVO', C: 'CHARLIE', D: 'DELTA', E: 'ECHO', F: 'FOXTROT', G: 'GOLF', H: 'HOTEL', I: 'INDIA', J: 'JULIETT', K: 'KILO', L: 'LIMA', M: 'MIKE', N: 'NOVEMBER', O: 'OSCAR', P: 'PAPA', Q: 'QUEBEC', R: 'ROMEO', S: 'SIERRA', T: 'TANGO', U: 'UNIFORM', V: 'VICTOR', W: 'WHISKEY', X: 'X-RAY', Y: 'YANKEE', Z: 'ZULU', 0: 'ZERO', 1: 'WUN', 2: 'TOO', 3: 'TREE', 4: 'FOWER', 5: 'FIFE', 6: 'SIX', 7: 'SEVEN', 8: 'AIT', 9: 'NINER' };

/* wrong answers start with the same letter, so the letter alone never gives it away */
const DECOYS = Object.fromEntries(`A ABLE APPLE AMBER|B BAKER BERLIN BANJO|C COBRA CANDLE CHICAGO|D DOG DAVID DENVER|E EASY EAGLE EMBER|F FALCON FREDDIE FINLAND|G GEORGE GAMMA GARDEN|H HARBOUR HENRY HAVANA|I ITALY IGLOO INDIGO|J JOHNNY JUPITER JAGUAR|K KING KAYAK KENYA|L LONDON LEMON LINCOLN|M MARY MANGO MADRID|N NANCY NECTAR NORWAY|O OCEAN OTTER OLIVE|P PETER PANDA PARIS|Q QUEEN QUARTZ QUIVER|R ROGER ROBIN ROCKET|S SUGAR SAMSON SAHARA|T TOMMY TIGER TEXAS|U UNCLE UNION UMBRELLA|V VIOLET VENUS VIKING|W WILLIAM WALTZ WINTER|X XENON XAVIER XYLO|Y YELLOW YORK YODEL|Z ZEBRA ZENITH ZIGZAG|0 ZEERO ZILCH ZIP|1 ONER UNO WUNNER|2 TWOER TWAIN DUO|3 TRIO THREER THRICE|4 FOURER FORO QUAD|5 FIVER FIVO PENTA|6 SIXER SIXO HEXA|7 SEVVO SEPTO SEVENER|8 EIGHTER OCTO EIGHTO|9 NINO NONO NEENER`.split('|').map(s => { const [k, ...w] = s.split(' '); return [k, w]; }));

/* how to spell a word so the phone's voice says it the NATO way */
const SOUND = { A: 'Alpha', J: 'Juliet', L: 'Leema', P: 'Pa pah', Q: 'Keh beck', X: 'X ray', 1: 'one', 2: 'two', 3: 'tree', 4: 'fow er', 5: 'fife', 6: 'six', 7: 'seven', 8: 'eight' };

const NATO_BANK = {
  short: 'CAT RAIN DOG MAP SHIP FROG LION TAXI QUIZ JAZZ ZOO FOX BIRD MOON KEY VAN WOLF PARK JUMP CUBE EXIT YES HAND GOLD VERY ONYX BOX MILK QUIT HAZE JOB TEXT WAVE KING DUCK SOAP ZERO FISH LAMP YARD PLUM CLUB NEXT GYM VIEW QUAY JAM BUZZ WIND ROAD'.split(' '),
  long: 'HARBOUR WINTER AIRPORT PUZZLE QUARTER JACKET KITCHEN VIOLET MEXICO GALAXY LIBRARY BICYCLE MOUNTAIN LANTERN THUNDER HOLIDAY SYDNEY HOBART DARWIN PERTH BRISBANE OXFORD YORK ZURICH QUEBEC KENYA NGUYEN WALKER JONES FITZGERALD MCKENZIE OBRIEN SCHMIDT VASQUEZ XAVIER HUGHES PATEL WRIGHT KOWALSKI JENKINS'.split(' '),
  phone: '12 KING ST|FLAT 3B|GATE 22|ROW 14C|PO BOX 90|UNIT 7A|PLATFORM 9|45 QUEEN RD|ROOM 206|LEVEL 8|83 PARK AVE|SEAT 31F|BAY 16|LOT 5 MILL LN|APT 4D|EXIT 11|27 HIGH ST|WARD 6E|DESK 40|HUT 19|DOCK 2|SHED 13|60 ELM CT|CAR 7'.split('|')
};

const NATO_CHAT = (() => {
  const open = s => s.split('|').map(q => q[0] === '~' ? { q: q.slice(1), spell: false } : { q });
  const word = s => /^[A-Z]{2,}$/.test(s), any = s => s.length > 1;
  return [
    { part: 'Letters', name: 'Letters and initials', eg: 'Your initials', per: 3, spell: false, fits: s => /^[A-Z]{1,4}$/.test(s), miss: 'Between one and four letters.',
      asks: open('Your initials|The first letter of your name|The first two letters of your street|A friend’s initials|The first letter of today|The last two letters of your name|The initials of someone famous|The letter you find hardest|The first three letters of this month|A country’s initials|Any three letters in a row from the alphabet|The first letter of what you last ate') },
    { part: 'Words', name: 'Any word', eg: 'Name an animal', per: 3, fits: word, miss: 'One whole word for this one.',
      asks: open('Name an animal|What did you last eat?|Name a colour|~What’s your first name?|Name something in your pocket|What’s the weather like?|Name something you can hear|~What would you call a goldfish?|What’s your favourite drink?|Name a room in your house|Name something heavy|~Name a city|What sport would you win at?|Name something with wheels|~Name a dog|Name something yellow|How are you, in one word?|~Name a singer|Name something in the fridge|What’s your favourite season?|~Name a country|Name something small|What are you sitting on?|~Make up a word') },
    { part: 'Words', name: 'Spell a name', eg: 'What’s your surname?', per: 2, spell: false, fits: word, miss: 'One whole word for this one.',
      asks: open('What’s your surname?|What’s the name of your street?|What town were you born in?|Who was your first teacher?|What’s your middle name, or one you’d like?|Who did you last talk to?|A name you always have to spell for people|The name of your first school|A place that’s hard to spell|What was your first pet called?|The surname of someone you work or study with|The last place you went on holiday') },
    { part: 'In between', name: 'Letters with numbers', eg: 'A number plate', per: 2, space: true, spell: false, fits: s => /\d/.test(s), miss: 'This one needs a number.',
      asks: open('Make up a number plate|What’s your postcode?|What time is it?|Your house number and street|What’s the date?|A seat on a plane|What year were you born?|A password you’d never really use|How many are in your family, and your surname?|Make up a spy’s code name with a number') },
    { part: 'Real life', name: 'Over the phone', eg: 'Can you spell that for me?', per: 2, space: true, spell: false, fits: any, miss: 'A little more than that.',
      asks: open('Table booking. What name is it under?|Taxi here. Where are we picking you up?|Pizza shop. What’s on it?|Library. Which book are you after?|Vet’s office. What’s your pet’s name?|Hotel. Your surname and room number, please|Lost property. What did you lose?|Florist. What should the card say?|Airline. Make up a booking code|Garage. What’s the car, and its plate?|Post office. What suburb is it going to?|Radio station. What song would you like?|Dentist. What day suits you?|Cake shop. What should we write on it?|Cinema. Which film, and how many tickets?|Hardware shop. What are you looking for?') },
    { part: 'Open prompts', name: 'Over to you', eg: 'Spell anything', per: 1, space: true, free: true, fits: any, miss: 'A little more than that.',
      asks: open('Poppy is on the line. Leave her a message|Call for help from a desert island|Name your ship, and say where it’s heading|You’re a pilot. Tell the tower what you can see|Order your dream dinner over a bad line|Send a secret message to a friend|Report a missing sock to the police|Say anything you like') }
  ];
})();
