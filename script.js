var status = document.getElementById("status");
var result = document.getElementById("result");

var recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.lang = "en-US";

}

// Friday speaks back
function speak(text) {
    var msg = new SpeechSynthesisUtterance(text);
    msg.lang = "en-US";
    window.speechSynthesis.speak(msg);
}

// Greet when page loads
window.onload = function() {
    speak("Hello! I am Friday. How can I help you?");
}

function start() {
    status.innerText = "Listening... 🎤";
    recognition.start();
}

recognition.onend = function() {
    status.innerText = "Waiting...";
}

recognition.onresult = function(event) {
    var speech = event.results[0][0].transcript;
    result.innerText = "You said: " + speech;
    speak("You said " + speech);
}
