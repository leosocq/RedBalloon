
const state = {
    track: null,
    isPlaying: false,
    playButton: document.getElementById("play"),
    songSelect: document.getElementById("song-select"),
    solo: false,
    mute: false,
};

// listes de différentes chansons
function songList(index) {
    const song = songs[index];
    let group = document.querySelector(`optgroup[label="${song.category}"]`);
    if (!group) {
        group = document.createElement("optgroup");
        group.label = song.category;
        state.songSelect.appendChild(group);
    }
    const option = document.createElement("option");
    option.value = song.file;
    option.textContent = song.name;
    group.appendChild(option);
}

//changement de piste
function trackChange(target){
    document.getElementById("track-select").style.backgroundImage = instruments[target];
    api.changeTrackMute([state.track], false);
    api.changeTrackSolo([state.track], false);
    state.solo = false;
    state.mute = false;
    document.getElementById("solo").classList.remove("active", false);
    document.getElementById("mute").classList.remove("active", false);

    state.track = loadedScore.tracks[target];
    api.renderTracks([state.track]);
    localStorage.setItem("track", state.track.index);
}

// changement de chanson
function songChange(target){
    loadSong(target);
    state.isPlaying = false;
    state.playButton.querySelector("img").src = "icons/play.svg";
    document.getElementById("playBtn").textContent = "▶";
    localStorage.setItem("song", target);
    api.changeTrackMute([state.track], false);
    api.changeTrackSolo([state.track], false);
    state.solo = false;
    state.mute = false;
    document.getElementById("solo").classList.remove("active", false);
    document.getElementById("mute").classList.remove("active", false);
}

// bouton solo
function buttonSolo(){
    state.solo = !state.solo;
    api.changeTrackSolo([state.track], state.solo);
    document.getElementById("solo")
        .classList.toggle("active", state.solo);
    if (state.solo)
    {
        api.changeTrackMute([state.track], false);
        document.getElementById("mute")
            .classList.remove("active", false);
    }  
}

// bouton mute
function buttonMute(){
    state.mute = !state.mute;
    api.changeTrackMute([state.track], state.mute);
    document.getElementById("mute")
        .classList.toggle("active", state.mute);
    if (state.mute)
    {
        api.changeTrackSolo([state.track], false);
        document.getElementById("solo")
            .classList.remove("active", false);
    }  
}

// si play ou espace appuyé
function buttonPlay(){
    api.playPause();
    state.isPlaying = !state.isPlaying;
    if (state.isPlaying){
        state.playButton.querySelector("img").src = "icons/pause.svg";
        document.getElementById("playBtn").textContent =  "⏸";
    }
    else{
        state.playButton.querySelector("img").src = "icons/play.svg";
        document.getElementById("playBtn").textContent =  "▶";
    }

}

const instruments = [
    'url("RedBalloon//icons/mic.svg")', 
    'url("RedBalloon//icons/guitar.svg")', 
    'url("RedBalloon//icons/guitar.svg")', 
    'url("RedBalloon//icons/guitar.svg")', 
    'url("RedBalloon//icons/drum.svg")']