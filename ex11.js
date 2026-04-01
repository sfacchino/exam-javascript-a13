const exemplePersonne = {
	prenom: "Toto",
	nom: "Tutu",
	age: 26
}
function trouverPlusAge(tabPersonnes) {
    let tabs = tabPersonnes[0].age;
    for (let i = 0; i < tabPersonnes.length; i++) {
        if (tabPersonnes[i].age > tabs) {
           tabs = tabPersonnes[i];
        }
    }
	return tabs;
}

console.log(trouverPlusAge([
	{ prenom: "Alice", nom: "Martin", age: 30 },
	{ prenom: "Bob",   nom: "Dupont", age: 25 },
	{ prenom: "Clara", nom: "Lefèvre", age: 42 },
]));
// Résultat attendu : { prenom: "Clara", nom: "Lefèvre", age: 42 }

console.log(trouverPlusAge([
	{ prenom: "Luis",  nom: "Garcia", age: 19 },
	{ prenom: "Diego", nom: "Lopez",  age: 34 },
]));
// Résultat attendu : { prenom: "Diego", nom: "Lopez", age: 34 }