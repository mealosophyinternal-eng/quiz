'use client';

import { useState, useEffect } from 'react';

// Question weights for confidence calculation
const questionWeights = {
  1: 15, 2: 12, 3: 12, 4: 12, 5: 10, 6: 10, 7: 10, 8: 8, 9: 7, 10: 4
};

const questions = [
  {
    id: 1,
    text: "How would you describe your body frame?",
    labels: { left: "Thin, light frame", center: "Medium, athletic frame", right: "Heavy, solid frame" },
    weight: questionWeights[1],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 2,
    text: "What's your natural body temperature preference?",
    labels: { left: "Always cold, prefer warmth", center: "Balanced temperature", right: "Run hot, prefer cool" },
    weight: questionWeights[2],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 1, vata: 1, kapha: 1 }, 5: { pitta: 1 }, 6: { pitta: 2 }, 7: { pitta: 3 } }
  },
  {
    id: 3,
    text: "How is your skin?",
    labels: { left: "Dry, thin, rough", center: "Warm, sensitive", right: "Thick, oily, smooth" },
    weight: questionWeights[3],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 4,
    text: "How would you describe your energy levels?",
    labels: { left: "Quick bursts, tire easily", center: "Intense, sustained", right: "Steady, consistent" },
    weight: questionWeights[4],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 5,
    text: "How is your sleep pattern?",
    labels: { left: "Light, wake easily", center: "Moderate, 7-8 hrs", right: "Deep, need 9+ hrs" },
    weight: questionWeights[5],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 6,
    text: "What's your activity level throughout the day?",
    labels: { left: "Very active, restless", center: "Focused activity", right: "Calm, slow-paced" },
    weight: questionWeights[6],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 7,
    text: "How do you handle stress?",
    labels: { left: "Worry, get anxious", center: "Become focused/intense", right: "Become withdrawn/tired" },
    weight: questionWeights[7],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 1, vata: 1, kapha: 1 }, 5: { pitta: 1 }, 6: { pitta: 2, kapha: 1 }, 7: { pitta: 2, kapha: 2 } }
  },
  {
    id: 8,
    text: "Describe your memory?",
    labels: { left: "Quick to learn, quick to forget", center: "Sharp, focused recall", right: "Slow to learn, excellent retention" },
    weight: questionWeights[8],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 9,
    text: "How do you make decisions?",
    labels: { left: "Quick but may change mind", center: "Decisive and confident", right: "Slow but committed" },
    weight: questionWeights[9],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  },
  {
    id: 10,
    text: "Describe your appetite?",
    labels: { left: "Variable, forget to eat", center: "Strong, irritable if missed", right: "Steady, can skip meals" },
    weight: questionWeights[10],
    scoring: { 1: { vata: 3 }, 2: { vata: 2 }, 3: { vata: 1 }, 4: { pitta: 2, vata: 1, kapha: 1 }, 5: { kapha: 1 }, 6: { kapha: 2 }, 7: { kapha: 3 } }
  }
];

const demographicQuestions = [
  {
    id: 'diet',
    text: "What's your current diet preference?",
    labels: { left: "Fully vegetarian", center: "Flexitarian/Occasional non-veg", right: "Regular non-vegetarian" }
  },
  {
    id: 'cooking',
    text: "How often do you cook at home?",
    labels: { left: "Rarely (1-2x/week)", center: "Sometimes (3-4x/week)", right: "Most days (5+/week)" }
  },
  {
    id: 'health_goal',
    text: "What's your primary health goal?",
    labels: { left: "Weight management", center: "Energy & vitality", right: "Digestive health" }
  }
];

function calculateDosha(answers) {
  const scores = { vata: 0, pitta: 0, kapha: 0 };
  const totalAnswered = Object.keys(answers).filter(k => !k.startsWith('demo_') && answers[k] !== null).length;

  Object.entries(answers).forEach(([key, answer]) => {
    if (answer !== null && !key.startsWith('demo_')) {
      const question = questions[parseInt(key)];
      if (question && question.scoring[answer]) {
        Object.entries(question.scoring[answer]).forEach(([dosha, points]) => {
          scores[dosha] += points;
        });
      }
    }
  });

  if (totalAnswered === 0) return { vata: 33, pitta: 33, kapha: 34 };

  const total = scores.vata + scores.pitta + scores.kapha;
  return {
    vata: Math.round((scores.vata / total) * 100),
    pitta: Math.round((scores.pitta / total) * 100),
    kapha: Math.round((scores.kapha / total) * 100)
  };
}

