const loginScreen = document.getElementById("login-screen");
const app = document.getElementById("app");
initWebsite();

function initWebsite()
{   
    cur_version = localStorage.getItem("version")
    if (!cur_version || cur_version != version){
        localStorage.removeItem("song");
        localStorage.removeItem("track");
        console.log("update");
        localStorage.setItem("version", version);
    }
    if (localStorage.getItem("remember") === "true") {
        loginScreen.style.display = "none";
        openWebsite();
    }
    else {
        loginScreen.style.display = "block";
        app.style.display = "none";
    }

    document.getElementById("login").addEventListener("click", checkLogin);

    document.addEventListener("keydown", (e) => {
        if (e.code  === "Enter")
            checkLogin();
    });
}

function openWebsite()
{
    app.style.display = "block";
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
}

// vérifier le mdp
function checkLogin()
{
    const password = document.getElementById("password").value;
    if (password === "crazyghost"){
        loginScreen.style.display = "none";
        if (document.getElementById("remember").checked)
            localStorage.setItem("remember", "true");
        else
            localStorage.setItem("remember", "false");
        openWebsite();
    }
    else
    {
        alert("Mot de passe incorrect");
    }
}