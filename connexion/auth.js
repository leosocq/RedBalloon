const loginScreen = document.getElementById("login-screen");
const app = document.getElementById("app");


document.getElementById("login").addEventListener("click", checkLogin);

document.addEventListener("keydown", (e) => {
    if (e.code  === "Enter")
        checkLogin();
});

function checkLogin()
{
    const password = document.getElementById("password").value;
    if (password === "crazyghost"){
        loginScreen.style.display = "none";
        if (document.getElementById("remember").checked)
            localStorage.setItem("remember", "true");
        else
            localStorage.setItem("remember", "false");
        sessionStorage.setItem("connected", "true");
        window.location.href = "player.html";
    }
    else
    {
        alert("Mot de passe incorrect");
        document.getElementById("password").value = "";
    }
}