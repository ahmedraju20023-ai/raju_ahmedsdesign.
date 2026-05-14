const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    const triggerBottom = window.innerHeight / 1.2;

    if(cardTop < triggerBottom){

      card.classList.add("show");

    }

  });

});