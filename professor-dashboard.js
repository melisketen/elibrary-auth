/**
 * ============================================================
 * ATHENA UNIVERSITY E-LIBRARY — FACULTY PORTAL
 * Professor/Editor Document Upload & Management Dashboard
 * professor-dashboard.js
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. HIERARCHICAL DROPDOWN DATA MAP
  // Maps Faculty → Areas → Course Codes
  // ============================================================
  const academicHierarchy = {
    engineering: {
      label: 'Engineering',
      areas: {
        cs: {
          label: 'Computer Science',
          courses: ['CS101 — Intro to Programming', 'CS201 — Data Structures', 'CS301 — Algorithms', 'AI402 — Neural Networks & AI', 'CS450 — Operating Systems', 'CS502 — Distributed Systems']
        },
        electrical: {
          label: 'Electrical Engineering',
          courses: ['EE101 — Circuit Theory', 'EE201 — Signals & Systems', 'EE301 — Electronics', 'EE401 — Digital Signal Processing']
        },
        mechanical: {
          label: 'Mechanical Engineering',
          courses: ['ME101 — Engineering Mechanics', 'ME201 — Thermodynamics', 'ME301 — Fluid Dynamics', 'ME401 — Machine Design']
        }
      }
    },
    medicine: {
      label: 'School of Medicine',
      areas: {
        cardiology: {
          label: 'Cardiology',
          courses: ['MED301 — Cardiovascular Physiology', 'MED401 — Clinical Cardiology', 'MED501 — Interventional Procedures']
        },
        neurology: {
          label: 'Neurology',
          courses: ['MED201 — Neuroscience Foundations', 'MED302 — Brain Disorders', 'MED402 — Clinical Neurology', 'MED503 — Neuroradiology']
        },
        surgery: {
          label: 'General Surgery',
          courses: ['SUR101 — Surgical Anatomy', 'SUR201 — Operative Technique', 'SUR401 — Advanced Surgical Oncology']
        }
      }
    },
    literature: {
      label: 'Literature & Humanities',
      areas: {
        classical: {
          label: 'Classical Literature',
          courses: ['LIT101 — Ancient Greek Literature', 'LIT201 — Latin Texts & Rhetoric', 'LIT301 — Byzantine Studies']
        },
        modern: {
          label: 'Modern Literature',
          courses: ['LIT202 — 20th Century Fiction', 'LIT303 — Postmodern Narratives', 'LIT401 — Comparative World Literature']
        },
        linguistics: {
          label: 'Linguistics',
          courses: ['LNG101 — Foundations of Linguistics', 'LNG201 — Syntax & Semantics', 'LNG401 — Computational Linguistics']
        }
      }
    }
  };

  // ============================================================
  // 2. INITIAL MOCK ARCHIVE DATA
  // Pre-populates the archive table with sample records
  // ============================================================
  const mockArchiveData = [
    {
      id: 'doc-001',
      title: 'Neural Networks & Deep Learning: A Practical Guide',
      description: 'Comprehensive introduction to artificial neural networks, backpropagation, CNN architectures, and real-world applications using TensorFlow.',
      format: 'PDF',
      courseTag: 'AI402',
      uploadDate: 'June 12, 2026',
      status: 'Published'
    },
    {
      id: 'doc-002',
      title: 'Data Structures and Algorithm Complexity',
      description: 'Theoretical treatment of classic data structures: trees, heaps, hash maps, and Big-O complexity analysis for advanced CS students.',
      format: 'EPUB',
      courseTag: 'CS201',
      uploadDate: 'May 30, 2026',
      status: 'Published'
    },
    {
      id: 'doc-003',
      title: 'Clinical Cardiology — Case Studies and Diagnosis',
      description: 'A clinical-first approach to cardiac disorders including arrhythmias, heart failure protocols, and evidence-based treatment frameworks.',
      format: 'DOCX',
      courseTag: 'MED401',
      uploadDate: 'May 15, 2026',
      status: 'Draft'
    }
  ];

  // ============================================================
  // 3. DOM ELEMENT REFERENCES
  // ============================================================
  // Upload zone elements
  const dropZone        = document.getElementById('drop-zone');
  const fileInput       = document.getElementById('file-input');
  const fileStatusCard  = document.getElementById('file-status-card');
  const fileNameDisplay = document.getElementById('file-name-display');
  const fileSizeDisplay = document.getElementById('file-size-display');
  const fileFormatIcon  = document.getElementById('file-format-icon');
  const removeFileBtn   = document.getElementById('remove-file-btn');
  const progressBar     = document.getElementById('progress-bar-fill');
  const progressPercent = document.getElementById('progress-percent');
  const progressStatus  = document.getElementById('progress-status');
  const successBadge    = document.getElementById('upload-success-badge');

  // Form elements
  const indexingForm    = document.getElementById('indexing-form');
  const docTitleInput   = document.getElementById('doc-title');
  const docDescInput    = document.getElementById('doc-description');
  const selectFaculty   = document.getElementById('select-faculty');
  const selectArea      = document.getElementById('select-area');
  const selectCourse    = document.getElementById('select-course');
  const submitIndexBtn  = document.getElementById('submit-index-btn');

  // Archive table
  const archiveTableBody   = document.getElementById('archive-table-body');
  const archiveCountLabel  = document.getElementById('archive-count-label');

  // KPI counters
  const kpiUploads  = document.getElementById('kpi-uploads');
  const kpiNotes    = document.getElementById('kpi-notes');

  // Edit modal elements
  const editModalOverlay  = document.getElementById('edit-modal-overlay');
  const editModalClose    = document.getElementById('edit-modal-close');
  const editModalCancel   = document.getElementById('edit-modal-cancel');
  const editModalSave     = document.getElementById('edit-modal-save');
  const editDocTitle      = document.getElementById('edit-doc-title');
  const editCourseTag     = document.getElementById('edit-course-tag');

  // Toast wrapper
  const toastWrapper = document.getElementById('toast-wrapper');

  // ============================================================
  // 4. INTERNAL STATE
  // ============================================================
  let activeFile = null;         // Holds current File object
  let isUploadComplete = false;  // Flag for valid indexed upload
  let uploadProgress = 0;        // Current progress value (0-100)
  let progressInterval = null;   // setInterval reference
  let editTargetRowId = null;    // Row ID currently being edited
  let totalUploads = 14;         // KPI counter state
  let totalNotes = 432;          // KPI counter state

  const ALLOWED_EXTENSIONS = ['pdf', 'epub', 'docx'];

  // ============================================================
  // 5. UTILITY HELPERS
  // ============================================================

  /** Format file size in bytes to human-readable KB / MB */
  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  /** Extract file extension from a filename string */
  function getExtension(filename) {
    return filename.split('.').pop().toLowerCase();
  }

  /** Remove extension from a filename and format as clean title */
  function fileNameToTitle(filename) {
    const withoutExt = filename.replace(/\.[^/.]+$/, '');
    // Replace underscores and dashes with spaces and title-case
    return withoutExt.replace(/[_-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }

  /** Get the emoji icon for a given format */
  function getFormatIcon(ext) {
    const icons = { pdf: '📕', epub: '📗', docx: '📘' };
    return icons[ext] || '📄';
  }

  /** Get Tailwind classes for format badge by extension */
  function getFormatBadgeClass(format) {
    const f = format.toUpperCase();
    if (f === 'PDF')  return 'bg-red-100 text-red-700 border border-red-200';
    if (f === 'EPUB') return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
    if (f === 'DOCX') return 'bg-blue-100 text-blue-700 border border-blue-200';
    return 'bg-slate-100 text-slate-600';
  }

  /** Get Tailwind classes for status badge */
  function getStatusBadgeClass(status) {
    return status === 'Published'
      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
      : 'bg-slate-100 text-slate-500 border border-slate-200';
  }

  /** Format today's date as "Month DD, YYYY" */
  function getTodayFormatted() {
    return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }

  // ============================================================
  // 6. TOAST NOTIFICATION SYSTEM
  // Types: 'success' | 'error' | 'info'
  // ============================================================
  function showToast(message, type = 'success', duration = 4000) {
    const colors = {
      success: 'bg-white border-l-4 border-emerald-500 text-emerald-800',
      error:   'bg-white border-l-4 border-red-500 text-red-800',
      info:    'bg-white border-l-4 border-brandIndigo text-indigo-800',
    };
    const icons = {
      success: '✅',
      error:   '❌',
      info:    'ℹ️',
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-custom-lg border border-slate-200 text-xs font-semibold max-w-[340px] toast-animate ${colors[type]}`;
    toast.innerHTML = `<span class="text-base flex-shrink-0">${icons[type]}</span><span>${message}</span>`;
    toastWrapper.appendChild(toast);

    // Auto-remove after duration
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(0.5rem)';
      toast.style.transition = 'opacity 0.3s, transform 0.3s';
      setTimeout(() => toast.remove(), 350);
    }, duration);
  }

  // ============================================================
  // 7. DRAG-AND-DROP & FILE INPUT HANDLERS
  // ============================================================

  /** Prevent default browser file opening behavior */
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => {
    dropZone.addEventListener(evt, e => { e.preventDefault(); e.stopPropagation(); });
    document.body.addEventListener(evt, e => { e.preventDefault(); e.stopPropagation(); });
  });

  // Visual hover state when dragging over the zone
  dropZone.addEventListener('dragenter', () => dropZone.classList.add('drag-over'));
  dropZone.addEventListener('dragover',  () => dropZone.classList.add('drag-over'));
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));

  // File drop handler
  dropZone.addEventListener('drop', (e) => {
    dropZone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  });

  // Click to open file browser
  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    if (e.target.files[0]) processFile(e.target.files[0]);
  });

  /** Core file validation and upload simulation trigger */
  function processFile(file) {
    const ext = getExtension(file.name);

    // Validate extension
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      showToast(`Invalid file type: ".${ext}". Only PDF, EPUB, and DOCX are supported.`, 'error');
      resetUploadZone();
      return;
    }

    // Valid file — store reference and begin simulation
    activeFile = file;
    isUploadComplete = false;

    // Populate file status card
    fileNameDisplay.textContent = file.name;
    fileSizeDisplay.textContent = `Size: ${formatFileSize(file.size)}`;
    fileFormatIcon.textContent = getFormatIcon(ext);

    // Smart pre-fill: Auto-populate title field from filename
    const smartTitle = fileNameToTitle(file.name);
    if (!docTitleInput.value) {
      docTitleInput.value = smartTitle;
    }

    // Show file status card, hide drop zone
    dropZone.classList.add('hidden');
    fileStatusCard.classList.remove('hidden');
    successBadge.classList.add('hidden');

    // Reset & start progress bar
    startProgressSimulation();
    checkSubmitEligibility();
  }

  /** Animate simulated upload progress from 0% to 100% over ~2 seconds */
  function startProgressSimulation() {
    uploadProgress = 0;
    progressBar.style.width = '0%';
    progressPercent.textContent = '0%';
    progressStatus.textContent = 'Uploading...';
    progressBar.classList.remove('bg-emerald-500');
    progressBar.classList.add('bg-brandIndigo');

    clearInterval(progressInterval);

    progressInterval = setInterval(() => {
      uploadProgress += Math.random() * 8 + 4; // Randomized increments for realism
      if (uploadProgress >= 100) {
        uploadProgress = 100;
        clearInterval(progressInterval);
        onUploadComplete();
      }
      progressBar.style.width = `${uploadProgress.toFixed(0)}%`;
      progressPercent.textContent = `${uploadProgress.toFixed(0)}%`;
    }, 80);
  }

  /** Called when progress hits 100% */
  function onUploadComplete() {
    isUploadComplete = true;
    progressStatus.textContent = 'Complete!';
    progressPercent.textContent = '100%';
    progressBar.classList.remove('bg-brandIndigo');
    progressBar.classList.add('bg-emerald-500');
    successBadge.classList.remove('hidden');
    showToast(`"${activeFile.name}" has been verified and is ready to index.`, 'success', 3000);
    checkSubmitEligibility();
  }

  /** Remove active file and reset upload zone to default state */
  removeFileBtn.addEventListener('click', () => {
    resetUploadZone();
    showToast('File removed. You can upload a new document.', 'info', 2500);
  });

  function resetUploadZone() {
    clearInterval(progressInterval);
    activeFile = null;
    isUploadComplete = false;
    fileInput.value = '';

    // Reset progress bar visuals
    uploadProgress = 0;
    progressBar.style.width = '0%';
    progressPercent.textContent = '0%';
    progressStatus.textContent = 'Uploading...';
    successBadge.classList.add('hidden');
    progressBar.classList.remove('bg-emerald-500');
    progressBar.classList.add('bg-brandIndigo');

    // Show drop zone, hide status card
    fileStatusCard.classList.add('hidden');
    dropZone.classList.remove('hidden');

    checkSubmitEligibility();
  }

  // ============================================================
  // 8. DEPENDENT DROPDOWN LOGIC (Hierarchical Cascade)
  // ============================================================

  /** Populate a <select> element from an options array and enable it */
  function populateSelect(selectEl, optionsArray, placeholder) {
    selectEl.innerHTML = `<option value="" disabled selected>${placeholder}</option>`;
    optionsArray.forEach(opt => {
      const option = document.createElement('option');
      option.value = opt.value;
      option.textContent = opt.label;
      selectEl.appendChild(option);
    });
    selectEl.disabled = false;
  }

  /** Reset a <select> to its disabled placeholder state */
  function resetSelect(selectEl, placeholder) {
    selectEl.innerHTML = `<option value="" disabled selected>${placeholder}</option>`;
    selectEl.disabled = true;
    selectEl.value = '';
  }

  // Faculty → Area cascade
  selectFaculty.addEventListener('change', () => {
    const facultyKey = selectFaculty.value;
    resetSelect(selectArea, 'Select Area');
    resetSelect(selectCourse, 'Select Course');

    if (facultyKey && academicHierarchy[facultyKey]) {
      const areas = academicHierarchy[facultyKey].areas;
      const areaOptions = Object.entries(areas).map(([key, val]) => ({ value: key, label: val.label }));
      populateSelect(selectArea, areaOptions, 'Select Area');
    }
    checkSubmitEligibility();
  });

  // Area → Course cascade
  selectArea.addEventListener('change', () => {
    const facultyKey = selectFaculty.value;
    const areaKey = selectArea.value;
    resetSelect(selectCourse, 'Select Course');

    if (facultyKey && areaKey && academicHierarchy[facultyKey]?.areas[areaKey]) {
      const courses = academicHierarchy[facultyKey].areas[areaKey].courses;
      const courseOptions = courses.map(c => ({ value: c.split(' — ')[0], label: c }));
      populateSelect(selectCourse, courseOptions, 'Select Course');
    }
    checkSubmitEligibility();
  });

  selectCourse.addEventListener('change', checkSubmitEligibility);

  // ============================================================
  // 9. RADIO BUTTON STYLING (Publish / Draft toggle)
  // ============================================================

  function bindRadioStyling(name) {
    const radioInputs = document.querySelectorAll(`input[name="${name}"]`);
    radioInputs.forEach(input => {
      input.addEventListener('change', () => {
        radioInputs.forEach(r => {
          const label = r.nextElementSibling;
          if (r.checked) {
            label.classList.add('bg-white', 'shadow-sm', 'text-brandNavy');
            label.classList.remove('text-slate-600');
          } else {
            label.classList.remove('bg-white', 'shadow-sm', 'text-brandNavy');
            label.classList.add('text-slate-600');
          }
        });
      });
    });

    // Set initial state
    const defaultChecked = document.querySelector(`input[name="${name}"]:checked`);
    if (defaultChecked) defaultChecked.dispatchEvent(new Event('change'));
  }

  bindRadioStyling('publish-status');
  bindRadioStyling('edit-status');

  // ============================================================
  // 10. SUBMIT BUTTON ELIGIBILITY CHECK
  // Button stays disabled until: file ready + all fields filled
  // ============================================================
  function checkSubmitEligibility() {
    const hasFile     = isUploadComplete;
    const hasTitle    = docTitleInput.value.trim().length > 2;
    const hasDesc     = docDescInput.value.trim().length > 10;
    const hasFaculty  = selectFaculty.value !== '';
    const hasArea     = selectArea.value !== '';
    const hasCourse   = selectCourse.value !== '';

    const eligible = hasFile && hasTitle && hasDesc && hasFaculty && hasArea && hasCourse;
    submitIndexBtn.disabled = !eligible;
  }

  // Bind realtime eligibility checks to form fields
  docTitleInput.addEventListener('input', checkSubmitEligibility);
  docDescInput.addEventListener('input', checkSubmitEligibility);

  // ============================================================
  // 11. FORM SUBMISSION HANDLER
  // ============================================================
  indexingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!isUploadComplete) return;

    // Read form values
    const title       = docTitleInput.value.trim();
    const description = docDescInput.value.trim();
    const courseTag   = selectCourse.value;
    const format      = getExtension(activeFile.name).toUpperCase();
    const status      = document.querySelector('input[name="publish-status"]:checked')?.value === 'published'
                          ? 'Published' : 'Draft';

    // Build a new archive record
    const newDoc = {
      id: `doc-${Date.now()}`,
      title,
      description,
      format,
      courseTag,
      uploadDate: getTodayFormatted(),
      status
    };

    // Append new row to archive table
    appendArchiveRow(newDoc);

    // Update KPI counters
    totalUploads++;
    kpiUploads.textContent = `${totalUploads} Files`;
    updateArchiveCountLabel();

    // Show success toast
    showToast(`📚 "${title}" has been successfully indexed and added to your archive!`, 'success', 5000);

    // Smooth form reset
    resetUploadZone();
    docTitleInput.value = '';
    docDescInput.value = '';
    resetSelect(selectArea, 'Select Area');
    resetSelect(selectCourse, 'Select Course');
    selectFaculty.value = '';
    submitIndexBtn.disabled = true;

    // Reset publish status radio to Published
    const pubRadio = document.querySelector('input[name="publish-status"][value="published"]');
    if (pubRadio) { pubRadio.checked = true; pubRadio.dispatchEvent(new Event('change')); }
  });

  // ============================================================
  // 12. ARCHIVE TABLE — ROW RENDERER
  // ============================================================

  /** Build and append a <tr> for a document record */
  function appendArchiveRow(doc, prepend = false) {
    const tr = document.createElement('tr');
    tr.dataset.id = doc.id;
    tr.className = 'hover:bg-slate-50/70 transition-colors group';

    const formatBadge  = getFormatBadgeClass(doc.format);
    const statusBadge  = getStatusBadgeClass(doc.status);
    const truncatedDesc = doc.description.length > 90
      ? doc.description.slice(0, 90) + '…'
      : doc.description;

    tr.innerHTML = `
      <td class="py-4 px-6">
        <span class="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${formatBadge}">
          ${doc.format}
        </span>
      </td>
      <td class="py-4 px-6">
        <p class="font-semibold text-brandNavy leading-tight mb-0.5 max-w-[280px] truncate" title="${doc.title}">${doc.title}</p>
        <p class="text-[11px] text-brandSlate leading-relaxed max-w-[280px]">${truncatedDesc}</p>
      </td>
      <td class="py-4 px-6">
        <span class="inline-block text-[10px] font-mono font-bold bg-brandIndigo/10 text-brandIndigo border border-indigo-200 px-2.5 py-0.5 rounded-full">
          ${doc.courseTag}
        </span>
      </td>
      <td class="py-4 px-6 text-[11px] text-brandSlate font-mono whitespace-nowrap">${doc.uploadDate}</td>
      <td class="py-4 px-6">
        <span class="status-badge inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full ${statusBadge}">
          ${doc.status}
        </span>
      </td>
      <td class="py-4 px-6 text-right">
        <div class="flex items-center justify-end gap-2">
          <button class="edit-tags-btn text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-brandSlate-border text-brandSlate hover:border-brandIndigo hover:text-brandIndigo hover:bg-indigo-50 transition-all" data-id="${doc.id}">
            Edit Tags
          </button>
          <button class="delete-row-btn text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-red-100 text-red-400 hover:border-red-400 hover:text-red-600 hover:bg-red-50 transition-all" data-id="${doc.id}">
            Delete
          </button>
        </div>
      </td>
    `;

    // Bind action buttons
    tr.querySelector('.delete-row-btn').addEventListener('click', () => deleteRow(doc.id, doc.title));
    tr.querySelector('.edit-tags-btn').addEventListener('click', () => openEditModal(doc.id));

    if (prepend && archiveTableBody.firstChild) {
      archiveTableBody.insertBefore(tr, archiveTableBody.firstChild);
    } else {
      archiveTableBody.appendChild(tr);
    }

    // Flash-in animation for new rows
    tr.style.opacity = '0';
    tr.style.transform = 'translateY(-4px)';
    requestAnimationFrame(() => {
      tr.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      tr.style.opacity = '1';
      tr.style.transform = 'translateY(0)';
    });
  }

  /** Update the archive count label */
  function updateArchiveCountLabel() {
    const rowCount = archiveTableBody.querySelectorAll('tr').length;
    archiveCountLabel.textContent = `Inventory: ${rowCount} File${rowCount !== 1 ? 's' : ''}`;
  }

  /** Confirm and remove an archive row */
  function deleteRow(docId, docTitle) {
    const confirmed = confirm(`⚠️ Delete "${docTitle}" from your archive?\n\nThis action cannot be undone.`);
    if (!confirmed) return;

    const row = archiveTableBody.querySelector(`tr[data-id="${docId}"]`);
    if (row) {
      row.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      row.style.opacity = '0';
      row.style.transform = 'translateX(12px)';
      setTimeout(() => {
        row.remove();
        updateArchiveCountLabel();
        totalUploads = Math.max(0, totalUploads - 1);
        kpiUploads.textContent = `${totalUploads} Files`;
        showToast(`"${docTitle}" has been removed from your archive.`, 'info', 3000);
      }, 280);
    }
  }

  // ============================================================
  // 13. EDIT TAGS MODAL LOGIC
  // ============================================================

  function openEditModal(docId) {
    const row = archiveTableBody.querySelector(`tr[data-id="${docId}"]`);
    if (!row) return;

    editTargetRowId = docId;

    // Pre-fill modal from row data
    const titleEl = row.querySelector('p.font-semibold');
    const tagEl   = row.querySelector('.inline-block.font-mono.text-brandIndigo');
    const statusEl = row.querySelector('.status-badge');

    editDocTitle.value  = titleEl ? titleEl.textContent.trim() : '';
    editCourseTag.value = tagEl ? tagEl.textContent.trim() : '';

    // Set correct status radio
    const currentStatus = statusEl ? statusEl.textContent.trim() : 'Published';
    const radioToCheck = document.querySelector(`input[name="edit-status"][value="${currentStatus}"]`);
    if (radioToCheck) { radioToCheck.checked = true; radioToCheck.dispatchEvent(new Event('change')); }

    editModalOverlay.classList.remove('hidden');
  }

  function closeEditModal() {
    editModalOverlay.classList.add('hidden');
    editTargetRowId = null;
  }

  editModalClose.addEventListener('click', closeEditModal);
  editModalCancel.addEventListener('click', closeEditModal);
  editModalOverlay.addEventListener('click', (e) => { if (e.target === editModalOverlay) closeEditModal(); });

  editModalSave.addEventListener('click', () => {
    if (!editTargetRowId) return;

    const row = archiveTableBody.querySelector(`tr[data-id="${editTargetRowId}"]`);
    if (!row) return;

    const newTitle  = editDocTitle.value.trim();
    const newTag    = editCourseTag.value.trim().toUpperCase();
    const newStatus = document.querySelector('input[name="edit-status"]:checked')?.value || 'Draft';

    if (!newTitle || !newTag) {
      showToast('Please fill in both Title and Course Tag before saving.', 'error', 3000);
      return;
    }

    // Update title cell
    const titleEl = row.querySelector('p.font-semibold');
    if (titleEl) { titleEl.textContent = newTitle; titleEl.title = newTitle; }

    // Update course tag cell
    const tagEl = row.querySelector('.inline-block.font-mono.text-brandIndigo');
    if (tagEl) tagEl.textContent = newTag;

    // Update status badge
    const statusEl = row.querySelector('.status-badge');
    if (statusEl) {
      statusEl.textContent = newStatus;
      statusEl.className = `status-badge inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full ${getStatusBadgeClass(newStatus)}`;
    }

    showToast(`Tags for "${newTitle}" have been updated successfully.`, 'success', 3000);
    closeEditModal();
  });

  // ============================================================
  // 14. INITIALIZATION — Populate archive with mock data
  // ============================================================
  mockArchiveData.forEach(doc => appendArchiveRow(doc));
  updateArchiveCountLabel();

}); // end DOMContentLoaded
