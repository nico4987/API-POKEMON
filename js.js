let boton = document.getElementById("botonCargar");
let pantalla = document.getElementById("pantallaResultados");

boton.onclick = function() {
    
    fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
        .then(function(respuesta) {
            return respuesta.json(); 
        })
        .then(function(datos) {
            let listaPokemon = datos.results;
            let textoHtml = "";

            listaPokemon.forEach(function(pokemon, indice) {
                let numeroDelPokemon = indice + 1; 
                let urlImagen = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + numeroDelPokemon + ".png";

                if (numeroDelPokemon > 0) {
                    textoHtml = textoHtml + "<div class='tarjeta'>";
                    textoHtml = textoHtml + "<h3>" + pokemon.name + "</h3>";
                    textoHtml = textoHtml + "<img src='" + urlImagen + "'>";
                    textoHtml = textoHtml + "</div>";
                }
            });

            pantalla.innerHTML = textoHtml;
        });
}