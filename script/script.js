// Récupération de l'image visiteur
const imgInput = document.getElementById("img-input");
const imgVisitor = document.getElementById("img-visitor");

imgInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        imgVisitor.src = URL.createObjectURL(file);
    }
});

// Gestion de la modification des compteurs
const btnSaulxPlus = document.getElementById("btn-saulx-plus");
const btnSaulxMinus = document.getElementById("btn-saulx-minus");
const compteurSaulx = document.getElementById("compteur-saulx");

btnSaulxPlus.addEventListener("click", () => {
    compteurSaulx.innerHTML++;
});

btnSaulxMinus.addEventListener("click", () => {
    compteurSaulx.innerHTML--;
});