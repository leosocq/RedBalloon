cur_version = localStorage.getItem("version")
    if (!cur_version || cur_version != version){
        localStorage.removeItem("song");
        localStorage.removeItem("track");
        console.log("update");
        localStorage.setItem("version", version);
    }
    if (localStorage.getItem("remember") === "true")
        window.location.href = "player.html";
    else
        window.location.href = "RedBalloon/connexion.html";