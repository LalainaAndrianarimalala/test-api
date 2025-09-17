document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('format');

    if (!form) {
        console.error("Formulaire avec l'ID 'format' non trouvé. Veuillez vérifier l'ID.");
        return;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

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

            if (!response.ok) {
                // Tente de lire les données d'erreur du corps de la réponse
                let errorMessage = `Erreur HTTP: ${response.status} - ${response.statusText}`;
                try {
                    const errorData = await response.json();
                    errorMessage += `. Détails: ${errorData.detail || errorData.error || JSON.stringify(errorData)}`;
                } catch (jsonError) {
                    // Si le corps n'est pas JSON, on utilise le message par défaut.
                    console.warn('Le corps de la réponse d\'erreur n\'était pas un JSON valide.');
                }
                throw new Error(errorMessage);
            }

            // Si la réponse est OK, on peut lire le JSON en toute sécurité
            const data = await response.json();
            console.log('Succès :', data);
            alert('Produit enregistré avec succès ! 🎉');

            form.reset();

        } catch (error) {
            console.error('Erreur lors de l\'enregistrement :', error);
            alert('Erreur lors de l\'enregistrement : ' + error.message);
        }
    });
});