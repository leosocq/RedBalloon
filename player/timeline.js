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
    timeline.style.background =`linear-gradient(to right, #ff2929 0%, #ff2929 ${percent}%, #606870 ${percent}%, #606870 100%)`;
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