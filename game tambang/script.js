// Data Pertanyaan Edukasi S1 Pertambangan
const questions = [
  {
    question: "Tahapan paling awal dalam industri pertambangan untuk mencari dan membuktikan cadangan bahan galian disebut?",
    answers: [
      { text: "Eksploitasi", correct: false },
      { text: "Eksplorasi", correct: true },
      { text: "Reklamasi", correct: false },
      { text: "Pengolahan", correct: false },
    ],
  },
  {
    question: "Endapan mineral yang secara ekonomis dapat ditambang dan diambil logamnya pada saat ini disebut?",
    answers: [
      { text: "Ore (Bijih)", correct: true },
      { text: "Waste (Batuan Samping)", correct: false },
      { text: "Overburden", correct: false },
      { text: "Tailings", correct: false },
    ],
  },
  {
    question: "Metode penambangan batubara yang dilakukan langsung bersentuhan dengan udara bebas (di atas permukaan bumi) adalah?",
    answers: [
      { text: "Underground Mining", correct: false },
      { text: "Surface Mining / Tambang Terbuka", correct: true },
      { text: "Room and Pillar", correct: false },
      { text: "Block Caving", correct: false },
    ],
  },
  {
    question: "Proses mengembalikan lahan bekas tambang agar dapat berfungsi dan berdaya guna sesuai peruntukannya disebut?",
    answers: [
      { text: "Ekskavasi", correct: false },
      { text: "Dewatering", correct: false },
      { text: "Reklamasi", correct: true },
      { text: "Kominusi", correct: false },
    ],
  },
  {
    question: "APD (Alat Pelindung Diri) standar minimum yang WAJIB dipakai saat memasuki area operasional tambang (Front Loading) adalah?",
    answers: [
      { text: "Kacamata hitam, Topi, Sandal", correct: false },
      { text: "Safety Helmet, Safety Shoes, Rompi Reflektor", correct: true },
      { text: "Jas Hujan, Sepatu Kets, Masker", correct: false },
      { text: "Sarung Tangan, Sabuk, Helm Motor", correct: false },
    ],
  },
];

// Mengambil elemen-elemen dari HTML
const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const finalScoreElement = document.getElementById("final-score");
const feedbackMsg = document.getElementById("feedback-msg");

let currentQuestionIndex = 0;
let score = 0;

// Menambahkan Event Listener untuk tombol-tombol navigasi
nextButton.addEventListener("click", setNextQuestion);
restartButton.addEventListener("click", startGame);

function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  quizArea.style.display = "block";
  resultArea.style.display = "none";
  setNextQuestion();
}

function setNextQuestion() {
  resetState();
  showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
  questionElement.innerText = question.question;
  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtonsElement.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === "true";

  if (correct) {
    score++;
    selectedButton.style.backgroundColor = "#27ae60"; // Hijau jika benar
  } else {
    selectedButton.style.backgroundColor = "#c0392b"; // Merah jika salah
  }

  // Disable semua tombol setelah memilih
  Array.from(answerButtonsElement.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.style.backgroundColor = "#27ae60"; // Tunjukkan jawaban yang benar
    }
    button.disabled = true;
    button.style.cursor = "not-allowed";
  });

  if (questions.length > currentQuestionIndex + 1) {
    nextButton.style.display = "inline-block";
  } else {
    setTimeout(showResult, 1500); // Tunda sebentar lalu tampilkan hasil
  }
  currentQuestionIndex++;
}

function showResult() {
  quizArea.style.display = "none";
  resultArea.style.display = "block";
  finalScoreElement.innerText = `Skor Kamu: ${score} / ${questions.length}`;

  if (score === questions.length) {
    feedbackMsg.innerText = "Luar Biasa! Kamu sudah pantas turun ke site tambang! 👷‍♂️✨";
  } else if (score >= 3) {
    feedbackMsg.innerText = "Bagus! Pengetahuan dasar pertambanganmu sudah lumayan. Terus belajar! 📚🚜";
  } else {
    feedbackMsg.innerText = "Jangan menyerah! Coba baca-baca lagi modul Pengantar Ilmu Pertambangannya ya! 📖⛏️";
  }
}

// Mulai game saat script pertama kali dimuat
startGame();
