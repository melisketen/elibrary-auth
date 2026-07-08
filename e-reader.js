document.addEventListener('DOMContentLoaded', () => {

  // --- 1. MOCK TEXTBOOK DATABASE ---
  const bookDatabase = [
    {
      book_id: "book-101",
      title: "Introduction to Artificial Intelligence & Neural Networks",
      gradient: "linear-gradient(135deg, #4f46e5 0%, #8b5cf6 100%)",
      icon: "🧠",
      chapters: [
        { page: 1, title: "1. Foundations of Artificial Intelligence" },
        { page: 2, title: "2. Single-Layer Perceptrons & Limits" },
        { page: 3, title: "3. Multi-Layer Feedforward Networks" },
        { page: 4, title: "4. Backpropagation Derivations & Math" },
        { page: 5, title: "5. Deep Learning Architectures" }
      ],
      pages: {
        1: `<h2>Chapter 1: Foundations of Artificial Intelligence</h2>
            <p>Artificial Intelligence (AI), in its broadest sense, is intelligence exhibited by machines, particularly computer systems. It is a field of research in computer science that develops and studies methods and software which enable machines to perceive their environment and use learning and intelligence to take actions that maximize their chances of achieving defined goals.</p>
            <p>The history of AI is marked by cycles of intense optimism followed by periods of disappointment and funding cuts, known as 'AI Winters.' Early AI research in the 1950s focused on symbolic reasoning and problem-solving, exploring logic-based systems that could play chess or prove mathematical theorems. However, these systems struggled with real-world complexity, leading researchers to explore Connectionist systems.</p>
            <p>Connectionist models, inspired by biological neural networks, process information using networks of simple, interconnected units. Rather than relying on explicit logical rules, they learn patterns directly from data, paving the way for modern machine learning pipelines.</p>`,
        2: `<h2>Chapter 2: Single-Layer Perceptrons & Limits</h2>
            <p>The Perceptron, introduced by Frank Rosenblatt in 1958, is the simplest form of a neural network used for the classification of linearly separable patterns. It consists of a single neuron with adjustable weights and a threshold bias. The perceptron computes a weighted sum of its inputs and applies a step activation function to output a binary classification.</p>
            <p>Mathematically, the output is represented as:</p>
            <pre>y = f(∑(w_i * x_i) + b)</pre>
            <p>Where w represents weights, x represents inputs, b is the bias, and f is the step function. Although initially met with immense excitement, single-layer perceptrons possess a critical mathematical limitation: they can only classify patterns that are linearly separable. In 1969, Marvin Minsky and Seymour Papert published their book 'Perceptrons,' proving that a single-layer perceptron could not learn the simple non-linear XOR (Exclusive OR) function. This publication triggered the first major AI Winter.</p>`,
        3: `<h2>Chapter 3: Multi-Layer Feedforward Networks</h2>
            <p>To overcome the linear separability limitations of single-layer perceptrons, researchers introduced hidden layers of neurons between the input and output layers, forming Multi-Layer Feedforward Networks. In these networks, signal propagation travels in one direction only: forward, from the input layer, through the hidden layers, to the output layer.</p>
            <p>Crucially, hidden neurons must utilize non-linear activation functions to compute complex decision boundaries. If linear functions were used, the network, regardless of depth, would mathematically collapse into a single-layer linear model.</p>
            <p>Common non-linear activation functions include:</p>
            <ul>
              <li><strong>Sigmoid:</strong> Maps inputs to a range between 0 and 1, useful for probability representation.</li>
              <li><strong>Hyperbolic Tangent (Tanh):</strong> Maps inputs to a range between -1 and 1, zero-centered.</li>
              <li><strong>Rectified Linear Unit (ReLU):</strong> Returns 0 for negative values and the input itself for positive values, mitigating gradient issues.</li>
            </ul>`,
        4: `<h2>Chapter 4: Backpropagation Derivations & Math</h2>
            <p>The breakthrough that revitalized connectionist AI was the generalization of the Backpropagation algorithm, popularized by Rumelhart, Hinton, and Williams in 1986. Backpropagation is a supervised learning method that calculates the gradient of the loss function with respect to each network weight using the calculus Chain Rule.</p>
            <p>The training cycle consists of two distinct phases:</p>
            <ol>
              <li><strong>Forward Pass:</strong> The input vector propagates forward through the layers, computing activation values for every node, culminating in a predicted output and an associated loss value.</li>
              <li><strong>Backward Pass:</strong> The error is propagated backward. The gradient of the loss is calculated for the weights in the output layer first, then recursively computed for previous layers using chain rule derivations.</li>
            </ol>
            <p>Using these gradients, optimization algorithms like Stochastic Gradient Descent (SGD) or Adam update the weights in the direction that minimizes loss. Over repeated epochs, the network converges on an optimal configuration.</p>`,
        5: `<h2>Chapter 5: Deep Learning Architectures</h2>
            <p>Deep Learning refers to training artificial neural networks with many hidden layers. By leveraging hierarchical architecture, deep models automatically learn increasingly abstract representations of input data. The early layers extract simple edge features, intermediate layers detect structures, and final layers classify complex concepts.</p>
            <p>Modern applications rely on specialized architectural frameworks:</p>
            <p><strong>Convolutional Neural Networks (CNNs):</strong> Incorporate mathematical convolution operations that enforce spatial invariance. This makes CNNs highly optimized for computer vision, image segmentation, and object detection.</p>
            <p><strong>Transformers & Self-Attention:</strong> Process sequences in parallel by calculating attention weights between all tokens. This enables long-range context mapping, forming the core engine behind large language models and modern generative AI.</p>`
      }
    },
    {
      book_id: "book-202",
      title: "Principles of Modern Immunology & Immune Response",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)",
      icon: "🩺",
      chapters: [
        { page: 1, title: "1. Overview of the Immune System" },
        { page: 2, title: "2. Antigen Recognition Mechanisms" },
        { page: 3, title: "3. Innate Immune Signaling & Cytokines" },
        { page: 4, title: "4. Adaptive Immune Responses" }
      ],
      pages: {
        1: `<h2>Chapter 1: Overview of the Immune System</h2>
            <p>The human immune system is a complex network of cells, tissues, and organs that work cooperatively to protect the body against pathogens, toxins, and cellular abnormalities. It operates through two primary subsystems: Innate Immunity and Adaptive Immunity.</p>
            <p>Innate immunity serves as the first line of defense, providing rapid, non-specific protection. Adaptive immunity, conversely, develops over time, providing highly specific responses and long-term immunological memory.</p>`,
        2: `<h2>Chapter 2: Antigen Recognition Mechanisms</h2>
            <p>Antigen recognition is the threshold trigger of adaptive immune responses. Antigens are molecules recognized by B-cell receptors (antibodies) or T-cell receptors (TCRs). B-cells recognize native antigens directly, whereas T-cells require antigens to be processed and presented on Major Histocompatibility Complex (MHC) molecules.</p>`,
        3: `<h2>Chapter 3: Innate Immune Signaling & Cytokines</h2>
            <p>Innate immune cells, such as macrophages and dendritic cells, detect foreign invaders using Pattern Recognition Receptors (PRRs) that bind to Pathogen-Associated Molecular Patterns (PAMPs). Once activated, these cells release Cytokines, which are signaling proteins that coordinate immune recruitment and inflammatory responses.</p>`,
        4: `<h2>Chapter 4: Adaptive Immune Responses</h2>
            <p>Adaptive responses are driven by lymphocytes. Helper T-cells coordinate the response, Cytotoxic T-cells eliminate infected host cells, and plasma B-cells synthesize antibodies that neutralize pathogens. The generation of memory cells ensures rapid clearance upon subsequent exposures.</p>`
      }
    }
  ];

  // Dynamically pad other books to avoid empty pages if loaded
  const fallbackBookGenerator = (bookId) => {
    return {
      book_id: bookId,
      title: "Academic Reference Publication",
      gradient: "linear-gradient(135deg, #64748b 0%, #475569 100%)",
      icon: "📖",
      chapters: [
        { page: 1, title: "1. Academic Abstract" },
        { page: 2, title: "2. Literature Review" },
        { page: 3, title: "3. Methodology & Design" }
      ],
      pages: {
        1: `<h2>Chapter 1: Academic Abstract</h2>
            <p>This textbook reference covers curriculum guidelines for research studies associated with course code ${bookId.toUpperCase()}. It provides expert-verified annotations and detailed study pathways designed to help university students master advanced academic principles.</p>`,
        2: `<h2>Chapter 2: Literature Review</h2>
            <p>The academic study of this topic highlights numerous methodologies developed to analyze quantitative variables. Contemporary publications emphasize algorithmic modeling, systemic database mapping, and comparative empirical evaluations.</p>`,
        3: `<h2>Chapter 3: Methodology & Design</h2>
            <p>We propose a unified computational model framework that utilizes predictive analytics, verified under control environments. Results indicate high reliability metrics across all parameters tested.</p>`
      }
    };
  };

  // --- 2. GET CURRENT STATE FROM URL & STORAGE ---
  const getParam = (key) => new URLSearchParams(window.location.search).get(key);
  const activeBookId = getParam('id') || 'book-101';
  
  let book = bookDatabase.find(b => b.book_id === activeBookId);
  if (!book) {
    book = fallbackBookGenerator(activeBookId);
  }

  let currentPage = parseInt(localStorage.getItem(`${book.book_id}_current_page`)) || 1;
  const maxPages = Object.keys(book.pages).length;

  let activeTool = 'pointer'; // 'pointer', 'highlighter', 'pen', 'sticky', 'eraser'
  let activeColorHl = 'yellow';
  let activeColorPen = 'red';
  let fontScale = parseInt(localStorage.getItem('reader_font_scale')) || 100;
  let activeTheme = localStorage.getItem('reader_theme') || 'light';

  // Drawing States
  let isDrawing = false;
  let drawPaths = []; // [{x1, y1, x2, y2, color, strokeId}]
  let lastX = 0;
  let lastY = 0;
  let currentStrokeId = null;

  // --- 3. DOM ELEMENT REFERENCES ---
  const headerBookTitle = document.getElementById('header-book-title');
  const headerPageIndicator = document.getElementById('header-page-indicator');
  const readingTextCanvas = document.getElementById('reading-text-canvas');
  const drawingCanvas = document.getElementById('drawing-canvas');
  const canvasWrapper = document.getElementById('canvas-overlay-wrapper');
  const stickyNotesLayer = document.getElementById('sticky-notes-layer');
  const prevPageBtn = document.getElementById('prev-page-btn');
  const nextPageBtn = document.getElementById('next-page-btn');
  const exitReaderBtn = document.getElementById('exit-reader-btn');
  
  const fontDecBtn = document.getElementById('font-dec-btn');
  const fontIncBtn = document.getElementById('font-inc-btn');
  
  const themeLightBtn = document.getElementById('theme-light-btn');
  const themeSepiaBtn = document.getElementById('theme-sepia-btn');
  const themeDarkBtn = document.getElementById('theme-dark-btn');
  
  const sidebar = document.getElementById('reader-sidebar');
  const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
  const sidebarChevron = document.getElementById('sidebar-chevron');
  const tocNavContainer = document.getElementById('toc-nav-container');
  const annotationsLogContainer = document.getElementById('annotations-log-container');
  
  const tabTocBtn = document.getElementById('tab-toc-btn');
  const tabNotesBtn = document.getElementById('tab-notes-btn');
  const panelToc = document.getElementById('panel-toc');
  const panelNotes = document.getElementById('panel-notes');
  
  const toolPointer = document.getElementById('tool-pointer');
  const toolHighlighter = document.getElementById('tool-highlighter');
  const toolPen = document.getElementById('tool-pen');
  const toolSticky = document.getElementById('tool-sticky');
  const toolEraser = document.getElementById('tool-eraser');
  const toolClear = document.getElementById('tool-clear');
  
  const hlColorDot = document.getElementById('hl-color-dot');
  const penColorDot = document.getElementById('pen-color-dot');
  const activeToolBanner = document.getElementById('active-tool-banner');

  // --- 4. SETUP THEMES & TYPOGRAPHY SCALING ---
  const applyTheme = (themeName) => {
    activeTheme = themeName;
    localStorage.setItem('reader_theme', themeName);
    
    // Reset classes
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('bg-sepia-bg', 'text-sepia-text', 'bg-slate-900', 'bg-slate-950', 'text-slate-300', 'bg-brandSlate-light', 'text-brandNavy');
    document.getElementById('reader-header').classList.remove('bg-sepia-card', 'border-sepia-border', 'dark:bg-brandNavy', 'dark:border-slate-800');
    sidebar.classList.remove('bg-sepia-sidebar', 'border-sepia-border', 'dark:bg-slate-900', 'dark:border-slate-800');

    // Update buttons style state
    [themeLightBtn, themeSepiaBtn, themeDarkBtn].forEach(btn => btn.className = 'text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md transition-all text-slate-600 dark:text-slate-400');

    if (themeName === 'light') {
      document.body.classList.add('bg-brandSlate-light', 'text-brandNavy');
      themeLightBtn.className = 'text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md transition-all bg-white shadow-sm text-brandNavy font-semibold';
    } else if (themeName === 'sepia') {
      document.body.classList.add('bg-sepia-bg', 'text-sepia-text');
      document.getElementById('reader-header').classList.add('bg-sepia-card', 'border-sepia-border');
      sidebar.classList.add('bg-sepia-sidebar', 'border-sepia-border');
      themeSepiaBtn.className = 'text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md transition-all bg-sepia-card border border-sepia-border shadow-sm text-sepia-text font-semibold';
    } else if (themeName === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-slate-950', 'text-slate-300');
      themeDarkBtn.className = 'text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md transition-all bg-slate-800 text-white font-semibold shadow-sm';
    }
  };

  const applyFontScale = (scale) => {
    fontScale = Math.max(80, Math.min(150, scale));
    localStorage.setItem('reader_font_scale', fontScale);
    readingTextCanvas.style.fontSize = `${fontScale}%`;
    console.log(`🔎 [FontSize Adjust] Zoom level set to: ${fontScale}%`);
    // Resize drawing canvas since text height might shift
    setTimeout(resizeCanvas, 100);
  };

  // Bind exit button link
  if (exitReaderBtn) {
    exitReaderBtn.href = `book-detail.html?id=${book.book_id}`;
  }

  // --- 5. COLLAPSIBLE SIDEBAR & TABS ---
  let sidebarCollapsed = false;
  sidebarToggleBtn.addEventListener('click', () => {
    sidebarCollapsed = !sidebarCollapsed;
    const prevPageBtn = document.getElementById('prev-page-btn');
    if (sidebarCollapsed) {
      sidebar.style.width = '0px';
      sidebar.style.transform = 'translateX(-288px)';
      sidebarChevron.style.transform = 'rotate(0deg)';
      sidebarToggleBtn.style.left = '0px';
      if (prevPageBtn) prevPageBtn.style.left = '24px';
    } else {
      sidebar.style.width = '288px';
      sidebar.style.transform = 'translateX(0px)';
      sidebarChevron.style.transform = 'rotate(180deg)';
      sidebarToggleBtn.style.left = '288px';
      if (prevPageBtn) prevPageBtn.style.left = '304px';
    }
    // Resize canvas after layout reflow finishes
    setTimeout(resizeCanvas, 305);
  });

  // Sidebar Tabs Toggle
  tabTocBtn.addEventListener('click', () => {
    tabTocBtn.className = 'flex-1 text-center py-3.5 border-b-2 border-brandIndigo text-brandIndigo dark:text-brandIndigo dark:border-brandIndigo';
    tabNotesBtn.className = 'flex-1 text-center py-3.5 border-b-2 border-transparent text-slate-500 hover:text-brandIndigo dark:text-slate-400';
    panelToc.classList.remove('hidden');
    panelNotes.classList.add('hidden');
  });

  tabNotesBtn.addEventListener('click', () => {
    tabNotesBtn.className = 'flex-1 text-center py-3.5 border-b-2 border-brandIndigo text-brandIndigo dark:text-brandIndigo dark:border-brandIndigo';
    tabTocBtn.className = 'flex-1 text-center py-3.5 border-b-2 border-transparent text-slate-500 hover:text-brandIndigo dark:text-slate-400';
    panelNotes.classList.remove('hidden');
    panelToc.classList.add('hidden');
    updateSidebarNotesList();
  });

  // Populate Table of Contents
  const populateTOC = () => {
    tocNavContainer.innerHTML = '';
    book.chapters.forEach(ch => {
      const link = document.createElement('button');
      link.className = `w-full text-left py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-between group ${ch.page === currentPage ? 'bg-brandIndigo-light/50 text-brandIndigo dark:bg-brandIndigo/20' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;
      link.innerHTML = `
        <span class="truncate pr-2">${ch.title}</span>
        <span class="text-[10px] text-slate-400 font-mono group-hover:text-brandIndigo">p. ${ch.page}</span>
      `;
      link.addEventListener('click', () => {
        flipToPage(ch.page);
      });
      tocNavContainer.appendChild(link);
    });
  };

  // --- 6. PAGE NAVIGATION & PERSISTENCE ---
  const flipToPage = (pageNum) => {
    // 1. Save annotations of current page before flipping
    saveAnnotationsToStorage();
    
    // 2. Set active index
    currentPage = Math.max(1, Math.min(maxPages, pageNum));
    localStorage.setItem(`${book.book_id}_current_page`, currentPage);
    console.log(`📖 [Page Flip] Navigated to Page ${currentPage} of ${maxPages}`);
    
    // 3. Clear workspace overlays
    drawPaths = [];
    stickyNotesLayer.innerHTML = '';
    
    // 4. Render new content
    renderPageContent();
    populateTOC();
  };

  const renderPageContent = () => {
    if (headerBookTitle) headerBookTitle.textContent = book.title;
    if (headerPageIndicator) headerPageIndicator.textContent = `Page ${currentPage} of ${maxPages}`;
    
    // Previous and Next button disable check
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === maxPages;

    // Load HTML content
    const savedHtml = localStorage.getItem(`${book.book_id}_page_${currentPage}_html`);
    if (savedHtml) {
      readingTextCanvas.innerHTML = savedHtml;
    } else {
      readingTextCanvas.innerHTML = book.pages[currentPage] || `<p>Page ${currentPage} text is currently empty or loading...</p>`;
    }

    // Rebind highlight listeners in the loaded html
    rebindHighlightListeners();

    // Load drawings paths
    const savedPaths = localStorage.getItem(`${book.book_id}_page_${currentPage}_paths`);
    if (savedPaths) {
      drawPaths = JSON.parse(savedPaths);
    } else {
      drawPaths = [];
    }

    // Load sticky notes
    const savedNotes = localStorage.getItem(`${book.book_id}_page_${currentPage}_notes`);
    if (savedNotes) {
      const notes = JSON.parse(savedNotes);
      notes.forEach(noteData => {
        createStickyNoteElement(noteData.id, noteData.xPercent, noteData.yPercent, noteData.text);
      });
    }

    // Resize canvas dimensions to match current reflow height and redraw paths
    setTimeout(() => {
      resizeCanvas();
    }, 50);
  };

  const saveAnnotationsToStorage = () => {
    // A. Save highlights by saving the innerHTML of text canvas
    localStorage.setItem(`${book.book_id}_page_${currentPage}_html`, readingTextCanvas.innerHTML);

    // B. Save pen drawings paths
    localStorage.setItem(`${book.book_id}_page_${currentPage}_paths`, JSON.stringify(drawPaths));

    // C. Save sticky notes position and values
    const notesData = [];
    const notesElements = stickyNotesLayer.querySelectorAll('.sticky-note-wrapper');
    notesElements.forEach(noteEl => {
      notesData.push({
        id: noteEl.dataset.id,
        xPercent: parseFloat(noteEl.style.left),
        yPercent: parseFloat(noteEl.style.top),
        text: noteEl.querySelector('textarea').value
      });
    });
    localStorage.setItem(`${book.book_id}_page_${currentPage}_notes`, JSON.stringify(notesData));
    
    updateSidebarNotesList();
  };

  // --- 7. FLOATING TOOLBAR CONTROLLERS ---
  const selectTool = (toolName) => {
    activeTool = toolName;
    document.body.setAttribute('data-active-tool', toolName);

    // Remove active styles from all buttons
    [toolPointer, toolHighlighter, toolPen, toolSticky, toolEraser].forEach(btn => {
      btn.className = 'w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-all';
    });

    let activeBtn;
    if (toolName === 'pointer') activeBtn = toolPointer;
    if (toolName === 'highlighter') activeBtn = toolHighlighter;
    if (toolName === 'pen') activeBtn = toolPen;
    if (toolName === 'sticky') activeBtn = toolSticky;
    if (toolName === 'eraser') activeBtn = toolEraser;

    if (activeBtn) {
      activeBtn.className = 'w-9 h-9 flex items-center justify-center rounded-xl bg-brandIndigo-light dark:bg-brandIndigo/25 text-brandIndigo font-bold shadow-sm';
    }

    // Update banner indicator
    activeToolBanner.textContent = `${toolName.charAt(0).toUpperCase() + toolName.slice(1)} Mode`;
    activeToolBanner.style.opacity = '1';
    setTimeout(() => {
      activeToolBanner.style.opacity = '0';
    }, 1500);

    // Adjust drawing canvas interactions depending on active tool
    if (toolName === 'pen' || toolName === 'eraser') {
      drawingCanvas.style.pointerEvents = 'auto';
      drawingCanvas.style.cursor = toolName === 'eraser' ? 'cell' : 'crosshair';
    } else {
      drawingCanvas.style.pointerEvents = 'none';
      drawingCanvas.style.cursor = '';
    }

    // Hide color submenus on any tool change
    const hlSub = document.getElementById('hl-submenu');
    const penSub = document.getElementById('pen-submenu');
    if (hlSub) hlSub.classList.add('hidden');
    if (penSub) penSub.classList.add('hidden');
  };

  // --- 8. HIGHLIGHTING TEXT LOGIC ---
  const handleTextSelectionHighlight = () => {
    if (activeTool !== 'highlighter') return;

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    // Check if selection falls inside our text container
    const range = selection.getRangeAt(0);
    if (!readingTextCanvas.contains(range.commonAncestorContainer)) return;

    const color = activeColorHl;
    const span = document.createElement('span');
    span.className = `highlight-${color} class-highlight`;
    span.dataset.id = `hl-${Date.now()}`;
    span.title = "Click to erase highlight";

    try {
      range.surroundContents(span);
      console.log(`🖊️ [Highlighter Action] Highlighted text in ${color.toUpperCase()}`);
      
      // Bind click handler to this new span
      bindHighlightClick(span);

      // Save state
      saveAnnotationsToStorage();
    } catch (err) {
      console.warn("⚠️ Highlight cross-node warning: Select text strictly inside a single paragraph node.");
    }

    selection.removeAllRanges();
  };

  const bindHighlightClick = (span) => {
    span.addEventListener('click', (e) => {
      if (activeTool === 'eraser') {
        e.stopPropagation();
        console.log(`🧼 [Eraser Action] Removed highlight span ID: ${span.dataset.id}`);
        // Unwrap span
        const parent = span.parentNode;
        while (span.firstChild) {
          parent.insertBefore(span.firstChild, span);
        }
        parent.removeChild(span);
        saveAnnotationsToStorage();
      }
    });
  };

  const rebindHighlightListeners = () => {
    const highlights = readingTextCanvas.querySelectorAll('.class-highlight');
    highlights.forEach(hl => bindHighlightClick(hl));
  };

  // --- 9. CANVAS SKETCHING (DRAWING PEN & ERASE LINE) ---
  const resizeCanvas = () => {
    if (!drawingCanvas || !canvasWrapper) return;
    
    // Cache current canvas image context to prevent clear on dimensions update
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = drawingCanvas.width;
    tempCanvas.height = drawingCanvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(drawingCanvas, 0, 0);

    const rect = canvasWrapper.getBoundingClientRect();
    drawingCanvas.width = rect.width;
    drawingCanvas.height = rect.height;
    
    redrawPaths();
  };

  window.addEventListener('resize', resizeCanvas);

  const getCanvasCoords = (e) => {
    const rect = drawingCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const drawLine = (x1, y1, x2, y2, color, width) => {
    const ctx = drawingCanvas.getContext('2d');
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  const redrawPaths = () => {
    const ctx = drawingCanvas.getContext('2d');
    ctx.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    
    drawPaths.forEach(path => {
      let colorHex = '#ef4444'; // default red
      if (path.color === 'blue') colorHex = '#2563eb';
      if (path.color === 'black') colorHex = '#1e293b';
      drawLine(path.x1, path.y1, path.x2, path.y2, colorHex, 2.5);
    });
  };

  // Mouse / Touch drawing listeners on Canvas
  drawingCanvas.addEventListener('mousedown', (e) => {
    if (activeTool !== 'pen') return;
    isDrawing = true;
    currentStrokeId = `stroke-${Date.now()}`;
    const coords = getCanvasCoords(e);
    lastX = coords.x;
    lastY = coords.y;
  });

  drawingCanvas.addEventListener('mousemove', (e) => {
    if (!isDrawing || activeTool !== 'pen') return;
    const coords = getCanvasCoords(e);
    
    const path = {
      x1: lastX,
      y1: lastY,
      x2: coords.x,
      y2: coords.y,
      color: activeColorPen,
      strokeId: currentStrokeId
    };
    
    drawPaths.push(path);
    
    let colorHex = '#ef4444';
    if (activeColorPen === 'blue') colorHex = '#2563eb';
    if (activeColorPen === 'black') colorHex = '#1e293b';
    drawLine(path.x1, path.y1, path.x2, path.y2, colorHex, 2.5);
    
    lastX = coords.x;
    lastY = coords.y;
  });

  const stopDrawing = () => {
    if (isDrawing) {
      isDrawing = false;
      saveAnnotationsToStorage();
    }
  };

  drawingCanvas.addEventListener('mouseup', stopDrawing);
  drawingCanvas.addEventListener('mouseleave', stopDrawing);

  // Touch drawing
  drawingCanvas.addEventListener('touchstart', (e) => {
    if (activeTool !== 'pen') return;
    e.preventDefault();
    isDrawing = true;
    currentStrokeId = `stroke-${Date.now()}`;
    const coords = getCanvasCoords(e);
    lastX = coords.x;
    lastY = coords.y;
  });

  drawingCanvas.addEventListener('touchmove', (e) => {
    if (!isDrawing || activeTool !== 'pen') return;
    e.preventDefault();
    const coords = getCanvasCoords(e);
    
    const path = {
      x1: lastX,
      y1: lastY,
      x2: coords.x,
      y2: coords.y,
      color: activeColorPen,
      strokeId: currentStrokeId
    };
    
    drawPaths.push(path);
    let colorHex = '#ef4444';
    if (activeColorPen === 'blue') colorHex = '#2563eb';
    if (activeColorPen === 'black') colorHex = '#1e293b';
    drawLine(path.x1, path.y1, path.x2, path.y2, colorHex, 2.5);
    
    lastX = coords.x;
    lastY = coords.y;
  });
  drawingCanvas.addEventListener('touchend', stopDrawing);

  // Canvas line erasing or highlight hit-test erasing by click
  drawingCanvas.addEventListener('click', (e) => {
    if (activeTool !== 'eraser') return;
    const coords = getCanvasCoords(e);
    
    // 1. Find closest drawing segment
    let indexToRemove = -1;
    let minDistance = 9999;
    
    for (let i = 0; i < drawPaths.length; i++) {
      const dist = pointToSegmentDistance(coords.x, coords.y, drawPaths[i].x1, drawPaths[i].y1, drawPaths[i].x2, drawPaths[i].y2);
      if (dist < minDistance) {
        minDistance = dist;
        indexToRemove = i;
      }
    }

    // Erase segment path (entire stroke) if distance threshold satisfied
    if (indexToRemove !== -1 && minDistance < 20) {
      const targetStrokeId = drawPaths[indexToRemove].strokeId;
      console.log(`🧼 [Eraser Action] Erasing drawing stroke ID: ${targetStrokeId || 'individual segment'}`);
      
      if (targetStrokeId) {
        // Remove all segments belonging to the same continuous stroke
        drawPaths = drawPaths.filter(path => path.strokeId !== targetStrokeId);
      } else {
        // Fallback for older segment structures
        drawPaths.splice(indexToRemove, 1);
      }

      redrawPaths();
      saveAnnotationsToStorage();
      return; // Handled line erase, stop processing
    }

    // 2. Fall back to highlight element hit-test if clicking empty canvas space
    drawingCanvas.style.pointerEvents = 'none';
    const elementUnder = document.elementFromPoint(e.clientX, e.clientY);
    drawingCanvas.style.pointerEvents = 'auto';

    const highlightSpan = elementUnder ? elementUnder.closest('.class-highlight') : null;
    if (highlightSpan) {
      console.log(`🧼 [Eraser Action] Removed highlight span ID: ${highlightSpan.dataset.id} via Canvas Eraser Hit-Test`);
      const parent = highlightSpan.parentNode;
      while (highlightSpan.firstChild) {
        parent.insertBefore(highlightSpan.firstChild, highlightSpan);
      }
      parent.removeChild(highlightSpan);
      saveAnnotationsToStorage();
    }
  });

  // Segment distance algorithm
  function pointToSegmentDistance(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx === 0 && dy === 0) {
      return Math.hypot(px - x1, py - y1);
    }
    const t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
    const clampedT = Math.max(0, Math.min(1, t));
    const closestX = x1 + clampedT * dx;
    const closestY = y1 + clampedT * dy;
    return Math.hypot(px - closestX, py - closestY);
  }

  // --- 10. STICKY NOTE SPAWN & DRAGGING DYNAMICS ---
  canvasWrapper.addEventListener('click', (e) => {
    if (activeTool !== 'sticky') return;
    
    // Avoid double trigger if target is an existing input or handle
    if (e.target.closest('.sticky-note-wrapper')) return;

    const rect = canvasWrapper.getBoundingClientRect();
    const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
    const yPercent = ((e.clientY - rect.top) / rect.height) * 100;

    const noteId = `note-${Date.now()}`;
    createStickyNoteElement(noteId, xPercent, yPercent, "");
    saveAnnotationsToStorage();
    console.log(`📌 [Sticky Action] Spawned note ID: ${noteId} at position ${xPercent.toFixed(1)}%`);
  });

  const createStickyNoteElement = (id, x, y, text) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'absolute sticky-note-wrapper w-48 h-48 bg-yellow-50 border border-yellow-300 dark:bg-yellow-50 rounded-xl shadow-lg flex flex-col p-2.5 z-20 pointer-events-auto transform transition-shadow hover:shadow-xl duration-150 border-l-4 border-l-yellow-400';
    wrapper.style.left = `${x}%`;
    wrapper.style.top = `${y}%`;
    wrapper.dataset.id = id;

    // Draggable header handle
    const header = document.createElement('div');
    header.className = 'note-drag-handle flex items-center justify-between border-b border-yellow-200/60 pb-1.5 mb-1.5 select-none';
    header.innerHTML = `
      <div class="flex items-center gap-1">
        <span class="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
        <span class="text-[9px] uppercase tracking-wider font-bold text-slate-500 font-sans">Annotation</span>
      </div>
      <button class="text-yellow-700 hover:text-red-600 hover:bg-yellow-200/50 rounded delete-note-btn transition-colors p-1" title="Delete note">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    `;

    const textarea = document.createElement('textarea');
    textarea.className = 'w-full flex-grow bg-transparent text-xs text-slate-800 border-none resize-none focus:outline-none leading-relaxed font-sans placeholder-slate-400';
    textarea.placeholder = 'Type your academic notes here...';
    textarea.value = text;

    wrapper.appendChild(header);
    wrapper.appendChild(textarea);
    
    // Save on text input update
    textarea.addEventListener('input', () => {
      saveAnnotationsToStorage();
    });

    // Delete actions
    header.querySelector('.delete-note-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      console.log(`🧼 [Sticky Action] Removed sticky note ID: ${id}`);
      wrapper.remove();
      saveAnnotationsToStorage();
    });

    // Handle eraser tool click
    wrapper.addEventListener('click', (e) => {
      if (activeTool === 'eraser') {
        e.stopPropagation();
        console.log(`🧼 [Sticky Action] Removed sticky note ID: ${id} via Eraser Tool`);
        wrapper.remove();
        saveAnnotationsToStorage();
      }
    });

    // Drag-and-drop mechanics
    let isDraggingNote = false;
    let offsetStartX = 0;
    let offsetStartY = 0;

    const dragStart = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      
      isDraggingNote = true;
      wrapper.style.zIndex = 30; // Float on top of other notes
      
      const parentRect = canvasWrapper.getBoundingClientRect();
      const noteRect = wrapper.getBoundingClientRect();

      offsetStartX = clientX - noteRect.left;
      offsetStartY = clientY - noteRect.top;
      
      document.addEventListener('mousemove', dragMove);
      document.addEventListener('mouseup', dragEnd);
      document.addEventListener('touchmove', dragMove, { passive: false });
      document.addEventListener('touchend', dragEnd);

      e.preventDefault();
    };

    const dragMove = (e) => {
      if (!isDraggingNote) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      
      const parentRect = canvasWrapper.getBoundingClientRect();
      
      let relativeX = clientX - parentRect.left - offsetStartX;
      let relativeY = clientY - parentRect.top - offsetStartY;

      // Bound checks
      const maxX = parentRect.width - wrapper.offsetWidth;
      const maxY = parentRect.height - wrapper.offsetHeight;
      
      relativeX = Math.max(0, Math.min(maxX, relativeX));
      relativeY = Math.max(0, Math.min(maxY, relativeY));

      const finalXPercent = (relativeX / parentRect.width) * 100;
      const finalYPercent = (relativeY / parentRect.height) * 100;

      wrapper.style.left = `${finalXPercent}%`;
      wrapper.style.top = `${finalYPercent}%`;
    };

    const dragEnd = () => {
      if (isDraggingNote) {
        isDraggingNote = false;
        wrapper.style.zIndex = 20;

        document.removeEventListener('mousemove', dragMove);
        document.removeEventListener('mouseup', dragEnd);
        document.removeEventListener('touchmove', dragMove);
        document.removeEventListener('touchend', dragEnd);

        saveAnnotationsToStorage();
      }
    };

    // Desktop mouse drag bind
    header.addEventListener('mousedown', dragStart);

    // Mobile touch drag bind
    header.addEventListener('touchstart', dragStart);

    stickyNotesLayer.appendChild(wrapper);
    
    // Automatically focus when note is created
    setTimeout(() => {
      textarea.focus();
    }, 50);
  };

  // --- 11. SIDEBAR ANNOTATION MANAGER SYNC ---
  const updateSidebarNotesList = () => {
    annotationsLogContainer.innerHTML = '';
    
    let hasAnnotations = false;
    
    // Query localstorage for notes/highlights across all pages of active book
    for (let pageNum = 1; pageNum <= maxPages; pageNum++) {
      const pageNotesRaw = localStorage.getItem(`${book.book_id}_page_${pageNum}_notes`);
      const pageHtmlRaw = localStorage.getItem(`${book.book_id}_page_${pageNum}_html`);
      
      const notes = pageNotesRaw ? JSON.parse(pageNotesRaw) : [];
      
      // Parse temporary element to fetch highlights text
      let highlightsTextList = [];
      if (pageHtmlRaw) {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = pageHtmlRaw;
        const spans = tempDiv.querySelectorAll('.class-highlight');
        spans.forEach(span => {
          if (span.textContent.trim().length > 0) {
            highlightsTextList.push(span.textContent.trim());
          }
        });
      }

      if (notes.length > 0 || highlightsTextList.length > 0) {
        hasAnnotations = true;
        
        // Render Group Page header
        const pageHeader = document.createElement('div');
        pageHeader.className = 'border-l-2 border-brandIndigo pl-2 mt-4 mb-2';
        pageHeader.innerHTML = `
          <button class="text-xs font-bold text-brandIndigo dark:text-brandIndigo hover:underline block text-left">
            Page ${pageNum} • Chapter ${book.chapters.find(c => c.page === pageNum)?.title || pageNum}
          </button>
        `;
        // Jump-to-page listener
        pageHeader.querySelector('button').addEventListener('click', () => {
          flipToPage(pageNum);
        });
        
        annotationsLogContainer.appendChild(pageHeader);

        // Render Page Highlights
        highlightsTextList.forEach(hlText => {
          const item = document.createElement('div');
          item.className = 'bg-slate-100/50 dark:bg-slate-800/40 p-2 rounded-lg text-[11px] text-slate-600 dark:text-slate-400 italic border-l-2 border-yellow-400 mb-1.5 flex items-start gap-1 leading-relaxed';
          item.innerHTML = `
            <span class="text-yellow-500 font-bold select-none">“</span>
            <span class="flex-grow">${hlText}</span>
            <span class="text-yellow-500 font-bold select-none">”</span>
          `;
          annotationsLogContainer.appendChild(item);
        });

        // Render Page Sticky Notes
        notes.forEach(note => {
          const item = document.createElement('div');
          item.className = 'bg-yellow-50 dark:bg-yellow-950/20 p-2.5 rounded-lg text-[11px] text-slate-700 dark:text-slate-300 border border-yellow-100 dark:border-yellow-900/50 mb-1.5 leading-relaxed';
          item.innerHTML = `
            <div class="font-bold text-[9px] uppercase text-yellow-600 mb-1 select-none">Note Annotation</div>
            <div>${escapeHTML(note.text || "Empty sticky note.")}</div>
          `;
          annotationsLogContainer.appendChild(item);
        });
      }
    }

    if (!hasAnnotations) {
      annotationsLogContainer.innerHTML = '<p class="text-xs text-slate-400 italic">No notes or highlights created on this book yet. Use the toolbar tools to mark up pages.</p>';
    }
  };

  // --- 12. EVENT LISTENERS ATTACHMENT ---
  
  // Previous / Next Page click triggers
  prevPageBtn.addEventListener('click', () => flipToPage(currentPage - 1));
  nextPageBtn.addEventListener('click', () => flipToPage(currentPage + 1));
  
  // Font Adjust binds
  fontDecBtn.addEventListener('click', () => applyFontScale(fontScale - 10));
  fontIncBtn.addEventListener('click', () => applyFontScale(fontScale + 10));
  
  // Theme selection binds
  themeLightBtn.addEventListener('click', () => applyTheme('light'));
  themeSepiaBtn.addEventListener('click', () => applyTheme('sepia'));
  themeDarkBtn.addEventListener('click', () => applyTheme('dark'));

  // Highlighter mouseup bind for text selection highlight
  document.addEventListener('selectionchange', () => {
    // Check selection wrap on mouseup rather than input change to allow neat range drag select
  });
  readingTextCanvas.addEventListener('mouseup', handleTextSelectionHighlight);

  // Floating Toolbar Button binds
  toolPointer.addEventListener('click', () => selectTool('pointer'));
  
  // Toggle submenus on click
  toolHighlighter.addEventListener('click', (e) => {
    e.stopPropagation();
    const submenu = document.getElementById('hl-submenu');
    const otherSubmenu = document.getElementById('pen-submenu');
    if (submenu) submenu.classList.toggle('hidden');
    if (otherSubmenu) otherSubmenu.classList.add('hidden');
    selectTool('highlighter');
  });

  toolPen.addEventListener('click', (e) => {
    e.stopPropagation();
    const submenu = document.getElementById('pen-submenu');
    const otherSubmenu = document.getElementById('hl-submenu');
    if (submenu) submenu.classList.toggle('hidden');
    if (otherSubmenu) otherSubmenu.classList.add('hidden');
    selectTool('pen');
  });

  toolSticky.addEventListener('click', () => {
    selectTool('sticky');
  });
  
  toolEraser.addEventListener('click', () => {
    selectTool('eraser');
  });

  // Hide submenus when clicking outside
  document.addEventListener('click', (e) => {
    const isToolbarClick = e.target.closest('#floating-pill-toolbar');
    if (!isToolbarClick) {
      const hlSub = document.getElementById('hl-submenu');
      const penSub = document.getElementById('pen-submenu');
      if (hlSub) hlSub.classList.add('hidden');
      if (penSub) penSub.classList.add('hidden');
    }
  });
  
  // Clear drawings trigger
  toolClear.addEventListener('click', () => {
    if (confirm("Clear all hand-drawn sketch annotations on this page?")) {
      console.log(`🧼 [Clear Drawings] Cleared drawing array for Page ${currentPage}`);
      drawPaths = [];
      redrawPaths();
      saveAnnotationsToStorage();
    }
  });

  // Submenu Color selection listeners
  document.querySelectorAll('.hl-color-select').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const color = btn.dataset.hlColor;
      activeColorHl = color;
      
      let bgHex = '#fef08a'; // yellow
      if (color === 'blue') bgHex = '#bfdbfe';
      if (color === 'green') bgHex = '#bbf7d0';
      hlColorDot.style.backgroundColor = bgHex;
      
      selectTool('highlighter');
      
      const submenu = document.getElementById('hl-submenu');
      if (submenu) submenu.classList.add('hidden');
      console.log(`🎨 [Highlighter Color] Active highlight ink set to: ${color.toUpperCase()}`);
    });
  });

  document.querySelectorAll('.pen-color-select').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const color = btn.dataset.penColor;
      activeColorPen = color;
      
      let fillHex = '#ef4444'; // red
      if (color === 'blue') fillHex = '#2563eb';
      if (color === 'black') fillHex = '#1e293b';
      penColorDot.style.backgroundColor = fillHex;
      
      selectTool('pen');
      
      const submenu = document.getElementById('pen-submenu');
      if (submenu) submenu.classList.add('hidden');
      console.log(`🎨 [Pen Color] Active freehand sketch color set to: ${color.toUpperCase()}`);
    });
  });

  // Escape tool selections default to pointer selection
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      selectTool('pointer');
    }
  });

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

  // --- 13. INITIALIZATION CALLS ---
  applyTheme(activeTheme);
  applyFontScale(fontScale);
  renderPageContent();
  populateTOC();
  selectTool('pointer');
});
