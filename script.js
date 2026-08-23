const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');

menuButton?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const progress = document.querySelector('.reading-progress span');
const backToTop = document.querySelector('.back-to-top');

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progress) progress.style.width = `${Math.min(percent, 100)}%`;
  backToTop?.classList.toggle('show', window.scrollY > 700);
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const quizQuestions = [
  {
    question: '¿Qué significa la sigla VIH?',
    options: ['Virus de Inmunodeficiencia Humana', 'Virus Infeccioso Humano', 'Vacuna de Inmunidad Humana', 'Virus Interno Hemático'],
    answer: 0,
    explanation: 'VIH significa virus de la inmunodeficiencia humana. Afecta células del sistema inmunitario.'
  },
  {
    question: '¿Cuál es la diferencia entre VIH y sida?',
    options: ['Son exactamente lo mismo', 'El VIH es el virus y el sida es la etapa más avanzada de la infección', 'El sida aparece inmediatamente después de adquirir el VIH', 'El VIH es una bacteria y el sida es un virus'],
    answer: 1,
    explanation: 'El VIH es el virus. El sida es la etapa más avanzada, que puede prevenirse con diagnóstico y tratamiento oportunos.'
  },
  {
    question: '¿Cuál de estas situaciones puede transmitir el VIH?',
    options: ['Compartir alimentos', 'Dar un abrazo', 'Tener relaciones sexuales sin una estrategia de prevención adecuada', 'Usar el mismo baño'],
    answer: 2,
    explanation: 'Las relaciones sexuales anales o vaginales sin medidas de prevención pueden permitir la transmisión. La convivencia cotidiana no transmite el VIH.'
  },
  {
    question: '¿Qué significa PrEP?',
    options: ['Prueba Especial Preventiva', 'Profilaxis Preexposición', 'Programa de Respuesta Epidemiológica', 'Prevención Rápida de Exposición Pública'],
    answer: 1,
    explanation: 'La PrEP es la profilaxis preexposición: medicamento para personas sin VIH que pueden estar expuestas al virus.'
  },
  {
    question: '¿Hasta cuánto tiempo después de una posible exposición debe iniciarse la PEP como máximo?',
    options: ['12 horas', '72 horas', 'Una semana', 'Un mes'],
    answer: 1,
    explanation: 'La PEP debe iniciarse lo antes posible y, como máximo, dentro de las primeras 72 horas.'
  },
  {
    question: '¿Qué significa el principio I = I?',
    options: ['Infección = Inmunidad', 'Indetectable = Intransmisible', 'Inmunidad = Infección', 'Información = Intervención'],
    answer: 1,
    explanation: 'Indetectable = Intransmisible significa que una persona con carga viral indetectable sostenida no transmite el VIH por vía sexual.'
  },
  {
    question: '¿Puede una persona con VIH llevar una vida larga y saludable con tratamiento?',
    options: ['Sí', 'No', 'Solo durante pocos años', 'Únicamente si no presenta síntomas'],
    answer: 0,
    explanation: 'Sí. El tratamiento antirretroviral controla el virus, protege el sistema inmunitario y permite una vida larga y saludable.'
  },
  {
    question: '¿Cuál es una medida correcta para prevenir el VIH?',
    options: ['Compartir medicamentos', 'Usar correctamente el condón', 'Evitar convivir con personas con VIH', 'Tomar antibióticos después de cada relación'],
    answer: 1,
    explanation: 'El uso correcto y constante del condón es una medida eficaz dentro de la prevención combinada.'
  },
  {
    question: '¿El VIH puede transmitirse por la picadura de un mosquito?',
    options: ['Sí, siempre', 'No', 'Solo en regiones tropicales', 'Solo durante la noche'],
    answer: 1,
    explanation: 'No. Los mosquitos no transmiten el VIH.'
  },
  {
    question: '¿Qué debes hacer ante una posible exposición reciente al VIH?',
    options: ['Esperar varios meses sin buscar orientación', 'Automedicarte', 'Buscar atención médica cuanto antes y preguntar por la PEP', 'Evitar hacerte una prueba'],
    answer: 2,
    explanation: 'Se debe buscar atención médica cuanto antes. Si han pasado menos de 72 horas, el personal de salud puede valorar la PEP.'
  }
];

const quizForm = document.querySelector('#quiz-form');
const questionCard = document.querySelector('#quiz-question-card');
const questionText = document.querySelector('#quiz-question');
const optionsBox = document.querySelector('#quiz-options');
const feedbackBox = document.querySelector('#quiz-feedback');
const nextButton = document.querySelector('#quiz-next');
const counter = document.querySelector('#quiz-counter');
const scoreLive = document.querySelector('#quiz-score-live');
const progressBar = document.querySelector('#quiz-progress-bar');
const resultBox = document.querySelector('#quiz-result');
const resultTitle = document.querySelector('#quiz-result-title');
const resultScore = document.querySelector('#quiz-result-score');
const resultMessage = document.querySelector('#quiz-result-message');
const resultMedal = document.querySelector('#quiz-medal');
const correctCount = document.querySelector('#correct-count');
const incorrectCount = document.querySelector('#incorrect-count');
const reviewBox = document.querySelector('#quiz-review');
const restartButton = document.querySelector('#quiz-restart');

