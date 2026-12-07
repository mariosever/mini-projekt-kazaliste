// Mini projekt - Kazališne ulaznice
// Vrijednosti iz forme su već dohvaćene.

// 1. Zbroji cijenu za odrasle i djecu u varijablu racun
//    Zbroji i ukupan brojKarata.
// 2. ako je brojKarata >= 5 oduzmi 5 eura i ispiši poruku = 'Grupni popust je odobren.'

const cijenaOdrasli = 12;
const cijenaDjeca = 7;

function izracunaj() {
    let brojOdraslih = Number(document.getElementById('odrasli').value);
    let brojDjece = Number(document.getElementById('djeca').value);

    let racun = 0;
    let brojKarata = 0;
    let poruka = '';

    let tekst = 'Za platiti: ' + racun + ' eura';

    if (poruka != '') {
        tekst = poruka + '<br>' + tekst;
    }

    let rezultat = document.getElementById('rezultat');
    rezultat.innerHTML = tekst;
}
