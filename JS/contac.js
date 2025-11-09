function tousLesChampsRemplis() {
    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const dateNaiss = document.getElementById("date_nais").value.trim();
    const tel = document.getElementById("tel").value.trim();
    const commentaire = document.getElementById("commentaire").value.trim();

    return nom !== "" && email !== "" && dateNaiss !== "" && tel !== "" && commentaire !== "";
}
function estNumero(numero) {
    return /d{9}$/.test(numero);
}
function estEmailValide(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function nomCommenceParMajuscule(nomComplet) {
    const mots = nomComplet.trim().split(" ");
    return mots.every(mot => /^[A-Z][a-zàâäéèêëïîôöùûüç-]*$/.test(mot));
}
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-container");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); 

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const dateNaiss = document.getElementById("date_nais").value.trim();
        const tel = document.getElementById("tel").value.trim();
        const commentaire = document.getElementById("commentaire").value.trim();

        if (!tousLesChampsRemplis(nom, email, dateNaiss, tel, commentaire)) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        if (!estNumeroSenegalais(tel)) {
            alert("Le numéro doit être un numéro sénégalais valide.");
            return;
        }

        if (!estEmailValide(email)) {
            alert("L'adresse email n'est pas valide.");
            return;
        }

        if (!nomCommenceParMajuscule(nom)) {
            alert("Le prénom et le nom doivent commencer par une majuscule.");
            return;
        }

        if (confirm("Voulez-vous vraiment envoyer le formulaire ?")) {
            form.submit(); 
        }
    });
});
