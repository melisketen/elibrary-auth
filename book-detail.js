document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. DETAILED MOCK DATABASE OF BOOKS ---
  const bookDatabase = [
    {
      book_id: "book-101",
      title: "Introduction to Artificial Intelligence & Neural Networks",
      editor_name: "Prof. Dr. Sarah Jenkins",
      department: "Engineering",
      area: "Computer Science",
      course_code: "CS101",
      gradient: "linear-gradient(135deg, #4f46e5 0%, #8b5cf6 100%)", // Indigo -> Purple
      icon: "🧠",
      ai_engine: "GPT-4o Academic Build v2.4",
      ai_date: "June 2026",
      abstract: "This foundational textbook covers the critical transition from classical symbolic artificial intelligence to modern Connectionist architectures. It details single-layer perceptrons, optimization gradients, backpropagation derivations, activation functions, and guides the reader toward deploying deep learning neural networks. Curated for engineering students to master computational model structures and AI theory.",
      chapters: [
        {
          number: 1,
          title: "Foundations of Artificial Intelligence",
          reading_time: "12 mins",
          subsections: [
            "1.1 The Turing Test & Historical Milestones",
            "1.2 Symbolic vs Connectionist AI Paradigms",
            "1.3 Modern Machine Learning Taxonomy & Datasets"
          ]
        },
        {
          number: 2,
          title: "Single-Layer Perceptrons & Linear Separability",
          reading_time: "18 mins",
          subsections: [
            "2.1 Rosenblatt's Perceptron Model & Decision Rule",
            "2.2 The XOR Classification Crisis & Minsky's Proof",
            "2.3 Gradient Descent Foundations & Cost Functions"
          ]
        },
        {
          number: 3,
          title: "Multi-Layer Feedforward Networks",
          reading_time: "25 mins",
          subsections: [
            "3.1 Activation Functions: Sigmoid, Tanh, ReLU, and GELU",
            "3.2 Forward Propagation Matrix Mathematics",
            "3.3 Visualizing High-Dimensional Decision Boundaries"
          ]
        },
        {
          number: 4,
          title: "Backpropagation & Optimization Algorithms",
          reading_time: "30 mins",
          subsections: [
            "4.1 Chain Rule Derivation of Loss Gradients",
            "4.2 Vanishing and Exploding Gradients in Deep Architectures",
            "4.3 Adam, RMSprop, and SGD Optimization Dynamics"
          ]
        },
        {
          number: 5,
          title: "Introduction to Deep Learning Architectures",
          reading_time: "20 mins",
          subsections: [
            "5.1 Convolutional Filtering & Pooling Operations",
            "5.2 Recurrent Connections & Sequence Modeling",
            "5.3 Attention Mechanism Foundations & Transformer Pre-training"
          ]
        }
      ]
    },
    {
      book_id: "book-202",
      title: "Principles of Modern Immunology & Immune Response",
      editor_name: "Prof. Dr. Robert Chen",
      department: "Medicine",
      area: "Immunology",
      course_code: "MED302",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)", // Sky -> Blue
      icon: "🩺",
      ai_engine: "GPT-4o Academic Build v2.4",
      ai_date: "May 2026",
      abstract: "A comprehensive investigation into the molecular and cellular mechanics of human immune systems. The text details antigen recognition, MHC pathway architectures, lymphocyte differentiation pathways, cytokine network regulations, and adaptive response triggers. Developed specifically as a companion reference for immunology students and clinical research scholars.",
      chapters: [
        {
          number: 1,
          title: "Overview of the Immune System",
          reading_time: "15 mins",
          subsections: [
            "1.1 Innate vs Adaptive Immunity",
            "1.2 Primary and Secondary Lymphoid Organs",
            "1.3 Hematopoiesis & Cellular Origins"
          ]
        },
        {
          number: 2,
          title: "Antigen Recognition Mechanisms",
          reading_time: "20 mins",
          subsections: [
            "2.1 Epitopes and Antigen Binding Kinetics",
            "2.2 Major Histocompatibility Complex (MHC) Structure & Binding",
            "2.3 B-Cell and T-Cell Receptor Diversity Generation"
          ]
        },
        {
          number: 3,
          title: "Innate Immune Signaling & Cytokines",
          reading_time: "18 mins",
          subsections: [
            "3.1 Pattern Recognition Receptors (PRRs) & TLR Signalling",
            "3.2 Inflammatory Response Cascades & Tissue Homeostasis",
            "3.3 Cytokine Networks & Chemotaxis Regulations"
          ]
        },
        {
          number: 4,
          title: "Adaptive Immune Responses",
          reading_time: "28 mins",
          subsections: [
            "4.1 Helper T-Cell Activation Pathways & Th1/Th2/Th17 Paradigms",
            "4.2 Clonal Selection & Antibody Class Switching Dynamics",
            "4.3 Memory Cell Differentiation and Long-Term Immunity"
          ]
        }
      ]
    },
    {
      book_id: "book-303",
      title: "Constitutional Law & Civil Liberties: A Global Case Study",
      editor_name: "Prof. Dr. Elena Rostova",
      department: "Law",
      area: "Public Law",
      course_code: "LAW204",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", // Amber -> Orange
      icon: "⚖️",
      ai_engine: "GPT-4o Law-Drafting Core",
      ai_date: "April 2026",
      abstract: "This textbook maps out comparative global constitutional systems, focusing on checks and balances, the separation of power doctrine, landmark civil rights precedent, and contemporary issues regarding privacy, freedom of speech, and equal protection under international law frameworks.",
      chapters: [
        {
          number: 1,
          title: "Foundations of Constitutionalism",
          reading_time: "15 mins",
          subsections: [
            "1.1 Rule of Law & Constitutional Design",
            "1.2 Separation of Powers Doctrine",
            "1.3 Judicial Review & Marbury v. Madison Case Legacy"
          ]
        },
        {
          number: 2,
          title: "Fundamental Civil Liberties & Protections",
          reading_time: "22 mins",
          subsections: [
            "2.1 Freedom of Speech and Expression: Comparative Standards",
            "2.2 Religious Freedoms & Separation of Church and State",
            "2.3 The Right to Privacy in the Digital Era & Data Protection"
          ]
        },
        {
          number: 3,
          title: "Equal Protection and Civil Rights",
          reading_time: "25 mins",
          subsections: [
            "3.1 The Equal Protection Clause Analysis",
            "3.2 Landmark Desegregation and Anti-Discrimination Decisions",
            "3.3 Affirmative Action and Global Human Rights Charters"
          ]
        },
        {
          number: 4,
          title: "Due Process and Executive Powers",
          reading_time: "20 mins",
          subsections: [
            "4.1 Procedural vs Substantive Due Process",
            "4.2 Emergency Powers and Civil Liberties Infringements",
            "4.3 Comparative Executive Limits in Global Constitutions"
          ]
        }
      ]
    },
    {
      book_id: "book-404",
      title: "Digital Art & Aesthetics in the 21st Century",
      editor_name: "Prof. Dr. Marcus Vance",
      department: "Arts",
      area: "Design",
      course_code: "ART110",
      gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)", // Pink -> Purple
      icon: "🎨",
      ai_engine: "Claude-3.5 Academic Render Engine",
      ai_date: "June 2026",
      abstract: "Exploring how software algorithms, immersive hardware, and decentralization technologies have mutated visual artistic practices. From the dematerialization of early net-art to complex modern neural style transfers and NFTs, this textbook details the changing paradigms of curatorial work and art philosophy.",
      chapters: [
        {
          number: 1,
          title: "The Birth of Digital Art",
          reading_time: "12 mins",
          subsections: [
            "1.1 Net Art and Early Digital Renderings",
            "1.2 The Shift from Physical to Virtual Mediums",
            "1.3 The Dematerialization of the Art Object"
          ]
        },
        {
          number: 2,
          title: "Interactive Media and Generative Aesthetics",
          reading_time: "18 mins",
          subsections: [
            "2.1 Algorithmic Art and Processing Principles",
            "2.2 Interactive Installations and Spectator Agency",
            "2.3 AI-Generated Art: Philosophy, Ethics, and Authorship"
          ]
        },
        {
          number: 3,
          title: "Virtual Spaces and the Metaverse",
          reading_time: "20 mins",
          subsections: [
            "3.1 VR, AR, and Mixed Reality Environments",
            "3.2 Digital Curation and Virtual Museum Exhibits",
            "3.3 NFT Aesthetics: Value, Provenance, and Community"
          ]
        }
      ]
    },
    {
      book_id: "book-505",
      title: "Quantum Mechanics & Computational Physics Foundations",
      editor_name: "Prof. Dr. Alan Thorne",
      department: "Science",
      area: "Physics",
      course_code: "PHYS401",
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)", // Emerald -> Green
      icon: "⚛️",
      ai_engine: "GPT-4o Academic Build v2.4",
      ai_date: "March 2026",
      abstract: "A rigorous mathematical introduction to quantum phenomena. This resource bridges classical breakdown physics with the postulates of quantum mechanics, Operator calculus, Dirac bra-ket formalism, Schrodinger solutions, and computational physics simulations mapping molecular wave equations.",
      chapters: [
        {
          number: 1,
          title: "The Crisis of Classical Physics",
          reading_time: "14 mins",
          subsections: [
            "1.1 Blackbody Radiation & Planck's Hypothesis",
            "1.2 The Photoelectric Effect & Wave-Particle Duality",
            "1.3 De Broglie Waves & Heisenberg Uncertainty Principle"
          ]
        },
        {
          number: 2,
          title: "The Schrodinger Wave Equation",
          reading_time: "25 mins",
          subsections: [
            "2.1 Postulates of Quantum Mechanics",
            "2.2 Time-Independent Schrodinger Equation",
            "2.3 Particle in a One-Dimensional Box Solution"
          ]
        },
        {
          number: 3,
          title: "Quantum Operators & Observables",
          reading_time: "20 mins",
          subsections: [
            "3.1 Hermitian Operators and Eigenstates",
            "3.2 Commutation Relations and Uncertainty Limits",
            "3.3 Dirac Bra-Ket Notation Fundamentals"
          ]
        }
      ]
    },
    {
      book_id: "book-606",
      title: "Advanced Data Structures & Algorithms",
      editor_name: "Prof. Dr. Sarah Jenkins",
      department: "Engineering",
      area: "Algorithms",
      course_code: "CS201",
      gradient: "linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)", // Red -> Dark Red
      icon: "💻",
      ai_engine: "GPT-4o Academic Build v2.4",
      ai_date: "January 2026",
      abstract: "An exhaustive look into structural algorithms. Covering amortized complexity, AVL trees, Red-Black balancing logic, network flows, dynamic programming configurations, and graph optimization algorithms essential for engineering scalable computing environments.",
      chapters: [
        {
          number: 1,
          title: "Asymptotic Complexity & Analysis",
          reading_time: "15 mins",
          subsections: [
            "1.1 Big-O, Big-Theta, Big-Omega Definitions",
            "1.2 Recurrence Relations & Master Theorem",
            "1.3 Amortized Complexity Analysis"
          ]
        },
        {
          number: 2,
          title: "Self-Balancing Search Trees",
          reading_time: "22 mins",
          subsections: [
            "2.1 AVL Trees: Rotation and Balancing Logic",
            "2.2 Red-Black Trees: Properties and Insert/Delete Operations",
            "2.3 B-Trees and Database Index Structuring"
          ]
        },
        {
          number: 3,
          title: "Advanced Graph Algorithms",
          reading_time: "28 mins",
          subsections: [
            "3.1 Single-Source Shortest Paths: Dijkstra & Bellman-Ford",
            "3.2 All-Pairs Shortest Paths: Floyd-Warshall",
            "3.3 Network Flow and Ford-Fulkerson Algorithm"
          ]
        }
      ]
    },
    {
      book_id: "book-707",
      title: "Pharmacokinetics & Drug Design Dynamics",
      editor_name: "Prof. Dr. Robert Chen",
      department: "Medicine",
      area: "Pharmacy",
      course_code: "MED504",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", // Cyan -> Teal
      icon: "💊",
      ai_engine: "GPT-4o Bio-Pharma Core",
      ai_date: "June 2026",
      abstract: "Designed for advanced medical and pharmacology students, this text introduces computational drug design, ADME profiling parameters, receptor kinetics models, steady-state concentration calculations, and virtual molecular docking simulations.",
      chapters: [
        {
          number: 1,
          title: "Principles of ADME in Pharmacology",
          reading_time: "15 mins",
          subsections: [
            "1.1 Drug Absorption Mechanisms",
            "1.2 Distribution Volumetrics & Plasma Protein Binding",
            "1.3 Hepatic Metabolism (Cytochrome P450 Cascades)"
          ]
        },
        {
          number: 2,
          title: "Pharmacokinetic Modeling & Half-Life",
          reading_time: "20 mins",
          subsections: [
            "2.1 One-Compartment vs Multi-Compartment Models",
            "2.2 Clearance Rates & Bioavailability Calculations",
            "2.3 Steady-State Concentrations & Dosing Regimens"
          ]
        },
        {
          number: 3,
          title: "Receptor Binding Dynamics & Drug Discovery",
          reading_time: "25 mins",
          subsections: [
            "3.1 Agonists, Antagonists, and Allosteric Modulators",
            "3.2 IC50, Ki, and Hill Coefficient Quantification",
            "3.3 Computational Molecular Docking Paradigms"
          ]
        }
      ]
    },
    {
      book_id: "book-808",
      title: "International Trade Law and Commercial Arbitration",
      editor_name: "Prof. Dr. Elena Rostova",
      department: "Law",
      area: "Commercial Law",
      course_code: "LAW308",
      gradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)", // Orange -> Dark Orange
      icon: "🌍",
      ai_engine: "GPT-4o Law-Drafting Core",
      ai_date: "June 2026",
      abstract: "Investigating the economic legislation of globalization. This book addresses GATT/WTO trade rules, tariff codes, anti-dumping regulations, and procedural mechanics of international commercial dispute arbitration frameworks under the UNCITRAL rules.",
      chapters: [
        {
          number: 1,
          title: "Evolution of Global Trade Norms",
          reading_time: "16 mins",
          subsections: [
            "1.1 From GATT to the World Trade Organization (WTO)",
            "1.2 Core Principles: Most-Favored-Nation (MFN) Treatment",
            "1.3 National Treatment Principles & Regulatory Exceptions"
          ]
        },
        {
          number: 2,
          title: "Trade Remedies & Tariffs",
          reading_time: "22 mins",
          subsections: [
            "2.1 Anti-Dumping Investigations & Administrative Duties",
            "2.2 Countervailing Measures for State Subsidies",
            "2.3 Safeguard Actions in Macroeconomic Crises"
          ]
        },
        {
          number: 3,
          title: "International Commercial Arbitration",
          reading_time: "28 mins",
          subsections: [
            "3.1 The New York Convention of 1958 & Arbitral Legitimacy",
            "3.2 Drafting Effective Arbitration Clauses & Jurisdictional Scope",
            "3.3 Challenge, Recognition, and Enforcement of Arbitral Awards"
          ]
        }
      ]
    }
  ];

  // --- 2. RETRIEVE BOOK ID FROM URL OR DEFAULT ---
  const getBookIdFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || 'book-101'; // Fallback to book-101 if none provided
  };

  const activeBookId = getBookIdFromURL();
  const book = bookDatabase.find(b => b.book_id === activeBookId) || bookDatabase[0];

  console.log(`📖 [Book Detail Loaded] Active Resource: ${book.book_id} - ${book.title}`);

  // --- 3. DYNAMICALLY INJECT BOOK DATA INTO DOM ---
  const populateBookDetails = () => {
    // 1. Cover Card
    const coverBg = document.getElementById('book-cover-bg');
    const coverTitle = document.getElementById('book-cover-title');
    const coverIcon = document.getElementById('book-cover-icon');
    
    if (coverBg) coverBg.style.background = book.gradient;
    if (coverTitle) coverTitle.textContent = book.title;
    if (coverIcon) coverIcon.textContent = book.icon;

    // 2. Metadata Columns
    const badgeId = document.getElementById('book-id-badge');
    const pageTitle = document.getElementById('book-title');
    const editorLink = document.getElementById('professor-link');
    const engineSpan = document.getElementById('ai-engine');
    const dateSpan = document.getElementById('ai-date');
    const abstractText = document.getElementById('book-abstract');

    if (badgeId) badgeId.textContent = `ID: ${book.book_id.toUpperCase()}`;
    if (pageTitle) pageTitle.textContent = book.title;
    if (editorLink) {
      editorLink.innerHTML = `
        ${book.editor_name}
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      `;
    }
    if (engineSpan) engineSpan.textContent = book.ai_engine;
    if (dateSpan) dateSpan.textContent = book.ai_date;
    if (abstractText) abstractText.textContent = book.abstract;

    // 3. Tag Cloud
    const tagCloudContainer = document.getElementById('tag-cloud-container');
    if (tagCloudContainer) {
      tagCloudContainer.innerHTML = '';
      
      const tags = [
        { name: book.department, styleClass: 'text-indigo-700 bg-indigo-50 border-indigo-100 hover:bg-indigo-100 hover:text-indigo-800' },
        { name: book.area, styleClass: 'text-blue-700 bg-blue-50 border-blue-100 hover:bg-blue-100 hover:text-blue-800' },
        { name: book.course_code, styleClass: 'text-slate-700 bg-slate-100 border-slate-200 hover:bg-slate-200 hover:text-slate-800' }
      ];

      tags.forEach(tag => {
        const pill = document.createElement('button');
        pill.className = `px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all transform hover:-translate-y-0.5 active:translate-y-0 duration-150 shadow-sm ${tag.styleClass}`;
        pill.textContent = tag.name;
        
        // Click Listener for tag pills
        pill.addEventListener('click', () => {
          console.log(`🏷️ [Tag Click] Tag Selected: "${tag.name}"`);
        });
        
        tagCloudContainer.appendChild(pill);
      });
    }

    // 4. Structured Chapters Accordion
    const accordionContainer = document.getElementById('chapters-accordion-container');
    if (accordionContainer) {
      accordionContainer.innerHTML = '';
      
      book.chapters.forEach(chapter => {
        const chapterRow = document.createElement('div');
        chapterRow.className = 'border border-brandSlate-border rounded-xl bg-slate-50/50 hover:bg-slate-50/80 transition-all shadow-sm';
        
        // Accordion header containing general metadata
        const header = document.createElement('div');
        header.className = 'flex justify-between items-center px-5 py-4 cursor-pointer select-none group';
        header.setAttribute('aria-expanded', 'false');
        
        header.innerHTML = `
          <div class="flex items-center gap-3.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-brandSlate group-hover:text-brandIndigo transition-transform duration-300 transform group-aria-expanded:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
            </svg>
            <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-brandIndigo">Chapter ${chapter.number}</span>
              <span class="hidden sm:inline text-slate-300">|</span>
              <span class="text-sm font-bold text-brandNavy group-hover:text-brandIndigo transition-colors">${escapeHTML(chapter.title)}</span>
            </div>
          </div>
          <span class="text-xs font-semibold text-brandSlate bg-white border border-brandSlate-border rounded-lg px-2.5 py-1">
            ${chapter.reading_time}
          </span>
        `;
        
        // Accordion collapsible content containing subsections
        const content = document.createElement('div');
        content.className = 'accordion-content border-t border-brandSlate-border/40';
        
        const subList = document.createElement('ul');
        subList.className = 'py-3 px-5 space-y-2.5 bg-white rounded-b-xl';
        
        chapter.subsections.forEach(sub => {
          const subItem = document.createElement('li');
          subItem.className = 'flex justify-between items-center group/item cursor-pointer text-xs font-medium text-brandNavy-light hover:text-brandIndigo py-1.5 px-3 rounded-lg hover:bg-brandIndigo-light/30 transition-all';
          subItem.innerHTML = `
            <span>${escapeHTML(sub)}</span>
            <span class="text-[10px] uppercase font-bold tracking-widest text-slate-400 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center gap-1">
              Read Section
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          `;
          
          // Click event on subtopics (redirects to E-Reader at the correct page)
          subItem.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering accordion parent toggle
            console.log(`🔗 [Navigation Anchor] Redirecting to E-Reader at Chapter ${chapter.number}, Section: "${sub}"`);
            localStorage.setItem(`${book.book_id}_current_page`, chapter.number);
            window.location.href = `e-reader.html?id=${book.book_id}`;
          });
          
          subList.appendChild(subItem);
        });
        
        content.appendChild(subList);
        
        // Handle toggling the accordion state
        header.addEventListener('click', () => {
          const isOpen = content.classList.contains('open');
          
          // Close all open content blocks in the list for accordion exclusivity
          const allHeaders = accordionContainer.querySelectorAll('[aria-expanded="true"]');
          const allContents = accordionContainer.querySelectorAll('.accordion-content.open');
          
          allHeaders.forEach(h => h.setAttribute('aria-expanded', 'false'));
          allContents.forEach(c => c.classList.remove('open'));
          
          if (!isOpen) {
            header.setAttribute('aria-expanded', 'true');
            content.classList.add('open');
            console.log(`📖 [Accordion Open] Expanded Chapter ${chapter.number} syllabus details.`);
          }
          
          // Standard JS Requirement console output
          console.log(`⚓ [TOC Click] Navigating to Chapter ${chapter.number}: "${chapter.title}"`);
        });
        
        chapterRow.appendChild(header);
        chapterRow.appendChild(content);
        accordionContainer.appendChild(chapterRow);
      });
    }
  };

  // --- 4. INTERACTIVE HEADER & MENU ACTIONS ---
  // A. Profile Dropdown Logic
  const profileBtn = document.getElementById('profile-dropdown-btn');
  const profileDropdown = document.getElementById('profile-dropdown');
  
  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!profileDropdown.classList.contains('hidden') && !profileDropdown.contains(e.target) && e.target !== profileBtn) {
        profileDropdown.classList.add('hidden');
      }
    });
  }

  // B. Editor Profile Click Link
  const editorLink = document.getElementById('professor-link');
  if (editorLink) {
    editorLink.addEventListener('click', (e) => {
      e.preventDefault();
      console.log(`🎓 [Editor Link Click] Navigating to profile directory for: ${book.editor_name}`);
      alert(`Loading academic staff profile for ${book.editor_name}.`);
    });
  }

  // C. Start Reading Button
  const startReadingBtn = document.getElementById('start-reading-btn');
  if (startReadingBtn) {
    startReadingBtn.addEventListener('click', () => {
      console.log(`🚀 [CTA Action] Redirecting to E-Reader for resource ID: ${book.book_id}`);
      window.location.href = `e-reader.html?id=${book.book_id}`;
    });
  }

  // D. Save for Later / Favorites Bookmark Toggle
  const favoriteBtn = document.getElementById('favorite-btn');
  const favoriteIcon = document.getElementById('favorite-icon');
  const favoriteText = document.getElementById('favorite-text');
  let isFavorited = false;

  if (favoriteBtn && favoriteIcon && favoriteText) {
    // Mock database check: toggle state if saved
    favoriteBtn.addEventListener('click', () => {
      isFavorited = !isFavorited;
      if (isFavorited) {
        favoriteIcon.setAttribute('fill', 'currentColor');
        favoriteIcon.classList.remove('text-slate-400');
        favoriteIcon.classList.add('text-brandIndigo');
        favoriteText.textContent = "Saved to Shelf";
        console.log(`⭐ [Favorites Toggle] Book ${book.book_id} ADDED to personal favorites bookshelf.`);
      } else {
        favoriteIcon.setAttribute('fill', 'none');
        favoriteIcon.classList.add('text-slate-400');
        favoriteIcon.classList.remove('text-brandIndigo');
        favoriteText.textContent = "Save for Later";
        console.log(`⭐ [Favorites Toggle] Book ${book.book_id} REMOVED from personal favorites bookshelf.`);
      }
    });
  }

  // --- HELPERS ---
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // --- 5. EXECUTE POPULATION ---
  populateBookDetails();
});
