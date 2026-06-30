import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    onChildAdded
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyB3x1idCu4feO9E9XUMkQZvZTFMnrXzQ3k",
    authDomain: "chatapp-49fda.firebaseapp.com",
    databaseURL: "https://chatapp-49fda-default-rtdb.firebaseio.com",
    projectId: "chatapp-49fda",
    storageBucket: "chatapp-49fda.firebasestorage.app",
    messagingSenderId: "120045410716",
    appId: "1:120045410716:web:cee1a4bc4c58b938095059"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const messagesRef = ref(db, "messages");

window.sendMessage = function () {

    const username =
        document.getElementById("username").value;

    const message =
        document.getElementById("message").value;

    if (username === "" || message === "") {

        alert("Ad və mesaj yaz!");

        return;
    }

    push(messagesRef, {

        username: username,
        message: message,
        time: new Date().toLocaleTimeString()

    });

    document.getElementById("message").value = "";
}

onChildAdded(messagesRef, (snapshot) => {

    const data = snapshot.val();

    const chatBox =
        document.getElementById("chat-box");

    const newMessage =
        document.createElement("p");

    newMessage.style.padding = "8px";
    newMessage.style.borderRadius = "10px";
    newMessage.style.margin = "5px";

    newMessage.innerHTML =
        "<b>" + data.username + "</b>: " +
        data.message +
        " (" + data.time + ")";

    chatBox.appendChild(newMessage);

    chatBox.scrollTop =
        chatBox.scrollHeight;

});

window.toggleDarkMode = function () {

    document.body.classList
        .toggle("dark-mode");

}

document
.getElementById("message")
.addEventListener("keypress",
function(event){

    if(event.key==="Enter"){

        sendMessage();

    }

});