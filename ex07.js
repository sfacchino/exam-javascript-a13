function trouverMinimum(tab) {
    let tabs = tab[0]
    for (let i = 0; i < tab.length; i++) {
        if (tab[i] < tabs) {
            tabs = tab[i]
        }
    }
    return tabs
}

console.log(trouverMinimum([3, 1, 7, 2, 9])); // Résultat attendu : 1
console.log(trouverMinimum([10, -5, 3, 0]));  // Résultat attendu : -5
console.log(trouverMinimum([42]));             // Résultat attendu : 42