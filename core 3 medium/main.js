function showChatGPT(){
    document.querySelector(".linktext1").style.visibility = "visible";
}

function showthirdspaces(){
    document.querySelector(".linktext2").style.visibility = "visible";
}

function showflock(){
    document.querySelector(".linktext3").style.visibility = "visible";
}

function showClub(){
    document.querySelector(".linktext4").style.visibility = "visible";
}

function showcyber(){
    document.querySelector(".linktext5").style.visibility = "visible";
}

function showcgentrification(){
    document.querySelector(".linktext6").style.visibility = "visible";
}

window.addEventListener("wheel", function() {
    location.reload();
});

document.addEventListener("click", function(event) {
    if (event.target.closest("img, .paywall")) {
        event.preventDefault();
        location.reload();
    }
});

document.querySelector(".paywall").addEventListener("click", function() {
    location.reload();
});