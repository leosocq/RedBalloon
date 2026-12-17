//python -m http.server 8000

// installer l'api alphatabet récupérer la tab
let api = null;
let firstLaunch = true;
function loadSong(songFile)
{
    if (api)
        api.destroy?.();

    const isMobile = window.innerWidth < 768;

    api = new alphaTab.AlphaTabApi(document.getElementById("tablature"),
        {
            file: songFile,
            display: { scale: isMobile ? 0.9 : 1.0 },
            notation: { elements: new Map([
                [alphaTab.NotationElement.ScoreTitle, true],
                [alphaTab.NotationElement.ScoreSubTitle, false],
                [alphaTab.NotationElement.ScoreArtist, true],
                [alphaTab.NotationElement.ScoreAlbum, false],
                [alphaTab.NotationElement.ScoreWords, false],
                [alphaTab.NotationElement.ScoreMusic, false] ])
            },
            player: { enablePlayer: true, soundFont: "CrazySoundFont2.sf2" },
            cursor: { followCursor: true, autoScroll: true },
            core: { includeNoteBounds: true }
        }
    );
    api.error.on(error => { return false; });
    api.scoreLoaded.on(score => { loadTracks(score); } );
    api.error.on(error => { return false; });
    return true;
}

function loadTracks(score)
{
    //console.dir(api.score.tracks[0].staves[0]);
    
    loadedScore = score;
    const select = document.getElementById("track-select");
    select.innerHTML = "";
    score.tracks.forEach((track, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = track.name;
        select.appendChild(option);
    });

    let trackIndex = Number(localStorage.getItem("track")) || 0;
    // si la nouvelle chanson a moins de pistes
    if (trackIndex >= score.tracks.length)
        trackIndex = 0;

    select.value = trackIndex;
    state.track = score.tracks[trackIndex];
    api.renderTracks([state.track]);
    initPlayer(firstLaunch, score);
    if (firstLaunch)
        firstLaunch = false

    //console.log(score);
    /*const note =
    api.score.tracks[0]
       .staves[0]
       .bars[10]
       .voices[0]
       .beats[2]
       .notes[0];
    note.fret = 7;
    api.renderTracks([state.track]);
    exportGP();*/

    /*api.scoreLoaded.on(score => {
    const note =
        score.tracks[1]
             .staves[0]
             .bars[14]
             .voices[0]
             .beats[0]
             .notes[0];

    console.log(note);
});*/
    const keys = {
        "-7": "Cb / Abm",
        "-6": "Gb / Ebm",
        "-5": "Db / Bbm",
        "-4": "Ab / Fm",
        "-3": "Eb / Cm",
        "-2": "Bb / Gm",
        "-1": "F / Dm",
        "0": "C / Am",
        "1": "G / Em",
        "2": "D / Bm",
        "3": "A / F#m",
        "4": "E / C#m",
        "5": "B / G#m",
        "6": "F# / D#m",
        "7": "C# / A#m"
    };

    const infos = document.querySelectorAll('.at-info b');
    infos[0].textContent = "♩=" + score.masterBars[0].tempoAutomations[0].value;
    infos[1].textContent = keys[score.tracks[1].staves[0].bars[0].keySignature];
}