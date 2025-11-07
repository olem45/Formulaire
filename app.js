// Éléments du DOM
const studentForm = document.getElementById('student-form');
const studentsList = document.getElementById('students-list');
const notification = document.getElementById('notification');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');

// Variables pour la gestion de l'édition
let editingId = null;

// Fonction pour afficher une notification
function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Fonction pour afficher les élèves dans le tableau
function displayStudents() {
    studentsList.innerHTML = '';
    
    if (eleves.length === 0) {
        studentsList.innerHTML = '<tr><td colspan="5" class="empty-message">Aucun élève enregistré</td></tr>';
        return;
    }
    
    eleves.forEach(eleve => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${eleve.nom}</td>
            <td>${eleve.prenom}</td>
            <td>${eleve.age}</td>
            <td>${eleve.classe}</td>
            <td class="actions">
                <button class="btn btn-warning edit-btn" data-id="${eleve.id}">Modifier</button>
                <button class="btn btn-danger delete-btn" data-id="${eleve.id}">Supprimer</button>
            </td>
        `;
        studentsList.appendChild(row);
    });
    
    // Ajouter les écouteurs d'événements pour les boutons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            editStudent(id);
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            deleteStudent(id);
        });
    });
}

// Fonction pour ajouter un élève
function addStudent(student) {
    student.id = getNextId();
    eleves.push(student);
    saveToLocalStorage();
    displayStudents();
    showNotification('Élève ajouté avec succès', 'success');
}

// Fonction pour modifier un élève
function editStudent(id) {
    const student = eleves.find(e => e.id === id);
    if (student) {
        // Remplir le formulaire avec les données de l'élève
        document.getElementById('nom').value = student.nom;
        document.getElementById('prenom').value = student.prenom;
        document.getElementById('age').value = student.age;
        document.getElementById('classe').value = student.classe;
        
        // Changer le mode du formulaire en édition
        editingId = id;
        submitBtn.textContent = 'Modifier';
        formTitle.textContent = 'Modifier un élève';
        cancelBtn.style.display = 'inline-block';
        
        // Faire défiler vers le formulaire
        document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
    }
}

// Fonction pour mettre à jour un élève
function updateStudent(id, updatedStudent) {
    const index = eleves.findIndex(e => e.id === id);
    if (index !== -1) {
        eleves[index] = { ...updatedStudent, id };
        saveToLocalStorage();
        displayStudents();
        showNotification('Élève modifié avec succès', 'success');
    }
}

// Fonction pour supprimer un élève
function deleteStudent(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet élève ?')) {
        eleves = eleves.filter(e => e.id !== id);
        saveToLocalStorage();
        displayStudents();
        showNotification('Élève supprimé avec succès', 'success');
    }
}

// Fonction pour réinitialiser le formulaire
function resetForm() {
    studentForm.reset();
    editingId = null;
    submitBtn.textContent = 'Ajouter';
    formTitle.textContent = 'Ajouter un élève';
    cancelBtn.style.display = 'none';
}

// Événement de soumission du formulaire
studentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(studentForm);
    const student = {
        nom: formData.get('nom'),
        prenom: formData.get('prenom'),
        age: parseInt(formData.get('age')),
        classe: formData.get('classe')
    };
    
    if (editingId) {
        updateStudent(editingId, student);
    } else {
        addStudent(student);
    }
    
    resetForm();
});

// Événement du bouton annuler
cancelBtn.addEventListener('click', resetForm);

// Initialiser l'application
displayStudents();