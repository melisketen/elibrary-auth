document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. MOCK DATABASE OF BOOKS ---
  const bookDatabase = [
    {
      book_id: "book-101",
      title: "Introduction to Artificial Intelligence & Neural Networks",
      editor_name: "Prof. Dr. Sarah Jenkins",
      department: "Engineering",
      area: "Computer Science",
      course_code: "CS101",
      progress: 75,
      gradient: "linear-gradient(135deg, #4f46e5 0%, #8b5cf6 100%)", // Indigo -> Purple
      icon: "🧠"
    },
    {
      book_id: "book-202",
      title: "Principles of Modern Immunology & Immune Response",
      editor_name: "Prof. Dr. Robert Chen",
      department: "Medicine",
      area: "Immunology",
      course_code: "MED302",
      progress: 40,
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)", // Sky -> Blue
      icon: "🩺"
    },
    {
      book_id: "book-303",
      title: "Constitutional Law & Civil Liberties: A Global Case Study",
      editor_name: "Prof. Dr. Elena Rostova",
      department: "Law",
      area: "Public Law",
      course_code: "LAW204",
      progress: 15,
      gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", // Amber -> Orange
      icon: "⚖️"
    },
    {
      book_id: "book-404",
      title: "Digital Art & Aesthetics in the 21st Century",
      editor_name: "Prof. Dr. Marcus Vance",
      department: "Arts",
      area: "Design",
      course_code: "ART110",
      progress: 90,
      gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)", // Pink -> Purple
      icon: "🎨"
    },
    {
      book_id: "book-505",
      title: "Quantum Mechanics & Computational Physics Foundations",
      editor_name: "Prof. Dr. Alan Thorne",
      department: "Science",
      area: "Physics",
      course_code: "PHYS401",
      progress: 0,
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)", // Emerald -> Green
      icon: "⚛️"
    },
    {
      book_id: "book-606",
      title: "Advanced Data Structures & Algorithms",
      editor_name: "Prof. Dr. Sarah Jenkins",
      department: "Engineering",
      area: "Algorithms",
      course_code: "CS201",
      progress: 0,
      gradient: "linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)", // Red -> Dark Red
      icon: "💻"
    },
    {
      book_id: "book-707",
      title: "Pharmacokinetics & Drug Design Dynamics",
      editor_name: "Prof. Dr. Robert Chen",
      department: "Medicine",
      area: "Pharmacy",
      course_code: "MED504",
      progress: 60,
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", // Cyan -> Teal
      icon: "💊"
    },
    {
      book_id: "book-808",
      title: "International Trade Law and Commercial Arbitration",
      editor_name: "Prof. Dr. Elena Rostova",
      department: "Law",
      area: "Commercial Law",
      course_code: "LAW308",
      progress: 0,
      gradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)", // Orange -> Dark Orange
      icon: "🌍"
    }
  ];

  // --- DOM ELEMENT REFERENCES ---
  const profileDropdownBtn = document.getElementById('profile-dropdown-btn');
  const profileDropdown = document.getElementById('profile-dropdown');
  const searchInput = document.getElementById('search-input');
  const searchClearBtn = document.getElementById('search-clear');
  const searchDropdownResults = document.getElementById('search-dropdown-results');
  const filtersContainer = document.getElementById('filters-container');
  const recentReadingContainer = document.getElementById('recent-reading-container');
  const featuredBooksContainer = document.getElementById('featured-books-container');
  const booksCountSpan = document.getElementById('books-count');
  
  // Modal Elements
  const bookModal = document.getElementById('book-modal');
  const modalCloseBtn = document.getElementById('modal-close');

  let currentCategory = 'All';

  // --- 2. HEADER PROFILE MENU ---
  profileDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle('hidden');
  });

  // Hide dropdown if clicked outside
  document.addEventListener('click', (e) => {
    if (!profileDropdown.classList.contains('hidden') && !profileDropdown.contains(e.target) && e.target !== profileDropdownBtn) {
      profileDropdown.classList.add('hidden');
    }
  });

  // --- 3. LIVE SEARCH LOGIC ---
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    // Toggle clear search button
    if (query.length > 0) {
      searchClearBtn.classList.remove('hidden');
    } else {
      searchClearBtn.classList.add('hidden');
      searchDropdownResults.classList.add('hidden');
      return;
    }

    // Filter books based on search criteria
    const filteredResults = bookDatabase.filter(book => {
      return book.title.toLowerCase().includes(query) ||
             book.editor_name.toLowerCase().includes(query) ||
             book.department.toLowerCase().includes(query) ||
             book.area.toLowerCase().includes(query) ||
             book.course_code.toLowerCase().includes(query);
    });

    // Render results in dropdown list
    renderSearchDropdown(filteredResults, query);
  });

  const renderSearchDropdown = (results, query) => {
    searchDropdownResults.innerHTML = '';
    
    if (results.length === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'search-no-results';
      emptyDiv.innerHTML = `No resources found matching "<strong>${escapeHTML(query)}</strong>"`;
      searchDropdownResults.appendChild(emptyDiv);
    } else {
      results.forEach(book => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `
          <span class="result-title">${escapeHTML(book.title)}</span>
          <div class="result-meta">
            <span>Editor: ${escapeHTML(book.editor_name)}</span>
            <span>[${escapeHTML(book.course_code)}]</span>
          </div>
        `;
        
        item.addEventListener('click', () => {
          // Fill input
          searchInput.value = book.title;
          searchDropdownResults.classList.add('hidden');
          console.log(`🔍 [Search Select] Selected book: ${book.book_id}`);
          
          // Focus details on page or filter by it
          filterAndRenderBooks(book.department);
          // Highlight active filter pill
          updateActiveFilterPill(book.department);

          // Scroll to the book details card smoothly
          setTimeout(() => {
            const cardElement = document.querySelector(`.details-btn[data-id="${book.book_id}"]`)?.closest('.book-card');
            if (cardElement) {
              cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
              
              // Visual highlight effect
              cardElement.style.outline = '3px solid var(--accent-indigo)';
              cardElement.style.outlineOffset = '2.5px';
              setTimeout(() => {
                cardElement.style.transition = 'outline var(--transition-normal), outline-offset var(--transition-normal)';
                cardElement.style.outline = '3px solid transparent';
                cardElement.style.outlineOffset = '0px';
              }, 2000);
            }
          }, 300);
        });
        
        searchDropdownResults.appendChild(item);
      });
    }
    
    searchDropdownResults.classList.remove('hidden');
  };

  // Clear Search Input
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchClearBtn.classList.add('hidden');
    searchDropdownResults.classList.add('hidden');
    searchInput.focus();
  });

  // Hide search dropdown if clicked outside
  document.addEventListener('click', (e) => {
    if (!searchDropdownResults.contains(e.target) && e.target !== searchInput) {
      searchDropdownResults.classList.add('hidden');
    }
  });

  // --- 4. QUICK TAG FILTERS ---
  filtersContainer.addEventListener('click', (e) => {
    const targetPill = e.target.closest('.filter-pill');
    if (!targetPill) return;
    
    const department = targetPill.getAttribute('data-department');
    updateActiveFilterPill(department);
    filterAndRenderBooks(department);
  });

  const updateActiveFilterPill = (department) => {
    const pills = filtersContainer.querySelectorAll('.filter-pill');
    pills.forEach(pill => {
      if (pill.getAttribute('data-department') === department) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });
  };

  const filterAndRenderBooks = (department) => {
    currentCategory = department;
    let filteredBooks = bookDatabase;
    
    if (department !== 'All') {
      filteredBooks = bookDatabase.filter(book => book.department === department);
    }
    
    renderFeaturedBooks(filteredBooks);
  };

  // --- 5. RENDER RECENT READING ("CONTINUE READING") ---
  const renderRecentReading = () => {
    recentReadingContainer.innerHTML = '';
    
    // Filter books currently in progress (> 0%)
    const inProgressBooks = bookDatabase.filter(book => book.progress > 0);
    
    if (inProgressBooks.length === 0) {
      recentReadingContainer.innerHTML = '<div class="no-recent-message">No books in progress. Start reading from the catalog below!</div>';
      return;
    }

    // Limit to 2 for layout consistency
    inProgressBooks.slice(0, 2).forEach(book => {
      const card = document.createElement('article');
      card.className = 'recent-card';
      card.innerHTML = `
        <div class="mini-cover" style="background: ${book.gradient};">
          <span>${book.icon}</span>
        </div>
        <div class="recent-details">
          <h3>${escapeHTML(book.title)}</h3>
          <span class="recent-editor">Editor: ${escapeHTML(book.editor_name)}</span>
          
          <div class="progress-container">
            <div class="progress-track">
              <div class="progress-fill" style="width: ${book.progress}%"></div>
            </div>
            <span class="progress-text">${book.progress}% Completed</span>
          </div>
          
          <button class="resume-btn" data-id="${book.book_id}">Resume</button>
        </div>
      `;
      
      // Resume action listener
      card.querySelector('.resume-btn').addEventListener('click', () => {
        console.log(`📖 [Resume Reading] Resuming book ID: ${book.book_id}`);
        window.location.href = `book-detail.html?id=${book.book_id}`;
      });
      
      recentReadingContainer.appendChild(card);
    });
  };

  // --- 6. RENDER POPULAR / FEATURED BOOKS ---
  const renderFeaturedBooks = (books) => {
    featuredBooksContainer.innerHTML = '';
    booksCountSpan.textContent = `Showing ${books.length} resource${books.length === 1 ? '' : 's'}`;
    
    if (books.length === 0) {
      featuredBooksContainer.innerHTML = '<div class="no-books-message">No academic resources match the selected criteria.</div>';
      return;
    }
    
    books.forEach(book => {
      const card = document.createElement('div');
      card.className = 'book-card';
      card.innerHTML = `
        <div class="book-cover-large" style="background: ${book.gradient};">
          <span>${book.icon}</span>
        </div>
        <div class="book-info">
          <h3 class="book-title" title="${escapeHTML(book.title)}">${escapeHTML(book.title)}</h3>
          <span class="book-editor">Editor: ${escapeHTML(book.editor_name)}</span>
          
          <div class="book-tags">
            <span class="badge badge-dept">${escapeHTML(book.department)}</span>
            <span class="badge badge-area">${escapeHTML(book.area)}</span>
            <span class="badge badge-code">${escapeHTML(book.course_code)}</span>
          </div>
        </div>
        <button class="details-btn" data-id="${book.book_id}">View Details</button>
      `;
      
      // Details action listener
      card.querySelector('.details-btn').addEventListener('click', () => {
        console.log(`📄 [Book Details] Requested ID: ${book.book_id}`);
        window.location.href = `book-detail.html?id=${book.book_id}`;
      });
      
      featuredBooksContainer.appendChild(card);
    });
  };

  // --- 7. DETAILS MODAL HANDLERS ---
  const openBookModal = (book) => {
    const modalCover = document.getElementById('modal-book-cover');
    modalCover.style.background = book.gradient;
    modalCover.innerHTML = `<span>${book.icon}</span>`;
    
    document.getElementById('modal-book-title').textContent = book.title;
    document.getElementById('modal-book-editor').textContent = `Editor: ${book.editor_name}`;
    document.getElementById('modal-book-dept').textContent = book.department;
    document.getElementById('modal-book-code').textContent = book.course_code;
    document.getElementById('modal-book-area').textContent = book.area;
    
    // Set custom text/styles based on status/progress
    const modalStatus = document.getElementById('modal-book-status');
    if (book.progress > 0) {
      modalStatus.textContent = `In Progress (${book.progress}%)`;
      modalStatus.style.color = 'var(--accent-indigo)';
    } else {
      modalStatus.textContent = 'Available';
      modalStatus.style.color = 'var(--success-green)';
    }
    
    // Bind data ID to button targets
    document.getElementById('modal-read-btn').setAttribute('data-id', book.book_id);
    document.getElementById('modal-shelf-btn').setAttribute('data-id', book.book_id);
    
    // Display Modal
    bookModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
    console.log(`📄 [Modal Open] Displaying details for book: ${book.book_id}`);
  };

  const closeBookModal = () => {
    bookModal.classList.add('hidden');
    document.body.style.overflow = ''; // Resume background scrolling
  };

  modalCloseBtn.addEventListener('click', closeBookModal);
  
  // Close if click background
  bookModal.addEventListener('click', (e) => {
    if (e.target === bookModal) {
      closeBookModal();
    }
  });

  // Modal actions event listeners
  document.getElementById('modal-read-btn').addEventListener('click', (e) => {
    const bookId = e.target.getAttribute('data-id');
    console.log(`📖 [Modal Action] Reading book ID: ${bookId}`);
    alert(`Loading e-reader environment for Book ID: ${bookId}`);
    closeBookModal();
  });

  document.getElementById('modal-shelf-btn').addEventListener('click', (e) => {
    const bookId = e.target.getAttribute('data-id');
    console.log(`➕ [Modal Action] Added book ID: ${bookId} to Shelf`);
    alert(`Resource successfully added to your shelf.`);
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !bookModal.classList.contains('hidden')) {
      closeBookModal();
    }
  });

  // --- HELPERS ---
  const escapeHTML = (str) => {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  };

  // --- INITIALIZE VIEWS ---
  renderRecentReading();
  renderFeaturedBooks(bookDatabase);
});
