/*
➡️ # SNACK 1 ═══════ 𓆝 𓆟 𓆞 𓆝 𓆟 ═══════
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo oppure in console la bici con peso minore.
*/

// const bici = [
//   { nome: "mx-200", peso: 18 },
//   { nome: "mx-100", peso: 21 },
//   { nome: "mx-260", peso: 14 },
// ];

// let minPeso = Infinity;
// let biciLeggera = "";
// console.log(minPeso)

// for (let i=0; i<bici.length; i++){
//     const curPeso =  bici[i].peso;
//     const curNome = bici[i].nome;
//     if (minPeso > curPeso){
//         minPeso = curPeso;
//         biciLeggera = curNome;
//     }
// }
// console.log(biciLeggera)

/**
➡️ # SNACK 2 ═══════ 𓆝 𓆟 𓆞 𓆝 𓆟 ═══════
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
 */

// const squadre = [
//   { nomeSquadra: "gialla", puntiFatti: 0, falliSubiti: 0 },
//   { nomeSquadra: "rossa", puntiFatti: 0, falliSubiti: 0 },
//   { nomeSquadra: "verde", puntiFatti: 0, falliSubiti: 0 },
//   { nomeSquadra: "azzurra", puntiFatti: 0, falliSubiti: 0 },
//   { nomeSquadra: "nera", puntiFatti: 0, falliSubiti: 0 },
// ];

// const nuovoArray = [];

// for (let i = 0; i < squadre.length; i++) {
//   const curNomeSquadra = squadre[i].nomeSquadra;
//   const curPuntiFatti = squadre[i].puntiFatti;
//   const curFalliSubiti = squadre[i].falliSubiti;
//   curPuntiFatti = getRandomInt(0, 25);
//   curFalliSubiti = getRandomInt(0, 25);

//   nuovoArray.push({ nomeSquadra: curNomeSquadra, falliSubiti: curFalliSubiti });
// }

// console.log(nuovoArray);

// // funzione d'appoggio secondaria per calcolare i numeri random
// function getRandomInt(min, max) {
//   const minCeiled = Math.ceil(min);
//   const maxFloored = Math.floor(max);
//   return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
// }

/**
➡️ # SNACK 3 ═══════ 𓆝 𓆟 𓆞 𓆝 𓆟 ═══════
Scrivere una funzione che accetti tre argomenti, un array e due numeri (a più piccolo di b). 
La funzione ritornerà un nuovo array con i valori che hanno la posizione compresa tra i due numeri. Non usare i metodi di array di JS
 */

/**
 * @param {array} array;
 * @param {number} min;
 * @param {number} max;
 * @returns {array}
 */

// const array = [12, 2, 0, 13, 20, 6, 8];

// function returnNumberBetween(array, min, max) {
// let newArray = [];
//   for (i = 0; i < array.length; i++) {
//     const curNumb = array[i];
//     if (curNumb >= min && curNumb <= max){
//         newArray.push(curNumb)
//     }
//   }
//   return newArray;
// }

// // invocare la funzione
// const result = returnNumberBetween(array, 1, 17);
// console.log(result)

/**
➡️ # SNACK 4 ═══════ 𓆝 𓆟 𓆞 𓆝 𓆟 ═══════
Scrivi una funzione che fonda due array di lunghezza diversa, prendendo alternativamente gli elementi da uno e dall’altro
 */

/**
 * @param {array} array1;
 * @param {array} array2;
 * @returns {array}
 */

// const array1 = ["a", "b", "c"];
// const array2 = [1, 2, 3, 4, 5];

// const mergedArray = mergeArray(array1, array2);
// console.log(mergedArray);

// function mergeArray(array1, array2) {
//   let newArray = [];
//   const lenght1 = array1.length;
//   const lenght2 = array2.length;

//   for (i = 0; i < Math.max(lenght1, lenght2); i++) {
//     if (array1[i] != undefined) {
//       newArray.push(array1[i]);
//     }
//     if (array2[i] != undefined) {
//       newArray.push(array2[i]);
//     }
//   }
//   return newArray;
// }
