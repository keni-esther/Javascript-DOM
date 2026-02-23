const titre = document.getElementById('titre');
const bouton= document.getElementById('bouton');

bouton.addEventListener("click", () => {
    document.body.style.backgroundColor="blue";
    titre.style.color="orange";
    console.log("le DOM a été mis a jour")
})