let currentQuestion = 0;
let quizScore = 0;
let answered = false;
let responses = [];

function renderQuestion() {
  if (!questionText || !optionsBox) return;
  const item = quizQuestions[currentQuestion];
  answered = false;
  feedbackBox.textContent = '';
  feedbackBox.className = 'quiz-answer-feedback';
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? 'Ver resultado' : 'Siguiente pregunta';
  counter.textContent = `Pregunta ${currentQuestion + 1} de ${quizQuestions.length}`;
  scoreLive.textContent = `${responses.length} respondida${responses.length === 1 ? '' : 's'}`;
  progressBar.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  questionText.textContent = item.question;
  optionsBox.innerHTML = '';

  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    button.addEventListener('click', () => selectAnswer(index));
    optionsBox.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const item = quizQuestions[currentQuestion];
  const isCorrect = selectedIndex === item.answer;
  if (isCorrect) quizScore += 1;
  responses.push({ selectedIndex, isCorrect });

  [...optionsBox.children].forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add('correct');
    if (index === selectedIndex && !isCorrect) button.classList.add('incorrect');
  });

  feedbackBox.textContent = `${isCorrect ? '¡Correcto!' : 'Respuesta incorrecta.'} ${item.explanation}`;
  feedbackBox.classList.add(isCorrect ? 'success' : 'error');
  nextButton.disabled = false;
  scoreLive.textContent = `${responses.length} respondida${responses.length === 1 ? '' : 's'}`;
}

function showResults() {
  quizForm.hidden = true;
  resultBox.hidden = false;
  const percent = Math.round((quizScore / quizQuestions.length) * 100);
  let title = 'Sigue aprendiendo';
  let message = 'Revisa los artículos y vuelve a intentarlo. Cada respuesta es una oportunidad para aprender.';
  let medal = '📘';

  if (quizScore === 10) {
    title = '¡Excelente dominio del tema!'; message = 'Lograste una puntuación perfecta. Tienes conocimientos sólidos sobre VIH y prevención.'; medal = '🏆';
  } else if (quizScore >= 8) {
    title = '¡Muy bien!'; message = 'Conoces la mayoría de los temas. Revisa las respuestas pendientes para reforzar tu aprendizaje.'; medal = '🥇';
  } else if (quizScore >= 6) {
    title = 'Buen trabajo'; message = 'Tienes una buena base. Te recomendamos repasar los artículos de prevención, pruebas e I = I.'; medal = '🥈';
  } else if (quizScore >= 4) {
    title = 'Vas por buen camino'; message = 'Ya identificas varios conceptos. Lee nuevamente el centro de aprendizaje y vuelve a intentarlo.'; medal = '🥉';
  }

  resultMedal.textContent = medal;
  resultTitle.textContent = title;
  resultScore.textContent = `${quizScore}/10 · ${percent}%`;
  resultMessage.textContent = message;
  correctCount.textContent = quizScore;
  incorrectCount.textContent = quizQuestions.length - quizScore;
  reviewBox.innerHTML = '<h4>Revisión de respuestas</h4>';

  quizQuestions.forEach((item, index) => {
    const response = responses[index];
    const detail = document.createElement('details');
    const status = response.isCorrect ? 'Correcta' : 'Por reforzar';
    detail.innerHTML = `<summary><span class="${response.isCorrect ? 'review-correct' : 'review-incorrect'}">${response.isCorrect ? '✓' : '✕'} ${status}:</span> ${item.question}</summary><p><strong>Respuesta correcta:</strong> ${item.options[item.answer]}</p><p>${item.explanation}</p>`;
    reviewBox.appendChild(detail);
  });

  resultBox.focus();
}

nextButton?.addEventListener('click', () => {
  if (!answered) return;
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    questionCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    showResults();
  }
});

restartButton?.addEventListener('click', () => {
  currentQuestion = 0;
  quizScore = 0;
  answered = false;
  responses = [];
  resultBox.hidden = true;
  quizForm.hidden = false;
  renderQuestion();
  document.querySelector('#quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

if (questionText) renderQuestion();

// v7: cierra submenús del encabezado después de elegir una sección.
document.querySelectorAll('.nav-dropdown-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => dropdown.removeAttribute('open'));
  });
});

// En escritorio, cerrar el desplegable de artículos al hacer clic fuera del menú.
document.addEventListener('click', (event) => {
  document.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => {
    if (!dropdown.contains(event.target)) dropdown.removeAttribute('open');
  });
});
