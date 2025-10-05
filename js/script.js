/*
# Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo oppure in console la bici con peso minore.
*/

// METODO #1
const bici = [
  { nome: "mx-200", peso: 18 },
  { nome: "mx-100", peso: 21 },
  { nome: "mx-260", peso: 14 },
];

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
 * # Snack2
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
 */

const squadre = [
  { "nomeSquadra": "gialla", "puntiFatti": 0, "falliSubiti": 0 },
  { "nomeSquadra": "rossa", "puntiFatti": 0, "falliSubiti": 0 },
  { "nomeSquadra": "verde", "puntiFatti": 0, "falliSubiti": 0 },
  { "nomeSquadra": "azzurra", "puntiFatti": 0, "falliSubiti": 0 },
  { "nomeSquadra": "nera", "puntiFatti": 0, "falliSubiti": 0 },
];

for (let i=0; i<squadre.length; i++){
    console.log(squadre[i].nomeSquadra)
}

