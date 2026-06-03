document.getElementById("firstName").addEventListener("input", function () {
  this.value = this.value.toUpperCase(); //this qui permet d'éviter de réécrire document.getElementbyId... c'est une variable temporaire
});

//Pour écrire prénom avec la première lettre en majuscule et le reste en lowercase
document.getElementById("lastName").addEventListener("input", function () {
  this.value =
    this.value.charAt(0).toUpperCase() + //charAt prend la première lettre et la met en majuscule
    this.value.slice(1).toLowerCase(); //slice prend le reste des lettres et les mets en minuscule
});


//Ecouteur d'evenement avec le bouton submit Envoyer
document.getElementById("formBank").addEventListener("submit", function (event) {
  // Utilisation d'un preventDefault, pour éviter que la page s'actualise
  event.preventDefault();

  // Récupération des différents éléments HTML via l'ID
  const firstName = document.getElementById("firstName").value.trim(); //trim pour détecter les espaces vides
  const lastName = document.getElementById("lastName").value.trim();
  const birthday = document.getElementById("birthday").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("code").value.trim();

  // Récupération des éléments HTML via l'ID pour les erreurs
  const el1 = document.getElementById("errorFirstName");
  const el2 = document.getElementById("errorLastName");
  const el3 = document.getElementById("errorBirthday");
  const el4 = document.getElementById("errorEmail");
  const el5 = document.getElementById("errorCode");

  // Pour effacer les champs obligatoire en cas de click sur le bouton Effacer
  el1.innerHTML = "";
  el2.innerHTML = "";
  el3.innerHTML = "";
  el4.innerHTML = "";
  el5.innerHTML = "";


  let erreurs = []; // Tableau pour récupérer les erreurs

   

  const regexNom = /^[a-zA-ZÀ-ÿ]{3,}$/; //Regex pour les Noms et Prénoms caractères alphanumériques


  if (firstName.length < 1) {
    el1.innerHTML = "Champ Obligatoire";
    erreurs.push("erreur");
  } else if (!regexNom.test(firstName)) {
    el1.innerHTML = "3 caractères alphanumériques minimum !";
    erreurs.push("erreur");
  }

  if (lastName.length < 1) {
    el2.innerHTML = "Champ Obligatoire";
    erreurs.push("erreur");
  } else if (!regexNom.test(lastName)) {
    el2.innerHTML = "3 caractères alphanumériques minimum !";
    erreurs.push("erreur");
  }

  
  const regexDate = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;//Regex pour le format DATE dd/mm/aaaa

  if (birthday.length < 1) {
    el3.innerHTML = "Champ Obligatoire";
    erreurs.push("erreur");
  } else if (!regexDate.test(birthday)) {
    el3.innerHTML = "Date au format dd/mm/aaaa";
    erreurs.push("erreur");
  }

  
  const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; //Regex pour le format MAIL

  if (email.length < 1) {
    el4.innerHTML = "Champ Obligatoire";
    erreurs.push("erreur");
  } else if (!regexEmail.test(email)) {
    el4.innerHTML = "Veuillez renseigner un mail";
    erreurs.push("erreur");
  }

  const regexCode = /^FR[0-9]{5}[A-Z.\-_]{3}x$/; //Regex pour le format CODE FR12345ABCx

  if (password.length < 1) {
    el5.innerHTML = "Champ Obligatoire";
    erreurs.push("erreur");
  } else if (!regexCode.test(password)) {
    el5.innerHTML = "FR puis 5 chiffres puis 3 lettres majuscules et x en suffixe";
    erreurs.push("erreur");
  }

  //Validation du formation si toutes les informations ont été saisis
  if (erreurs.length === 0) {
    const modal = new bootstrap.Modal(document.getElementById("maModal"));
    modal.show(); // Permet d'afficher la modale
  }

});

//Pour reset le bouton et ses champs obligatoires
document.getElementById("reset").addEventListener("click", function () {

  document.getElementById("errorFirstName").innerHTML = "";
  document.getElementById("errorLastName").innerHTML = "";
  document.getElementById("errorBirthday").innerHTML = "";
  document.getElementById("errorEmail").innerHTML = "";
  document.getElementById("errorCode").innerHTML = "";

});