function mentionExam(note) {
	if (note >= 75) {
        return "A2"
    }else if (note >= 66) {
        return "A1"
    } else if (note >= 33) {
        return "EC"
    } else if (note >= 0) {
        return "NA"
    } else if (note < 0) {
        return "NE"
    }
}

console.log(mentionExam(75)); // Résultat attendu : "A2"
console.log(mentionExam(68)); // Résultat attendu : "A1"
console.log(mentionExam(50)); // Résultat attendu : "EC"
console.log(mentionExam(33)); // Résultat attendu : "EC"
console.log(mentionExam(-7));  // Résultat attendu : "NE"