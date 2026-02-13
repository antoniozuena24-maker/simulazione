function showLogin() {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
}

function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if(user === "" || pass === "") {
        alert("Inserisci username e password.");
        return;
    }

    document.getElementById("login").classList.add("hidden");
    document.getElementById("privacy").classList.remove("hidden");
}

function acceptPrivacy() {
    let privacyAccepted = document.getElementById("privacyCheck").checked;

    if(!privacyAccepted) {
        alert("Devi accettare l'informativa privacy per continuare.");
        return;
    }

    document.getElementById("privacy").classList.add("hidden");
    document.getElementById("questionnaire").classList.remove("hidden");
}

function submitForm() {

    // Validazione domanda 1
    let q1 = document.querySelector('input[name="q1"]:checked');
    if(!q1) {
        alert("Seleziona una risposta alla domanda 1.");
        return;
    }

    // Validazione suggerimenti
    let textarea = document.querySelector("textarea");
    let textValue = textarea.value.trim();

    if(textValue === "") {
        alert("Inserisci un suggerimento o osservazione.");
        return;
    }

    if(textValue.length < 10) {
        alert("Il suggerimento deve contenere almeno 10 caratteri.");
        return;
    }

    // Validazione modalità pubblicazione
    let visibility = document.querySelector('input[name="visibility"]:checked');
    if(!visibility) {
        alert("Seleziona la modalità di pubblicazione (pubblico o anonimo).");
        return;
    }

    // Se tutto è corretto
    document.getElementById("questionnaire").classList.add("hidden");
    document.getElementById("confirmation").classList.remove("hidden");
}