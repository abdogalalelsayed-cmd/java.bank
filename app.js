// Java Programming Question Bank - Interactive Controller
// Designed for: م/ عبدالله جلال (جامعة الدلتا للعلوم والتكنولوجيا)

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. App State & Configurations ---
  let state = {
    activeMode: 'quiz', // 'quiz' or 'study'
    activeLanguage: 'ar', // 'ar' or 'en'
    activeCategory: 'all',
    searchQuery: '',
    currentPage: 1,
    pageSize: 10,
    userAnswers: {} // Format: { questionId: { selectedLetter: 'A'|'B'|'C'|'D', isCorrect: true|false } }
  };

  const LETTER_MAP = ['A', 'B', 'C', 'D'];

  const TRANSLATIONS = {
    ar: {
      documentTitle: "بنك أسئلة الجافا - م/ عبدالله جلال | Delta University",
      instPrefix: "إشراف وتدريس",
      instName: "م/ عبدالله جلال",
      title: "بنك الأسئلة التفاعلي لبرمجة جافا",
      subtitle: "أكثر من 200 سؤال وجواب مع التفسير العلمي المفصل باللغة العربية",
      searchPlaceholder: "ابحث برقم السؤال، نص السؤال، أو الإجابة... (مثال: loop, final)",
      totalQuestions: "عدد أسئلة القسم",
      answered: "المجاب عنها",
      correct: "الإجابات الصحيحة",
      accuracy: "معدل الدقة",
      progressLabel: "معدل الإنجاز العام",
      quizMode: "وضع الاختبار (Quiz)",
      studyMode: "وضع الدراسة (Study)",
      prev: "السابق",
      next: "التالي",
      pageOf: "صفحة {current} من {total}",
      showExplain: "إظهار الحل والتفسير",
      hideExplain: "إخفاء التفسير",
      correctAnswerIs: "الإجابة الصحيحة هي: ",
      copiedToast: "تم نسخ الكود البرمجي بنجاح! ✔️",
      noMatches: "لا توجد أسئلة تطابق البحث!",
      noMatchesSub: "جرب كتابة كلمات مفتاحية أخرى أو غير الفئات المحددة.",
      copyright: "جميع الحقوق محفوظة © 2026 | م/ عبدالله جلال",
      footerUni: "جامعة الدلتا للعلوم والتكنولوجيا - كلية الحاسبات والمعلومات",
      questionIdBadge: "سؤال #{id}",
      categories: {
        "all": "الكل",
        "Constants & Printing": "الثوابت والطباعة",
        "Escape Sequences": "رموز الهروب (Escape)",
        "Operators & Math": "العمليات الحسابية",
        "Increment & Decrement": "الزيادة والنقصان",
        "Scanner & Input": "الإدخال (Scanner)",
        "Decision Making (If-Else)": "اتخاذ القرار (If-Else)",
        "Switch Statements": "جمل الاختيار (Switch)",
        "Loops": "حلقات التكرار (Loops)",
        "Arrays": "المصفوفات (Arrays)",
        "Conditionals & Switches": "الشروط والاختيارات",
        "ArrayLists": "قوائم المصفوفات (ArrayLists)",
        "OOP (Classes & Objects)": "البرمجة كائنية التوجه (OOP)",
        "Methods & Parameters": "الدوال والمعاملات (Methods)"
      }
    },
    en: {
      documentTitle: "Java Question Bank - Eng. Abdullah Galal | Delta University",
      instPrefix: "Instructor",
      instName: "Eng. Abdullah Galal",
      title: "Interactive Java Question Bank",
      subtitle: "Over 200 coding questions with detailed scientific explanations",
      searchPlaceholder: "Search by question ID, query, or choice... (e.g., loop, final)",
      totalQuestions: "Section Questions",
      answered: "Answered",
      correct: "Correct Answers",
      accuracy: "Accuracy Rate",
      progressLabel: "Overall Completion Progress",
      quizMode: "Quiz Mode",
      studyMode: "Study Mode",
      prev: "Previous",
      next: "Next",
      pageOf: "Page {current} of {total}",
      showExplain: "Show Solution & Explanation",
      hideExplain: "Hide Explanation",
      correctAnswerIs: "Correct Answer is: ",
      copiedToast: "Code copied successfully! ✔️",
      noMatches: "No questions match your search!",
      noMatchesSub: "Try typing different keywords or changing selected categories.",
      copyright: "All rights reserved © 2026 | Eng. Abdullah Galal",
      footerUni: "Delta University for Science & Technology - Faculty of Computers & Information",
      questionIdBadge: "Question #{id}",
      categories: {
        "all": "All",
        "Constants & Printing": "Constants & Printing",
        "Escape Sequences": "Escape Sequences",
        "Operators & Math": "Operators & Math",
        "Increment & Decrement": "Increment & Decrement",
        "Scanner & Input": "Scanner & Input",
        "Decision Making (If-Else)": "If-Else Decision Logic",
        "Switch Statements": "Switch Statements",
        "Loops": "Loops & Iterations",
        "Arrays": "Arrays",
        "Conditionals & Switches": "Conditionals & Switches",
        "ArrayLists": "ArrayLists",
        "OOP (Classes & Objects)": "Object-Oriented Programming (OOP)",
        "Methods & Parameters": "Methods & Parameters"
      }
    }
  };

  // --- 2. DOM Elements Cache ---
  const questionsContainer = document.getElementById('questions-container');
  const searchInput = document.getElementById('search-input');
  const categoryTabs = document.getElementById('category-tabs');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Language Buttons
  const langArBtn = document.getElementById('lang-ar');
  const langEnBtn = document.getElementById('lang-en');
  
  // Stats Elements
  const statTotal = document.getElementById('stat-total');
  const statAnswered = document.getElementById('stat-answered');
  const statCorrect = document.getElementById('stat-correct');
  const statScore = document.getElementById('stat-score');
  const progressPercent = document.getElementById('progress-percent');
  const progressBarFill = document.getElementById('progress-bar-fill');
  
  // Modes & Pagination
  const modeQuizBtn = document.getElementById('mode-quiz');
  const modeStudyBtn = document.getElementById('mode-study');
  const prevPageBtn = document.getElementById('prev-page');
  const nextPageBtn = document.getElementById('next-page');
  const pageInfoSpan = document.getElementById('page-info');
  
  // Utility Elements
  const scrollTopBtn = document.getElementById('scroll-top');
  const toastMsg = document.getElementById('toast-msg');

  // --- 3. Initializations ---
  function init() {
    loadProgress();
    setupTheme();
    setupEventListeners();
    translateUI(); // This will trigger rendering tabs and questions
  }

  // --- 4. Local Storage & Theme Handling ---
  function loadProgress() {
    const savedAnswers = localStorage.getItem('java_quiz_answers');
    if (savedAnswers) {
      state.userAnswers = JSON.parse(savedAnswers);
    }
    const savedMode = localStorage.getItem('java_quiz_mode');
    if (savedMode) {
      state.activeMode = savedMode;
      updateModeButtonsUI();
    }
    const savedLang = localStorage.getItem('java_quiz_lang');
    if (savedLang) {
      state.activeLanguage = savedLang;
    }
  }

  function saveProgress() {
    localStorage.setItem('java_quiz_answers', JSON.stringify(state.userAnswers));
  }

  function setupTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
    } else {
      themeIcon.innerHTML = `
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      `;
    }
  }

  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  }

  // --- 5. Bilingual Translator Engine ---
  function translateUI() {
    const lang = state.activeLanguage;
    const t = TRANSLATIONS[lang];
    
    // 1. Set HTML direction and lang
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Update window title and instructor badge
    document.title = t.documentTitle;
    document.querySelector('.inst-prefix').textContent = t.instPrefix;
    document.querySelector('.inst-name').textContent = t.instName;
    
    // 2. Main titles
    document.querySelector('.main-title-section h1').textContent = t.title;
    document.querySelector('.main-title-section p').textContent = t.subtitle;
    
    // 3. Search placeholder
    searchInput.placeholder = t.searchPlaceholder;
    
    // 4. Stats Labels
    document.querySelector('.stat-item:nth-child(1) .stat-label').textContent = t.totalQuestions;
    document.querySelector('.stat-item:nth-child(2) .stat-label').textContent = t.answered;
    document.querySelector('.stat-item:nth-child(3) .stat-label').textContent = t.correct;
    document.querySelector('.stat-item:nth-child(4) .stat-label').textContent = t.accuracy;
    document.querySelector('.progress-section span:first-child').textContent = t.progressLabel;
    
    // 5. Mode Switchers
    modeQuizBtn.innerHTML = `
      <span style="display: inline-flex; align-items: center; gap: 6px; justify-content: center;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        ${t.quizMode}
      </span>
    `;
    modeStudyBtn.innerHTML = `
      <span style="display: inline-flex; align-items: center; gap: 6px; justify-content: center;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        ${t.studyMode}
      </span>
    `;
    
    // 6. Pagination controls
    const prevIcon = lang === 'ar' 
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(180deg);"><polyline points="9 18 15 12 9 6"></polyline></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`;
      
    const nextIcon = lang === 'ar'
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(180deg);"><polyline points="15 18 9 12 15 6"></polyline></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
      
    prevPageBtn.innerHTML = `
      <span style="display: inline-flex; align-items: center; gap: 5px;">
        ${prevIcon}
        ${t.prev}
      </span>
    `;
    nextPageBtn.innerHTML = `
      <span style="display: inline-flex; align-items: center; gap: 5px;">
        ${t.next}
        ${nextIcon}
      </span>
    `;
    
    // 7. Footer
    document.querySelector('footer p:first-child').textContent = t.copyright;
    document.querySelector('.footer-uni').textContent = t.footerUni;
    
    // 8. Toast
    toastMsg.textContent = t.copiedToast;
    
    // 9. Active buttons state
    langArBtn.classList.toggle('active', lang === 'ar');
    langEnBtn.classList.toggle('active', lang === 'en');
    
    // 10. Re-render categories tabs
    renderCategoryTabs();
    
    // 11. Re-render question cards and update performance counters
    updateAppView();
  }

  // --- 6. Dynamic Category Tabs ---
  function renderCategoryTabs() {
    const rawCategories = [...new Set(QUESTIONS_DATABASE.map(q => q.category))];
    const categories = ['all', ...rawCategories];
    const t = TRANSLATIONS[state.activeLanguage];
    
    categoryTabs.innerHTML = '';
    categories.forEach(cat => {
      const button = document.createElement('button');
      button.className = `category-btn ${state.activeCategory === cat ? 'active' : ''}`;
      button.dataset.category = cat;
      button.textContent = t.categories[cat] || cat;
      
      button.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        state.activeCategory = cat;
        state.currentPage = 1;
        updateAppView();
      });
      
      categoryTabs.appendChild(button);
    });
  }

  // --- 7. Event Listeners ---
  function setupEventListeners() {
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Language Toggles
    langArBtn.addEventListener('click', () => {
      if (state.activeLanguage !== 'ar') {
        state.activeLanguage = 'ar';
        localStorage.setItem('java_quiz_lang', 'ar');
        translateUI();
      }
    });

    langEnBtn.addEventListener('click', () => {
      if (state.activeLanguage !== 'en') {
        state.activeLanguage = 'en';
        localStorage.setItem('java_quiz_lang', 'en');
        translateUI();
      }
    });

    // Search Input
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      state.currentPage = 1;
      updateAppView();
    });

    // Mode Switchers
    modeQuizBtn.addEventListener('click', () => {
      setMode('quiz');
    });

    modeStudyBtn.addEventListener('click', () => {
      setMode('study');
    });

    // Pagination
    prevPageBtn.addEventListener('click', () => {
      if (state.currentPage > 1) {
        state.currentPage--;
        updateAppView();
        scrollToQuestions();
      }
    });

    nextPageBtn.addEventListener('click', () => {
      const totalFiltered = getFilteredQuestions().length;
      const totalPages = Math.ceil(totalFiltered / state.pageSize);
      if (state.currentPage < totalPages) {
        state.currentPage++;
        updateAppView();
        scrollToQuestions();
      }
    });

    // Scroll back to top
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function setMode(mode) {
    state.activeMode = mode;
    localStorage.setItem('java_quiz_mode', mode);
    updateModeButtonsUI();
    updateAppView();
  }

  function updateModeButtonsUI() {
    if (state.activeMode === 'quiz') {
      modeQuizBtn.classList.add('active');
      modeStudyBtn.classList.remove('active');
    } else {
      modeStudyBtn.classList.add('active');
      modeQuizBtn.classList.remove('active');
    }
  }

  function scrollToQuestions() {
    const dashboardElement = document.querySelector('.dashboard');
    const targetY = dashboardElement.offsetTop + dashboardElement.offsetHeight + 10;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  // --- 8. Question Filtering Logic ---
  function getFilteredQuestions() {
    return QUESTIONS_DATABASE.filter(q => {
      const matchesCategory = state.activeCategory === 'all' || q.category === state.activeCategory;
      
      const query = state.searchQuery;
      let matchesSearch = true;
      if (query) {
        const idStr = q.id.toString();
        const questionText = q.question.toLowerCase();
        const explanationText = q.explanation.toLowerCase();
        const categoryText = q.category.toLowerCase();
        const optionsText = q.options.join(' ').toLowerCase();
        
        matchesSearch = idStr.includes(query) || 
                        questionText.includes(query) || 
                        explanationText.includes(query) ||
                        categoryText.includes(query) || 
                        optionsText.includes(query);
      }
      
      return matchesCategory && matchesSearch;
    });
  }

  // --- 9. Java Code Highlighting Engine ---
  function highlightJavaCode(code) {
    if (!code) return "";
    
    let escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
      
    const strings = [];
    const comments = [];
    
    escaped = escaped.replace(/"(\\.|[^"\\])*"/g, (match) => {
      strings.push(`<span class="code-str">${match}</span>`);
      return `__JAVA_STR_${strings.length - 1}__`;
    });
    
    escaped = escaped.replace(/\/\/.*$/gm, (match) => {
      comments.push(`<span class="code-comment">${match}</span>`);
      return `__JAVA_COM_${comments.length - 1}__`;
    });
    
    const keywords = [
      'class', 'interface', 'extends', 'implements', 'import', 'package',
      'public', 'private', 'protected', 'static', 'final', 'void',
      'new', 'return', 'if', 'else', 'switch', 'case', 'break', 'default',
      'while', 'do', 'for', 'try', 'catch', 'throw', 'throws', 'continue'
    ];
    keywords.forEach(kw => {
      const regex = new RegExp(`\\b${kw}\\b`, 'g');
      escaped = escaped.replace(regex, `<span class="code-kw">${kw}</span>`);
    });
    
    const types = ['int', 'double', 'float', 'long', 'short', 'byte', 'char', 'boolean', 'String', 'System', 'out', 'println', 'print', 'Scanner'];
    types.forEach(t => {
      const regex = new RegExp(`\\b${t}\\b`, 'g');
      escaped = escaped.replace(regex, `<span class="code-type">${t}</span>`);
    });
    
    escaped = escaped.replace(/\b(\d+)\b/g, '<span class="code-num">$1</span>');
    
    strings.forEach((str, index) => {
      escaped = escaped.replace(`__JAVA_STR_${index}__`, str);
    });
    
    comments.forEach((com, index) => {
      escaped = escaped.replace(`__JAVA_COM_${index}__`, com);
    });
    
    return escaped;
  }

  // --- 10. Dynamic UI Render Pipeline ---
  function updateAppView() {
    const filtered = getFilteredQuestions();
    updateStatistics(filtered);
    renderQuestions(filtered);
    renderPagination(filtered.length);
  }

  function updateStatistics(filteredList) {
    const dbTotal = QUESTIONS_DATABASE.length;
    const currentSectionTotal = filteredList.length;
    statTotal.textContent = currentSectionTotal;
    
    let answeredInSection = 0;
    let correctInSection = 0;
    
    filteredList.forEach(q => {
      if (state.userAnswers[q.id]) {
        answeredInSection++;
        if (state.userAnswers[q.id].isCorrect) {
          correctInSection++;
        }
      }
    });
    
    statAnswered.textContent = answeredInSection;
    statCorrect.textContent = correctInSection;
    
    const scoreRate = answeredInSection > 0 ? Math.round((correctInSection / answeredInSection) * 100) : 0;
    statScore.textContent = `${scoreRate}%`;
    
    const overallAnswered = Object.keys(state.userAnswers).length;
    const progressVal = dbTotal > 0 ? Math.round((overallAnswered / dbTotal) * 100) : 0;
    
    progressPercent.textContent = `${progressVal}%`;
    progressBarFill.style.width = `${progressVal}%`;
  }

  function renderQuestions(filteredList) {
    questionsContainer.innerHTML = '';
    const t = TRANSLATIONS[state.activeLanguage];
    
    if (filteredList.length === 0) {
      questionsContainer.innerHTML = `
        <div class="question-card" style="text-align: center; padding: 50px 20px;">
          <h2 style="font-family: var(--font-arabic); color: var(--text-muted); margin-bottom: 10px;">${t.noMatches}</h2>
          <p style="font-family: var(--font-arabic); color: var(--text-muted); font-size: 0.95rem;">${t.noMatchesSub}</p>
        </div>
      `;
      return;
    }
    
    const startIdx = (state.currentPage - 1) * state.pageSize;
    const paginatedQuestions = filteredList.slice(startIdx, startIdx + state.pageSize);
    
    paginatedQuestions.forEach(q => {
      const isAnswered = !!state.userAnswers[q.id];
      const savedAns = state.userAnswers[q.id];
      
      const card = document.createElement('article');
      card.className = 'question-card';
      
      // Header
      const headerDiv = document.createElement('div');
      headerDiv.className = 'card-header';
      
      const idBadge = document.createElement('span');
      idBadge.className = 'question-id-badge';
      idBadge.textContent = t.questionIdBadge.replace('{id}', q.id);
      
      const catTag = document.createElement('span');
      catTag.className = 'category-tag';
      catTag.textContent = t.categories[q.category] || q.category;
      
      headerDiv.appendChild(idBadge);
      headerDiv.appendChild(catTag);
      card.appendChild(headerDiv);
      
      // Question Text
      const questionText = document.createElement('h3');
      questionText.className = 'question-text';
      questionText.textContent = q.question;
      card.appendChild(questionText);
      
      // Code Snippet block if exists
      if (q.code) {
        const codeContainer = document.createElement('div');
        codeContainer.className = 'code-block-container';
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.title = state.activeLanguage === 'ar' ? 'نسخ الكود' : 'Copy Code';
        copyBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        `;
        
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(q.code).then(() => {
            showToast();
          });
        });
        
        const codePre = document.createElement('pre');
        codePre.style.margin = '0';
        codePre.style.whiteSpace = 'pre-wrap';
        
        const codeTag = document.createElement('code');
        codeTag.innerHTML = highlightJavaCode(q.code);
        
        codePre.appendChild(codeTag);
        codeContainer.appendChild(copyBtn);
        codeContainer.appendChild(codePre);
        card.appendChild(codeContainer);
      }
      
      // Options Grid
      const optionsGrid = document.createElement('div');
      optionsGrid.className = 'options-grid';
      
      q.options.forEach((optText, optIdx) => {
        const letter = LETTER_MAP[optIdx];
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        
        const optLetterSpan = document.createElement('span');
        optLetterSpan.className = 'option-letter';
        optLetterSpan.textContent = letter;
        
        const optTextSpan = document.createElement('span');
        optTextSpan.textContent = optText;
        
        optionBtn.appendChild(optLetterSpan);
        optionBtn.appendChild(optTextSpan);
        
        if (state.activeMode === 'study') {
          if (letter === q.answer) {
            optionBtn.classList.add('correct');
          }
          optionBtn.style.cursor = 'default';
          optionBtn.disabled = true;
        } else {
          // Quiz Mode
          if (isAnswered) {
            optionBtn.disabled = true;
            optionBtn.style.cursor = 'default';
            
            if (letter === q.answer) {
              optionBtn.classList.add('correct');
            } else if (letter === savedAns.selectedLetter) {
              optionBtn.classList.add('incorrect');
            }
          } else {
            optionBtn.addEventListener('click', () => {
              handleAnswerSelection(q.id, letter, q.answer);
            });
          }
        }
        
        optionsGrid.appendChild(optionBtn);
      });
      card.appendChild(optionsGrid);
      
      // Action Bar & Explanation Drawer
      const actionBar = document.createElement('div');
      actionBar.className = 'action-bar';
      
      const explainBtn = document.createElement('button');
      explainBtn.className = 'explain-toggle-btn';
      explainBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
        ${t.showExplain}
      `;
      
      const drawer = document.createElement('div');
      drawer.className = 'explanation-drawer';
      
      const drawerContent = document.createElement('div');
      drawerContent.className = 'explanation-content';
      
      const expTitle = document.createElement('div');
      expTitle.className = 'explanation-title';
      expTitle.innerHTML = `${t.correctAnswerIs}<strong style="color: var(--correct); font-size: 1.3rem;">${q.answer}</strong>`;
      
      const expText = document.createElement('div');
      expText.className = 'explanation-text';
      expText.innerHTML = q.explanation;
      
      drawerContent.appendChild(expTitle);
      drawerContent.appendChild(expText);
      drawer.appendChild(drawerContent);
      
      const toggleExplanation = () => {
        const isOpen = drawer.classList.contains('open');
        if (isOpen) {
          drawer.classList.remove('open');
          explainBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            ${t.showExplain}
          `;
        } else {
          drawer.classList.add('open');
          explainBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            ${t.hideExplain}
          `;
        }
      };
      
      explainBtn.addEventListener('click', toggleExplanation);
      actionBar.appendChild(explainBtn);
      
      if (state.activeMode === 'study') {
        drawer.classList.add('open');
        explainBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
          ${t.hideExplain}
        `;
      } else if (!isAnswered) {
        explainBtn.style.display = 'none';
      }
      
      card.appendChild(actionBar);
      card.appendChild(drawer);
      
      questionsContainer.appendChild(card);
    });
  }

  function handleAnswerSelection(questionId, selectedLetter, correctAnswer) {
    const isCorrect = (selectedLetter === correctAnswer);
    
    state.userAnswers[questionId] = {
      selectedLetter: selectedLetter,
      isCorrect: isCorrect,
      timestamp: new Date().toISOString()
    };
    
    saveProgress();
    updateAppView();
  }

  function renderPagination(totalFilteredItems) {
    const totalPages = Math.ceil(totalFilteredItems / state.pageSize) || 1;
    const t = TRANSLATIONS[state.activeLanguage];
    
    if (state.currentPage > totalPages) {
      state.currentPage = totalPages;
    }
    
    pageInfoSpan.textContent = t.pageOf.replace('{current}', state.currentPage).replace('{total}', totalPages);
    
    prevPageBtn.disabled = (state.currentPage === 1);
    nextPageBtn.disabled = (state.currentPage === totalPages);
  }

  function showToast() {
    toastMsg.classList.add('show');
    setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 2000);
  }

  init();
});
