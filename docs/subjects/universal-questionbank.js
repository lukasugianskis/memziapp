import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCCVCdehMJHuPCN_YblbANoY_wxplCZY6o",
  authDomain: "memzi-app.firebaseapp.com",
  projectId: "memzi-app",
  storageBucket: "memzi-app.firebasestorage.app",
  messagingSenderId: "349085053833",
  appId: "1:349085053833:web:453159a83aef206ff02758",
  measurementId: "G-64N2KVKC42"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const subjectFromPath = window.location.pathname.split('/').filter(Boolean)[2] || 'chemistry';
const subjectName = subjectFromPath.charAt(0).toUpperCase() + subjectFromPath.slice(1);

const params = new URLSearchParams(window.location.search);
const topicSlug = params.get('topic') || '';
const topicData = TOPIC_VALUES[topicSlug] || { name: subjectName, questions: [] };
const SIDEBAR_STATE_KEY = 'memzi_topic_sidebar_collapsed';

let currentUser = null;

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  if (topicSlug) renderQuestions();
});

document.getElementById('topicName').textContent = topicData.name + ' Questionbank';
const topicNameElement = document.querySelector('topic-name');
if (topicNameElement) topicNameElement.textContent = topicData.name;

document.getElementById('backLink').href = `../?topic=${topicSlug}`;

function applySidebarState(collapsed) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  const toggleBtn = document.getElementById('sidebarToggleBtn');
  if (!toggleBtn) return;
  toggleBtn.setAttribute('aria-label', collapsed ? 'Expand topic sidebar' : 'Collapse topic sidebar');
}

function syncCollapsedRailDivider(collapsed) {
  const railFrame = document.querySelector('#collapsed-sidebar-mount iframe');
  railFrame?.contentWindow?.postMessage({
    type: 'memzi-collapsed-sidebar-border',
    hide: collapsed
  }, '*');
}

const savedSidebarState = false;
localStorage.setItem(SIDEBAR_STATE_KEY, '0');
applySidebarState(savedSidebarState);
syncCollapsedRailDivider(savedSidebarState);

const collapsedRailFrame = document.querySelector('#collapsed-sidebar-mount iframe');
if (collapsedRailFrame) {
  collapsedRailFrame.addEventListener('load', () => {
    syncCollapsedRailDivider(document.body.classList.contains('sidebar-collapsed'));
  });
}

const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
if (sidebarToggleBtn) {
  // Set tooltip text based on OS
  const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
  const shortcut = isMac ? '\u2318U' : 'Ctrl+U';
  sidebarToggleBtn.setAttribute('data-tooltip', `Toggle Sidebar ${shortcut}`);

  const toggleSidebar = () => {
    const isCollapsed = !document.body.classList.contains('sidebar-collapsed');
    localStorage.setItem(SIDEBAR_STATE_KEY, isCollapsed ? '1' : '0');
    applySidebarState(isCollapsed);
    syncCollapsedRailDivider(isCollapsed);
  };

  sidebarToggleBtn.addEventListener('click', toggleSidebar);

  document.addEventListener('keydown', (event) => {
    const isShortcut = (isMac ? event.metaKey : event.ctrlKey)
      && !event.shiftKey
      && !event.altKey
      && event.key.toLowerCase() === 'u';
    if (!isShortcut) return;

    const target = event.target;
    const isTyping = target && (
      target.tagName === 'INPUT'
      || target.tagName === 'TEXTAREA'
      || target.isContentEditable
    );
    if (isTyping) return;

    event.preventDefault();
    toggleSidebar();
  });
}

const FAVORITES_KEY = `memzi_favorites_${topicSlug}`;
const COMPLETED_KEY = `memzi_completed_${topicSlug}`;
const ANSWERED_KEY = `memzi_answered_${topicSlug}`;
const SELECTIONS_KEY = `memzi_selections_${topicSlug}`;

async function getFavorites() {
  if (!currentUser) {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  }
  try {
    const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data().favorites || []) : [];
  } catch {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  }
}

async function saveFavorite(questionId) {
  const favorites = await getFavorites();
  const index = favorites.indexOf(questionId);
  if (index === -1) favorites.push(questionId);
  else favorites.splice(index, 1);

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

  if (currentUser) {
    try {
      const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
      const completed = await getCompleted();
      await setDoc(docRef, { favorites, completed }, { merge: true });
    } catch {}
  }
  return !favorites.includes(questionId);
}

