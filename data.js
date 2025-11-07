// Données initiales des élèves
let eleves = [
    { id: 1, nom: 'Dupont', prenom: 'Jean', age: 15, classe: 'Seconde' },
    { id: 2, nom: 'Martin', prenom: 'Marie', age: 16, classe: 'Première' },
    { id: 3, nom: 'Bernard', prenom: 'Pierre', age: 14, classe: '3ème' },
    { id: 4, nom: 'Thomas', prenom: 'Sophie', age: 17, classe: 'Terminale' }
];


function getNextId() {
    return eleves.length > 0 ? Math.max(...eleves.map(e => e.id)) + 1 : 1;
}


function saveToLocalStorage() {
    localStorage.setItem('eleves', JSON.stringify(eleves));
}


function loadFromLocalStorage() {
    const saved = localStorage.getItem('eleves');
    if (saved) {
        eleves = JSON.parse(saved);
    }
}


loadFromLocalStorage();