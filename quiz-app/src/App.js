import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [timerActive, setTimerActive] = useState(false);

  // Quiz Data
  const quizData = [
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: "Paris",
      explanation: "Paris is the capital and most populous city of France."
    },
    {
      id: 2,
      question: "Which language runs in a web browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      correctAnswer: "JavaScript",
      explanation: "JavaScript is the programming language of the Web."
    },
    {
      id: 3,
      question: "What does CSS stand for?",
      options: [
        "Central Style Sheets",
        "Cascading Style Sheets",
        "Cascading Simple Sheets",
        "Cars SUVs Sailboats"
      ],
      correctAnswer: "Cascading Style Sheets",
      explanation: "CSS stands for Cascading Style Sheets."
    },
    {
      id: 4,
      question: "What year was JavaScript launched?",
      options: ["1996", "1995", "1994", "none of the above"],
      correctAnswer: "1995",
      explanation: "JavaScript was created by Brendan Eich in 1995."
    },
    {
      id: 5,
      question: "Which is not a JavaScript framework?",
      options: ["React", "Angular", "Vue", "Django"],
      correctAnswer: "Django",
      explanation: "Django is a Python web framework, not JavaScript."
    }
  ];

  // Timer effect
  useEffect(() => {
    let timer;
    if (timerActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      handleTimeUp();
    }
    return () => clearInterval(timer);
  }, [timeLeft, timerActive]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setTimerActive(true);
    setTimeLeft(15);
  };

  const handleTimeUp = () => {
    setSelectedAnswer('timeup');
    setTimeout(() => {
      handleNextQuestion();
    }, 1500);
  };

  const handleAnswerClick = (answer) => {
    if (selectedAnswer) return; // Prevent multiple clicks
    
    setSelectedAnswer(answer);
    setTimerActive(false);
    
    // Check if answer is correct
    const isCorrect = answer === quizData[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    // Move to next question after delay
    setTimeout(() => {
      handleNextQuestion();
    }, 1500);
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    
    if (nextQuestion < quizData.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
      setTimeLeft(15);
      setTimerActive(true);
    } else {
      setShowScore(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setQuizStarted(false);
    setTimeLeft(15);
    setTimerActive(false);
  };

  // Start Screen
  if (!quizStarted) {
    return (
      <div className="app-container">
        <div className="start-screen">
          <h1>🎯 Knowledge Challenge</h1>
          <p>Test your knowledge with {quizData.length} challenging questions!</p>
          
          <div className="quiz-info">
            <h3>Quiz Features:</h3>
            <ul>
              <li>Multiple Choice Questions</li>
              <li>15 Second Timer Per Question</li>
              <li>Instant Feedback & Explanations</li>
              <li>Detailed Score Analysis</li>
              <li>Progress Tracking</li>
            </ul>
          </div>
          
          <button className="btn" onClick={handleStartQuiz}>
            Start Challenge
          </button>
          
          <div style={{ marginTop: '30px', color: '#666', fontSize: '0.9rem' }}>
            <p>🏆 Challenge yourself and beat the timer!</p>
          </div>
        </div>
      </div>
    );
  }

  // Score Screen
  if (showScore) {
    const percentage = Math.round((score / quizData.length) * 100);
    let message = "";
    let emoji = "";
    
    if (percentage === 100) {
      message = "Perfect Score! You're a genius!";
      emoji = "🎉";
    } else if (percentage >= 80) {
      message = "Excellent! Outstanding performance!";
      emoji = "👍";
    } else if (percentage >= 60) {
      message = "Good Job! Well done!";
      emoji = "😊";
    } else if (percentage >= 40) {
      message = "Not Bad! Keep learning!";
      emoji = "🤔";
    } else {
      message = "Keep practicing! You'll get better!";
      emoji = "📚";
    }

    return (
      <div className="app-container">
        <div className="score-screen">
          <h2>Challenge Completed! {emoji}</h2>
          
          <div className="score-circle">
            <div className="score-percentage">{percentage}%</div>
            <div className="score-text">
              {score} / {quizData.length} Correct
            </div>
          </div>
          
          <div className="score-message">{message}</div>
          
          <div style={{ 
            background: '#f8f9ff', 
            padding: '20px', 
            borderRadius: '10px',
            margin: '20px 0',
            width: '100%',
            maxWidth: '400px'
          }}>
            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>Performance Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Correct Answers:</span>
              <span style={{ fontWeight: 'bold', color: '#28a745' }}>{score}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Total Questions:</span>
              <span style={{ fontWeight: 'bold' }}>{quizData.length}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Accuracy:</span>
              <span style={{ fontWeight: 'bold', color: '#764ba2' }}>{percentage}%</span>
            </div>
          </div>
          
          <button className="btn" onClick={handleRestartQuiz}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Current question data
  const currentQuiz = quizData[currentQuestion];
  
  return (
    <div className="app-container">
      <div className="quiz-container">
        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-text">
            <span>Question {currentQuestion + 1} of {quizData.length}</span>
            <span style={{ 
              color: timeLeft <= 5 ? '#dc3545' : '#764ba2',
              fontWeight: 'bold'
            }}>
              ⏱️ {timeLeft}s
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${((currentQuestion + 1) / quizData.length) * 100}%`,
                background: timeLeft <= 5 
                  ? 'linear-gradient(90deg, #dc3545 0%, #ff6b6b 100%)'
                  : 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
              }}
            ></div>
          </div>
        </div>
        
        {/* Question */}
        <h2 className="question-text">{currentQuiz.question}</h2>
        
        {/* Options */}
        <div className="options-container">
          {currentQuiz.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQuiz.correctAnswer;
            let buttonClass = "option-btn";
            
            if (selectedAnswer) {
              if (isSelected) {
                buttonClass += isCorrect ? " correct" : " wrong";
              } else if (isCorrect) {
                buttonClass += " correct";
              }
            }
            
            return (
              <button
                key={index}
                className={buttonClass}
                onClick={() => handleAnswerClick(option)}
                disabled={selectedAnswer !== null}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>
        
        {/* Feedback */}
        {selectedAnswer && selectedAnswer !== 'timeup' && (
          <div className={`feedback ${selectedAnswer === currentQuiz.correctAnswer ? 'correct' : 'wrong'}`}>
            {selectedAnswer === currentQuiz.correctAnswer 
              ? "✅ Correct! Well done!" 
              : `❌ Incorrect! The correct answer is: ${currentQuiz.correctAnswer}`}
            <div style={{ 
              marginTop: '10px', 
              fontSize: '1rem',
              fontWeight: 'normal',
              opacity: 0.9
            }}>
              {currentQuiz.explanation}
            </div>
          </div>
        )}
        
        {selectedAnswer === 'timeup' && (
          <div className="feedback wrong">
            ⏰ Time's up! The correct answer was: {currentQuiz.correctAnswer}
            <div style={{ 
              marginTop: '10px', 
              fontSize: '1rem',
              fontWeight: 'normal',
              opacity: 0.9
            }}>
              {currentQuiz.explanation}
            </div>
          </div>
        )}
        
        {/* Question Navigation */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #f0f0f0'
        }}>
          <div style={{ color: '#666' }}>
            Score: <span style={{ fontWeight: 'bold', color: '#28a745' }}>{score}</span> / {currentQuestion + 1}
          </div>
          <div style={{ color: '#666' }}>
            Progress: <span style={{ fontWeight: 'bold' }}>{currentQuestion + 1}</span> / {quizData.length}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;