async function getCompleted() {
  if (!currentUser) {
    const completed = localStorage.getItem(COMPLETED_KEY);
    return completed ? JSON.parse(completed) : [];
  }
  try {
    const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data().completed || []) : [];
  } catch {
    const completed = localStorage.getItem(COMPLETED_KEY);
    return completed ? JSON.parse(completed) : [];
  }
}

async function toggleCompleted(questionId) {
  const completed = await getCompleted();
  const index = completed.indexOf(questionId);
  if (index === -1) completed.push(questionId);
  else completed.splice(index, 1);

  localStorage.setItem(COMPLETED_KEY, JSON.stringify(completed));

  if (currentUser) {
    try {
      const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
      const favorites = await getFavorites();
      await setDoc(docRef, { completed, favorites }, { merge: true });
    } catch {}
  }
  return completed.includes(questionId);
}

async function getAnswered() {
  if (!currentUser) {
    const answered = localStorage.getItem(ANSWERED_KEY);
    return answered ? JSON.parse(answered) : [];
  }
  try {
    const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data().answered || []) : [];
  } catch {
    const answered = localStorage.getItem(ANSWERED_KEY);
    return answered ? JSON.parse(answered) : [];
  }
}

async function saveAnswered(questionId) {
  const answered = await getAnswered();
  if (!answered.includes(questionId)) answered.push(questionId);

  localStorage.setItem(ANSWERED_KEY, JSON.stringify(answered));

  if (currentUser) {
    try {
      const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
      const favorites = await getFavorites();
      const completed = await getCompleted();
      await setDoc(docRef, { answered, favorites, completed }, { merge: true });
    } catch {}
  }
}

async function getSelections() {
  if (!currentUser) {
    const selections = localStorage.getItem(SELECTIONS_KEY);
    return selections ? JSON.parse(selections) : {};
  }
  try {
    const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data().selections || {}) : {};
  } catch {
    const selections = localStorage.getItem(SELECTIONS_KEY);
    return selections ? JSON.parse(selections) : {};
  }
}

async function saveCorrectAnswer(questionId) {
  if (!currentUser) return;

  try {
    const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
    const snap = await getDoc(docRef);
    const data = snap.exists() ? snap.data() : {};
    const correctAnswers = data.correctAnswers || [];

    if (!correctAnswers.includes(questionId)) {
      correctAnswers.push(questionId);
      await setDoc(docRef, { correctAnswers }, { merge: true });
    }
  } catch {}
}

async function saveSelection(questionId, optionIndex) {
  const selections = await getSelections();
  selections[questionId] = optionIndex;

  localStorage.setItem(SELECTIONS_KEY, JSON.stringify(selections));

  if (currentUser) {
    try {
      const docRef = doc(db, 'users', currentUser.uid, 'topics', topicSlug);
      const favorites = await getFavorites();
      const completed = await getCompleted();
      const answered = await getAnswered();
      await setDoc(docRef, { selections, favorites, completed, answered }, { merge: true });
    } catch {}
  }
}

function renderQuestionItem(q, isFavorite = false, isCompleted = false, savedSelection = undefined) {
  let questionStateClass = '';
  if (savedSelection !== undefined) {
    questionStateClass = savedSelection === q.correct ? 'correct' : 'wrong';
  }

  return `
    <div class="question-item ${isFavorite ? 'favorite-highlight' : ''} ${isCompleted ? 'completed' : ''} ${questionStateClass}" data-question-id="${q.id}">
      <div class="question-header">
        <div class="question-header-left">
          <span class="question-number">Question ${q.id}</span>
          <span class="meta-badge">${q.paper || 'Paper 1'}</span>
          <span class="meta-badge">${q.difficulty || 'Easy'}</span>
        </div>
        <div class="question-actions">
          <button class="action-btn correct-btn ${isCompleted ? 'completed-btn' : ''}" data-label="${isCompleted ? 'Completed' : 'Mark as completed'}" onclick="toggleQuestionCompleted(event, ${q.id})"><i class="fa-solid fa-circle-check"></i></button>
          <button class="action-btn favorite-btn ${isFavorite ? 'favorited' : ''}" data-label="Bookmark" data-question-id="${q.id}" onclick="toggleFavorite(event, ${q.id})">
           <i class="fa-solid fa-book-bookmark"></i>
          </button>
          <button class="action-btn" data-label="Fullscreen" onclick="toggleQuestionFullscreen(event, ${q.id})"><i class="fa-solid fa-expand"></i></button>
          <button class="action-btn video-btn" data-label="Video" onclick="openQuestionVideo(event, ${q.id})"><i class="fa-solid fa-video"></i></button>
          <button class="action-btn answer-btn" data-label="Reveal Answer" onclick="toggleAnswerReveal(event, ${q.id}, ${q.correct})"><i class="fa-solid fa-eye"></i></button>
          <button class="action-btn" data-label="More" onclick="openQuestionMore(event, ${q.id})"><i class="fa-solid fa-ellipsis"></i></button>
        </div>
      </div>
      <div class="question-text">${q.text}</div>
      <div class="answer-options">
        ${q.options.map((option, oIndex) => {
          const isSelected = savedSelection === oIndex;
          const isCorrect = oIndex === q.correct;
          return `
          <div class="answer-option ${isSelected ? (isCorrect ? 'correct' : 'incorrect') : ''}" data-option-index="${oIndex}" onclick="selectAnswer(${q.id}, ${oIndex}, ${q.correct})">
            <div class="answer-option-circle">${String.fromCharCode(65 + oIndex)}</div>
            <span>${option}</span>
          </div>
        `;
        }).join('')}
      </div>
    </div>
  `;
}

