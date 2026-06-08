import React, { useState, useEffect } from "react";
import Home from "./Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [showRecaptcha, setShowRecaptcha] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setShowRecaptcha(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleVerification = () => {
    setIsVerified(true);
    setTimeout(() => {
      setShowRecaptcha(false);
    }, 800);
  };

  return (
    <div className="app">
      {loading ? (
        <div className="loading-screen">
          
        </div>
      ) : showRecaptcha ? (
        <RecaptchaPage 
          onVerify={handleVerification}
          isVerified={isVerified}
        />
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      )}


      
    </div>
  );
}

// Composant RecaptchaPage simplifié
function RecaptchaPage({ onVerify, isVerified }) {
  const [challengeType, setChallengeType] = useState("");
  const [challenge, setChallenge] = useState("");
  const [answer, setAnswer] = useState("");
  const [userInput, setUserInput] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  // Types de challenge
  const wordChallenges = [
    { word: "SECURITE", hint: "Qualité d'être protégé" },
    { word: "VERIFICATION", hint: "Action de contrôler" },
    { word: "ACCES", hint: "Possibilité d'entrer" },
    { word: "SYSTEME", hint: "Ensemble organisé" },
    { word: "PROTECTION", hint: "Action de défendre" },
    { word: "CONFIANCE", hint: "Sentiment de sécurité" },
    { word: "CODE", hint: "Suite de symboles" },
    { word: "BARRIERE", hint: "Élément de protection" }
  ];

  const mathChallenges = [
    { question: "3 + 5 = ?", answer: "8" },
    { question: "12 - 4 = ?", answer: "8" },
    { question: "2 × 4 = ?", answer: "8" },
    { question: "16 ÷ 2 = ?", answer: "8" },
    { question: "7 + 3 = ?", answer: "10" },
    { question: "15 - 7 = ?", answer: "8" },
    { question: "9 - 1 = ?", answer: "8" },
    { question: "4 × 2 = ?", answer: "8" },
    { question: "6 + 2 = ?", answer: "8" },
    { question: "10 - 2 = ?", answer: "8" },
    { question: "2 + 2 = ?", answer: "4" },
    { question: "5 × 3 = ?", answer: "15" },
    { question: "20 ÷ 4 = ?", answer: "5" },
    { question: "9 + 7 = ?", answer: "16" },
    { question: "18 - 5 = ?", answer: "13" },
    { question: "8 × 2 = ?", answer: "16" },
    { question: "25 ÷ 5 = ?", answer: "5" },
    { question: "11 + 6 = ?", answer: "17" },
    { question: "30 - 12 = ?", answer: "18" },
    { question: "7 × 2 = ?", answer: "14" },
    { question: "40 ÷ 8 = ?", answer: "5" },
    { question: "4 + 9 = ?", answer: "13" },
    { question: "21 - 7 = ?", answer: "14" },
    { question: "6 × 3 = ?", answer: "18" },
    { question: "36 ÷ 6 = ?", answer: "6" },
    { question: "8 + 8 = ?", answer: "16" },
    { question: "25 - 10 = ?", answer: "15" },
    { question: "9 × 2 = ?", answer: "18" },
    { question: "49 ÷ 7 = ?", answer: "7" },
    { question: "14 + 5 = ?", answer: "19" },
  ];

  useEffect(() => {
    generateChallenge();
  }, []);

  const generateChallenge = () => {
    const isWordChallenge = Math.random() > 0.5;
    
    if (isWordChallenge) {
      setChallengeType("word");
      const randomWord = wordChallenges[Math.floor(Math.random() * wordChallenges.length)];
      setChallenge(`Écrivez le mot: "${randomWord.word}"`);
      setAnswer(randomWord.word.toLowerCase());
    } else {
      setChallengeType("math");
      const randomMath = mathChallenges[Math.floor(Math.random() * mathChallenges.length)];
      setChallenge(`Résolvez: ${randomMath.question}`);
      setAnswer(randomMath.answer);
    }
    
    setUserInput("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!userInput.trim()) {
      setError("Veuillez entrer votre réponse");
      return;
    }

    const userAnswer = userInput.trim().toLowerCase();
    const correctAnswer = answer.toLowerCase();

    if (userAnswer === correctAnswer) {
      onVerify();
    } else {
      setError(`Réponse incorrecte. Essayez à nouveau. (Tentative ${attempts + 1}/3)`);
      setAttempts(prev => prev + 1);
      setUserInput("");
      
      if (attempts >= 2) {
        generateChallenge();
        setAttempts(0);
      }
    }
  };

  const handleRefresh = () => {
    generateChallenge();
    setAttempts(0);
  };

  return (
    <div className="simple-recaptcha-container">
      {/* En-tête simple */}
      <div className="simple-recaptcha-header">
        <div className="simple-logo">
          <div className="simple-logo-circle">R</div>
          <h1>reCAPTCHA</h1>
        </div>
        <div className="simple-subtitle">Vérification humaine simple</div>
      </div>

      {/* Contenu principal */}
      <div className="simple-recaptcha-content">
        <div className="simple-verification-box">
          {/* Icône de sécurité */}
          <div className="simple-security-icon">
            <svg viewBox="0 0 24 24" width="48" height="48">
              <path fill="#3110d2" d="M12,1L3,5v6c0,5.55,3.84,10.74,9,12c5.16-1.26,9-6.45,9-12V5L12,1z M19,11c0,4.52-3.33,8.69-7,9.93V12H5V6.3l7-3.11l7,3.11V11z"/>
            </svg>
          </div>

          <h2 className="simple-title">Vérifiez que vous êtes humain</h2>
          <p className="simple-description">
            Cette vérification permet de protéger notre site contre les accès automatisés.
          </p>

          {/* Challenge affiché */}
          <div className="challenge-display">
            <div className="challenge-type-badge">
              {challengeType === "word" ? "📝 Mot à écrire" : "🧮 Calcul simple"}
            </div>
            <div className="challenge-text">{challenge}</div>
          </div>

          {/* Formulaire de réponse */}
          <form onSubmit={handleSubmit} className="answer-form">
            <div className="input-container">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={challengeType === "word" ? "Tapez le mot ici..." : "Entrez le résultat..."}
                className="answer-input"
                disabled={isVerified}
                autoFocus
              />
              <div className="input-hint">
                {challengeType === "word" 
                  ? "Saisissez en majuscules ou minuscules"
                  : "Entrez le nombre uniquement"}
              </div>
            </div>

            {/* Message d'erreur */}
            {error && <div className="simple-error-message">{error}</div>}

            {/* Boutons d'action */}
            <div className="simple-actions">
              <button
                type="button"
                className="simple-refresh-btn"
                onClick={handleRefresh}
                disabled={isVerified}
              >
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"/>
                </svg>
                Nouveau défi
              </button>
              
              <button
                type="submit"
                className={`simple-verify-btn ${isVerified ? 'verified' : ''}`}
                disabled={isVerified || !userInput.trim()}
              >
                {isVerified ? (
                  <>
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path fill="currentColor" d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/>
                    </svg>
                    Vérifié
                  </>
                ) : (
                  'Vérifier'
                )}
              </button>
            </div>
          </form>

          {/* Indicateur de progression */}
          {isVerified && (
            <div className="verification-progress">
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <div className="progress-text">Redirection vers la page d'accueil...</div>
            </div>
          )}

          {/* Aide et informations */}
          <div className="simple-help-section">
            <div className="help-item">
              <div className="help-icon">👁️</div>
              <div className="help-text">
                <strong>Conseil :</strong> {challengeType === "word" 
                  ? "Écrivez exactement le mot affiché"
                  : "Effectuez le calcul mentalement"}
              </div>
            </div>
            <div className="help-item">
              <div className="help-icon">🔄</div>
              <div className="help-text">
                <strong>Problème ?</strong> Cliquez sur "Nouveau défi" pour un autre test
              </div>
            </div>
          </div>
        </div>

        {/* Informations sur la confidentialité */}
        <div className="simple-privacy-box">
          <h3>💡 Pourquoi cette vérification ?</h3>
          <p>
            Cette vérification simple permet de distinguer les humains des robots automatisés.
            Elle aide à protéger votre compte et nos serveurs.
          </p>
          <div className="privacy-features">
            <span className="privacy-badge">🔒 Sécurisé</span>
            <span className="privacy-badge">⚡ Rapide</span>
            <span className="privacy-badge">👤 Privé</span>
          </div>
        </div>
      </div>

      {/* Pied de page */}
      <div className="simple-recaptcha-footer">
        <div className="footer-links">
          <a href="#help">Aide</a>
          <span className="separator">•</span>
          <a href="#privacy">Confidentialité</a>
          <span className="separator">•</span>
          <a href="#terms">Conditions</a>
        </div>
        <div className="footer-copyright">
          Protégé par reCAPTCHA • © {new Date().getFullYear()} Recaptcha
        </div>
      </div>

      {/* Overlay de succès */}
      {isVerified && (
        <div className="simple-success-overlay">
          <div className="simple-success-message">
            <div className="success-check">✓</div>
            <h3>Vérification réussie !</h3>
            <p>Vous allez être redirigé....</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;