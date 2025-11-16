//Partie 1 - Fonctions Pure et effets de bord
//Question :
// - Pourquoi add est-elle prévisible ?
// - Pourquoi increment ne l’est pas ?

import { createFilter } from 'vite';

let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}
// la fonction add est prévisible car c'est une fonction pure qui retournera toujours
// le meme resulat avec les memes entrees et ne modifie pas les variables extérieures

function increment(): number {
  counter++;
  return counter;
}
// la fonction increment n'est pas prévisible car c'est fonction impure,
//car on peut obtenir différents résultats avec les memes entrées et peut également modifier les variables extérieures
// (elle prend en compte la valuer actuelle au résultat)

//Partie 2 : Immutabilité

interface Student {
  name: string,
  grade: number
}

function updateGrade (student: Student, newGrade: number){
  return {...student,grade:newGrade}
}
const student: Student = { name: "Léo", grade: 14 };

console.log("test");
console.log(updateGrade(student, 15));

//Partie 3 : Fonctions d'ordre supérieur
{ //Approche récursive
    const applyNTimes: (f: (x: number) => number, n: number, x: number): number => {
    };
if (n===0){
    return x;
    }
  const double =(x: number) => x * 2;
return f(applyNTimes(f,n -1,x));
  console.log(applyNTimes(double,3,1);//8
}

//Partie 4 : Map,Filter,Reduce
{
const numbers = [1, 2, 3, 4, 5, 6];
const pairnumbers = numbers.filter((x =>x %2); //Filtrage Pair
  // Multiplication de x par 2
  const multipliednumbers = numbers[] pairnumbers.map((x:number) =>x* 2);

  //Resultat du nombre multiplié soumis a la somme
  const sum :number= multipliednumbers.reduce ((acc:number, x:number) =>acc + x, 0);

return numbers= numbers.reduce((acc, x) => acc + x, 0);
console.log(sum);
}

//Partie 4.2:
// Fonction somme

function sum(numbers: number[]): number {
  return numbers.reduce((acc, current) => acc + current, 0);
}
const numbers = [1, 2, 3, 4];
console.log(sum(numbers)); // 10

//Fonction average pour calculer la moyenne

function average(numbers: number[]): number {
  if (numbers.length === 0) {
    return 0; // Évite la division par zéro
  }
  return sum(numbers) / numbers.length;
}

console.log(average(numbers)); // 2.5
//Fonction Produit qui multiplie tous les nombres
function product(numbers: number[]): number {
  return numbers.reduce((acc, current) => acc * current, 1);
}


console.log(product(numbers)); // 24
}

//Partie 5
//Fonction permettant de trouver la personne majeur
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

const firstAdult = users.find(user => user.age >= 18);
console.log(firstAdult); // { name: "Alice", age: 25 }

// On créer une fonction permettant d'identifer les personnes mineurs
const hasMinor = users.some(user => user.age < 18);
console.log(hasMinor); // true --> la condition a été validé , bob et diana sont mineurs

// On vérifier avec cette fonction si les utilisateurs dépassent les 10 ans ou non
const allOlderThan10 = users.every(user => user.age > 10);
console.log(allOlderThan10); // true
}

// On implémente une fonction pour voir si Alice et Eve font parti des prenoms de notre liste
{
  const names = users.map(user => user.name);
  console.log(names); // ["Alice", "Bob", "Charlie", "Diana"]

const hasAlice = names.includes("Alice");
  console.log(hasAlice); // true -> Il y'a bien le prénom alice dans notre liste

  const hasEve = names.includes("Eve");
  console.log(hasEve); // false --> Il n'y'a pas le prénom eve dans notre liste

//Lister tous les passions/hobbies des différentes personnes sous une forme de liste
  const usersWithHobbies = [
    { name: "Alice", hobbies: ["climbing", "yoga"] },
    { name: "Bob", hobbies: ["gaming"] },
    { name: "Charlie", hobbies: ["reading", "hiking"] },
  ];

  const allHobbies = usersWithHobbies.flatMap(user => user.hobbies);
  console.log(allHobbies); // ["climbing", "yoga", "gaming", "reading", "hiking"]





}





{

}
