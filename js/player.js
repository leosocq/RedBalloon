
const state = {
    track: null,
    isPlaying: false,
    playButton: document.getElementById("play"),
    songSelect: document.getElementById("song-select"),
    solo: false,
    mute: false,
};

function formatTime(ms)
{
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return (String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0"));
}

function updateTimelineColor(timeline)
{
    const percent = (timeline.value - timeline.min) / (timeline.max - timeline.min) * 100;
    timeline.style.background =`linear-gradient(to right, #ff2929 0%, #ff2929 ${percent}%, #cfd6df ${percent}%, #cfd6df 100%)`;
}

function initTimeline(score){
    const timeline = document.getElementById("timeline");
    const currentTime = document.getElementById("currentTime");
    const endTime = document.getElementById("endTime");
    api.playerPositionChanged.on(e => {
        timeline.max = e.endTime;
        timeline.value = e.currentTime;
        currentTime.textContent = formatTime(e.currentTime);
        endTime.textContent = formatTime(e.endTime);
        updateTimelineColor(timeline);
    });
    timeline.addEventListener("input", () => {
        api.timePosition = Number(timeline.value);
        updateTimelineColor(timeline);
    });
    loadSections(score);
}

function loadSections(score)
{
    const sections = document.querySelector('.section-markers');
    sections.replaceChildren();

    const section_length = score.masterBars.length

    for (let i = 0 ; i<section_length ; i++)
    {  
        if (score.masterBars[i].section){
            const span = document.createElement('span');
            span.textContent = score.masterBars[i].section.text;
            span.style.left = 6 + (88*i)/section_length + "%";
            sections.appendChild(span);
        }
    }
}

function initPlayer(firstLaunch, score){    

    // liste des chansons
    if (firstLaunch){
        for (let i = 0; i < songs.length; i++)
            songList(i);
    }

    // liste de pistes
    state.track = loadedScore.tracks[document.getElementById("track-select").value];
    api.renderTracks([state.track]);

    // changement de piste
    if (firstLaunch){
        document.getElementById("track-select").addEventListener("change", (e) => 
            { trackChange(e.target.value); }
        );

        // changement de chanson
        document.getElementById("song-select").addEventListener("change", (e) => 
            { songChange(e.target.value); }
        );
        curSong = localStorage.getItem("song");
        if (curSong)
            document.getElementById("song-select").value = curSong;
        else
            document.getElementById("song-select").value = songs[0].file;

        // solo & mute
        document.getElementById("solo").addEventListener("click", buttonSolo);
        document.getElementById("mute").addEventListener("click", buttonMute);
        
        // si bouton play pressé
        state.playButton.addEventListener("click", buttonPlay);
        document.getElementById("playBtn").addEventListener("click", buttonPlay);

        // si bouton espace pressé
        document.addEventListener("keydown", (e) => {
            if (e.code === "Space"){
                e.preventDefault(); // évite le scroll de la page
                buttonPlay();
            }
        });
    
        // se déconnecter:
        const isMobile = window.innerWidth < 768;

        if (isMobile)  document.getElementById("logout").textContent = "➜]";
        else  document.getElementById("logout").textContent = "Déconnexion";

        document.getElementById("logout").addEventListener("click", logOut);
    }

    initTimeline(score);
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
    state.playButton.textContent = "▶";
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
        state.playButton.textContent =  "⏸";
        document.getElementById("playBtn").textContent =  "⏸";
    }
    else{
        state.playButton.textContent = "▶";
        document.getElementById("playBtn").textContent =  "▶";
    }

}

function logOut(){
    if (state.isPlaying){
        api.playPause();
        state.isPlaying = false;
        state.playButton.textContent = "▶";
        document.getElementById("playBtn").textContent =  "▶";
    }
    localStorage.setItem("remember", "false");
    localStorage.removeItem("song");
    localStorage.removeItem("track");
    document.getElementById("remember").checked = false;
    loginScreen.style.display = "block";
    app.style.display = "none";
    
}