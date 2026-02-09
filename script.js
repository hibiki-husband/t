const noteArea = document.getElementById('note-area');
const statusDisplay = document.getElementById('status');
const STORAGE_KEY = 'simple_notepad_content';

// Load saved content
const savedContent = localStorage.getItem(STORAGE_KEY);
if (savedContent) {
    noteArea.value = savedContent;
}

let timeoutId;

const updateStatus = (text, type = '') => {
    statusDisplay.textContent = text;
    statusDisplay.className = 'status ' + type;
};

// Auto-save function
const saveContent = () => {
    localStorage.setItem(STORAGE_KEY, noteArea.value);
    updateStatus('Saved');
};

noteArea.addEventListener('input', () => {
    updateStatus('Saving...', 'saving');

    // Debounce save
    clearTimeout(timeoutId);
    timeoutId = setTimeout(saveContent, 500);
});

// Save on close/refresh just in case
window.addEventListener('beforeunload', () => {
    localStorage.setItem(STORAGE_KEY, noteArea.value);
});
