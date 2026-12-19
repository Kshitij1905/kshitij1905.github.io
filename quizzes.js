// All quiz content lives here. To add a quiz, copy one block and change it.
// "answer" is the index (0-3) of the correct option.
window.QUIZZES = [
  {
    id: "riddles", classic: true,
    title: "Classic Riddles",
    category: "Logic",
    emoji: "🧩",
    difficulty: "Easy",
    description: "Old favourites that trip people up every time. Read carefully.",
    questions: [
      { q: "What has keys but can't open a single lock?", options: ["A map", "A piano", "A wallet", "A door"], answer: 1, why: "A piano has 88 keys and no locks at all." },
      { q: "If you have it, you want to share it. Once you share it, you don't have it anymore. What is it?", options: ["Money", "A secret", "A cold", "Food"], answer: 1, why: "Tell someone a secret and it stops being a secret." },
      { q: "A farmer has 17 sheep. All but 9 run away. How many are left?", options: ["8", "9", "17", "0"], answer: 1, why: "\"All but 9\" means 9 stayed behind." },
      { q: "Mary's father has five daughters: Nana, Nene, Nini and Nono. What's the fifth daughter called?", options: ["Nunu", "Nana", "Mary", "Nina"], answer: 2, why: "The question starts with her name. It's Mary." },
      { q: "Which weighs more: a kilogram of feathers or a kilogram of iron?", options: ["The iron", "The feathers", "They weigh the same", "Depends on gravity"], answer: 2, why: "A kilogram is a kilogram, whatever it's made of." },
      { q: "How many months of the year have 28 days?", options: ["1", "2", "6", "12"], answer: 3, why: "Every month has at least 28 days." },
      { q: "What gets wetter the more it dries?", options: ["A sponge", "A towel", "Rain", "Paint"], answer: 1, why: "A towel soaks up water as it dries you off." },
      { q: "You're in a race and you overtake the person in 2nd place. What place are you in now?", options: ["1st", "2nd", "3rd", "Last"], answer: 1, why: "You took their spot, so you're 2nd. First is still ahead of you." },
      { q: "What comes next: O, T, T, F, F, S, S, ...?", options: ["N", "T", "E", "S"], answer: 2, why: "One, Two, Three, Four, Five, Six, Seven, Eight." },
      { q: "What can you catch but never throw?", options: ["A ball", "A cold", "A fish", "A bus"], answer: 1, why: "You can catch a cold. Nobody throws one." }
    ]
  },
  {
    id: "math-brain", classic: true,
    title: "Math Brain",
    category: "Numbers",
    emoji: "🔢",
    difficulty: "Medium",
    description: "Quick number puzzles where the first answer that pops into your head is usually wrong.",
    questions: [
      { q: "A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much is the ball?", options: ["10 cents", "5 cents", "1 cent", "15 cents"], answer: 1, why: "Ball = $0.05, bat = $1.05. Together $1.10, and the bat is exactly $1 more." },
      { q: "5 machines make 5 widgets in 5 minutes. How long do 100 machines take to make 100 widgets?", options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], answer: 2, why: "Each machine makes one widget in 5 minutes, no matter how many machines there are." },
      { q: "Lily pads on a lake double in area every day. They cover the whole lake on day 48. On which day was it half covered?", options: ["Day 24", "Day 47", "Day 36", "Day 12"], answer: 1, why: "It doubles each day, so one day before full it was half." },
      { q: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: 2, why: "10% is 20, 5% is 10. Add them: 30." },
      { q: "What comes next: 1, 1, 2, 3, 5, 8, ...?", options: ["11", "12", "13", "15"], answer: 2, why: "Each number is the sum of the two before it (5 + 8 = 13)." },
      { q: "What is half of 2 plus 2?", options: ["2", "3", "4", "1"], answer: 1, why: "Half of 2 is 1, then add 2. You get 3." },
      { q: "3 cats catch 3 mice in 3 minutes. How many cats do you need to catch 100 mice in 100 minutes?", options: ["100", "33", "3", "300"], answer: 2, why: "Each cat catches a mouse every 3 minutes, so the same 3 cats keep going." },
      { q: "What do the angles inside a triangle add up to?", options: ["90°", "180°", "270°", "360°"], answer: 1, why: "Every flat triangle's angles sum to 180°." },
      { q: "What's the smallest prime number?", options: ["0", "1", "2", "3"], answer: 2, why: "2 is prime, and it's the only even one. 1 isn't counted as prime." },
      { q: "If you count from 1 to 100, how many times do you say the digit 7?", options: ["10", "11", "19", "20"], answer: 3, why: "Ten times in the ones place (7, 17 ... 97) and ten in the tens place (70-79)." }
    ]
  },
  {
    id: "general-knowledge", classic: true,
    title: "General Knowledge",
    category: "Trivia",
    emoji: "🌍",
    difficulty: "Easy",
    description: "Ten everyday facts. See how many you really know.",
    questions: [
      { q: "Which is the largest planet in our solar system?", options: ["Saturn", "Earth", "Jupiter", "Neptune"], answer: 2, why: "Jupiter is more than twice as massive as all the other planets put together." },
      { q: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2, why: "Africa, Antarctica, Asia, Australia/Oceania, Europe, North America and South America." },
      { q: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, why: "The Pacific covers about a third of the planet's surface." },
      { q: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Van Gogh"], answer: 1, why: "Leonardo da Vinci painted it in the early 1500s." },
      { q: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Quartz"], answer: 2, why: "Diamond tops the Mohs hardness scale at 10." },
      { q: "How many bones does an adult human have?", options: ["186", "206", "226", "306"], answer: 1, why: "Babies start with around 300, and many fuse together to give 206." },
      { q: "Kangaroos are native to which country?", options: ["South Africa", "Brazil", "Australia", "India"], answer: 2, why: "Kangaroos live in the wild only in Australia (and nearby New Guinea for some relatives)." },
      { q: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2, why: "Au comes from the Latin word aurum. Ag is silver." },
      { q: "How many players does one football (soccer) team have on the pitch?", options: ["9", "10", "11", "12"], answer: 2, why: "Ten outfield players plus the goalkeeper." },
      { q: "What is the fastest land animal?", options: ["Lion", "Cheetah", "Horse", "Greyhound"], answer: 1, why: "Cheetahs can hit around 100 km/h in short bursts." }
    ]
  },
  {
    id: "science", classic: true,
    title: "Science Check",
    category: "Science",
    emoji: "🔬",
    difficulty: "Medium",
    description: "Body, space and chemistry basics. School might come back to you.",
    questions: [
      { q: "Which gas do plants take in from the air to make food?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], answer: 2, why: "Plants use carbon dioxide, water and sunlight in photosynthesis." },
      { q: "Roughly how fast does light travel?", options: ["300 km/s", "3,000 km/s", "300,000 km/s", "3 million km/s"], answer: 2, why: "About 300,000 km every second in a vacuum." },
      { q: "Which part of the cell is called its powerhouse?", options: ["Nucleus", "Mitochondria", "Ribosome", "Cell wall"], answer: 1, why: "Mitochondria turn food into usable energy (ATP)." },
      { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Mercury", "Jupiter"], answer: 1, why: "Iron oxide (rust) in its soil gives Mars its colour." },
      { q: "Which gas makes up most of Earth's atmosphere?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], answer: 2, why: "Nitrogen is about 78%. Oxygen is about 21%." },
      { q: "What is the largest organ of the human body?", options: ["Liver", "Brain", "Skin", "Lungs"], answer: 2, why: "Skin covers your whole body and is the biggest organ by far." },
      { q: "What force keeps the planets in orbit around the Sun?", options: ["Magnetism", "Gravity", "Friction", "Wind"], answer: 1, why: "The Sun's gravity holds the planets on their paths." },
      { q: "What is the atomic number of carbon?", options: ["4", "6", "8", "12"], answer: 1, why: "Carbon has 6 protons. 12 is its usual mass number." },
      { q: "Which blood type is known as the universal donor?", options: ["A+", "AB+", "O−", "B−"], answer: 2, why: "O negative red cells can be given to almost anyone in an emergency." },
      { q: "At sea level, water boils at what temperature?", options: ["90°C", "100°C", "110°C", "120°C"], answer: 1, why: "100°C, or 212°F. Higher up it boils at a lower temperature." }
    ]
  },
  {
    id: "word-play", classic: true,
    title: "Word Play",
    category: "Words",
    emoji: "🔤",
    difficulty: "Medium",
    description: "Anagrams, spelling traps and sneaky letter patterns.",
    questions: [
      { q: "Which word gets shorter when you add two letters to it?", options: ["Long", "Short", "Small", "Tiny"], answer: 1, why: "Add \"er\" to short and you get shorter." },
      { q: "Rearrange the letters of LISTEN. Which word do you get?", options: ["TINSEL", "SILENT", "STOLEN", "LENTIL"], answer: 1, why: "LISTEN and SILENT use exactly the same six letters." },
      { q: "Which of these is spelled wrong?", options: ["Necessary", "Accomodate", "Separate", "Definitely"], answer: 1, why: "It's accommodate, with a double c and a double m." },
      { q: "Which word is a palindrome (reads the same backwards)?", options: ["Level", "Label", "Lever", "Liver"], answer: 0, why: "L-E-V-E-L backwards is still L-E-V-E-L." },
      { q: "Unscramble TPLANE.", options: ["PLATEN", "PLANET", "PANTEL", "PETNAL"], answer: 1, why: "TPLANE rearranges to PLANET." },
      { q: "Which word contains all five vowels (A, E, I, O, U)?", options: ["Beautiful", "Education", "Universal", "Important"], answer: 1, why: "E-d-U-c-A-t-I-O-n has all five." },
      { q: "What is the plural of mouse (the animal)?", options: ["Mouses", "Mice", "Meese", "Mousen"], answer: 1, why: "One mouse, two mice." },
      { q: "What letter comes next: J, F, M, A, M, J, J, ...?", options: ["J", "S", "A", "O"], answer: 2, why: "They're the months: January, February ... July, August." },
      { q: "Which word means the opposite of ancient?", options: ["Old", "Antique", "Modern", "Historic"], answer: 2, why: "Ancient means very old. Modern means new or current." },
      { q: "What 5-letter word is pronounced the same if you remove its first, third and fifth letters?", options: ["Empty", "Queue", "Hello", "Alone"], answer: 1, why: "Queue minus Q, e and e leaves \"ue\", which still sounds like Q." }
    ]
  },
  {
    id: "hard-teasers", classic: true,
    title: "Hard Brain Teasers",
    category: "Logic",
    emoji: "🧠",
    difficulty: "Hard",
    description: "The tough ones. Take your time, the obvious answer is usually a trap.",
    questions: [
      { q: "A man looks at a photo and says: \"Brothers and sisters I have none, but that man's father is my father's son.\" Who is in the photo?", options: ["Himself", "His father", "His son", "His nephew"], answer: 2, why: "\"My father's son\" is the man himself, so the person in the photo has him as a father." },
      { q: "Two fathers and two sons go fishing. They catch 3 fish and each takes one. How is that possible?", options: ["One fish was shared", "There were only 3 people", "One person didn't eat", "They caught a 4th later"], answer: 1, why: "A grandfather, his son and his grandson: two fathers and two sons." },
      { q: "A clock reads 3:15. What is the angle between the hour and minute hands?", options: ["0°", "7.5°", "15°", "30°"], answer: 1, why: "The hour hand has moved a quarter of the way from 3 to 4 (30° ÷ 4 = 7.5°)." },
      { q: "How many times can you subtract 5 from 25?", options: ["5", "Once", "Infinitely", "4"], answer: 1, why: "Once. After that you're subtracting from 20, not 25." },
      { q: "A doctor gives you 3 pills and tells you to take one every half hour. How long do they last?", options: ["1.5 hours", "1 hour", "30 minutes", "2 hours"], answer: 1, why: "Take one now, one at 30 minutes, one at 60 minutes. Done in an hour." },
      { q: "A plane crashes exactly on the border between two countries. Where do they bury the survivors?", options: ["Country A", "Country B", "On the border", "Nowhere"], answer: 3, why: "You don't bury survivors." },
      { q: "Which is bigger: 2¹⁰ or 10³?", options: ["2¹⁰", "10³", "They're equal", "Can't tell"], answer: 0, why: "2¹⁰ = 1,024 and 10³ = 1,000." },
      { q: "A snail is at the bottom of a 10 m well. It climbs 3 m each day and slips back 2 m each night. On which day does it get out?", options: ["Day 10", "Day 7", "Day 8", "Day 9"], answer: 2, why: "After 7 nights it's at 7 m. On day 8 it climbs 3 m and reaches the top." },
      { q: "What comes next: 1, 11, 21, 1211, 111221, ...?", options: ["312211", "122111", "1112221", "221131"], answer: 0, why: "Each term describes the last one: \"three 1s, two 2s, one 1\" = 312211." },
      { q: "A brick weighs 1 kg plus half a brick. How much does one brick weigh?", options: ["1.5 kg", "2 kg", "1 kg", "3 kg"], answer: 1, why: "If half a brick is 1 kg, the whole brick is 2 kg." }
    ]
  },
  {
    id: "geography", classic: true,
    title: "World Geography",
    category: "Geography",
    emoji: "🗺️",
    difficulty: "Easy",
    description: "Capitals, rivers and record-breakers from around the planet.",
    questions: [
      { q: "What is the capital of Japan?", options: ["Osaka", "Kyoto", "Tokyo", "Seoul"], answer: 2, why: "Tokyo has been Japan's capital since 1868." },
      { q: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2, why: "Canberra was built as a compromise between Sydney and Melbourne." },
      { q: "Which is the tallest mountain above sea level?", options: ["K2", "Mount Everest", "Kangchenjunga", "Mont Blanc"], answer: 1, why: "Everest stands about 8,849 m above sea level." },
      { q: "Which is the largest country by area?", options: ["Canada", "China", "USA", "Russia"], answer: 3, why: "Russia covers over 17 million square kilometres." },
      { q: "Which is the largest hot desert in the world?", options: ["Gobi", "Sahara", "Kalahari", "Arabian"], answer: 1, why: "The Sahara is the largest hot desert. Antarctica is the largest desert overall." },
      { q: "The Amazon rainforest is mostly in which country?", options: ["Peru", "Colombia", "Brazil", "Venezuela"], answer: 2, why: "About 60% of the Amazon lies in Brazil." },
      { q: "Which country has the most people?", options: ["China", "India", "USA", "Indonesia"], answer: 1, why: "India passed China in 2023." },
      { q: "What is the capital of Canada?", options: ["Toronto", "Ottawa", "Vancouver", "Montreal"], answer: 1, why: "Ottawa, in Ontario, is Canada's capital." },
      { q: "Which country is shaped like a boot?", options: ["Spain", "Greece", "Italy", "Portugal"], answer: 2, why: "Italy's peninsula looks like a boot kicking Sicily." },
      { q: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Malta"], answer: 1, why: "Vatican City is about 0.44 square kilometres." }
    ]
  },
  // ---------- Tier 2: Thinker ----------
  {
    id: "expert-logic",
    cover: "linear-gradient(135deg,#475569,#a855f7)",
    tier: 2,
    title: "Expert Logic",
    category: "Logic",
    emoji: "♟️",
    difficulty: "Hard",
    description: "15 puzzles for people who've stopped falling for the easy traps.",
    questions: [
      { q: "All Bloops are Razzies and all Razzies are Lazzies. Are all Bloops definitely Lazzies?", options: ["Yes", "No", "Only some", "Can't tell"], answer: 0, why: "If every Bloop is a Razzie, and every Razzie is a Lazzie, every Bloop has to be a Lazzie." },
      { q: "What comes next: 2, 6, 12, 20, 30, ...?", options: ["40", "42", "44", "36"], answer: 1, why: "The gaps grow by 2 each time (4, 6, 8, 10, 12). 30 + 12 = 42." },
      { q: "A is taller than B. C is shorter than B. D is taller than A. Who is shortest?", options: ["A", "B", "C", "D"], answer: 2, why: "Order from tallest: D, A, B, C." },
      { q: "Which number doesn't belong: 2, 3, 5, 9, 11?", options: ["2", "3", "9", "11"], answer: 2, why: "All the others are prime. 9 is 3 × 3." },
      { q: "It takes 6 minutes to cut a log into 3 pieces. How long to cut it into 6 pieces?", options: ["12 minutes", "15 minutes", "18 minutes", "10 minutes"], answer: 1, why: "3 pieces needs 2 cuts, so each cut is 3 minutes. 6 pieces needs 5 cuts: 15 minutes." },
      { q: "On a game show you pick 1 of 3 doors. The host, who knows where the prize is, opens another door to show it's empty. Should you switch?", options: ["No, it's 50/50", "Yes, switching wins 2 out of 3 times", "No, stick wins 2 out of 3", "It makes no difference"], answer: 1, why: "Your first pick is right only 1/3 of the time, so the other closed door holds the prize 2/3 of the time." },
      { q: "A father is 4 times as old as his son. In 20 years he'll be twice as old. How old is the son now?", options: ["5", "10", "15", "20"], answer: 1, why: "Son 10, father 40. In 20 years: 30 and 60." },
      { q: "How many squares of all sizes are on a standard 8×8 chessboard?", options: ["64", "128", "204", "256"], answer: 2, why: "1² + 2² + ... + 8² = 204." },
      { q: "The day after tomorrow is Sunday. What day was yesterday?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], answer: 1, why: "If the day after tomorrow is Sunday, today is Friday, so yesterday was Thursday." },
      { q: "A clock gains 5 minutes every hour. It's set right at noon. What does it show at 6 pm real time?", options: ["6:05", "6:25", "6:30", "6:35"], answer: 2, why: "6 hours × 5 minutes = 30 minutes fast." },
      { q: "Odd one out: square, rectangle, triangle, rhombus.", options: ["Square", "Rectangle", "Triangle", "Rhombus"], answer: 2, why: "The triangle is the only one without four sides." },
      { q: "What is half of a quarter of 400?", options: ["25", "50", "100", "200"], answer: 1, why: "A quarter of 400 is 100. Half of that is 50." },
      { q: "If FISH is written as GJTI in a code, how is BIRD written?", options: ["CJSE", "AHQC", "CJRE", "DKTF"], answer: 0, why: "Each letter moves one step forward: B→C, I→J, R→S, D→E." },
      { q: "Three boxes are labelled Apples, Oranges and Mixed. Every label is wrong. You can take one fruit from one box. Which box do you pick from to fix all the labels?", options: ["Apples", "Oranges", "Mixed", "You can't do it"], answer: 2, why: "The \"Mixed\" box must hold only one kind. One fruit tells you which, and the other two labels follow." },
      { q: "What comes next: 3, 9, 27, 81, ...?", options: ["162", "243", "216", "324"], answer: 1, why: "Each term is multiplied by 3. 81 × 3 = 243." }
    ]
  },

  {
    id: "pattern-master",
    tier: 2,
    title: "Pattern Master",
    category: "Logic",
    emoji: "🔣",
    cover: "linear-gradient(135deg,#0ea5e9,#6366f1)",
    difficulty: "Hard",
    description: "15 sequences that get sneakier as you go. Find the rule, find the next one.",
    questions: [
      { q: "What comes next: 1, 4, 9, 16, 25, ...?", options: ["30", "34", "36", "49"], answer: 2, why: "Square numbers: 6 × 6 = 36." },
      { q: "What comes next: 2, 3, 5, 7, 11, ...?", options: ["12", "13", "15", "17"], answer: 1, why: "Prime numbers. 13 is next." },
      { q: "What comes next: 1, 2, 4, 7, 11, ...?", options: ["14", "15", "16", "18"], answer: 2, why: "Add 1, then 2, then 3, then 4, then 5: 11 + 5 = 16." },
      { q: "What comes next: Z, X, V, T, ...?", options: ["S", "R", "Q", "P"], answer: 1, why: "Go back two letters each time: T, then R." },
      { q: "What comes next: 100, 50, 25, ...?", options: ["10", "12", "12.5", "15"], answer: 2, why: "Halve each time: 25 ÷ 2 = 12.5." },
      { q: "What comes next: 1, 8, 27, 64, ...?", options: ["100", "125", "128", "81"], answer: 1, why: "Cube numbers: 5 × 5 × 5 = 125." },
      { q: "What comes next: AB, DE, GH, ...?", options: ["IJ", "JK", "HI", "KL"], answer: 1, why: "Take two letters, skip one: A B (c) D E (f) G H (i) J K." },
      { q: "A machine turns 2 into 5, 3 into 10 and 4 into 17. What does it turn 5 into?", options: ["22", "24", "26", "25"], answer: 2, why: "It squares the number and adds 1: 5 × 5 + 1 = 26." },
      { q: "What comes next: 3, 6, 11, 18, 27, ...?", options: ["36", "38", "40", "37"], answer: 1, why: "The gaps are 3, 5, 7, 9, then 11: 27 + 11 = 38." },
      { q: "What comes next: 🔴 🔵 🔵 🔴 🔵 🔵 🔴 ...?", options: ["🔴", "🔵", "🟢", "⚪"], answer: 1, why: "The pattern repeats red, blue, blue." },
      { q: "What comes next: 1, 3, 6, 10, 15, ...?", options: ["20", "21", "22", "25"], answer: 1, why: "Triangle numbers: add 2, 3, 4, 5, then 6." },
      { q: "What comes next: 2, 4, 12, 48, ...?", options: ["96", "144", "192", "240"], answer: 3, why: "Multiply by 2, 3, 4, then 5: 48 × 5 = 240." },
      { q: "What comes next: 7, 14, 28, 56, ...?", options: ["84", "98", "112", "70"], answer: 2, why: "Double it each time." },
      { q: "If A = 1, B = 2 ... Z = 26, then CAT = 3 + 1 + 20 = 24. What is DOG?", options: ["24", "26", "27", "30"], answer: 1, why: "D (4) + O (15) + G (7) = 26." },
      { q: "What comes next: 1, 1, 2, 6, 24, ...?", options: ["48", "96", "100", "120"], answer: 3, why: "Multiply by 1, 2, 3, 4, then 5: 24 × 5 = 120." }
    ]
  },
  {
    id: "jungle-treasure",
    tier: 2,
    type: "story",
    title: "Jungle Treasure Hunt",
    category: "Story",
    emoji: "🗺️",
    cover: "linear-gradient(135deg,#15803d,#ca8a04)",
    difficulty: "Hard",
    description: "A lost temple, a buried treasure and a jungle full of logic traps. Choose your route and think your way through.",
    scored: 10,
    start: "start",
    nodes: {
      start: { type: "choice", text: "🌴 Your map shows two ways to the lost temple. Which route do you take?", options: [
        { text: "Down the river 🛶", next: "rv1" },
        { text: "Over the mountain ⛰️", next: "m1" } ] },
      rv1: { story: "A farmer is stuck at the river with a wolf, a goat and a cabbage. His boat carries him and one thing. Left alone, the wolf eats the goat and the goat eats the cabbage.", q: "What should he take across first?", options: ["The wolf", "The goat", "The cabbage", "Nothing"], answer: 1, why: "The wolf won't eat the cabbage, so the goat goes first.", next: "rv2" },
      rv2: { story: "To time the tide you have two ropes. Each burns in exactly 60 minutes, but unevenly, so half a rope isn't half the time.", q: "How do you measure 45 minutes?", options: ["Burn one rope and stop at the middle", "Light rope A at both ends and rope B at one end. When A burns out, light B's other end", "Burn both ropes end to end", "You can't"], answer: 1, why: "A burns out in 30 minutes. B has 30 minutes left, and lighting its other end halves that to 15.", next: "rv3" },
      rv3: { story: "Stepping stones cross the rapids. They're numbered 2, 4, 8, 16. Only the next one in the pattern is safe.", q: "Which stone do you jump to?", options: ["18", "20", "24", "32"], answer: 3, why: "Each number doubles: 16 × 2 = 32.", next: "rv4" },
      rv4: { story: "The temple fountain needs exactly 4 litres of water. You have a 3-litre jug and a 5-litre jug.", q: "What's the fewest times you need to fill a jug from the river?", options: ["1", "2", "3", "4"], answer: 1, why: "Fill the 5, pour into the 3 to leave 2. Empty the 3, pour the 2 in. Fill the 5 again and top up the 3. That leaves 4.", next: "temple" },
      m1: { story: "Two guards block two paths. One always lies, one always tells the truth, and you don't know which is which. You get one question.", q: "What do you ask?", options: ["\"Are you the liar?\"", "\"Which path would the other guard say is safe?\" Then take the other one", "\"Is the sky blue?\"", "\"Which path is safe?\""], answer: 1, why: "Both guards will point to the wrong path, so you take the opposite.", next: "m2" },
      m2: { story: "A rope bridge holds 100 kg. You weigh 70 kg and carry two 20 kg bags.", q: "How many times must you cross the bridge to get you and both bags over?", options: ["1", "2", "3", "4"], answer: 2, why: "Cross with one bag (90 kg), come back, then cross with the other. That's 3 crossings.", next: "m3" },
      m3: { story: "In a cave, three switches sit outside a closed room with one bulb inside. You can enter the room only once.", q: "How do you find which switch works the bulb?", options: ["Flip all three and guess", "Turn switch 1 on for a few minutes, turn it off, turn switch 2 on, then go in and check the bulb's light and heat", "Turn them on one by one and peek", "It's impossible"], answer: 1, why: "On = switch 2. Off but warm = switch 1. Off and cold = switch 3.", next: "m4" },
      m4: { story: "Carved on the cave wall: \"I'm an odd number. Take away one letter and I become even.\"", q: "Which number is it?", options: ["Three", "Five", "Seven", "Nine"], answer: 2, why: "SEVEN minus the S is EVEN.", next: "temple" },
      temple: { type: "choice", text: "🛕 You reach the temple. Two doors. Which do you open?", options: [
        { text: "The golden door ✨", next: "gd1" },
        { text: "The stone door 🗿", next: "st1" } ] },
      gd1: { story: "Three chests: gold, silver and bronze. Only ONE of these signs is true. Gold: \"The treasure is here.\" Silver: \"The treasure is not here.\" Bronze: \"The treasure is not in the gold chest.\"", q: "Where is the treasure?", options: ["Gold", "Silver", "Bronze", "Nowhere"], answer: 1, why: "If it's in silver, only the bronze sign is true. Every other choice makes two signs true.", next: "gd2" },
      gd2: { story: "You find 9 coins. One is fake and a bit heavier. There's an old balance scale.", q: "What's the fewest weighings that guarantees you find the fake?", options: ["1", "2", "3", "4"], answer: 1, why: "Weigh 3 against 3 to find the heavy group, then 1 against 1 from that group.", next: "gd3" },
      gd3: { story: "The last door asks: \"The more of me you take, the more of me you leave behind.\"", q: "What am I?", options: ["Time", "Footsteps", "Breath", "Money"], answer: 1, why: "Every step you take leaves a footprint behind.", next: "f1" },
      st1: { story: "Floor tiles numbered 1 to 9 fill a 3×3 grid. Every row, column and diagonal must add up to 15.", q: "Which tile must go in the centre?", options: ["1", "3", "5", "9"], answer: 2, why: "In a 3×3 magic square that adds to 15, the centre is always 5.", next: "st2" },
      st2: { story: "A statue speaks: \"My twin and I are both liars.\" Each statue either always lies or always tells the truth.", q: "What do you know?", options: ["Both are liars", "This statue lies and its twin tells the truth", "Both tell the truth", "This statue tells the truth"], answer: 1, why: "A truth-teller couldn't say it. So it's a liar, its words are false, and the twin must be honest.", next: "st3" },
      st3: { story: "A clock on the wall has numbers 1 to 12.", q: "How many times does the digit 1 appear on its face?", options: ["3", "4", "5", "6"], answer: 2, why: "1, 10, 11 (twice) and 12: five times.", next: "f1" },
      f1: { story: "The treasure chest! Its lock says: \"I'm a 3-digit number. My digits are all different and add up to 6. I'm the biggest number that fits.\"", q: "What's the code?", options: ["600", "510", "501", "420"], answer: 1, why: "600 repeats a 0. 510 is the biggest with different digits adding to 6.", next: "f2" },
      f2: { story: "Inside: 10 gold and 10 silver coins, all mixed up, and it's pitch dark.", q: "How many must you grab to be sure two are the same colour?", options: ["2", "3", "10", "11"], answer: 1, why: "With only two colours, any 3 coins must include a matching pair.", next: "f3" },
      f3: { story: "Your guide grins: \"Walk halfway home, then half of what's left, then half again.\"", q: "What fraction of the journey is still left?", options: ["1/4", "1/6", "1/8", "1/3"], answer: 2, why: "1/2, then 1/4, then 1/8 left.", next: null }
    }
  },

  // ---------- Tier 3: Strategist ----------
  {
    id: "museum-heist",
    tier: 3,
    type: "story",
    title: "The Midnight Museum Heist",
    category: "Mystery",
    emoji: "🕵️",
    cover: "linear-gradient(135deg,#0f172a,#b45309)",
    difficulty: "Very hard",
    description: "A priceless diamond vanished at 2:40 am. Pick your leads, crack the clues and name the thief.",
    scored: 10,
    start: "start",
    nodes: {
      start: { type: "choice", text: "🔎 3 am. The \"Star of Mumbai\" diamond is gone. Four suspects: Raj the night guard, Tom the cleaner, Mr. Volkov the visiting collector, and Ms. Fern the curator. Where do you start?", options: [
        { text: "Examine the crime scene 🔦", next: "s1" },
        { text: "Interview Raj, the night guard 🗣️", next: "g1" } ] },

      s1: { story: "The glass case isn't smashed. It was opened cleanly and locked again.", q: "What does that tell you?", options: ["The thief had a key", "The diamond was never there", "A ghost did it", "The glass melted"], answer: 0, why: "No damage means someone opened it the normal way, with a key.", next: "s2" },
      s2: { story: "The alarm clock wired to the case stopped at 2:40. Raj says he does a round every 30 minutes, starting at midnight.", q: "When was Raj's last round before the theft?", options: ["2:00", "2:15", "2:30", "2:45"], answer: 2, why: "Midnight, 12:30, 1:00 ... 2:00, 2:30. The next would be 3:00.", next: "s3" },
      s3: { story: "Under the case you find a torn note: \"Meet at the E_ST door\".", q: "Which letter completes the compass direction?", options: ["A", "O", "U", "I"], answer: 0, why: "EAST. And the east door only opens with a staff badge.", next: "s4" },
      s4: { story: "The east door badge log: Raj at 1:00 and 2:00. Ms. Fern at 2:35. Tom left at 11 pm.", q: "Whose badge was used closest to the theft at 2:40?", options: ["Raj's", "Tom's", "Ms. Fern's", "Nobody's"], answer: 2, why: "Ms. Fern's badge, five minutes before the theft.", next: "lead" },

      g1: { story: "Raj says: \"From 2:30 to 3:00 I was at the front desk.\" The desk camera shows him there the whole time.", q: "Could Raj have opened the case at 2:40?", options: ["Yes", "No", "Only if he ran", "Not enough info"], answer: 1, why: "The camera puts him at the desk. He has an alibi.", next: "g2" },
      g2: { story: "Tom the cleaner went home at 11 pm. Mr. Volkov left at 10 pm. The gate log shows neither came back.", q: "Who can you rule out?", options: ["Tom and Mr. Volkov", "Only Tom", "Only Mr. Volkov", "Nobody"], answer: 0, why: "Both left hours before 2:40 and never returned.", next: "g3" },
      g3: { story: "Raj says only two people have a key to the display case: himself and the curator.", q: "Raj is cleared. Who's left with a key?", options: ["Tom", "Mr. Volkov", "Ms. Fern", "Nobody"], answer: 2, why: "That leaves the curator, Ms. Fern.", next: "g4" },
      g4: { story: "Ms. Fern says she was home all night. But her phone joined the museum Wi-Fi at 2:38.", q: "What does that do to her story?", options: ["Breaks it", "Proves it", "Nothing", "Makes it stronger"], answer: 0, why: "Her phone was in the building two minutes before the theft.", next: "lead" },

      lead: { type: "choice", text: "Ms. Fern is looking nervous. Which lead do you follow next?", options: [
        { text: "Search her office 🗄️", next: "o1" },
        { text: "Follow the getaway trail ❄️", next: "r1" } ] },

      o1: { story: "In her desk drawer: a plane ticket to Zurich, leaving at 7 am.", q: "Zurich is in which country?", options: ["Austria", "Germany", "Switzerland", "Sweden"], answer: 2, why: "Zurich is Switzerland's biggest city.", next: "o2" },
      o2: { story: "Her safe has a 4-digit lock. A sticky note says: \"Code = the year the Titanic sank.\"", q: "What's the code?", options: ["1905", "1912", "1918", "1921"], answer: 1, why: "The Titanic sank in April 1912. The safe clicks open.", next: "o3" },
      o3: { story: "Inside: an empty velvet box and a receipt for a \"diamond-cut glass replica\".", q: "Why would a thief buy a fake copy?", options: ["As a souvenir", "To swap it so nobody notices at first", "To sell to tourists", "For a school project"], answer: 1, why: "A swap buys time to get away before anyone checks.", next: "f1" },

      r1: { story: "Footprints in the snow lead out of the east door and head north to tyre tracks.", q: "If you're facing north, which way is east?", options: ["Behind you", "To your left", "To your right", "In front"], answer: 2, why: "Facing north, east is on your right.", next: "r2" },
      r2: { story: "A taxi driver remembers picking up a woman at 2:50. She paid by card.", q: "What's the fastest way to find out who she was?", options: ["Check the card payment", "Read her horoscope", "Guess", "Wait for a confession"], answer: 0, why: "The card payment shows the name on the card: Ms. Fern.", next: "r3" },
      r3: { story: "The taxi took her 25 km at an average of 50 km/h, to a jeweller's back door.", q: "How long was the ride?", options: ["15 minutes", "25 minutes", "30 minutes", "50 minutes"], answer: 2, why: "25 ÷ 50 = half an hour.", next: "f1" },

      f1: { story: "Everyone gathers in the main hall. You lay it out: the case was opened with a key, only Raj and Ms. Fern have keys, Raj was on camera, her badge opened the east door at 2:35 and her phone was on the museum Wi-Fi at 2:38.", q: "Who stole the diamond?", options: ["Raj the guard", "Tom the cleaner", "Mr. Volkov", "Ms. Fern the curator"], answer: 3, why: "She had a key, she was inside at 2:40, and she lied about being home.", next: "f2" },
      f2: { story: "Ms. Fern snaps: \"I was at home. I have an alibi!\"", q: "What is an alibi?", options: ["A fake diamond", "Proof you were somewhere else when a crime happened", "A type of lawyer", "A confession"], answer: 1, why: "And hers has just fallen apart.", next: "f3" },
      f3: { story: "The inspector smiles. \"Every case needs three things: means, motive and ...\"", q: "Finish the detective's rule.", options: ["Money", "Opportunity", "Evidence", "Luck"], answer: 1, why: "Means, motive and opportunity. Case closed! 🕵️", next: null }
    }
  },

  {
    id: "space-lockdown",
    tier: 3,
    type: "story",
    title: "Space Station Lockdown",
    category: "Story",
    emoji: "🛰️",
    cover: "linear-gradient(135deg,#1e1b4b,#0891b2)",
    difficulty: "Very hard",
    description: "The station is in lockdown and oxygen is dropping. Solve your way to the escape hatch before it's too late.",
    scored: 10,
    start: "start",
    nodes: {
      start: { type: "choice", text: "🚨 RED ALERT. The space station has locked itself down. Where do you head first?", options: [
        { text: "The reactor room ⚛️", next: "re1" },
        { text: "The escape pod bay 🚀", next: "pb1" } ] },
      re1: { story: "Oxygen is at 50% and drops 2% every 10 minutes. The alarm goes off at 40%.", q: "How long until the alarm?", options: ["20 minutes", "40 minutes", "50 minutes", "100 minutes"], answer: 2, why: "50% to 40% is a 10% drop. At 2% per 10 minutes that takes 50 minutes.", next: "re2" },
      re2: { story: "Three coolant valves. Valve A is open only if B is closed. B is open. Valve C is open only if A is open.", q: "Which valves are open?", options: ["Only B", "A and B", "B and C", "All three"], answer: 0, why: "B is open, so A is closed, so C is closed too.", next: "re3" },
      re3: { story: "The power readout shows 3, 6, 12, 24 kW, and you need the next value to restart it.", q: "What's the next value?", options: ["30", "36", "48", "60"], answer: 2, why: "It doubles each time: 24 × 2 = 48.", next: "re4" },
      re4: { story: "The reactor code is the smallest number that 2, 3, 4, 5 and 6 all divide into exactly.", q: "What's the reactor code?", options: ["30", "60", "120", "720"], answer: 1, why: "60 is the lowest common multiple of 2, 3, 4, 5 and 6.", next: "mid" },
      pb1: { story: "The pod needs three locks released in the right order. Red comes before Blue. Green is last. Blue isn't first.", q: "What's the order?", options: ["Blue, Red, Green", "Red, Blue, Green", "Red, Green, Blue", "Green, Red, Blue"], answer: 1, why: "Green is last and Blue isn't first, so Red, Blue, Green.", next: "pb2" },
      pb2: { story: "The pod's fuel tank holds 60 litres when full. The gauge reads 3/4.", q: "How much fuel is in it?", options: ["40 L", "45 L", "48 L", "50 L"], answer: 1, why: "3/4 of 60 is 45.", next: "pb3" },
      pb3: { story: "A glitching robot crewmate announces: \"Everything I say is a lie.\"", q: "What is that kind of statement called?", options: ["A fact", "A paradox", "An opinion", "A question"], answer: 1, why: "If it's true it's false, and if it's false it's true. That's a paradox.", next: "pb4" },
      pb4: { story: "Earth is 400 km below. The pod drops at 8 km per minute.", q: "How long until you reach Earth?", options: ["40 minutes", "50 minutes", "60 minutes", "80 minutes"], answer: 1, why: "400 ÷ 8 = 50.", next: "mid" },
      mid: { type: "choice", text: "The pod won't launch until the main computer is fixed. How do you fix it?", options: [
        { text: "Hack the station AI 🤖", next: "ai1" },
        { text: "Go out on a spacewalk 👩‍🚀", next: "sw1" } ] },
      ai1: { story: "The AI only answers in binary. It says: 101.", q: "What number is that?", options: ["3", "5", "101", "7"], answer: 1, why: "4 + 0 + 1 = 5.", next: "ai2" },
      ai2: { story: "The AI tests you: \"All robots are machines. Some machines are broken.\"", q: "Must some robots be broken?", options: ["Yes", "No, not necessarily", "All robots are broken", "No robots are machines"], answer: 1, why: "The broken machines might not be robots at all.", next: "ai3" },
      ai3: { story: "Password hint on the screen: \"Take the 1st, 3rd, 5th and 7th letters of MOONBASE.\"", q: "What's the password?", options: ["MOBS", "ONAE", "MONB", "OOBA"], answer: 0, why: "M-o-O-n-B-a-S-e: M, O, B, S.", next: "fn1" },
      sw1: { story: "Your safety tether is 30 m long. The broken panel is 18 m across and 24 m up from you.", q: "Can you reach it in a straight line?", options: ["Yes, it's exactly 30 m away", "No, it's 42 m away", "No, it's 36 m away", "Yes, it's only 20 m away"], answer: 0, why: "18² + 24² = 900, and the square root of 900 is 30.", next: "sw2" },
      sw2: { story: "Your suit uses 1 unit of oxygen a minute and has 25 left. It's 6 minutes each way and the repair takes 15.", q: "Do you have enough oxygen?", options: ["Yes, with 4 to spare", "Exactly enough", "No, you're 2 units short", "No, you're 10 short"], answer: 2, why: "6 + 15 + 6 = 27 minutes, but you only have 25.", next: "sw3" },
      sw3: { story: "You top up from a spare tank and fix the panel. Then you drop your wrench.", q: "What happens to it?", options: ["It floats along with you", "It drops straight to Earth", "It explodes", "It flies back to the station"], answer: 0, why: "It's orbiting at the same speed as you, so it just drifts beside you.", next: "fn1" },
      fn1: { story: "The escape hatch has a 4-digit code. Each digit is one more than the one before, and they add up to 14.", q: "What's the code?", options: ["1234", "2345", "3456", "1357"], answer: 1, why: "2 + 3 + 4 + 5 = 14.", next: "fn2" },
      fn2: { story: "Someone sabotaged the station. Ana says: \"Ben did it.\" Ben says: \"Ana is lying.\" Cy says: \"I didn't do it.\" Only one of them is telling the truth.", q: "Who did it?", options: ["Ana", "Ben", "Cy", "Nobody"], answer: 2, why: "Ana and Ben contradict each other, so one of them is the truth-teller. That means Cy is lying, so Cy did it.", next: "fn3" },
      fn3: { story: "Final countdown on the hatch: 10, 8, 5, 1, ...", q: "What number comes next?", options: ["0", "−3", "−4", "−5"], answer: 2, why: "Subtract 2, then 3, then 4, then 5: 1 − 5 = −4. The hatch opens. You're safe! 🚀", next: null }
    }
  },

  // ---------- Tier 4: Mastermind ----------
  {
    id: "science-tech-expert",
    cover: "linear-gradient(135deg,#1d4ed8,#06b6d4)",
    tier: 4,
    title: "Science & Tech Mastermind",
    category: "Science",
    emoji: "🚀",
    difficulty: "Very hard",
    description: "20 questions on physics, chemistry, biology and computing.",
    questions: [
      { q: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "HyperText Tool Program", "Home Terminal Transfer Protocol"], answer: 0, why: "It's the protocol web pages travel over." },
      { q: "What is binary 1010 in decimal?", options: ["8", "10", "12", "1010"], answer: 1, why: "8 + 0 + 2 + 0 = 10." },
      { q: "Which particle carries a negative charge?", options: ["Proton", "Neutron", "Electron", "Photon"], answer: 2, why: "Electrons are negative, protons positive, neutrons neutral." },
      { q: "Who developed the theory of general relativity?", options: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Stephen Hawking"], answer: 1, why: "Einstein published it in 1915." },
      { q: "What is the chemical formula of table salt?", options: ["NaCl", "KCl", "NaOH", "CaCO₃"], answer: 0, why: "Sodium chloride: one sodium, one chlorine." },
      { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Power Unit", "Core Program Utility", "Central Peripheral Unit"], answer: 0, why: "The CPU runs a computer's instructions." },
      { q: "What is the pH of pure water at 25°C?", options: ["0", "5", "7", "14"], answer: 2, why: "Pure water is neutral, pH 7." },
      { q: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Mars", "Earth"], answer: 1, why: "Mercury orbits closest." },
      { q: "What is the unit of electrical resistance?", options: ["Volt", "Ampere", "Ohm", "Watt"], answer: 2, why: "Resistance is measured in ohms (Ω)." },
      { q: "What does DNA stand for?", options: ["Deoxyribonucleic acid", "Dinitrogen acid", "Dual nucleus amino", "Deoxy nitric acid"], answer: 0, why: "Deoxyribonucleic acid carries genetic instructions." },
      { q: "How many bits are in a byte?", options: ["4", "8", "16", "32"], answer: 1, why: "One byte is 8 bits." },
      { q: "Which metal is liquid at room temperature?", options: ["Iron", "Mercury", "Aluminium", "Sodium"], answer: 1, why: "Mercury melts at about −39°C." },
      { q: "About how long does sunlight take to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours", "8 days"], answer: 1, why: "Roughly 8 minutes 20 seconds." },
      { q: "Which language is mainly used to style web pages?", options: ["Python", "CSS", "SQL", "C++"], answer: 1, why: "HTML gives structure, CSS gives the look." },
      { q: "What is absolute zero in Celsius?", options: ["−100°C", "−173.15°C", "−273.15°C", "0°C"], answer: 2, why: "0 kelvin is −273.15°C." },
      { q: "What is hexadecimal FF in decimal?", options: ["15", "128", "255", "256"], answer: 2, why: "15 × 16 + 15 = 255." },
      { q: "What does Newton's third law say?", options: ["F = ma", "Objects stay still unless pushed", "Every action has an equal and opposite reaction", "Energy can't be destroyed"], answer: 2, why: "Push on something and it pushes back just as hard." },
      { q: "Which blood cells fight infection?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], answer: 1, why: "White blood cells are your immune system's soldiers." },
      { q: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Rapid Action Module", "Run All Memory"], answer: 1, why: "RAM holds what the computer is working on right now." },
      { q: "Which layer of the atmosphere holds the ozone layer?", options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], answer: 1, why: "The ozone layer sits in the stratosphere, about 15–35 km up." }
    ]
  },

  // ---------- Tier 5: Elite ----------
  {
    id: "elite-gauntlet",
    cover: "linear-gradient(135deg,#b91c1c,#f59e0b)",
    tier: 5,
    type: "gauntlet",
    title: "The Elite Gauntlet",
    category: "Mixed",
    emoji: "🏆",
    difficulty: "Very hard",
    description: "30 random questions from every hard quiz.",
    count: 30,
    from: ["hard-teasers", "expert-logic", "pattern-master", "science-tech-expert"],
    questions: []
  },
  // ---------- Level 1 arcade games ----------
  {
    id: "beat-the-clock",
    type: "speed",
    title: "Beat the Clock",
    category: "Speed",
    emoji: "⏱️",
    cover: "linear-gradient(135deg,#f97316,#facc15)",
    difficulty: "Easy",
    description: "60 seconds of quick-fire maths. Answer as many as you can before time runs out.",
    seconds: 60,
    count: 30
  },
  {
    id: "true-or-false",
    type: "truefalse",
    title: "True or False?",
    category: "Facts",
    emoji: "🤔",
    cover: "linear-gradient(135deg,#06b6d4,#3b82f6)",
    difficulty: "Easy",
    description: "15 weird facts and famous myths. Can you tell which ones are real?",
    questions: [
      { q: "Lightning never strikes the same place twice.", options: ["True", "False"], answer: 1, why: "It does, often. Tall buildings like the Empire State Building get hit many times a year." },
      { q: "Octopuses have three hearts.", options: ["True", "False"], answer: 0, why: "Two pump blood through the gills and one pumps it round the body." },
      { q: "You can see the Great Wall of China from the Moon with your bare eyes.", options: ["True", "False"], answer: 1, why: "It's far too narrow. Astronauts say you can't." },
      { q: "Bananas are berries, but strawberries aren't.", options: ["True", "False"], answer: 0, why: "Botanically, a banana counts as a berry and a strawberry doesn't." },
      { q: "Goldfish only remember things for 3 seconds.", options: ["True", "False"], answer: 1, why: "Goldfish can remember things for months and can even be trained." },
      { q: "Honey stored properly basically never goes off.", options: ["True", "False"], answer: 0, why: "Edible honey has been found in ancient Egyptian tombs." },
      { q: "Humans only use 10% of their brains.", options: ["True", "False"], answer: 1, why: "Brain scans show we use pretty much all of it, just not all at once." },
      { q: "A day on Venus is longer than a year on Venus.", options: ["True", "False"], answer: 0, why: "Venus takes 243 Earth days to spin once, but only 225 to orbit the Sun." },
      { q: "Bats are blind.", options: ["True", "False"], answer: 1, why: "Bats can see. Many also use echolocation to hunt in the dark." },
      { q: "Sound travels faster in water than in air.", options: ["True", "False"], answer: 0, why: "Roughly four times faster, because water is denser." },
      { q: "Mount Everest is the tallest mountain measured from base to peak.", options: ["True", "False"], answer: 1, why: "Mauna Kea in Hawaii is taller from its base on the sea floor. Everest is highest above sea level." },
      { q: "The Eiffel Tower gets a little taller in summer.", options: ["True", "False"], answer: 0, why: "The iron expands in the heat, by up to about 15 cm." },
      { q: "Sharks are mammals.", options: ["True", "False"], answer: 1, why: "Sharks are fish. Whales and dolphins are the mammals." },
      { q: "Your hair and nails keep growing after you die.", options: ["True", "False"], answer: 1, why: "The skin dries and pulls back, which only makes them look longer." },
      { q: "A sloth can hold its breath longer than a dolphin.", options: ["True", "False"], answer: 0, why: "Sloths can slow their heart and hold their breath for up to about 40 minutes." }
    ]
  },
  {
    id: "odd-one-out",
    type: "oddone",
    title: "Odd One Out",
    category: "Visual",
    emoji: "🔍",
    cover: "linear-gradient(135deg,#22c55e,#14b8a6)",
    difficulty: "Easy",
    description: "Four pictures, one doesn't belong. Spot it fast.",
    questions: [
      { q: "Which one doesn't belong?", options: ["🍎", "🍌", "🍇", "🥕"], answer: 3, why: "The carrot is a vegetable. The rest are fruit." },
      { q: "Which one doesn't belong?", options: ["🐶", "🐱", "🐟", "🐰"], answer: 2, why: "The fish lives in water and isn't a mammal." },
      { q: "Which one doesn't belong?", options: ["🚗", "🚌", "✈️", "🚲"], answer: 2, why: "The plane flies. The others travel on roads." },
      { q: "Which one doesn't belong?", options: ["⚽", "🏀", "🎾", "♟️"], answer: 3, why: "Chess isn't played with a ball." },
      { q: "Which one doesn't belong?", options: ["🌞", "🌙", "⭐", "🌳"], answer: 3, why: "The tree is on the ground. The rest are in the sky." },
      { q: "Which one doesn't belong?", options: ["🐧", "🦅", "🦜", "🦉"], answer: 0, why: "Penguins can't fly." },
      { q: "Which one doesn't belong?", options: ["🎸", "🎹", "🥁", "📷"], answer: 3, why: "A camera isn't a musical instrument." },
      { q: "Which one doesn't belong?", options: ["🍕", "🍔", "🌭", "🧊"], answer: 3, why: "Ice isn't a meal." },
      { q: "Which one doesn't belong?", options: ["🐍", "🦎", "🐢", "🐸"], answer: 3, why: "Frogs are amphibians. Snakes, lizards and turtles are reptiles." },
      { q: "Which one doesn't belong?", options: ["🌹", "🌻", "🌷", "🍄"], answer: 3, why: "A mushroom is a fungus, not a flower." }
    ]
  },
  {
    id: "memory-match",
    type: "memory",
    title: "Memory Match",
    category: "Memory",
    emoji: "🃏",
    cover: "linear-gradient(135deg,#ec4899,#8b5cf6)",
    difficulty: "Easy",
    description: "Flip the cards and find all 8 pairs in as few moves as you can.",
    pairs: ["🦄", "🍩", "🚀", "🐙", "🌈", "🎲", "🦖", "🍉", "👾", "🐝", "🎈", "🍔", "🦊", "🌵", "⚡", "🎧"]
  },
  {
    id: "haunted-house",
    type: "story",
    title: "Escape the Haunted House",
    category: "Story",
    emoji: "👻",
    cover: "linear-gradient(135deg,#334155,#7c3aed)",
    difficulty: "Easy",
    description: "You're locked in a spooky house. Pick your route and answer the ghosts' riddles to get out.",
    scored: 10,
    start: "start",
    nodes: {
      start: { type: "choice", text: "The front door slams shut behind you. 👻 Candles flicker. Where do you go?", options: [
        { text: "Up to the dusty library 📚", next: "lib1" },
        { text: "Down to the creepy kitchen 🍳", next: "k1" } ] },
      lib1: { story: "A book on the shelf starts glowing.", q: "Which planet is called the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1, why: "Rusty iron in its soil makes Mars look red.", next: "lib2" },
      lib2: { story: "A ghost librarian floats over and taps a picture of a honeycomb.", q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1, why: "Hex means six.", next: "lib3" },
      lib3: { story: "A hidden door has a number lock.", q: "What comes next: 5, 10, 15, 20, ...?", options: ["22", "25", "30", "40"], answer: 1, why: "Add 5 each time.", next: "lib4" },
      lib4: { story: "The librarian won't let you pass with bad spelling.", q: "Which word is spelled correctly?", options: ["Recieve", "Receive", "Receeve", "Riceive"], answer: 1, why: "I before E, except after C: receive.", next: "mid" },
      k1: { story: "The fridge door creaks open and a voice asks a question.", q: "Which of these is actually a fruit?", options: ["Potato", "Tomato", "Carrot", "Onion"], answer: 1, why: "Tomatoes grow from flowers and hold seeds, so they're fruit.", next: "k2" },
      k2: { story: "A ghostly chef points at an ice tray.", q: "At what temperature does water freeze?", options: ["0°C", "10°C", "32°C", "100°C"], answer: 0, why: "0°C, which is 32°F.", next: "k3" },
      k3: { story: "The recipe book whispers a riddle.", q: "What has to be broken before you can use it?", options: ["A promise", "An egg", "A window", "A record"], answer: 1, why: "Crack the egg first!", next: "k4" },
      k4: { story: "The oven timer is stuck.", q: "How many minutes are in 2 hours?", options: ["60", "100", "120", "200"], answer: 2, why: "2 × 60 = 120.", next: "mid" },
      mid: { type: "choice", text: "You hear chains rattling behind you! Two ways out:", options: [
        { text: "Climb to the attic window 🪟", next: "a1" },
        { text: "Crawl through the garden tunnel 🕳️", next: "t1" } ] },
      a1: { story: "A bat is hanging by the window.", q: "Which is the only mammal that can truly fly?", options: ["Flying squirrel", "Bat", "Owl", "Flying fish"], answer: 1, why: "Flying squirrels only glide. Bats really fly.", next: "a2" },
      a2: { story: "The window lock has a keypad.", q: "What is 12 × 3?", options: ["32", "36", "38", "42"], answer: 1, why: "12 × 3 = 36.", next: "a3" },
      a3: { story: "Moonlight shows seven stars shaped like a big ladle.", q: "What's that star pattern usually called?", options: ["The Big Dipper", "The Milky Way", "Orion's Belt", "The Southern Cross"], answer: 0, why: "The Big Dipper, also called the Plough.", next: "f1" },
      t1: { story: "Worms wriggle past a sleeping spider.", q: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: 1, why: "Spiders have 8. Insects have 6.", next: "t2" },
      t2: { story: "A map on the tunnel wall shows the oceans.", q: "Which is the biggest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2, why: "The Pacific is the largest by far.", next: "t3" },
      t3: { story: "You reach a fork. A sign says the way out faces sunrise.", q: "In which direction does the sun rise?", options: ["North", "South", "East", "West"], answer: 2, why: "The sun rises in the east.", next: "f1" },
      f1: { story: "You're outside! But the gate ghost blocks the path.", q: "What has hands but can't clap?", options: ["A clock", "A tree", "A statue", "A glove"], answer: 0, why: "A clock has hands, no clapping.", next: "f2" },
      f2: { story: "The ghost giggles and asks another.", q: "What gets bigger the more you take away from it?", options: ["A cake", "A hole", "A shadow", "A debt"], answer: 1, why: "Dig more out and the hole grows.", next: "f3" },
      f3: { story: "Last lock on the gate. 🔐", q: "What comes next: Monday, Wednesday, Friday, ...?", options: ["Saturday", "Sunday", "Tuesday", "Thursday"], answer: 1, why: "Skip a day each time.", next: null }
    }
  }
];

