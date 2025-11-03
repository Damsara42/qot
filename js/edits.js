// edits.js
document.addEventListener('DOMContentLoaded', function() {
    initializeEditsPage();
});

function initializeEditsPage() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const previewGrid = document.getElementById('preview-grid');
    const editForm = document.getElementById('edit-form');
    const saveEditBtn = document.getElementById('save-edit');
    const exportJsonBtn = document.getElementById('export-json');
    const editsList = document.getElementById('edits-list');

    let currentEdit = null;
    let uploadedFiles = [];

    // Drag and drop functionality
    if (uploadArea) {
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            handleFiles(files);
        });

        uploadArea.addEventListener('click', function() {
            fileInput.click();
        });
    }

    // File input change
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            handleFiles(e.target.files);
        });
    }

    // Save edit
    if (saveEditBtn) {
        saveEditBtn.addEventListener('click', function() {
            saveEdit();
        });
    }

    // Export JSON
    if (exportJsonBtn) {
        exportJsonBtn.addEventListener('click', function() {
            exportEditsToJson();
        });
    }

    // Load existing edits
    loadEdits();

    function handleFiles(files) {
        for (let file of files) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const fileData = {
                        id: generateId(),
                        file: file,
                        dataUrl: e.target.result,
                        name: file.name,
                        size: file.size,
                        type: file.type
                    };
                    uploadedFiles.push(fileData);
                    addPreviewItem(fileData);
                };
                reader.readAsDataURL(file);
            }
        }
    }

    function addPreviewItem(fileData) {
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';
        previewItem.innerHTML = `
            <img src="${fileData.dataUrl}" alt="${fileData.name}">
            <button class="preview-item__remove" data-id="${fileData.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        `;

        previewItem.querySelector('.preview-item__remove').addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            removeFile(id);
            previewItem.remove();
        });

        previewGrid.appendChild(previewItem);
    }

    function removeFile(id) {
        uploadedFiles = uploadedFiles.filter(file => file.id !== id);
    }

    function saveEdit() {
        const title = document.getElementById('edit-title').value;
        const description = document.getElementById('edit-description').value;
        const author = document.getElementById('edit-author').value;
        const tags = document.getElementById('edit-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag);

        if (!title || uploadedFiles.length === 0) {
            alert('Please provide a title and at least one image.');
            return;
        }

        const edit = {
            id: generateId(),
            title,
            description,
            author: author || 'Anonymous',
            tags,
            images: uploadedFiles.map(file => ({
                id: file.id,
                dataUrl: file.dataUrl,
                name: file.name
            })),
            createdAt: new Date().toISOString(),
            status: 'pending'
        };

        saveEditToStorage(edit);
        displayEdit(edit);
        resetForm();

        alert('Edit saved locally! Use "Export JSON" to download all edits.');
    }

    function saveEditToStorage(edit) {
        let edits = JSON.parse(localStorage.getItem('queenOfTearsEdits') || '[]');
        edits.push(edit);
        localStorage.setItem('queenOfTearsEdits', JSON.stringify(edits));
    }

    function loadEdits() {
        const edits = JSON.parse(localStorage.getItem('queenOfTearsEdits') || '[]');
        edits.forEach(edit => displayEdit(edit));
    }

    function displayEdit(edit) {
        const editItem = document.createElement('div');
        editItem.className = 'edit-item';
        editItem.innerHTML = `
            <img src="${edit.images[0].dataUrl}" alt="${edit.title}" class="edit-item__image">
            <div class="edit-item__content">
                <h3 class="edit-item__title">${edit.title}</h3>
                <p class="edit-item__author">By ${edit.author}</p>
                <p class="edit-item__description">${edit.description}</p>
                <div class="edit-item__tags">
                    ${edit.tags.map(tag => `<span class="edit-item__tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;

        editsList.appendChild(editItem);
    }

    function resetForm() {
        document.getElementById('edit-title').value = '';
        document.getElementById('edit-description').value = '';
        document.getElementById('edit-author').value = '';
        document.getElementById('edit-tags').value = '';
        previewGrid.innerHTML = '';
        uploadedFiles = [];
    }

    function exportEditsToJson() {
        const edits = JSON.parse(localStorage.getItem('queenOfTearsEdits') || '[]');
        
        if (edits.length === 0) {
            alert('No edits to export.');
            return;
        }

        const jsonString = JSON.stringify(edits, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'queen-of-tears-edits.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
}