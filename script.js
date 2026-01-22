      function afficherHeure() {
            const maintenant = new Date();

            let heures = maintenant.getHours();
            let minutes = maintenant.getMinutes();
            let secondes = maintenant.getSeconds();

            // Ajout du zéro si nécessaire
            heures = heures < 10 ? "0" + heures : heures;
            minutes = minutes < 10 ? "0" + minutes : minutes;
            secondes = secondes < 10 ? "0" + secondes : secondes;

            // Format HH:MM:SS
            const heureFormatee = heures + ":" + minutes + ":" + secondes;

            // Affichage dans la zone de saisie
            document.getElementById("heure").value = heureFormatee;

            // Actualisation chaque seconde avec setTimeout
            setTimeout(afficherHeure, 1000);
        }

        // Lancement de l'affichage
        afficherHeure();

        const form = document.querySelector('.contact-form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    alert("Merci pour votre message ! Je vous répondrai très bientôt 😊");

    form.reset();
});
