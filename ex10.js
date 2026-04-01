function supprimerDoublons(tab) {
	let newtab = [];
    for (let i = 0; i < tab.length; i++) {
        if (!newtab.includes(tab[i])) {
           newtab.push(tab[i]);
        }
    }
    return newtab;
}

console.log(supprimerDoublons([1, 2, 2, 3, 1]));              // Résultat attendu : [1, 2, 3]
console.log(supprimerDoublons(["chat", "chien", "chat"]));    // Résultat attendu : ["chat", "chien"]
console.log(supprimerDoublons([5, 5, 5]));                     // Résultat attendu : [5]
