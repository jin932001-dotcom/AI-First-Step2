// ==========================================
// AI First Step - Core JavaScript Application
// ==========================================

// Global Application State (Pre-populated for UX Demo)
const AppState = {
  user: {
    name: "제이",
    avatar: "😊"
  },
  learning: {
    progress: 30, // Current progress percentage
    steps: [
      { id: 1, title: "생성형 AI란?", desc: "기본 개념과 작동 원리", completed: true },
      { id: 2, title: "좋은 질문 만들기", desc: "원하는 답변을 얻는 질문법", completed: false },
      { id: 3, title: "AI 답변 이해하기", desc: "답변 분석 및 유의점", completed: false },
      { id: 4, title: "실습", desc: "첫 번째 프롬프트 작성", completed: false }
    ]
  },
  review: {
    checklist: [
      { id: "review-1", text: "첫 질문 작성하기", completed: true },
      { id: "review-2", text: "두 번째 질문 작성하기", completed: true },
      { id: "review-3", text: "실습 완료 확인하기", completed: false }
    ],
    get progress() {
      const completed = this.checklist.filter(item => item.completed).length;
      return Math.round((completed / this.checklist.length) * 100);
    }
  },
  metrics: {
    queries: 42,
    lessons: 15
  },
  currentScreen: "screen-splash"
};

// Screen Navigation Controller
function navigateTo(screenId) {
  console.log(`Navigating to: ${screenId}`);
  
  // Hide all screens
  const screens = document.querySelectorAll('.screen-container');
  screens.forEach(screen => {
    screen.classList.remove('active');
    screen.classList.remove('fade-in');
  });

  // Show target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    targetScreen.classList.add('fade-in');
    AppState.currentScreen = screenId;
  }

  // Handle Tab Bar visibility
  const bottomTabBar = document.getElementById('bottom-tab-bar');
  const noTabBarScreens = ['screen-splash', 'screen-login'];
  
  if (noTabBarScreens.includes(screenId)) {
    bottomTabBar.classList.add('hidden');
  } else {
    bottomTabBar.classList.remove('hidden');
    // Highlight the active tab item based on active screen
    updateActiveTab(screenId);
  }
}

// Update Active Tab visually in Bottom Navigation Bar
function updateActiveTab(screenId) {
  const tabs = document.querySelectorAll('.tab-item');
  tabs.forEach(tab => {
    tab.classList.remove('active');
    
    const target = tab.getAttribute('data-target');
    // Map screen IDs to navigation targets
    if (
      (target === 'home' && screenId === 'screen-home') ||
      (target === 'study' && screenId === 'screen-study') ||
      (target === 'ask' && (screenId === 'screen-ask' || screenId === 'screen-answer')) ||
      (target === 'mypage' && (screenId === 'screen-mypage' || screenId === 'screen-review'))
    ) {
      tab.classList.add('active');
    }
  });
}

// Bind Navigation to Bottom Tab Items
function initNavigation() {
  const tabs = document.querySelectorAll('.tab-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      if (target === 'home') navigateTo('screen-home');
      else if (target === 'study') navigateTo('screen-study');
      else if (target === 'ask') navigateTo('screen-ask');
      else if (target === 'mypage') navigateTo('screen-mypage');
    });
  });
}

