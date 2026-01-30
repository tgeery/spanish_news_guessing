import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function App() {
  const [newsItem, setNewsItem] = useState(null);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchRandomNews = async () => {
    setLoading(true);
    setUserInput('');
    setShowAnswer(false);
    setIsCorrect(false);
    
    try {
      const response = await fetch('http://localhost:3001/news/random');
      const data = await response.json();
      setNewsItem(data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomNews();
  }, []);

  const handleInputChange = (e) => {
    const input = e.target.value;
    setUserInput(input);
    
    if (newsItem && input.trim().toLowerCase() === newsItem.title_en.toLowerCase()) {
      setIsCorrect(true);
      // Trigger confetti animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setIsCorrect(false);
    }
  };

  const handleGiveUp = () => {
    setShowAnswer(true);
  };

  const handleNext = () => {
    fetchRandomNews();
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!newsItem) {
    return (
      <div style={styles.container}>
        <p>No news available</p>
      </div>
    );
  }
  const fulllink = "https://www.emol.com/" + newsItem.link;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{newsItem.title}</h2>
        <p style={styles.date}>{newsItem.date}</p>
        <a href={fulllink} target={fulllink} rel="noopener noreferrer" style={styles.link}>
          View Source
        </a>
        
        <div style={styles.inputSection}>
          <label style={styles.label}>Translate to English:</label>
          <input
            type="text"
            value={userInput}
            onChange={handleInputChange}
            placeholder="Enter your translation..."
            style={{
              ...styles.input,
              ...(isCorrect ? styles.inputCorrect : {})
            }}
          />
        </div>

        {isCorrect && (
          <div style={styles.successMessage}>
            🎉 Correct! Well done!
          </div>
        )}

        {showAnswer && !isCorrect && (
          <div style={styles.answerReveal}>
            <strong>Answer:</strong> {newsItem.title_en}
          </div>
        )}

        <div style={styles.buttonContainer}>
          <button onClick={handleGiveUp} style={styles.giveUpButton}>
            Give Up
          </button>
          <button onClick={handleNext} style={styles.nextButton}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '32px',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#1a1a1a'
  },
  date: {
    color: '#666',
    fontSize: '14px',
    marginBottom: '8px'
  },
  link: {
    color: '#0066cc',
    textDecoration: 'none',
    fontSize: '14px',
    display: 'inline-block',
    marginBottom: '24px'
  },
  inputSection: {
    marginBottom: '16px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    color: '#333'
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s'
  },
  inputCorrect: {
    borderColor: '#4caf50',
    backgroundColor: '#f1f8f4'
  },
  successMessage: {
    backgroundColor: '#4caf50',
    color: 'white',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px',
    textAlign: 'center',
    fontWeight: '500'
  },
  answerReveal: {
    backgroundColor: '#fff3cd',
    color: '#856404',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px'
  },
  buttonContainer: {
    display: 'flex',
    gap: '12px'
  },
  giveUpButton: {
    flex: 1,
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'background-color 0.3s'
  },
  nextButton: {
    flex: 1,
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#2196f3',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'background-color 0.3s'
  }
};
