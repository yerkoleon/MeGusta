document.querySelectorAll(".botonlike").forEach(function(boton) {
    boton.addEventListener("click", function() {
    let contador = this.parentNode.querySelector(".cont");
    contador.textContent = parseInt(contador.textContent) + 1;
    });
});