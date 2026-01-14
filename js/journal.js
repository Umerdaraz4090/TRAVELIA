/**
 * TRAVELIA JOURNAL ENGINE
 * Handles: Creating, Saving, Displaying, and Deleting notes using LocalStorage.
 */

// 1. Initialize data from LocalStorage immediately
let notes = JSON.parse(localStorage.getItem('travelia_journal')) || [];

document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('addNoteBtn');
    
    // Initial display of notes when page loads
    renderNotes();

    // 2. Add Note Event Listener
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            const titleInput = document.getElementById('noteTitle');
            const contentInput = document.getElementById('noteContent');

            const title = titleInput.value.trim();
            const content = contentInput.value.trim();

            if (title && content) {
                const newNote = {
                    id: Date.now(), // Unique ID for targeting during delete
                    title: title,
                    content: content,
                    date: new Date().toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit'
                    })
                };

                // Add to the beginning of the array
                notes.unshift(newNote);
                
                // Save and update UI
                saveToLocalStorage();
                renderNotes();

                // Clear the input fields
                titleInput.value = '';
                contentInput.value = '';
            } else {
                alert("Please fill in both the title and content.");
            }
        });
    }
});

/**
 * 3. Render Function
 * Clears the container and rebuilds the note cards from the notes array.
 */
function renderNotes() {
    const journalContainer = document.getElementById('journalContainer');
    if (!journalContainer) return;

    journalContainer.innerHTML = '';

    notes.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        
        // We wrap the icon in a div to give it a larger clickable area
        noteCard.innerHTML = `
            <span class="note-date">${note.date}</span>
            <div class="delete-icon-wrapper" onclick="deleteNote(${note.id})" title="Delete entry">
                <ion-icon name="trash-outline" class="delete-btn"></ion-icon>
            </div>
            <h3>${note.title}</h3>
            <p>${note.content}</p>
        `;
        
        journalContainer.appendChild(noteCard);
    });
}

/**
 * 4. Delete Function (Global Scope)
 * This must be outside the DOMContentLoaded block to be accessible by onclick.
 */
function deleteNote(id) {
    // Confirm with user before deleting
    if (confirm("Are you sure you want to delete this memory?")) {
        // Create a new array excluding the note with the matching ID
        notes = notes.filter(note => note.id !== id);
        
        // Save the updated list and re-draw the UI
        saveToLocalStorage();
        renderNotes();
    }
}

/**
 * 5. Utility to save current notes array to browser storage
 */
function saveToLocalStorage() {
    localStorage.setItem('travelia_journal', JSON.stringify(notes));
}