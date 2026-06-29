const btn = document.getElementById("btn");
const messages = document.getElementById("messages");

btn.onclick = function () {

    messages.innerHTML = "";

    setTimeout(function () {
        messages.innerHTML += "<div class='message'>Login</div>";
    }, 0);

    setTimeout(function () {
        messages.innerHTML += "<div class='message'>New Emails</div>";
    }, 2000);

    setTimeout(function () {
        messages.innerHTML += "<div class='message'>Meeting in 10 min</div>";
    }, 4000);

    setTimeout(function () {
        messages.innerHTML += "<div class='message'>New Message</div>";
    }, 6000);

};