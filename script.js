// Quiz data
const ORIGINAL_QUIZ = [
  { q: "Who is known as the “Little Master” in cricket?", options: ["Brian Lara","Sachin Tendulkar","Sunil Gavaskar","Ricky Ponting"], a: "Sachin Tendulkar" },
  { q: "Which country won the first-ever Cricket World Cup in 1975?", options: ["West Indies","Australia","England","India"], a: "West Indies" },
  { q: "How many times has India won the ICC Cricket World Cup?", options: ["Once","Twice","Thrice","Four times"], a: "Twice" },
  { q: "What does LBW stand for in cricket?", options: ["Long Ball Wide","Leg Before Wicket","Left Behind Wicket","Leg Ball Wide"], a: "Leg Before Wicket" },
  { q: "Who holds the record for the highest individual score in Test cricket?", options: ["Sachin Tendulkar","Brian Lara","Don Bradman","Ricky Ponting"], a: "Brian Lara" },
  { q: "In T20 cricket, what is the maximum number of overs allowed per team?", options: ["10","15","20","50"], a: "20" },
  { q: "Which cricketer is known as “The Wall”?", options: ["Rahul Dravid","Jacques Kallis","Allan Border","Kumar Sangakkara"], a: "Rahul Dravid" },
  { q: "The term “Doosra” is commonly associated with which type of delivery in cricket?", options: ["Inswing","Off-break","Leg-break","Off-cutter"], a: "Off-break" },
  { q: "Who is the only cricketer to have scored 100 international centuries?", options: ["Ricky Ponting","Virat Kohli","Sachin Tendulkar","Brian Lara"], a: "Sachin Tendulkar" },
  { q: "Which country has won the most ICC Cricket World Cups?", options: ["Australia","India","West Indies","England"], a: "Australia" },
  { q: "Who is the first Indian woman to score a double century in a Test match?", options: ["Mithali Raj","Harmanpreet Kaur","Smriti Mandhana","Poonam Raut"], a: "Mithali Raj" }
];

// Utilities
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

// App state
let questions=[], currentIndex=0, score=0, timer=null, timeLeft=20, userAnswers=[];

// DOM references
const qEl=document.getElementById('question');
const optsEl=document.getElementById('options');
const progressEl=document.getElementById('progress');
const timeEl=document.getElementById('timeDisplay');
const scoreMini=document.getElementById('scoreMini');
const feedbackEl=document.getElementById('feedback');
const nextBtn=document.getElementById('nextBtn');
const skipBtn=document.getElementById('skipBtn');
const quizCard=document.getElementById('quizCard');
const resultCard=document.getElementById('resultCard');
const resultText=document.getElementById('resultText');
const restartBtn=document.getElementById('restartBtn');
const reviewBtn=document.getElementById('reviewBtn');

// Quiz functions
function startQuiz(){ questions=shuffle(ORIGINAL_QUIZ); currentIndex=0;