function calculateConfidence(answers) {
  const totalWeight = Object.values(questionWeights).reduce((sum, w) => sum + w, 0);
  let earnedWeight = 0;

  Object.entries(answers).forEach(([key, answer]) => {
    if (answer !== null && !key.startsWith('demo_')) {
      const question = questions[parseInt(key)];
      if (question) earnedWeight += question.weight;
    }
  });

  return Math.min(Math.round((earnedWeight / totalWeight) * 100), 80);
}

function getDoshaType(scores) {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] - sorted[1][1] >= 15) {
    return sorted[0][0].charAt(0).toUpperCase() + sorted[0][0].slice(1);
  }
  return `${sorted[0][0].charAt(0).toUpperCase() + sorted[0][0].slice(1)}-${sorted[1][0].charAt(0).toUpperCase() + sorted[1][0].slice(1)}`;
}

function getDoshaDescription(type) {
  const descriptions = {
    'Vata': 'You are primarily Vata (Air + Space). You tend to be creative, energetic, and quick-thinking. Focus on warm, grounding, and nourishing foods.',
    'Pitta': 'You are primarily Pitta (Fire + Water). You tend to be focused, driven, and organized. Focus on cooling, calming foods.',
    'Kapha': 'You are primarily Kapha (Earth + Water). You tend to be calm, stable, and nurturing. Focus on light, warm, and stimulating foods.',
    'Vata-Pitta': 'You are a Vata-Pitta type. You blend creativity with intensity. You need foods that are both grounding and cooling.',
    'Vata-Kapha': 'You are a Vata-Kapha type. You blend creativity with stability. You need warming, slightly light foods.',
    'Pitta-Kapha': 'You are a Pitta-Kapha type. You blend intensity with stability. You need cooling yet light foods.',
    'Pitta-Vata': 'You are a Pitta-Vata type. You combine intensity with creativity. Focus on grounding, cooling foods.',
    'Kapha-Vata': 'You are a Kapha-Vata type. Combining stability with adaptability. Focus on warming, light foods.',
    'Kapha-Pitta': 'You are a Kapha-Pitta type. Combining stability with intensity. Focus on light, slightly cooling foods.'
  };
  return descriptions[type] || descriptions['Vata'];
}

function SliderQuestion({ question, value, onChange, questionKey }) {
  return (
    <div className="question-item">
      <div className="question-text">{question.text}</div>
      <div className="slider-container">
        <div className="slider-labels">
          <span className="slider-label left">{question.labels.left}</span>
          <span className="slider-label">{question.labels.center}</span>
          <span className="slider-label right">{question.labels.right}</span>
        </div>
        <input
          type="range"
          min="1"
          max="7"
          value={value || 4}
          onChange={(e) => onChange({ [questionKey]: parseInt(e.target.value) })}
          step="1"
        />
        <div className="slider-ticks">
          {[1, 2, 3, 4, 5, 6, 7].map(tick => <div key={tick} className="tick"></div>)}
        </div>
      </div>
    </div>
  );
}

