let main=document.getElementById("main");
let s="";
let arr=
["https://tse4.mm.bing.net/th/id/OIP.lnmFyiKysAtIXsor1HKV0gHaIZ?pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th/id/OIP.mnuiP2LZE8xODI5ZC1CZXAHaGp?pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th/id/OIP.GAMnJ7-PKYNljjzlOmBUFwHaIY?pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th/id/OIP.nuTpKxxKZPR-EV71okFyegHaHZ?pid=Api&P=0&h=180",
    "https://tse2.mm.bing.net/th/id/OIP.U03q0XBnXScOVeSt1WGufgHaG8?pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th/id/OIP.qRM75FBA4wQGA2p41Hm9NgHaLM?pid=Api&P=0&h=180",
    "https://tse2.mm.bing.net/th/id/OIP.-H_w3fKHSyDYw8N7EGgaNQHaHm?pid=Api&P=0&h=180",
    "https://tse1.mm.bing.net/th/id/OIP.OjCDs92hIGru4L0LqtN4TAHaIe?pid=Api&P=0&h=180",
    "http://purepng.com/public/uploads/large/purepng.com-pokemonpokemonpocket-monsterspokemon-franchisefictional-speciesone-pokemonmany-pokemonone-pikachu-1701527786820ovzo0.png",
    "https://pngimg.com/uploads/pokemon/pokemon_PNG84.png"]
for(i=1; i<=65; i++){
    let x=Math.floor(Math.random()*arr.length);
    s+=`<div class="card"><h1><img src="${arr[x]}"></h1></div>`;
}
main.innerHTML=s;

// https://tse1.mm.bing.net/th/id/OIP.OjCDs92hIGru4L0LqtN4TAHaIe?pid=Api&P=0&h=180
// https://tse2.mm.bing.net/th/id/OIP.-H_w3fKHSyDYw8N7EGgaNQHaHm?pid=Api&P=0&h=180
//https://tse4.mm.bing.net/th/id/OIP.lnmFyiKysAtIXsor1HKV0gHaIZ?pid=Api&P=0&h=180
// https://tse4.mm.bing.net/th/id/OIP.mnuiP2LZE8xODI5ZC1CZXAHaGp?pid=Api&P=0&h=180
// https://tse3.mm.bing.net/th/id/OIP.GAMnJ7-PKYNljjzlOmBUFwHaIY?pid=Api&P=0&h=180
// https://tse4.mm.bing.net/th/id/OIP.nuTpKxxKZPR-EV71okFyegHaHZ?pid=Api&P=0&h=180
// https://tse2.mm.bing.net/th/id/OIP.U03q0XBnXScOVeSt1WGufgHaG8?pid=Api&P=0&h=180
// https://tse4.mm.bing.net/th/id/OIP.qRM75FBA4wQGA2p41Hm9NgHaLM?pid=Api&P=0&h=180
// http://purepng.com/public/uploads/large/purepng.com-pokemonpokemonpocket-monsterspokemon-franchisefictional-speciesone-pokemonmany-pokemonone-pikachu-1701527786820ovzo0.png
// https://pngimg.com/uploads/pokemon/pokemon_PNG84.png
