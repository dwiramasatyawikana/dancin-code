const { promisify } = require('util');
const wait = promisify(setTimeout);

// --- SETTINGAN ---
const SPEED_INTRO = 130;  // Lambat (Intro)
const SPEED_BEAT = 75;    // Sedang (Chorus)
const SPEED_ENDING = 72;  // BALIK KE VERSI SEBELUMNYA (Pas)

const lyrics = [
  // Intro (Vokal ngeret)
  { text: "Holding you until the sunrise...", speed: SPEED_INTRO, delay: 300 }, 
  
  // Jeda nunggu DROP 
  { text: "Sleeping until the midnight", speed: SPEED_INTRO, delay: 900 }, 
  
  // --- DROP MASUK ---
  { text: "Get up on the floor", speed: SPEED_BEAT, delay: 100 },
  { text: "Dancin' all night long", speed: SPEED_BEAT, delay: 100 },
  { text: "Get up on the floor", speed: SPEED_BEAT, delay: 100 },
  
  // --- ENDING ---
  // Balik ke 72
  { text: "Dancin' till the break of dawn", speed: SPEED_ENDING, delay: 3000 } 
];

async function ketik(text, speed) {
  for (let i = 0; i < text.length; i++) {
    process.stdout.write(text[i]);
    const randomVar = Math.floor(Math.random() * 15); 
    await wait(speed + randomVar);
  }
}

async function main() {
  console.clear();
  
  for (const line of lyrics) {
    await ketik(line.text, line.speed); 
    await wait(line.delay); 
    console.log(""); 
  }
}

main();