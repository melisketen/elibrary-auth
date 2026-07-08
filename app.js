document.addEventListener('DOMContentLoaded', () => {
  // --- MOCK DATABASE FOR UNIVERSITY & DEPARTMENTS ---
  const universityData = {
    "Harvard University": [
      "Computer Science",
      "Government & Political Science",
      "Economics",
      "History of Science",
      "Molecular & Cellular Biology"
    ],
    "Stanford University": [
      "Artificial Intelligence",
      "Mechanical Engineering",
      "Electrical Engineering",
      "Symbolic Systems",
      "Management Science & Engineering"
    ],
    "MIT": [
      "Aerospace Engineering",
      "Physics & Quantum Computing",
      "Mathematics",
      "Architecture & Design",
      "Biological Engineering"
    ],
    "Oxford University": [
      "Philosophy, Politics and Economics (PPE)",
      "Classical Archeology",
      "Jurisprudence (Law)",
      "English Language & Literature",
      "Experimental Psychology"
    ],
    "Istanbul Technical University": [
      "Computer Engineering",
      "Electronics & Communication",
      "Control & Automation Engineering",
      "Industrial Design",
      "Molecular Biology & Genetics"
    ],
    "Middle East Technical University": [
      "Aerospace Engineering",
      "Business Administration",
      "Software Engineering",
      "Industrial Engineering",
      "Physics"
    ]
  };

  // --- DOM ELEMENT REFERENCES ---
  // Tabs
  const tabSignIn = document.getElementById('tab-signin');
  const tabSignUp = document.getElementById('tab-signup');
  const signInWrapper = document.getElementById('signin-form-wrapper');
  const signUpWrapper = document.getElementById('signup-form-wrapper');
  
  // Forms
  const signInForm = document.getElementById('signin-form');
  const signUpForm = document.getElementById('signup-form');
  
  // Sign In inputs & elements
  const signInEmailInput = document.getElementById('signin-email');
  const signInPasswordInput = document.getElementById('signin-password');
  const signInRememberCheckbox = document.getElementById('signin-remember');
  const signInPasswordToggle = document.getElementById('signin-password-toggle');
  const signInSubmitBtn = document.getElementById('signin-submit-btn');
  const signInErrorBox = document.getElementById('signin-error');
  const signInErrorMessage = document.getElementById('signin-error-message');
  const signInSuccessBox = document.getElementById('signin-success');
  
  // Sign Up inputs & elements
  const signUpFirstName = document.getElementById('signup-firstname');
  const signUpLastName = document.getElementById('signup-lastname');
  const signUpStudentId = document.getElementById('signup-studentid');
  const signUpUniversitySelect = document.getElementById('signup-university');
  const signUpDepartmentSelect = document.getElementById('signup-department');
  const signUpEmailInput = document.getElementById('signup-email');
  const signUpEmailWarning = document.getElementById('signup-email-warning');
  const signUpPasswordInput = document.getElementById('signup-password');
  const signUpPasswordToggle = document.getElementById('signup-password-toggle');
  const signUpSubmitBtn = document.getElementById('signup-submit-btn');
  const signUpSuccessBox = document.getElementById('signup-success');

  // --- 1. TAB SWITCHING LOGIC ---
  const switchTab = (activeTab, inactiveTab, showWrapper, hideWrapper) => {
    // Update active tab buttons
    activeTab.classList.add('active');
    activeTab.setAttribute('aria-selected', 'true');
    inactiveTab.classList.remove('active');
    inactiveTab.setAttribute('aria-selected', 'false');

    // Fade out active form wrapper first
    hideWrapper.classList.remove('active');
    
    // Smooth transition between forms:
    // Wait a brief period matching the transition duration to swap layouts
    setTimeout(() => {
      showWrapper.classList.add('active');
    }, 150);
  };

  tabSignIn.addEventListener('click', () => {
    switchTab(tabSignIn, tabSignUp, signInWrapper, signUpWrapper);
  });

  tabSignUp.addEventListener('click', () => {
    switchTab(tabSignUp, tabSignIn, signUpWrapper, signInWrapper);
  });

  // --- 2. PASSWORD VISIBILITY TOGGLER ---
  const setupPasswordToggle = (toggleBtn, passwordInput) => {
    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      
      const eyeOpenIcon = toggleBtn.querySelector('.eye-open');
      const eyeClosedIcon = toggleBtn.querySelector('.eye-closed');
      
      if (isPassword) {
        eyeOpenIcon.classList.add('hidden');
        eyeClosedIcon.classList.remove('hidden');
        toggleBtn.setAttribute('aria-label', 'Hide password');
      } else {
        eyeOpenIcon.classList.remove('hidden');
        eyeClosedIcon.classList.add('hidden');
        toggleBtn.setAttribute('aria-label', 'Show password');
      }
    });
  };

  setupPasswordToggle(signInPasswordToggle, signInPasswordInput);
  setupPasswordToggle(signUpPasswordToggle, signUpPasswordInput);

  // --- 3. DYNAMIC UNIVERSITY & DEPARTMENT DROPDOWNS ---
  // Populate Universities
  Object.keys(universityData).forEach(uniName => {
    const option = document.createElement('option');
    option.value = uniName;
    option.textContent = uniName;
    signUpUniversitySelect.appendChild(option);
  });

  // Update departments when university is selected
  signUpUniversitySelect.addEventListener('change', (e) => {
    const selectedUni = e.target.value;
    
    // Clear existing options
    signUpDepartmentSelect.innerHTML = '';
    
    if (selectedUni && universityData[selectedUni]) {
      // Enable selector
      signUpDepartmentSelect.removeAttribute('disabled');
      
      // Default select option
      const defaultOpt = document.createElement('option');
      defaultOpt.value = "";
      defaultOpt.textContent = "Select your Department";
      defaultOpt.disabled = true;
      defaultOpt.selected = true;
      signUpDepartmentSelect.appendChild(defaultOpt);
      
      // Populate corresponding departments
      universityData[selectedUni].forEach(deptName => {
        const option = document.createElement('option');
        option.value = deptName;
        option.textContent = deptName;
        signUpDepartmentSelect.appendChild(option);
      });
    } else {
      // Disable selector and reset default text
      signUpDepartmentSelect.setAttribute('disabled', 'true');
      const defaultOpt = document.createElement('option');
      defaultOpt.value = "";
      defaultOpt.textContent = "Select a University first";
      defaultOpt.disabled = true;
      defaultOpt.selected = true;
      signUpDepartmentSelect.appendChild(defaultOpt);
    }
  });

  // --- 4. STRICT EMAIL VALIDATION FOR SIGN UP ---
  const validateSignUpEmail = () => {
    const emailVal = signUpEmailInput.value.trim().toLowerCase();
    
    if (emailVal === '') {
      signUpEmailWarning.classList.add('hidden');
      signUpSubmitBtn.setAttribute('disabled', 'true');
      return false;
    }
    
    // Regex checking if it ends with .edu or .edu.tr
    const isValidUniEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(edu|edu\.tr)$/i.test(emailVal);
    
    if (isValidUniEmail) {
      signUpEmailWarning.classList.add('hidden');
      signUpSubmitBtn.removeAttribute('disabled');
      signUpEmailInput.classList.remove('invalid-input');
      return true;
    } else {
      signUpEmailWarning.classList.remove('hidden');
      signUpSubmitBtn.setAttribute('disabled', 'true');
      signUpEmailInput.classList.add('invalid-input');
      return false;
    }
  };

  signUpEmailInput.addEventListener('input', validateSignUpEmail);

  // --- 5. ASYNC FORM SUBMISSION SIMULATIONS (BACKEND-READY) ---

  // Helper helper to toggle loader spinner state on submit buttons
  const setButtonLoadingState = (buttonElement, isLoading) => {
    const btnText = buttonElement.querySelector('.btn-text');
    const spinner = buttonElement.querySelector('.spinner');
    
    if (isLoading) {
      buttonElement.setAttribute('disabled', 'true');
      btnText.style.opacity = '0.5';
      spinner.classList.remove('hidden');
    } else {
      buttonElement.removeAttribute('disabled');
      btnText.style.opacity = '1';
      spinner.classList.add('hidden');
    }
  };

  // --- SIGN IN FORM SUBMIT ---
  signInForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Reset alert notifications
    signInErrorBox.classList.add('hidden');
    signInSuccessBox.classList.add('hidden');
    
    const email = signInEmailInput.value.trim();
    const password = signInPasswordInput.value;
    const rememberMe = signInRememberCheckbox.checked;
    
    // Front-end Pre-Validation checks
    if (!email || !password) {
      showSignInError("All fields are required.");
      return;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showSignInError("Please enter a valid email structure.");
      return;
    }

    // ----------------------------------------------------------------
    // ROLE DETECTION — Professor / Faculty routing
    // Runs BEFORE the mock API call so it can short-circuit if needed.
    //
    // Rules:
    //   • Email ends with  @prof.edu          → Professor role
    //   • Email is exactly editor@edu.tr      → Professor role (editor)
    //   • Anything else that passes validation → Student role
    // ----------------------------------------------------------------
    const emailLower = email.toLowerCase();
    const isProfessor =
      emailLower.endsWith('@prof.edu') ||
      emailLower === 'editor@edu.tr';

    if (isProfessor) {
      // Run the faculty loading flow instead of the normal student flow
      setButtonLoadingState(signInSubmitBtn, true);
      console.log(`🎓 [Role Detection] Faculty account detected for: ${email}`);
      await loadProfessorDashboard(email);
      setButtonLoadingState(signInSubmitBtn, false);
      return; // Stop — do not continue to student API call below
    }
    
    // Collect data to pass to simulated API call
    const signInPayload = {
      action: "signin",
      email: email,
      password: password, // In production, this would be transmitted over secure HTTPS
      remember: rememberMe
    };
    
    // Log target payload object for backend integration
    console.log("🚀 [Frontend-First] Sign-In payload ready for PHP/MySQL endpoint:", signInPayload);
    
    setButtonLoadingState(signInSubmitBtn, true);
    
    try {
      // Simulate API Fetch Call (Network Delay)
      const response = await mockAuthAPI(signInPayload);
      
      if (response.success) {
        signInSuccessBox.classList.remove('hidden');
        console.log("✅ Sign-In Successful! API Response:", response.data);
        
        // Disable forms
        signInEmailInput.setAttribute('disabled', 'true');
        signInPasswordInput.setAttribute('disabled', 'true');
        signInSubmitBtn.setAttribute('disabled', 'true');

        // Redirect to dashboard after a brief delay for UX
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1500);
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      showSignInError(err.message || "An unexpected server error occurred. Please try again.");
      console.error("❌ Sign-In Failed:", err.message);
    } finally {
      setButtonLoadingState(signInSubmitBtn, false);
    }
  });

  // ----------------------------------------------------------------
  // PROFESSOR DASHBOARD LOADER
  // Called when a faculty/editor email is detected at sign-in.
  // Simulates a 1.5s auth delay (matching student UX), then redirects.
  // Replace window.location.href with your real routing logic when
  // wiring up a PHP/MySQL backend.
  // ----------------------------------------------------------------
  const loadProfessorDashboard = (email) => {
    return new Promise((resolve) => {
      console.log("🏛️  [Faculty Auth] Redirecting to Advanced Professor Panel...");

      // Show the same success box the student flow uses, but re-label it
      const successMsgEl = signInSuccessBox.querySelector('p, span, .alert-message');
      if (successMsgEl) {
        successMsgEl.textContent = `Welcome, Professor. Loading your Faculty Portal…`;
      }
      signInSuccessBox.classList.remove('hidden');

      // Disable inputs while transitioning
      signInEmailInput.setAttribute('disabled', 'true');
      signInPasswordInput.setAttribute('disabled', 'true');

      setTimeout(() => {
        console.log("✅ [Faculty Auth] Professor session ready. Email:", email);
        window.location.href = "professor-dashboard.html";
        resolve();
      }, 1500);
    });
  };

  const showSignInError = (message) => {
    signInErrorMessage.textContent = message;
    signInErrorBox.classList.remove('hidden');
  };

  // --- SIGN UP FORM SUBMIT ---
  signUpForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    signUpSuccessBox.classList.add('hidden');
    
    const firstName = signUpFirstName.value.trim();
    const lastName = signUpLastName.value.trim();
    const studentId = signUpStudentId.value.trim();
    const university = signUpUniversitySelect.value;
    const department = signUpDepartmentSelect.value;
    const email = signUpEmailInput.value.trim();
    const password = signUpPasswordInput.value;
    
    // Validate forms values
    if (!firstName || !lastName || !studentId || !university || !department || !email || !password) {
      alert("Please fill in all registration fields.");
      return;
    }
    
    if (password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }
    
    // Collect data to pass to simulated API call
    const signUpPayload = {
      action: "signup",
      first_name: firstName,
      last_name: lastName,
      student_id: studentId,
      university: university,
      department: department,
      email: email,
      password: password
    };
    
    // Log target payload object for backend integration
    console.log("🚀 [Frontend-First] Sign-Up payload ready for PHP/MySQL endpoint:", signUpPayload);
    
    setButtonLoadingState(signUpSubmitBtn, true);
    
    try {
      // Simulate API Fetch Call (Network Delay)
      const response = await mockAuthAPI(signUpPayload);
      
      if (response.success) {
        signUpSuccessBox.classList.remove('hidden');
        console.log("✅ Sign-Up Successful! API Response:", response.data);
        
        // Reset form controls
        signUpForm.reset();
        signUpDepartmentSelect.setAttribute('disabled', 'true');
        signUpSubmitBtn.setAttribute('disabled', 'true');
        
        // Auto-redirect to Sign In tab after 2.5s for seamless UX
        setTimeout(() => {
          signUpSuccessBox.classList.add('hidden');
          tabSignIn.click();
          // Pre-populate email in Sign In for user convenience
          signInEmailInput.value = email;
          signInPasswordInput.focus();
        }, 2500);
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      alert(err.message || "Registration failed. Try again.");
      console.error("❌ Sign-Up Failed:", err.message);
    } finally {
      setButtonLoadingState(signUpSubmitBtn, false);
    }
  });

  // --- 6. MOCK API SERVICE SKELETON (PROMISE DELAY) ---
  const mockAuthAPI = (payload) => {
    return new Promise((resolve, reject) => {
      // Simulate network request duration
      setTimeout(() => {
        if (payload.action === 'signin') {
          // Mock login validation rules
          // For testing error simulation: any email starting with 'error' will fail.
          if (payload.email.startsWith('error@')) {
            resolve({
              success: false,
              message: "This account has been temporarily locked due to multiple login failures. Contact library support."
            });
          } else if (payload.password === 'wrongpass') {
            resolve({
              success: false,
              message: "Invalid credentials. Please verify your email and password."
            });
          } else {
            // Determine role from email for backend-ready response
            const isProf =
              payload.email.toLowerCase().endsWith('@prof.edu') ||
              payload.email.toLowerCase() === 'editor@edu.tr';

            resolve({
              success: true,
              data: {
                userId: isProf ? "P2026-001" : "U2026-981",
                name: isProf ? "Prof. Dr. Alex Jones" : "Alex Morgan",
                email: payload.email,
                role: isProf ? "professor" : "student",
                token: "jwt_session_token_example_hash_98721381"
              }
            });
          }
        } else if (payload.action === 'signup') {
          // Mock signup validation rules
          // For testing: simulating duplicate student id check
          if (payload.student_id === '999') {
            resolve({
              success: false,
              message: "A student account with this ID is already registered."
            });
          } else {
            resolve({
              success: true,
              data: {
                message: "Registration success",
                registered_email: payload.email,
                id: Math.floor(Math.random() * 10000)
              }
            });
          }
        } else {
          reject(new Error("Invalid API Action Request."));
        }
      }, 1500);
    });
  };
});
