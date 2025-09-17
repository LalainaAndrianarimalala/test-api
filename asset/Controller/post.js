document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('format');

    if (!form) {
        console.error("Formulaire avec l'ID 'format' non trouvé. Veuillez vérifier l'ID.");
        return;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Récupère toutes les données du formulaire directement.
        const formData = new FormData(form);
        const produitData = Object.fromEntries(formData.entries());

        const url = 'http://localhost:8000/produit/deserialization/';

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(produitData)
            });

            // Gère les erreurs HTTP (par ex., 404, 500)
            if (!response.ok) {
                // Pour une meilleure gestion des erreurs, on peut extraire le message d'erreur du corps de la réponse JSON
                const errorData = await response.json();
                throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}. Détails: ${errorData.detail || errorData.error}`);
            }

            const data = await response.json();
            console.log('Succès :', data);
            alert('Produit enregistré avec succès ! 🎉');

            // Réinitialise le formulaire après un envoi réussi.
            form.reset();

        } catch (error) {
            console.error('Erreur lors de l\'enregistrement :', error);
            // Gère à la fois les erreurs réseau et les erreurs HTTP
            alert('Erreur lors de l\'enregistrement : ' + error.message);
        }
    });
});