function showSkeletonLoader() {
  const container = document.getElementById('questionbankContainer');
  let skeletonHTML = '<div class="questionbank-container">';
  skeletonHTML += '<div class="skeleton-loader short"></div>';
  for (let i = 0; i < 4; i++) skeletonHTML += '<div class="skeleton-loader"></div>';
  skeletonHTML += '</div>';
  container.innerHTML = skeletonHTML;
}

async function renderQuestions() {
  const container = document.getElementById('questionbankContainer');
  showSkeletonLoader();
  const startTime = Date.now();

  if (!topicData.questions || topicData.questions.length === 0) {
    container.innerHTML = '<div class="questionbank-container"><p style="color: #737373; padding: 7px; margin: 0;">No questions available for this topic yet.</p></div>';
    return;
  }

  const favorites = await getFavorites();
  const completed = await getCompleted();
  const selections = await getSelections();
  const favoriteQuestions = topicData.questions.filter(q => favorites.includes(q.id));
  const otherQuestions = topicData.questions.filter(q => !favorites.includes(q.id));

  let questionsHTML = '<div class="questionbank-container">';
  if (favoriteQuestions.length > 0) {
    questionsHTML += '<div class="divider">Favorites</div>';
    questionsHTML += favoriteQuestions.map(q => renderQuestionItem(q, true, completed.includes(q.id), selections[q.id])).join('');
    questionsHTML += '<div class="divider">Questions</div>';
  }
  questionsHTML += otherQuestions.map(q => renderQuestionItem(q, false, completed.includes(q.id), selections[q.id])).join('');
  questionsHTML += '</div>';

  container.innerHTML = questionsHTML;
}

window.selectAnswer = async function(questionId, optionIndex, correctIndex) {
  const question = document.querySelector(`[data-question-id="${questionId}"]`);
  if (!question) return;

  const options = question.querySelectorAll('.answer-option');
  const completedBtn = question.querySelector('.correct-btn');

  options.forEach(opt => opt.classList.remove('correct', 'incorrect'));

  const selectedOption = options[optionIndex];
  if (optionIndex === correctIndex) {
    selectedOption.classList.add('correct');
    question.classList.remove('wrong');
    question.classList.add('correct');

    if (completedBtn) {
      completedBtn.classList.add('completed-btn');
      completedBtn.title = 'Completed';
    }
    question.classList.add('completed');

    const completed = await getCompleted();
    if (!completed.includes(questionId)) await toggleCompleted(questionId);
    await saveCorrectAnswer(questionId);
  } else {
    selectedOption.classList.add('incorrect');
    question.classList.remove('correct');
    question.classList.add('wrong');

    if (completedBtn) {
      completedBtn.classList.remove('completed-btn');
      completedBtn.title = 'Mark as completed';
    }
    question.classList.remove('completed');

    const completed = await getCompleted();
    if (completed.includes(questionId)) await toggleCompleted(questionId);
  }

  await saveSelection(questionId, optionIndex);
  await saveAnswered(questionId);
};