function LiveScorePanel({ scores, answeredCount, totalQuestions, confidence, firstName }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (confidence / 100) * circumference;

  const getConfidenceMessage = () => {
    if (confidence >= 75) return "✓ Excellent! Your assessment is highly reliable.";
    if (confidence >= 60) return "Great progress! Complete all questions for maximum accuracy.";
    if (confidence >= 40) return "Good start! Keep answering to build a clearer picture.";
    if (confidence >= 20) return "Building your profile... More answers = better insights!";
    return "Just getting started! Each answer helps us understand you better.";
  };

  return (
    <div className="score-panel">
      <div className="live-score-panel">
        <div className="greeting">{firstName ? `${firstName}'s` : 'Your'} Dosha Profile</div>

        <div className="confidence-section">
          <div className="confidence-label">Assessment Confidence</div>
          <div className="confidence-circle">
            <svg width="120" height="120">
              <defs>
                <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#17a2b8" />
                  <stop offset="100%" stopColor="#ff6b35" />
                </linearGradient>
              </defs>
              <circle className="confidence-bg" cx="60" cy="60" r="54" />
              <circle
                className="confidence-progress"
                cx="60" cy="60" r="54"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ stroke: 'url(#confidenceGradient)' }}
              />
            </svg>
            <div className="confidence-text">{confidence}%</div>
          </div>
          <div className="confidence-message">{getConfidenceMessage()}</div>
        </div>

        <div className="score-bars">
          {['vata', 'pitta', 'kapha'].map(dosha => (
            <div key={dosha} className="score-item">
              <div className="score-header">
                <span className="dosha-name">{dosha.charAt(0).toUpperCase() + dosha.slice(1)}</span>
                <span className="score-value">{scores[dosha]}%</span>
              </div>
              <div className="score-bar">
                <div className={`score-fill ${dosha}`} style={{ width: `${scores[dosha]}%` }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="answered-count">
          {answeredCount} of {totalQuestions} questions answered
        </div>
      </div>
    </div>
  );
}

export default function DoshaQuiz() {
  const [stage, setStage] = useState('start');
  const [userData, setUserData] = useState({ name: '', email: '', age: '', city: '', gender: '' });
  const [answers, setAnswers] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const questionsPerPage = 3;
  const totalPages = Math.ceil((questions.length + demographicQuestions.length) / questionsPerPage);
  const scores = calculateDosha(answers);
  const confidence = calculateConfidence(answers);

  const answeredCount = Object.keys(answers).filter(k => !k.startsWith('demo_') && answers[k] !== null).length;

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateForm = () => {
    const newErrors = {};
    if (!userData.name.trim() || userData.name.trim().length < 2) newErrors.name = 'Name is required';
    if (!userData.email.trim() || !validateEmail(userData.email)) newErrors.email = 'Valid email required';
    if (!userData.age || userData.age < 16 || userData.age > 120) newErrors.age = 'Valid age required';
    if (!userData.city.trim()) newErrors.city = 'City is required';
    if (!userData.gender) newErrors.gender = 'Please select gender';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStart = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setStage('quiz');
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const response = await fetch('/api/submit-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userData,
          answers,
          scores,
          confidence,
          doshaType: getDoshaType(scores),
          demographicAnswers: {
            diet: answers['demo_diet'],
            cooking: answers['demo_cooking'],
            health_goal: answers['demo_health_goal']
          }
        })
      });

      const result = await response.json();
      setSubmitResult(result);
      setStage('results');
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitResult({ error: true });
      setStage('results');
    }
    setSubmitting(false);
  };

  const updateAnswers = (newAnswers) => {
    setAnswers(prev => ({ ...prev, ...newAnswers }));
  };

  if (stage === 'start') {
    return (
      <main>
        <div className="single-column-layout">
          <div className="quiz-container">
            <div className="logo">
              <h1>Discover Your Dosha</h1>
              <p>India's timeless nourishment, made for today</p>
            </div>

            <div className="results-description">
              <h3>Welcome to Your Journey</h3>
              <p>
                Based on your responses, we'll identify your dominant dosha (Vata, Pitta, or Kapha)
                and provide insights into foods and lifestyle practices that will help you thrive.
              </p>

              <form onSubmit={handleStart} className="user-form">
                <div className="form-row-name-city">
                  <div className="form-group">
                    <label>Name *</label>
                    <input
                      type="text"
                      value={userData.name}
                      onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                      className={errors.name ? 'error' : ''}
                      placeholder="Your name"
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      value={userData.city}
                      onChange={(e) => setUserData({ ...userData, city: e.target.value })}
                      className={errors.city ? 'error' : ''}
                      placeholder="Your city"
                    />
                    {errors.city && <span className="error-message">{errors.city}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      value={userData.email}
                      onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                      className={errors.email ? 'error' : ''}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                    {!errors.email && <span className="helper-text">We'll send your results here</span>}
                  </div>
                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      value={userData.age}
                      onChange={(e) => setUserData({ ...userData, age: e.target.value })}
                      className={errors.age ? 'error' : ''}
                      placeholder="Age"
                      min="16"
                      max="120"
                    />
                    {errors.age && <span className="error-message">{errors.age}</span>}
                  </div>
                  <div className="form-group">
                    <label>Gender *</label>
                    <select
                      value={userData.gender}
                      onChange={(e) => setUserData({ ...userData, gender: e.target.value })}
                      className={errors.gender ? 'error' : ''}
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.gender && <span className="error-message">{errors.gender}</span>}
                  </div>
                </div>

                <div className="button-group">
                  <button type="submit" className="btn btn-primary">
                    Begin Your Journey →
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (stage === 'quiz') {
    const startIdx = currentPage * questionsPerPage;
    const isLastPage = currentPage === totalPages - 1;
    const progress = ((currentPage + 1) / totalPages) * 100;

    // Determine which questions to show
    let currentQuestions = [];
    let isDemographic = false;
    
    if (startIdx < questions.length) {
      const endIdx = Math.min(startIdx + questionsPerPage, questions.length);
      currentQuestions = questions.slice(startIdx, endIdx);
    } else {
      isDemographic = true;
      const demoStart = startIdx - questions.length;
      currentQuestions = demographicQuestions.slice(demoStart, demoStart + questionsPerPage);
    }

    return (
      <main>
        <div className="quiz-layout">
          <LiveScorePanel
            scores={scores}
            answeredCount={answeredCount}
            totalQuestions={questions.length}
            confidence={confidence}
            firstName={userData.name.split(' ')[0]}
          />
          
          <div className="quiz-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="question-group">
              {currentQuestions.map((question, idx) => {
                const key = isDemographic ? `demo_${question.id}` : startIdx + idx;
                return (
                  <SliderQuestion
                    key={key}
                    question={question}
                    value={answers[key]}
                    onChange={updateAnswers}
                    questionKey={key}
                  />
                );
              })}
            </div>

            <div className="button-group">
              <button
                className="btn btn-secondary"
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
              >
                Back
              </button>
              {isLastPage ? (
                <button
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="loading-spinner"></span>
                      Submitting...
                    </>
                  ) : (
                    'Get My Results'
                  )}
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (stage === 'results') {
    const doshaType = getDoshaType(scores);

    return (
      <main>
        <div className="single-column-layout">
          <div className="quiz-container">
            <div className="results-container">
              <div className="results-header">
                <h2>Your Dosha Type</h2>
                <div className="dosha-badge">{doshaType}</div>
                <div className="confidence-badge">{confidence}% Confidence</div>
              </div>

              <div className="results-scores">
                {['vata', 'pitta', 'kapha'].map(dosha => (
                  <div key={dosha} className="result-score-card">
                    <h3>{dosha}</h3>
                    <div className={`result-score-value ${dosha}`}>{scores[dosha]}%</div>
                  </div>
                ))}
              </div>

              <div className="results-description">
                <h3>About Your Constitution</h3>
                <p>{getDoshaDescription(doshaType)}</p>
              </div>

              {submitResult?.emailSent && (
                <div className="email-confirmation">
                  <div className="icon">📧</div>
                  <p>
                    We've sent your detailed results to <strong>{userData.email}</strong>!
                    <br />
                    Check your inbox for personalized food recommendations and recipes.
                  </p>
                </div>
              )}

              {submitResult?.error && (
                <div className="email-confirmation" style={{ background: '#fff5f5', borderColor: '#f56565' }}>
                  <div className="icon">⚠️</div>
                  <p style={{ color: '#c53030' }}>
                    There was an issue sending your email, but your results are displayed above.
                  </p>
                </div>
              )}

              <div className="button-group" style={{ justifyContent: 'center' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setStage('start');
                    setAnswers({});
                    setCurrentPage(0);
                    setUserData({ name: '', email: '', age: '', city: '', gender: '' });
                    setSubmitResult(null);
                  }}
                >
                  Take Quiz Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }
}
