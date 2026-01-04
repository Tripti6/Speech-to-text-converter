/**
 * VoiceScript - Logic Initialization
 */
const voiceApp = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        alert("Your browser does not support Speech Recognition. Please use Chrome.");
        return;
    }

    const recognition = new SpeechRecognition();
    const micBtn = document.getElementById('micTrigger');
    const outputField = document.getElementById('textOutput');
    const statusLabel = document.getElementById('instruction');
    const copyBtn = document.getElementById('copyBtn');
    const clearBtn = document.getElementById('clearBtn');

    // Recognition Settings
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-IN'; 

    let active = false;

    // Mic Click Toggle
    micBtn.addEventListener('click', () => {
        if (!active) {
            recognition.start();
            statusLabel.innerText = "I'm listening...";
        } else {
            recognition.stop();
            statusLabel.innerText = "Tap the mic to start";
        }
    });

    recognition.onstart = () => {
        active = true;
        micBtn.classList.add('listening');
    };

    recognition.onend = () => {
        active = false;
        micBtn.classList.remove('listening');
    };

    recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        outputField.value = transcript;
    };
    copyBtn.addEventListener('click', () => {
        if (!outputField.value) return;
        navigator.clipboard.writeText(outputField.value);
        copyBtn.innerText = "Copied!";
        setTimeout(() => copyBtn.innerText = "Copy Text", 2000);
    });

    
    clearBtn.addEventListener('click', () => {
        outputField.value = "";
    });

    // Error Handling
    recognition.onerror = (e) => {
        console.error("Recognition Error: ", e.error);
        statusLabel.innerText = "Error occurred. Try again.";
        micBtn.classList.remove('listening');
    };
};

// Fire the app
voiceApp();