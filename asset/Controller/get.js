document.querySelector('#produit').addEventListener('input',
    function () {
                url = 'http://localhost:8000/produit/serialisation/liste/';
                fetch(url).then((response)=>
                response.json().then((data)=>{
                console.log(data);
                let affichage = '<ul>';
                for(let Produit of data){
                        if(this.value == `${Produit.NomProduit}`){

                                affichage +=`<li>${Produit.NomProduit}</li>` 
                        }
                }
                affichage+='</ul>';
                document.querySelector('#afficheproduit').innerHTML= affichage;
        }
        ));
    });