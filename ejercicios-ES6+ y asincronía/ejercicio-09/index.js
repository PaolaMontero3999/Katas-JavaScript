
console.log("Ejercicio Pokémon aleatorio");
console.log("--------------------------");

// Generamos un número aleatorio entre 1 y 151
const numeroPokemon = Math.floor(Math.random() * 151) + 1;

// Hacemos la petición a PokeAPI
fetch('https://pokeapi.co/api/v2/pokemon-form/' + numeroPokemon + '/')
    .then((response) => {
        if (!response.ok) {
            throw new Error("No se pudo obtener el Pokémon");
        }
        return response.json();
    })
    .then((data) => {
        // Seleccionamos la imagen del HTML
        const imagen = document.querySelector(".random-image");

        // Mostramos la imagen del Pokémon
        imagen.src = data.sprites.front_default;
        imagen.alt = data.name;
        imagen.style.width = "150px";
        imagen.style.height = "150px";

        console.log("Pokémon:", data.name);
    })
    .catch((error) => {
        console.error("Error al cargar el Pokémon:", error);
    });
