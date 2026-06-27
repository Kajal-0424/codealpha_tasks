
const audio = document.getElementById("audio");
const title = document.getElementById("songTitle");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlist = document.getElementById("playlist");
const volume = document.getElementById("volume");
const playBtn = document.getElementById("playBtn");
const themeBtn = document.getElementById("themeBtn");

let shuffle = false;
let repeat = false;

const songs = [
{
    name:"Demo Track 1",
    file:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover:"https://picsum.photos/300?random=1"
},
{
    name:"Demo Track 2",
    file:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover:"https://picsum.photos/300?random=2"
},
{
    name:"Demo Track 3",
    file:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover:"https://picsum.photos/300?random=3"
}
];
let currentSong = 0;

function loadSong(index){

    audio.src = songs[index].file;
    title.innerText = songs[index].name;
    cover.src = songs[index].cover;
}

loadSong(currentSong);

function playPause(){

    if(audio.paused){

        audio.play();

        playBtn.innerHTML =
        '<i class="fas fa-pause"></i>';

        cover.classList.add("playing");

    }
    else{

        audio.pause();

        playBtn.innerHTML =
        '<i class="fas fa-play"></i>';

        cover.classList.remove("playing");
    }
}

function nextSong(){

    if(shuffle){

        currentSong =
        Math.floor(Math.random()*songs.length);

    }else{

        currentSong++;

        if(currentSong >= songs.length){
            currentSong = 0;
        }
    }

    loadSong(currentSong);
    audio.play();
}

function prevSong(){

    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length-1;
    }

    loadSong(currentSong);
    audio.play();
}

function formatTime(time){

    let min = Math.floor(time/60);
    let sec = Math.floor(time%60);

    if(sec < 10) sec = "0"+sec;

    return `${min}:${sec}`;
}

audio.addEventListener("loadedmetadata",()=>{

    durationEl.textContent =
    formatTime(audio.duration);

});

audio.addEventListener("timeupdate",()=>{

    progress.value =
    (audio.currentTime/audio.duration)*100;

    currentTimeEl.textContent =
    formatTime(audio.currentTime);

});

progress.addEventListener("input",()=>{

    audio.currentTime =
    (progress.value/100)*audio.duration;

});

volume.addEventListener("input",()=>{

    audio.volume =
    volume.value/100;

});

audio.addEventListener("ended",()=>{

    if(repeat){

        audio.play();

    }else{

        nextSong();
    }

});

document
.getElementById("shuffleBtn")
.addEventListener("click",()=>{

    shuffle = !shuffle;

    alert(
        shuffle
        ? "Shuffle ON"
        : "Shuffle OFF"
    );

});

document
.getElementById("repeatBtn")
.addEventListener("click",()=>{

    repeat = !repeat;

    alert(
        repeat
        ? "Repeat ON"
        : "Repeat OFF"
    );

});

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    themeBtn.textContent =
    document.body.classList.contains("dark")
    ? "☀ Light Mode"
    : "🌙 Dark Mode";

});

songs.forEach((song,index)=>{

    let li =
    document.createElement("li");

    li.textContent = song.name;

    li.onclick = ()=>{

        currentSong = index;

        loadSong(index);

        audio.play();

        playBtn.innerHTML =
        '<i class="fas fa-pause"></i>';

        cover.classList.add("playing");
    };

    playlist.appendChild(li);

});

document.addEventListener("keydown",(e)=>{

    if(e.code === "Space"){

        e.preventDefault();

        playPause();
    }

    if(e.code === "ArrowRight"){

        nextSong();
    }

    if(e.code === "ArrowLeft"){

        prevSong();
    }

});