// All quiz content lives here. To add a quiz, copy one block and change it.
// "answer" is the index (0-3) of the correct option.
window.QUIZZES = [
  {
    id: "riddles",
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
    id: "math-brain",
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
    id: "general-knowledge",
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
    id: "science",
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
    id: "word-play",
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
    id: "hard-teasers",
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
    id: "history",
    title: "History Highlights",
    category: "History",
    emoji: "🏛️",
    difficulty: "Medium",
    description: "Empires, inventions and turning points that shaped the world.",
    questions: [
      { q: "In which year did World War II end?", options: ["1918", "1939", "1945", "1950"], answer: 2, why: "It ended in 1945, in Europe in May and in Asia in September." },
      { q: "Who was the first person to walk on the Moon?", options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], answer: 2, why: "Neil Armstrong stepped onto the Moon on 20 July 1969." },
      { q: "Which ancient civilisation built the pyramids of Giza?", options: ["Romans", "Egyptians", "Greeks", "Mayans"], answer: 1, why: "They were built by the ancient Egyptians around 4,500 years ago." },
      { q: "Who was the first President of the United States?", options: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], answer: 2, why: "George Washington took office in 1789." },
      { q: "In which year did India become independent?", options: ["1942", "1947", "1950", "1962"], answer: 1, why: "India gained independence on 15 August 1947." },
      { q: "Who invented the printing press with movable metal type in Europe?", options: ["Johannes Gutenberg", "Isaac Newton", "Galileo Galilei", "Martin Luther"], answer: 0, why: "Gutenberg built his press in Mainz around 1440." },
      { q: "The Berlin Wall fell in which year?", options: ["1985", "1989", "1991", "1995"], answer: 1, why: "It came down on 9 November 1989." },
      { q: "Julius Caesar was a leader of which ancient power?", options: ["Ottoman Empire", "Persian Empire", "Rome", "Mongol Empire"], answer: 2, why: "Caesar led the Roman Republic shortly before it became the Roman Empire." },
      { q: "Who is known for leading India's non-violent freedom movement?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose", "B. R. Ambedkar"], answer: 1, why: "Gandhi made non-violent resistance (satyagraha) the core of the movement." },
      { q: "Which ship sank on its first voyage in 1912?", options: ["Lusitania", "Titanic", "Mayflower", "Bismarck"], answer: 1, why: "The Titanic hit an iceberg on 14 April 1912 and sank early the next morning." }
    ]
  },
  {
    id: "geography",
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
  }
];
