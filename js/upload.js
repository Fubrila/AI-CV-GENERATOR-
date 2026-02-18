// Upload Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize everything
    initUploadPage();
});

function initUploadPage() {
    console.log('Upload page initialized');
    
    // Setup file uploads
    setupFileUploads();
    
    // Setup skills input
    setupSkillsInput();
    
    // Setup CV generation
    setupCVGeneration();
    
    // Setup template selection
    setupTemplateSelection();
    
    // Setup real-time preview updates
    setupRealTimePreview();
}

// File Upload Functionality
function setupFileUploads() {
    // Setup each upload area
    setupUploadArea('transcript', 'transcriptUpload', 'transcriptFile', 'transcriptPreview');
    setupUploadArea('degree', 'degreeUpload', 'degreeFile', 'degreePreview');
    setupUploadArea('internship', 'internshipUpload', 'internshipFile', 'internshipPreview');
}

function setupUploadArea(type, uploadAreaId, fileInputId, previewId) {
    const uploadArea = document.getElementById(uploadAreaId);
    const fileInput = document.getElementById(fileInputId);
    const previewArea = document.getElementById(previewId);
    
    if (!uploadArea || !fileInput) return;
    
    // Click on upload area
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Click on browse button
    const browseBtn = uploadArea.querySelector('.browse-btn');
    if (browseBtn) {
        browseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            fileInput.click();
        });
    }
    
    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0], type, previewArea);
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#8b5cf6';
        uploadArea.style.background = 'rgba(139, 92, 246, 0.1)';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        uploadArea.style.background = 'rgba(139, 92, 246, 0.05)';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        uploadArea.style.background = 'rgba(139, 92, 246, 0.05)';
        
        if (e.dataTransfer.files.length > 0) {
            handleFileSelect(e.dataTransfer.files[0], type, previewArea);
        }
    });
}

function handleFileSelect(file, type, previewArea) {
    // Validate file
    if (!validateFile(file)) {
        alert('Please upload PDF, JPG, or PNG files only (max 10MB)');
        return;
    }
    
    // Store file reference
    window[`${type}File`] = file;
    
    // Display file preview
    displayFilePreview(file, type, previewArea);
    
    // Update CV preview
    updateCVPreview();
    
    // Show success message
    showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully!`, 'success');
}

function validateFile(file) {
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    if (!validTypes.includes(file.type)) {
        return false;
    }
    
    if (file.size > maxSize) {
        return false;
    }
    
    return true;
}

function displayFilePreview(file, type, previewArea) {
    const fileSize = formatFileSize(file.size);
    const fileName = file.name.length > 30 ? file.name.substring(0, 30) + '...' : file.name;
    
    previewArea.innerHTML = `
        <div class="file-item">
            <div class="file-info">
                <i class="fas fa-file-pdf"></i>
                <div class="file-details">
                    <h4>${fileName}</h4>
                    <p>${fileSize}</p>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFile('${type}')">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    previewArea.classList.add('has-file');
}

function removeFile(type) {
    const previewArea = document.getElementById(`${type}Preview`);
    window[`${type}File`] = null;
    
    if (previewArea) {
        previewArea.innerHTML = '';
        previewArea.classList.remove('has-file');
    }
    
    // Update CV preview
    updateCVPreview();
    
    showNotification('File removed', 'info');
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Skills Input Functionality
function setupSkillsInput() {
    const skillsInput = document.getElementById('skillsInput');
    const skillsTags = document.getElementById('skillsTags');
    let skills = [];
    
    skillsInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const skill = this.value.trim();
            if (skill && !skills.includes(skill)) {
                skills.push(skill);
                updateSkillsTags();
                this.value = '';
                updateCVPreview();
            }
        }
    });
    
    function updateSkillsTags() {
        skillsTags.innerHTML = skills.map(skill => `
            <div class="skill-tag">
                ${skill}
                <i class="fas fa-times" onclick="removeSkill('${skill}')"></i>
            </div>
        `).join('');
    }
    
    // Store skills globally
    window.skillsList = skills;
    window.updateSkillsTags = updateSkillsTags;
}

function removeSkill(skill) {
    const skills = window.skillsList;
    const index = skills.indexOf(skill);
    if (index > -1) {
        skills.splice(index, 1);
        window.updateSkillsTags();
        updateCVPreview();
    }
}

// CV Generation Functionality
function setupCVGeneration() {
    const generateBtn = document.getElementById('generateBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    
    if (generateBtn) {
        generateBtn.addEventListener('click', generateCV);
    }
    
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshCV);
    }
}