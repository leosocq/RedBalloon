
if (localStorage.getItem("remember") === "false" && !sessionStorage.getItem("connected"))
    window.location.href = "../connexion.html";

oldFile = localStorage.getItem("song");
find = false;
for (let i = 0 ; !find && i<songs.length ; i++){
    if (songs[i].file == oldFile){
        find = true;
        break;
    }
}
if (find && oldFile)
    loadSong(oldFile);
else
    loadSong(songs[0].file);

function initPlayer(firstLaunch, score)
{    
    const songSelect = document.getElementById("song-select");
    const trackSelect = document.getElementById("track-select");
    // liste de pistes
    state.track = loadedScore.tracks[trackSelect.value];
    api.renderTracks([state.track]);
    trackSelect.style.backgroundImage = instruments[trackSelect.value];
    if (firstLaunch){
        // liste des chansons
        for (let i = 0; i < songs.length; i++)
            songList(i);
        curSong = localStorage.getItem("song");
        songSelect.value = curSong ? curSong : songs[0].file;

        // changement de piste
        trackSelect.addEventListener("change", (e) => 
            { trackChange(e.target.value); }
        );
        // changement de chanson
        songSelect.addEventListener("change", (e) => 
            { songChange(e.target.value); }
        );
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
        document.getElementById("logout").addEventListener("click", logOut);
    }
    const isMobile = window.innerWidth < 768;
    document.querySelector("#logout span").textContent = isMobile ? "" : "Déconnexion";
    if (window.innerWidth < 350){
        document.getElementById("song-select").style.backgroundImage = "none";
        document.getElementById("track-select").style.backgroundImage = "none";
        document.getElementById("song-select").style.paddingLeft = "14px";
        document.getElementById("track-select").style.paddingLeft = "14px";
    }
    else {
        songSelect.style.backgroundImage = "";
        trackSelect.style.backgroundImage = instruments[trackSelect.value];
        songSelect.style.paddingLeft = "";
        trackSelect.style.paddingLeft = "";
    }
    initTimeline(score);
};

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
    window.location.href = "RedBalloon/connexion.html";
}