async function getPokemon(){

let id = Math.floor(Math.random()*151) + 1

let url = `https://pokeapi.co/api/v2/pokemon/${id}`

let response = await fetch(url)

let data = await response.json()

document.getElementById("pokemonImg").src = data.sprites.front_default

document.getElementById("name").innerText = data.name

document.getElementById("type").innerText = "Type: " + data.types[0].type.name

document.getElementById("stats").innerText = "HP: " + data.stats[0].base_stat

}