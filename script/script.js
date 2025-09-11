// Création du canal de communication
const channel = new BroadcastChannel("scoreboard");

// Récupération de l'image visiteur
const imgInput = document.getElementById("img-input");
const imgVisitor = document.getElementById("img-visitor");

imgInput.addEventListener("change", () => {
    const file = imgInput.files[0];
    if (file) {
        const imageURL = URL.createObjectURL(file);
        imgVisitor.src = imageURL;
        channel.postMessage({ action: "addImage", file: file });
    }
});

// Ouverture de la fenêtre de destination
const btnDisplay = document.getElementById("btn-display");

btnDisplay.addEventListener("click", () => {
    window.open("destination.html", "_blank", `width=${screen.width}, height=${screen.height}`);
});

// Modification du compteur de saulx
const btnSaulxPlus = document.getElementById("btn-saulx-plus");
const btnSaulxMinus = document.getElementById("btn-saulx-minus");
const compteurSaulx = document.getElementById("compteur-saulx");

btnSaulxPlus.addEventListener("click", () => {
    compteurSaulx.innerHTML++;
    channel.postMessage({ action:"plusSaulx"});
});

btnSaulxMinus.addEventListener("click", () => {
    compteurSaulx.innerHTML--;
    channel.postMessage({ action:"minusSaulx"});
});

// Modification du compteur visiteur
const btnVisitorPlus = document.getElementById("btn-visitor-plus");
const btnVisitorMinus = document.getElementById("btn-visitor-minus");
const compteurVisitor = document.getElementById("compteur-visitor");

btnVisitorPlus.addEventListener("click", () => {
    compteurVisitor.innerHTML++;
    channel.postMessage({ action:"plusVisitor"});
});

btnVisitorMinus.addEventListener("click", () => {
    compteurVisitor.innerHTML--;
    channel.postMessage({ action:"minusVisitor"});
});
