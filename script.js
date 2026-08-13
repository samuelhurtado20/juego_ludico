const questions = [
  {
    text: '"Don Quijote de la Mancha" fue escrito por el autor español Miguel de Cervantes.',
    answer: 'Hecho',
    explanation: 'Es un dato histórico y literario comprobable.'
  },
  {
    text: 'Leer novelas de ciencia ficción o fantasía es mucho más aburrido que leer poesía.',
    answer: 'Opinión',
    explanation: 'Expresa un gusto personal sobre los géneros literarios; la preferencia varía en cada lector.'
  },
  {
    text: 'Una metáfora es una figura literaria que identifica un término real con uno imaginario.',
    answer: 'Hecho',
    explanation: 'Es la definición teórica y técnica exacta de esta figura retórica.'
  },
  {
    text: 'Escuchar un audiolibro o leer en una pantalla digital no cuenta como verdadera lectura.',
    answer: 'Dudoso',
    explanation: 'Es un prejuicio común. La comprensión lectora y el disfrute literario se ejercitan independientemente de si el formato es físico, en tinta electrónica o en audio.'
  },
  {
    text: 'El género narrativo se caracteriza por contar una historia a través de la voz de un narrador.',
    answer: 'Hecho',
    explanation: 'Es una característica estructural fundamental de la narrativa.'
  },
  {
    text: '"Romeo y Julieta" de William Shakespeare es la mejor obra de teatro de todos los tiempos.',
    answer: 'Opinión',
    explanation: 'Aunque es un clásico universal y muy influyente, catalogarla como "la mejor" sigue siendo un juicio de valor subjetivo.'
  },
  {
    text: 'Los poemas clásicos con lenguaje antiguo son imposibles de entender para los jóvenes actuales.',
    answer: 'Dudoso',
    explanation: 'Es una generalización limitante. Con el contexto adecuado y buenas estrategias de aprendizaje, cualquier texto clásico puede ser comprendido.'
  },
  {
    text: '"La Ilíada" y "La Odisea" son dos grandes epopeyas de la antigua Grecia atribuidas a Homero.',
    answer: 'Hecho',
    explanation: 'Es un dato histórico documentado dentro de la historia de la literatura universal.'
  },
  {
    text: 'Es obligatorio tener el libro físico en las manos y sentir el papel para disfrutar de una historia.',
    answer: 'Opinión',
    explanation: 'Es una preferencia romántica sobre el formato de lectura, pero no una regla; muchas personas disfrutan plenamente de los formatos digitales.'
  },
  {
    text: 'Toda obra de literatura fantástica está escrita únicamente para que el lector escape de la realidad.',
    answer: 'Dudoso',
    explanation: 'Reduce el propósito del género. La fantasía a menudo utiliza mundos imaginarios para criticar o reflexionar profundamente sobre problemas de nuestra propia realidad.'
  }
];

const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');
const questionTextEl = document.getElementById('question-text');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const finalScreen = document.getElementById('final-screen');
const gameScreen = document.getElementById('game-screen');
const finalScoreEl = document.getElementById('final-score');
const finalMessageEl = document.getElementById('final-message');
const restartBtn = document.getElementById('restart-btn');

const optionLabels = ['Hecho', 'Opinión', 'Dudoso'];
let currentIndex = 0;
let score = 0;
let answered = false;

function updateScore() {
  scoreEl.textContent = score;
}

function renderQuestion() {
  const question = questions[currentIndex];
  answered = false;

  progressEl.textContent = `Pregunta ${currentIndex + 1}/${questions.length}`;
  questionTextEl.textContent = question.text;
  optionsEl.innerHTML = '';
  feedbackEl.classList.add('hidden');
  feedbackEl.innerHTML = '';
  nextBtn.classList.add('hidden');

  optionLabels.forEach((label) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-btn';
    button.dataset.option = label;
    button.textContent = label;
    button.addEventListener('click', handleAnswer);
    optionsEl.appendChild(button);
  });
}

function handleAnswer(event) {
  if (answered) return;

  const selected = event.currentTarget.dataset.option;
  const question = questions[currentIndex];
  const buttons = [...optionsEl.querySelectorAll('.option-btn')];
  answered = true;

  buttons.forEach((button) => {
    button.disabled = true;
    const isCorrect = button.dataset.option === question.answer;
    const isSelected = button.dataset.option === selected;

    if (isCorrect) {
      button.classList.add('correct');
    }

    if (isSelected && !isCorrect) {
      button.classList.add('incorrect');
    }
  });

  const isCorrectAnswer = selected === question.answer;

  if (isCorrectAnswer) {
    score += 10;
    updateScore();
    feedbackEl.innerHTML = `<strong>✅ Correcto.</strong> ${question.explanation}`;
  } else {
    feedbackEl.innerHTML = `<strong>❌ Incorrecto.</strong> La respuesta correcta era <strong>${question.answer}</strong>. ${question.explanation}`;
  }

  feedbackEl.classList.remove('hidden');
  nextBtn.textContent = currentIndex === questions.length - 1 ? 'Ver resultado' : 'Siguiente';
  nextBtn.classList.remove('hidden');
}

function showFinalScreen() {
  gameScreen.classList.add('hidden');
  finalScreen.classList.remove('hidden');

  finalScoreEl.textContent = score;

  if (score === 100) {
    finalMessageEl.textContent = '¡Excelente! Dominas la diferencia entre hecho, opinión y dudoso.';
  } else if (score >= 70) {
    finalMessageEl.textContent = '¡Muy bien! Tienes una gran base literaria.';
  } else if (score >= 40) {
    finalMessageEl.textContent = '¡Buen intento! Sigue practicando para afianzar más conceptos.';
  } else {
    finalMessageEl.textContent = '¡Sigue aprendiendo! La literatura siempre tiene más matices por descubrir.';
  }
}

function nextQuestion() {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showFinalScreen();
  }
}

function restartGame() {
  currentIndex = 0;
  score = 0;
  updateScore();
  finalScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  renderQuestion();
}

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartGame);

updateScore();
renderQuestion();
