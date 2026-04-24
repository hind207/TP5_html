let Questions = [
    ["Ton filiére:", "IA"],
    ["Nom du prof:", "Omar"]
];
function lancerQuiz() {
    let note = 0;
    for (let i = 0; i < Questions.length; i++) {
        let rep = prompt(Questions[i][0]);

        if (rep == Questions[i][1]) {
            alert("True");
            note++;
        } else {
            alert("False");
        }
    }
    alert("note: " + note);
}