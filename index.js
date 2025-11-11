const max3 = (cislo1, cislo2, cislo3) => {
    if (cislo1 >= cislo2 && cislo1 >= cislo3) {
        return cislo1;
    } else if (cislo2 >= cislo1 && cislo2 >= cislo3) {
        return cislo2;
    } else {
        return cislo3;
    }
}
 
const cislo1 = Number(prompt('Zadejte první číslo'));
const cislo2 = Number(prompt('Zadejte druhé číslo'));
const cislo3 = Number(prompt('Zadejte třetí číslo'));
document.body.innerHTML += '<p> Největší číslo je ' + max3(cislo1, cislo2, cislo3) + '.</p>';