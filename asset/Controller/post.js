document.addEventListener('DOMContentLoaded',function (){
    
    const donnees = document.getElementById('format');

    if (!donnees) {
        console.error("Formulaire avec l'ID 'format' non trouvé");
        return;
    }


    donnees.addEventListener('submit',function(event){
    event.preventDefault();


    const formData = new FormData(donnees);

    const produitData = {};
    formData.forEach((value,key)=>{
        produitData[key]=value;
    })

    console.log('Donnees du formulaire :',produitData);

    let url = 'http://localhost:8000/produit/deserialization/';

    fetch(url,{
        method:'POST',
        headers: {
            'Content-Type': 'application/json',
                },
        body: JSON.stringify(produitData)
    })
    .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status} - ${response.statusText}`);
            }
            return response.json(); // Parse la réponse en JSON
        })
    .then(response =>{
        console.log('Succees : ',response);
        alert('Produit enregistre avec succes !');
    })
    .catch(error => {
        console.log('Erreur :',error);
        alert('Erreur lors de l\'enregistrement :'+error.message);
    })
});

})

