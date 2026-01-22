export type Level = 1 | 2 | 3 | 4

// Level 1: Basic home row letters (start)
const level1Texts: string[] = [
  "asdf jkl",
  "fff jjj",
  "ddd kkk",
  "sss lll",
  "aaa jjj",
  "fj fj fj",
  "dk dk dk",
  "sl sl sl",
  "asdf asdf",
  "jkl jkl",
  "ff dd ss",
  "jj kk ll",
  "a s d f",
  "j k l ;",
  "adsf jl k",
  "jads fkl",
  "ass ddd",
  "fff jjj",
  "ddd kkk",
  "lll sss",
  "ffff jjjj",
  "dddd kkkk",
  "ssss llll",
  "aaaa jjjj",
  "asdf fdsa",
  "jkl; ;lkj",
  "asf jkl",
  "fad djk",
  "sad jak",
  "lad fad",
  "ask lad",
  "dad ask",
  "fall ask",
  "add lad",
  "fad jak",
  "dad jak",
  "fdsa asdf",
  ";lkj jkl;",
  "jkl asdf",
  "asdf jkl;",
  "fdsa jkl;",
  "jkl; asdf",
  "aa ss dd",
  "ff jj kk",
  "ss ll ;;",
  "dd kk ll",
  "fa ja ka",
  "sa la ;a",
  "da ka la",
  "ad fa ja",
  "al sa la",
  "ja da fa",
  "ka ad sa",
  "la al da",
  ";a ja fa",
  "fd ja ks",
  "sa ld ;k",
  "da fk al",
  "af dj kl",
  "sl ak df",
  "kd fa lj",
  "lj ad fk",
  "kf sa dl",
  "dl ja fk",
  "a f s d",
  "j k l ;",
  "a s d f j k l ;",
  "f d s a ; l k j",
  "d f a s l ; k j",
  "s a f d k j l ;",
]

// Level 2: Simple words (after 1000 correct, <20% mistakes)
const level2Texts: string[] = [
  "dad sad",
  "ask all",
  "fall fall",
  "add lad",
  "sad lass",
  "flask ask",
  "salad add",
  "all fall",
  "as dad",
  "lass lad",
  "dads ads",
  "falls asks",
  // Uppercase practice
  "Dad Sad",
  "Ask All",
  "Fall Fall",
  "Add Lad",
  "Sad Lass",
  "Flask Ask",
  "Salad Add",
  "All Fall",
  "As Dad",
  "Lass Lad",
  "Dads Ads",
  "Falls Asks",
  "A D F J",
  "S K L ;",
  "A S D F J K L ;",
  "F A S D L ; K J",
]

// Level 3: More words and top row (after 1500 correct, <20% mistakes)
const level3Texts: string[] = [
  "the quick",
  "red fox",
  "dog run",
  "cat sit",
  "big hat",
  "hot sun",
  "wet log",
  "fun kid",
  "got pen",
  "top win",
  "cup tea",
  "bed nap",
  // Uppercase with top row
  "The Quick",
  "Red Fox",
  "Dog Run",
  "Cat Sit",
  "Big Hat",
  "Hot Sun",
  "Wet Log",
  "Fun Kid",
  "Got Pen",
  "Top Win",
  "Cup Tea",
  "Bed Nap",
  "Q W E R T Y",
  "Y U I O P",
  "Q W E R T Y U I O P",
  "T Y U I O P",
  "R E W Q ; L K J H G F D S A",
]

// Level 4: Full sentences (after 2000 correct, <20% mistakes)
const level4Texts: string[] = [
  "the cat ran fast",
  "a big red dog",
  "she had a hat",
  "the sun is hot",
  "we like to run",
  "he got a new cup",
  "the kid is fun",
  "a wet log fell",
  "she won the top",
  "the pen is red",
  "a hot cup of tea",
  "the dog took a nap",
  // Uppercase sentences
  "The cat ran fast",
  "A big red dog",
  "She had a hat",
  "The sun is hot",
  "We like to run",
  "He got a new cup",
  "The kid is fun",
  "A wet log fell",
  "She won the top",
  "The pen is red",
  "A hot cup of tea",
  "The dog took a nap",
  "Hello World",
  "Good Morning",
  "Thank You Very Much",
  "I Love Programming",
]

const textsByLevel: Record<Level, string[]> = {
  1: level1Texts,
  2: level2Texts,
  3: level3Texts,
  4: level4Texts,
}

export const levelNames: Record<Level, string> = {
  1: "Letters",
  2: "Words",
  3: "More Words",
  4: "Sentences",
}

export const levelThresholds = [
  { level: 2 as Level, correct: 1000, maxMistakeRatio: 0.2 },
  { level: 3 as Level, correct: 1500, maxMistakeRatio: 0.2 },
  { level: 4 as Level, correct: 2000, maxMistakeRatio: 0.2 },
]

export function getRandomText(level: Level): string {
  const texts = textsByLevel[level]
  return texts[Math.floor(Math.random() * texts.length)]
}

export function calculateLevel(correct: number, errors: number): Level {
  const total = correct + errors
  const mistakeRatio = total > 0 ? errors / total : 0

  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    const threshold = levelThresholds[i]
    if (correct >= threshold.correct && mistakeRatio <= threshold.maxMistakeRatio) {
      return threshold.level
    }
  }

  return 1
}