// Initialize Application when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  
  // Splash Screen -> Login Screen
  const btnStart = document.getElementById('btn-splash-start');
  if (btnStart) {
    btnStart.addEventListener('click', () => {
      navigateTo('screen-login');
    });
  }

  // Login Screen navigation
  const btnLoginSubmit = document.getElementById('btn-login-submit');
  if (btnLoginSubmit) {
    btnLoginSubmit.addEventListener('click', () => {
      // Mock validation/login success
      navigateTo('screen-home');
    });
  }

  const btnLoginGuest = document.getElementById('btn-login-guest');
  if (btnLoginGuest) {
    btnLoginGuest.addEventListener('click', () => {
      navigateTo('screen-home');
    });
  }

  // Home Screen Card & Menu navigation
  const cardRecommend = document.getElementById('card-recommend');
  if (cardRecommend) {
    cardRecommend.addEventListener('click', () => {
      navigateTo('screen-ask');
    });
  }

  const menuStudy = document.getElementById('menu-study');
  if (menuStudy) {
    menuStudy.addEventListener('click', () => {
      navigateTo('screen-study');
    });
  }

  const menuAsk = document.getElementById('menu-ask');
  if (menuAsk) {
    menuAsk.addEventListener('click', () => {
      navigateTo('screen-ask');
    });
  }

  const menuReview = document.getElementById('menu-review');
  if (menuReview) {
    menuReview.addEventListener('click', () => {
      navigateTo('screen-review');
    });
  }

  // Study Screen actions navigation
  const btnStepActions = document.querySelectorAll('.btn-step-action');
  btnStepActions.forEach(btn => {
    btn.addEventListener('click', () => {
      const step = btn.getAttribute('data-step');
      // Step 2 (좋은 질문 만들기) or Step 4 (실습) navigate to Ask screen
      if (step === "2" || step === "4") {
        navigateTo('screen-ask');
      } else if (step === "1") {
        // Redo step 1
        alert("1단계 완료 항목입니다. 학습 내용을 다시 검토할 수 있습니다.");
      } else {
        navigateTo('screen-ask');
      }
    });
  });

  // Question (Ask) Screen Interactions
  const btnMic = document.getElementById('btn-mic');
  const askInput = document.getElementById('ask-input');
  const micStatusText = document.querySelector('.mic-status-text');

  if (btnMic && askInput && micStatusText) {
    let isRecording = false;
    btnMic.addEventListener('click', () => {
      isRecording = !isRecording;
      if (isRecording) {
        btnMic.classList.add('recording');
        micStatusText.textContent = "듣고 있어요... 말씀하세요";
        askInput.value = "";
        
        // Simulating voice typing
        setTimeout(() => {
          if (isRecording) {
            askInput.value = "스마트폰을 더 쉽게 사용하는 법을 알려주세요.";
            btnMic.classList.remove('recording');
            micStatusText.textContent = "누르고 말하기";
            isRecording = false;
          }
        }, 2200);
      } else {
        btnMic.classList.remove('recording');
        micStatusText.textContent = "누르고 말하기";
      }
    });
  }

  // Click on recommendation chips to populate the text input
  const presetChips = document.querySelectorAll('.preset-chip');
  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      if (askInput) {
        askInput.value = query;
        // visual highlight animation
        askInput.classList.add('fade-in');
        setTimeout(() => askInput.classList.remove('fade-in'), 500);
      }
    });
  });

  // Question Submission -> AI Answer Screen
  const btnAskSubmit = document.getElementById('btn-ask-submit');
  if (btnAskSubmit) {
    btnAskSubmit.addEventListener('click', () => {
      if (askInput && !askInput.value.trim()) {
        alert("질문을 입력하거나 추천 질문을 선택해 주세요!");
        return;
      }
      navigateTo('screen-answer');
    });
  }

  // AI Answer Screen navigation
  const btnAnswerRetry = document.getElementById('btn-answer-retry');
  if (btnAnswerRetry) {
    btnAnswerRetry.addEventListener('click', () => {
      if (askInput) askInput.value = ""; // clear input
      navigateTo('screen-ask');
    });
  }

  const btnAnswerSave = document.getElementById('btn-answer-save');
  if (btnAnswerSave) {
    btnAnswerSave.addEventListener('click', () => {
      // Navigate to Review Screen
      navigateTo('screen-review');
    });
  }

  // Review Screen Interactions
  const chkPractice = document.getElementById('chk-practice');
  const labelPractice = document.getElementById('item-review-practice');
  if (chkPractice && labelPractice) {
    chkPractice.addEventListener('change', () => {
      if (chkPractice.checked) {
        labelPractice.classList.add('completed');
        labelPractice.querySelector('.custom-checkbox').textContent = "✓";
        // Optionally update progress to 100% complete
        const pctVal = document.querySelector('.progress-percent-val');
        const motivation = document.querySelector('.progress-motivation');
        const fillBar = document.querySelector('.progress-card-highlight .progress-bar-fill');
        if (pctVal && motivation && fillBar) {
          pctVal.textContent = "100%";
          fillBar.style.width = "100%";
          motivation.textContent = "축하합니다! 오늘 과정의 모든 복습을 마쳤습니다 🎉";
        }
      } else {
        labelPractice.classList.remove('completed');
        labelPractice.querySelector('.custom-checkbox').textContent = "";
        const pctVal = document.querySelector('.progress-percent-val');
        const motivation = document.querySelector('.progress-motivation');
        const fillBar = document.querySelector('.progress-card-highlight .progress-bar-fill');
        if (pctVal && motivation && fillBar) {
          pctVal.textContent = "80%";
          fillBar.style.width = "80%";
          motivation.textContent = "참 잘하셨어요! 조금만 더 하면 오늘 과정이 끝납니다.";
        }
      }
    });
  }

  const btnReviewContinue = document.getElementById('btn-review-continue');
  if (btnReviewContinue) {
    btnReviewContinue.addEventListener('click', () => {
      navigateTo('screen-study');
    });
  }

  // My Page Screen Interactions
  const btnLogout = document.getElementById('btn-logout');
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      // Navigate to Login screen and reset state/inputs
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      if (emailInput) emailInput.value = "";
      if (passInput) passInput.value = "";
      navigateTo('screen-login');
    });
  }

  const btnEditProfile = document.getElementById('btn-edit-profile');
  if (btnEditProfile) {
    btnEditProfile.addEventListener('click', () => {
      alert("프로토타입: 내 정보 수정 화면 준비 중입니다.");
    });
  }

  // Start by entering the Splash Screen
  navigateTo('screen-splash');
});
