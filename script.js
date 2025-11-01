const display = document.getElementById("display");
const volume = document.getElementById("volume");
const changeSet = document.getElementById("change-set");
const drumPads = document.querySelectorAll(".drum-pad");

let currentSet = 0;
let volumeLevel = volume.value / 100;

// Predefined sound sets
const soundSets = [
  {
    Q: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3",
    W: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3",
    E: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3",
    A: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3",
    S: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3",
    D: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3",
    Z: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3",
    X: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3",
    C: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3"
  },
  {
    Q: "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg",
    W: "https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg",
    E: "https://actions.google.com/sounds/v1/cartoon/boing_high.ogg",
    A: "https://actions.google.com/sounds/v1/cartoon/concussive_hit_guitar_boing.ogg",
    S: "https://actions.google.com/sounds/v1/cartoon/pop.ogg",
    D: "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg",
    Z: "https://actions.google.com/sounds/v1/cartoon/boing.ogg",
    X: "https://actions.google.com/sounds/v1/cartoon/slide_whistle_up.ogg",
    C: "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"
  }
];

volume.addEventListener("input", (e) => {
  volumeLevel = e.target.value / 100;
});

changeSet.addEventListener("click", () => {
  currentSet = (currentSet + 1) % soundSets.length;
  updateAudioSources();
  display.textContent = `Sound set changed to ${currentSet + 1}`;
});

drumPads.forEach((pad) => {
  pad.addEventListener("click", () => {
    const key = pad.textContent.trim();
    playSound(key);
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  if (soundSets[currentSet][key]) {
    playSound(key);
  }
});

function playSound(key) {
  const audio = document.querySelector(`audio#${key}`);
  if (audio) {
    audio.currentTime = 0;
    audio.volume = volumeLevel;
    audio.play();
    display.textContent = `Playing: ${key}`;
  }
}

function updateAudioSources() {
  Object.entries(soundSets[currentSet]).forEach(([key, src]) => {
    const audio = document.querySelector(`audio#${key}`);
    if (audio) audio.src = src;
  });
}
