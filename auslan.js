/* Auslan course: levels in order, each with the words it teaches. Clips are matched to these from Auslan Signbank (CC BY-NC-ND 4.0, credit shown in the app).
   A word with no clip is left out of the course, never drawn or guessed. */
const AUS_LEVELS = [
  ['First signs', 'Hello and thanks', 'hello|goodbye|please|thank you|sorry|yes|no|good|bad|again'],
  ['First signs', 'You and me', 'I|you|he|we|they|my|your|name|friend|deaf|hearing|sign'],
  ['Numbers', '0 to 10', 'zero|one|two|three|four|five|six|seven|eight|nine|ten'],
  ['Numbers', '11 to 20', 'eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty'],
  ['Numbers', 'Bigger numbers', 'thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million'],
  ['Fingerspelling', 'The alphabet', [...'abcdefghijklmnopqrstuvwxyz'].join('|')],
  ['Everyday words', 'Family', 'mother|father|sister|brother|baby|child|grandmother|grandfather|family|husband|wife|aunt|uncle|cousin'],
  ['Everyday words', 'Food and drink', 'eat|drink|water|milk|tea|coffee|bread|cheese|egg|apple|banana|meat|fish|cake|chocolate|hungry'],
  ['Everyday words', 'Animals', 'dog|cat|bird|horse|cow|sheep|pig|rabbit|kangaroo|snake|spider|elephant'],
  ['Everyday words', 'Home', 'home|house|door|window|table|chair|bed|kitchen|toilet|garden|phone|television|book|key'],
  ['Everyday words', 'Feelings', 'happy|sad|angry|tired|scared|love|like|worried|excited|bored|sick|surprised'],
  ['Everyday words', 'Days and time', 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow|yesterday|morning|night|week|month|year|now|later'],
  ['Everyday words', 'Weather', 'rain|sun|wind|cloud|hot|cold|snow|storm|weather'],
  ['Everyday words', 'Colours', 'red|blue|green|yellow|orange|pink|purple|black|white|brown|colour'],
  ['Everyday words', 'Doing things', 'go|come|want|need|have|help|work|play|sleep|walk|run|drive|buy|give|look|think|know|learn|finish|stop'],
  ['Everyday words', 'Out and about', 'shop|school|hospital|beach|city|car|bus|train|plane|bicycle|road|money'],
  ['Questions', 'Asking', 'what|where|who|when|why|how|which|how many|how old']
].map(([part, name, words]) => ({ part, name, words: words.split('|') }));
