let x = 5;
let i = 0;
let y;
while (y != x) {
    y= Number(prompt("enter un nombre entre 1 et 10:"));
    i++;
    if (y < x) {
        alert("plus grand");
    } else if (y > x) {
        alert("plus petit");
    } else {
        alert("Bravo tu as réussi");
    }
}
alert("nombre d'éxpérience:" + i);