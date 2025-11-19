// DOM Elements
const uploadOptions = document.querySelector('.upload-options');
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const cameraInput = document.getElementById('cameraInput');
const cameraBtn = document.getElementById('cameraBtn');
const uploadBtn = document.getElementById('uploadBtn');
const backBtn = document.getElementById('backBtn');
const previewSection = document.getElementById('previewSection');
const imagePreview = document.getElementById('imagePreview');
const changeBtn = document.getElementById('changeBtn');
const submitBtn = document.getElementById('submitBtn');
const statusMessage = document.getElementById('statusMessage');
const storedImagesContainer = document.getElementById('storedImages');

// Constants
const WEBHOOK_URL = 'https://n8n.goreview.fr/webhook-test/glatt-lost-items';
const STORAGE_KEY = 'glatt_lost_items';
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// Current selected file
let currentFile = null;

// Initialize the app
init();

function init() {
    setupEventListeners();
    loadStoredImages();
}

function setupEventListeners() {
    // Camera button
    cameraBtn.addEventListener('click', () => {
        cameraInput.click();
    });

    // Upload button
    uploadBtn.addEventListener('click', () => {
        showUploadArea();
    });

    // Back button
    backBtn.addEventListener('click', () => {
        showOptions();
    });

    // Click to upload in upload area
    uploadArea.addEventListener('click', (e) => {
        if (e.target !== backBtn) {
            fileInput.click();
        }
    });

    // File input change
    fileInput.addEventListener('change', handleFileSelect);

    // Camera input change
    cameraInput.addEventListener('change', handleFileSelect);

    // Drag and drop events
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);

    // Button events
    changeBtn.addEventListener('click', () => {
        resetUpload();
    });

    submitBtn.addEventListener('click', handleSubmit);

    // Prevent default drag behavior on document
    document.addEventListener('dragover', (e) => e.preventDefault());
    document.addEventListener('drop', (e) => e.preventDefault());
}

function showOptions() {
    uploadOptions.style.display = 'flex';
    uploadArea.style.display = 'none';
    previewSection.style.display = 'none';
    hideStatus();
}

function showUploadArea() {
    uploadOptions.style.display = 'none';
    uploadArea.style.display = 'block';
    previewSection.style.display = 'none';
}

function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handleFileSelect(e) {
    const files = e.target.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handleFile(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showStatus('Please select a valid image file (PNG, JPG, JPEG)', 'error');
        return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
        showStatus('File size must be less than 10MB', 'error');
        return;
    }

    currentFile = file;
    previewImage(file);
}

function previewImage(file) {
    const reader = new FileReader();
    
    reader.onload = (e) => {
        imagePreview.src = e.target.result;
        uploadOptions.style.display = 'none';
        uploadArea.style.display = 'none';
        previewSection.style.display = 'block';
        hideStatus();
    };
    
    reader.onerror = () => {
        showStatus('Error reading file. Please try again.', 'error');
    };
    
    reader.readAsDataURL(file);
}

function resetUpload() {
    currentFile = null;
    fileInput.value = '';
    cameraInput.value = '';
    imagePreview.src = '';
    uploadOptions.style.display = 'flex';
    uploadArea.style.display = 'none';
    previewSection.style.display = 'none';
    hideStatus();
}

async function handleSubmit() {
    if (!currentFile) {
        showStatus('No file selected', 'error');
        return;
    }

    showStatus('Uploading image...', 'loading');
    submitBtn.disabled = true;

    try {
        // Prepare form data for webhook
        const formData = new FormData();
        formData.append('image', currentFile);
        formData.append('timestamp', new Date().toISOString());
        formData.append('location', 'GLATT Mall Zurich');

        // Send to webhook
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`Webhook responded with status: ${response.status}`);
        }

        // Store in localStorage
        await storeImageLocally(currentFile);

        // Success
        showStatus('✓ Item successfully uploaded!', 'success');
        
        // Reset after 2 seconds
        setTimeout(() => {
            resetUpload();
            loadStoredImages();
        }, 2000);

    } catch (error) {
        console.error('Upload error:', error);
        showStatus('Failed to upload image. Please try again.', 'error');
    } finally {
        submitBtn.disabled = false;
    }
}

async function storeImageLocally(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const imageData = {
                    id: Date.now(),
                    data: e.target.result,
                    name: file.name,
                    timestamp: new Date().toISOString(),
                    size: file.size
                };

                // Get existing items
                const items = getStoredItems();
                
                // Add new item
                items.unshift(imageData);
                
                // Keep only last 20 items to prevent localStorage overflow
                const limitedItems = items.slice(0, 20);
                
                // Save to localStorage
                localStorage.setItem(STORAGE_KEY, JSON.stringify(limitedItems));
                
                resolve();
            } catch (error) {
                reject(error);
            }
        };
        
        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };
        
        reader.readAsDataURL(file);
    });
}

function getStoredItems() {
    try {
        const items = localStorage.getItem(STORAGE_KEY);
        return items ? JSON.parse(items) : [];
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return [];
    }
}

function loadStoredImages() {
    const items = getStoredItems();
    
    if (items.length === 0) {
        storedImagesContainer.innerHTML = '<p class="no-items">No items uploaded yet</p>';
        return;
    }

    storedImagesContainer.innerHTML = items.map(item => {
        const date = new Date(item.timestamp);
        const formattedDate = date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="stored-item">
                <img src="${item.data}" alt="${item.name}">
                <div class="stored-item-info">
                    ${formattedDate}
                </div>
            </div>
        `;
    }).join('');
}

function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';
}

function hideStatus() {
    statusMessage.style.display = 'none';
}

