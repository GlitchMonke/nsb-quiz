import React, { useState, useMemo } from 'react';
import '../styles/Quiz.css';

function Quiz({ data }) {
  const [selectedCategories, setSelectedCategories] = useState(new Set(data.metadata.categories));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userAnswer, setUserAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const categories = data.metadata.categories;

  const filteredQuestions = useMemo(() => {
    const questions = [];
    selectedCategories.forEach(category => {
      // For now, use sample questions, will be replaced with full extracted questions
      questions.push(...(data.sampleQuestions || []).filter(q => q.category === category));
    });
    return questions.shuffle ? questions.sort(() => Math.random() - 0.5) : questions;
  }, [selectedCategories, data.sampleQuestions]);

  const question = filteredQuestions[currentQuestion];

  const toggleCategory = (category) => {
    const newSet = new Set(selectedCategories);
    if (newSet.has(category)) {
      newSet.delete(category);
    } else {
      newSet.add(category);
    }
    setSelectedCategories(newSet);
    resetQuiz();
  };

  const handleAnswer = (answer) => {
    if (answered) return;
    setUserAnswer(answer);
    setAnswered(true);
    setShowExplanation(true);

    if (answer === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setUserAnswer(null);
      setShowExplanation(false);
    } else {
      resetQuiz();
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setUserAnswer(null);
    setShowExplanation(false);
  };

  if (filteredQuestions.length === 0) {
    return (
      <div className="quiz-container">
        <div className="category-filter">
          <h3>Select Categories to Quiz On:</h3>
          <div className="category-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategories.has(cat) ? 'selected' : ''}`}
                onClick={() => toggleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <p className="no-questions">Please select at least one category to begin!</p>
      </div>
    );
  }

  const isCorrect = userAnswer === question.correctAnswer;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="category-filter">
          <h3>Categories:</h3>
          <div className="category-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategories.has(cat) ? 'selected' : ''}`}
                onClick={() => toggleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="quiz-progress">
          <p>Question {currentQuestion + 1} of {filteredQuestions.length}</p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
            />
          </div>
          <p className="score">Score: {score} / {currentQuestion + (answered ? 1 : 0)}</p>
        </div>
      </div>

      <div className="question-card">
        <div className="question-type">{question.type}</div>
        <h2 className="question-text">{question.question}</h2>

        {question.choices && (
          <div className="choices">
            {Object.entries(question.choices).map(([key, value]) => (
              <button
                key={key}
                className={`choice-btn ${
                  userAnswer === key
                    ? isCorrect
                      ? 'correct'
                      : 'incorrect'
                    : userAnswer && key === question.correctAnswer
                    ? 'correct'
                    : ''
                } ${answered ? 'disabled' : ''}`}
                onClick={() => handleAnswer(key)}
                disabled={answered}
              >
                <span className="choice-letter">{key}</span>
                <span className="choice-text">{value}</span>
              </button>
            ))}
          </div>
        )}

        {!question.choices && (
          <div className="short-answer">
            <p className="answer-prompt">Answer: <strong>{question.correctAnswer}</strong></p>
          </div>
        )}

        {showExplanation && (
          <div className={`explanation ${isCorrect ? 'correct' : 'incorrect'}`}>
            <h4>{isCorrect ? '✅ Correct!' : '❌ Incorrect'}</h4>
            <p className="explanation-text">
              <strong>Correct Answer:</strong> {question.correctAnswer}
            </p>
            {question.explanation && (
              <p className="explanation-text">
                <strong>Explanation:</strong> {question.explanation}
              </p>
            )}
            {question.mnemonic && (
              <p className="explanation-text">
                <strong>💡 Memory Tip:</strong> {question.mnemonic}
              </p>
            )}
          </div>
        )}

        {answered && (
          <button className="next-btn" onClick={nextQuestion}>
            {currentQuestion < filteredQuestions.length - 1 ? 'Next Question →' : 'Restart Quiz'}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
