
function exportGP()
{
    const exporter = new alphaTab.exporter.Gp7Exporter();
    const data = exporter.export(api.score, api.settings);

    const fileName = (api.score.title || 'Untitled') + '.gp';
    const url = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' }));

    const a = document.createElement('a');
    a.download = fileName;
    a.href = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

const editerState = {
    selectedNote: null,
    selectedBeat: null,
    selectedBar: null
};

api.noteMouseDown.on(note => {
    editerState.selectedNote = note;
    editerState.selectedBeat = note.beat;
    editerState.selectedBar = note.beat.voice.bar;
});

api.beatMouseDown.on(beat => {
    editerState.selectedBeat = beat;
    if (beat.notes.length > 0)
    {
        editerState.selectedNote = beat.notes[0];
        editerState.selectedBar = beat.voice.bar;
    }
    else
    {
        editerState.selectedNote = null;
        editerState.selectedBar = null;
    }
});

function changeNote(newNote)
{
    if (newNote == -1)
        makeRest()
    else if (!editerState.selectedNote)
        createNote(newNote)
    else
        editerState.selectedNote.fret = newNote;
    api.renderTracks([state.track]);
    const exporter = new alphaTab.exporter.Gp7Exporter();
    const data = exporter.export(api.score, api.settings);
    api.load(data);
}

function createNote(newNote)
{
    const note = new alphaTab.model.Note();
    note.fret = newNote;
    note.string = 3; // corde par défaut
    note.beat = editerState.selectedBeat;
    editerState.selectedBeat.notes.push(note);
    editerState.selectedBeat.isEmpty = false;
    editerState.selectedBeat.voice._isEmpty = false;
    editerState.selectedBeat.voice._isRestOnly = false;
    editerState.selectedNote = note;
}

function makeRest() {
    beat = editerState.selectedBeat;
    beat.isEmpty = true;
    beat.notes = [];
    beat.maxNote = null;
    beat.minNote = null;
    beat.maxStringNote = null;
    beat.minStringNote = null;
    beat.noteStringLookup = new Map();
    beat.noteValueLookup = new Map();
    beat.voice._isEmpty = true;
    beat.voice._isRestOnly = true;
}

let fretBuffer = "";
let fretTimer = null;
document.addEventListener("keydown", e => {
    //if (!editerState.selectedNote) return;
    if (/^\d$/.test(e.key)){
        fretBuffer += e.key;
        clearTimeout(fretTimer);
        fretTimer = setTimeout(() => {
            const fret = Number(fretBuffer);
            if (fret >= 0 && fret <= 24) { changeNote(fret); }
            fretBuffer = "";
        }, 500);
    }
    if (e.key == "Delete" || e.key == "Backspace")
        changeNote(-1);
});