window.toggleFavorite = async function(event, questionId) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const isFavorite = btn.classList.contains('favorited');
  const question = document.querySelector(`[data-question-id="${questionId}"]`);

  await saveFavorite(questionId);
  btn.classList.toggle('favorited');

  if (question) question.classList.toggle('favorite-highlight', !isFavorite);
};

window.toggleQuestionCompleted = async function(event, questionId) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const question = document.querySelector(`[data-question-id="${questionId}"]`);
  if (!question) return;

  const nowCompleted = await toggleCompleted(questionId);
  question.classList.toggle('completed', nowCompleted);
  btn.classList.toggle('completed-btn', nowCompleted);
  btn.title = nowCompleted ? 'Completed' : 'Mark as completed';
};

window.toggleQuestionFullscreen = async function(event, questionId) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const question = document.querySelector(`[data-question-id="${questionId}"]`);
  if (!question) return;

  try {
    if (document.fullscreenElement === question) await document.exitFullscreen();
    else await question.requestFullscreen();
  } catch {}

  const isFull = document.fullscreenElement === question;
  const icon = btn.querySelector('i');
  if (icon) {
    icon.classList.toggle('fa-expand', !isFull);
    icon.classList.toggle('fa-compress', isFull);
  }
  btn.title = isFull ? 'Exit Fullscreen' : 'Fullscreen';
};

window.openQuestionVideo = function(event, questionId) {
  event.stopPropagation();
  const question = document.querySelector(`[data-question-id="${questionId}"]`);
  if (!question) return;
  const text = question.querySelector('.question-text')?.textContent?.trim() || '';
  const search = `IGCSE ${subjectName} ${topicData.name} ${text}`;
  window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(search)}`, '_blank', 'noopener,noreferrer');
};

window.toggleAnswerReveal = function(event, questionId, correctIndex) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const question = document.querySelector(`[data-question-id="${questionId}"]`);
  if (!question) return;

  const options = question.querySelectorAll('.answer-option');
  const correctOption = options[correctIndex];
  if (!correctOption) return;

  const isRevealed = correctOption.classList.contains('revealed');
  options.forEach(option => option.classList.remove('revealed'));

  if (!isRevealed) correctOption.classList.add('revealed');

  btn.classList.toggle('revealed-btn', !isRevealed);
  const icon = btn.querySelector('i');
  if (icon) {
    icon.classList.toggle('fa-eye', isRevealed);
    icon.classList.toggle('fa-eye-slash', !isRevealed);
  }
  btn.title = !isRevealed ? 'Hide Answer' : 'Reveal Answer';
};

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  }
}

window.openQuestionMore = async function(event, questionId) {
  event.stopPropagation();
  const question = document.querySelector(`[data-question-id="${questionId}"]`);
  if (!question) return;

  const text = question.querySelector('.question-text')?.textContent?.trim() || '';
  const options = [...question.querySelectorAll('.answer-option span')].map(el => el.textContent.trim());
  const payload = `Question ${questionId}\n${text}\n\nOptions:\n${options.map((opt, i) => `${String.fromCharCode(65 + i)}. ${opt}`).join('\n')}`;
  const copied = await copyToClipboard(payload);

  if (copied) {
    const oldTitle = event.currentTarget.title;
    event.currentTarget.title = 'Copied!';
    setTimeout(() => { event.currentTarget.title = oldTitle; }, 1200);
  }
};

const topicList = document.getElementById('topicList');
Object.entries(TOPIC_VALUES).forEach(([id, data]) => {
  const isActive = topicSlug === id;
  const item = document.createElement('div');
  item.className = `topic-item ${isActive ? 'active' : ''}`;
  item.innerHTML = `
    <div class="topic-row">
      <div class="progress-dot"></div>
      <div class="topic-content">
        <div class="topic-title">${data.name}</div>
        <div class="subtopic-count">${data.questions.length} Q's</div>
      </div>
      <div class="expand-icon">›</div>
    </div>
  `;
  if (isActive) {
    item.style.pointerEvents = 'none';
    item.style.cursor = 'default';
  } else {
    item.addEventListener('click', () => {
      window.location.href = `?topic=${id}`;
    });
  }
  topicList.appendChild(item);
});

const searchInput = document.getElementById('topicSearch');
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  document.querySelectorAll('.topic-item').forEach(item => {
    const title = item.querySelector('.topic-title').textContent.toLowerCase();
    item.style.display = title.includes(query) ? 'block' : 'none';
  });
});
