const audio = new Audio('audio.mp3');

const playBtn = document.getElementById('playBtn');
const progress = document.getElementById('progress');
const curTime = document.getElementById('curTime');
const totalTime = document.getElementById('totalTime');
const volumeSlider = document.getElementById('volume');
const volVal = document.getElementById('volVal');
const muteBtn = document.getElementById('muteBtn');
const skipForwardBtn = document.getElementById('skipForwardBtn');
const skipBackwardBtn = document.getElementById('skipBackwardBtn');

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

audio.addEventListener('loadedmetadata', () => {
    totalTime.textContent = formatTime(audio.duration);
    progress.max = audio.duration;
});

audio.addEventListener('timeupdate', () => {
    curTime.textContent = formatTime(audio.currentTime);
    progress.value = audio.currentTime;
});

progress.addEventListener('input', () => {
    audio.currentTime = progress.value;
});

volumeSlider.addEventListener('input', function() {
    audio.volume = this.value;
    volVal.textContent = `${Math.round(this.value * 100)}%`;

    if (this.value == 0) {
        audio.muted = true;
        muteBtn.textContent = 'Unmute';
    } else {
        audio.muted = false;
        muteBtn.textContent = 'Mute';
    }
});

muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;

    if (audio.muted) {
        muteBtn.textContent = 'Unmute';
    } else {
        muteBtn.textContent = 'Mute';
    }
});

skipForwardBtn.addEventListener('click', () => {
    audio.currentTime += 10;
});

skipBackwardBtn.addEventListener('click', () => {
    audio.currentTime -= 10;
});
