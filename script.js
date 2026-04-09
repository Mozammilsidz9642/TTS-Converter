let speech = new SpeechSynthesisUtterance();
let voices = [];

const textarea = document.getElementById("text");
const voiceSelect = document.getElementById("voiceSelect");
const speakBtn = document.getElementById("speakBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const stopBtn = document.getElementById("stopBtn");

const rateSlider = document.getElementById("rate");
const pitchSlider = document.getElementById("pitch");
const volumeSlider = document.getElementById("volume");

const rateValue = document.getElementById("rateValue");
const pitchValue = document.getElementById("pitchValue");
const volumeValue = document.getElementById("volumeValue");

// Update slider values live
rateSlider.addEventListener("input", () => rateValue.textContent = rateSlider.value);
pitchSlider.addEventListener("input", () => pitchValue.textContent = pitchSlider.value);
volumeSlider.addEventListener("input", () => volumeValue.textContent = volumeSlider.value);

function loadVoices() {
    voices = window.speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";

    // Natural sounding voices ko prefer karo
    voices
        .filter(v => v.lang.includes("en"))
        .sort((a, b) => {
            if (a.name.includes("Neural") || a.name.includes("Natural")) return -1;
            return 0;
        })
        .forEach((voice, i) => {
            const option = new Option(`${voice.name} (${voice.lang})`, i);
            voiceSelect.add(option);
        });

    if (voices.length > 0) speech.voice = voices[0];
}

window.speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

voiceSelect.addEventListener("change", () => {
    speech.voice = voices[voiceSelect.selectedIndex];
});

speakBtn.addEventListener("click", () => {
    if (!textarea.value.trim()) {
        alert("Please type something!");
        return;
    }

    window.speechSynthesis.cancel();

    speech.text = textarea.value;
    speech.rate = parseFloat(rateSlider.value);
    speech.pitch = parseFloat(pitchSlider.value);
    speech.volume = parseFloat(volumeSlider.value);

    window.speechSynthesis.speak(speech);

    speakBtn.innerHTML = `🔊 Speaking...`;
    speakBtn.disabled = true;
});

speech.onend = () => {
    speakBtn.innerHTML = `<img src="playing.jpg.jpeg" alt=""> Listen`;
    speakBtn.disabled = false;
};

pauseBtn.addEventListener("click", () => window.speechSynthesis.pause());
resumeBtn.addEventListener("click", () => window.speechSynthesis.resume());
stopBtn.addEventListener("click", () => {
    window.speechSynthesis.cancel();
    speakBtn.innerHTML = `<img src="playing.jpg.jpeg" alt=""> Listen`;
    speakBtn.disabled = false;
});