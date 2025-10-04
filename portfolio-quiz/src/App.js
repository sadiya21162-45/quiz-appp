import React, { useState } from "react";
import "./App.css";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("login");
  const [users] = useState([
    {
      id: 1,
      username: "student1",
      password: "pass1",
      name: "Alice Johnson",
      email: "alice@example.com",
      gamesPlayed: 12,
      correctAnswers: 42,
    },
    {
      id: 2,
      username: "student2",
      password: "pass2",
      name: "Bob Smith",
      email: "bob@example.com",
      gamesPlayed: 8,
      correctAnswers: 31,
    },
  ]);

  const handleLogin = (username, password) => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      setView("dashboard");
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView("login");
  };

  const updateUserStats = (userId, gamesPlayed, correctAnswers) => {
    if (currentUser && currentUser.id === userId) {
      setCurrentUser({
        ...currentUser,
        gamesPlayed: currentUser.gamesPlayed + gamesPlayed,
        correctAnswers: currentUser.correctAnswers + correctAnswers,
      });
    }
  };

  return (
    <div className="container">
      <header>
        <nav>
          <div className="logo">EduPlay</div>
          {currentUser && (
            <div className="nav-links">
              <button onClick={() => setView("dashboard")}>Dashboard</button>
              <button onClick={() => setView("profile")}>Profile</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </nav>
      </header>

      {view === "login" && <LoginPage onLogin={handleLogin} />}
      {view === "dashboard" && currentUser && (
        <DashboardPage user={currentUser} setView={setView} />
      )}
      {view === "profile" && currentUser && <ProfilePage user={currentUser} />}
      {view === "quiz-game" && currentUser && (
        <QuizGame
          user={currentUser}
          setView={setView}
          updateStats={updateUserStats}
        />
      )}
      {view === "memory-game" && currentUser && (
        <MemoryGame
          user={currentUser}
          setView={setView}
          updateStats={updateUserStats}
        />
      )}
    </div>
  );
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin(username, password)) {
      setError("");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="card">
      <h2>Login to EduPlay</h2>
      <p>Enter your credentials to access educational games</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <div className="error">{error}</div>}

        <button type="submit" className="primary">
          Login
        </button>
      </form>

      <div className="demo-accounts">
        <h3>Demo Accounts:</h3>
        <p>Username: student1, Password: pass1</p>
        <p>Username: student2, Password: pass2</p>
      </div>
    </div>
  );
}

function DashboardPage({ user, setView }) {
  const games = [
    {
      id: "quiz-game",
      title: "Quiz Challenge",
      description: "Test your knowledge with multiple choice questions",
      icon: "❓",
    },
    {
      id: "memory-game",
      title: "Memory Match",
      description: "Match related concepts and terms",
      icon: "🎮",
    },
    {
      id: "math-game",
      title: "Math Duel",
      description: "Compete in solving math problems",
      icon: "➗",
    },
    {
      id: "vocab-game",
      title: "Vocabulary Builder",
      description: "Expand your vocabulary with fun games",
      icon: "📚",
    },
  ];

  return (
    <div>
      <div className="card">
        <h2>Welcome back, {user.name}!</h2>
        <p>Select a game to play with a friend</p>
      </div>

      <div className="game-grid">
        {games.map((game) => (
          <div
            key={game.id}
            className="game-card"
            onClick={() => setView(game.id)}
          >
            <div className="game-image">{game.icon}</div>
            <div className="game-content">
              <div className="game-title">{game.title}</div>
              <div className="game-desc">{game.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePage({ user }) {
  return (
    <div className="card">
      <div className="profile-header">
        <div className="avatar">{user.name.charAt(0)}</div>
        <div className="profile-info">
          <div className="profile-name">{user.name}</div>
          <div className="profile-email">{user.email}</div>
          <div className="stats">
            <div className="stat">
              <div className="stat-value">{user.gamesPlayed}</div>
              <div className="stat-label">Games Played</div>
            </div>
            <div className="stat">
              <div className="stat-value">{user.correctAnswers}</div>
              <div className="stat-label">Correct Answers</div>
            </div>
            <div className="stat">
              <div className="stat-value">
                {user.gamesPlayed > 0
                  ? Math.round(
                      (user.correctAnswers / (user.gamesPlayed * 10)) * 100
                    )
                  : 0}
                %
              </div>
              <div className="stat-label">Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuizGame({ user, setView, updateStats }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);

  const questions = [
    {
      question: "What is the capital of France?",
      options: ["Paris", "London", "Berlin", "Madrid"],
      correctAnswer: 0,
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correctAnswer: 1,
    },
    {
      question: "What is the largest mammal in the world?",
      options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
      correctAnswer: 1,
    },
    {
      question: "Who painted the Mona Lisa?",
      options: [
        "Vincent van Gogh",
        "Pablo Picasso",
        "Leonardo da Vinci",
        "Michelangelo",
      ],
      correctAnswer: 2,
    },
    {
      question: "What is the chemical symbol for gold?",
      options: ["Go", "Gd", "Au", "Ag"],
      correctAnswer: 2,
    },
  ];

  const handleAnswer = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      if (currentPlayer === 1) {
        setPlayer1Score(player1Score + 1);
      } else {
        setPlayer2Score(player2Score + 1);
      }
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    } else {
      setGameOver(true);
      updateStats(user.id, 1, score);
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setGameOver(false);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setCurrentPlayer(1);
  };

  if (gameOver) {
    return (
      <div className="card">
        <h2>Game Over!</h2>
        <p>Player 1 Score: {player1Score}</p>
        <p>Player 2 Score: {player2Score}</p>
        <p>
          Total Correct Answers: {score}/{questions.length}
        </p>

        <div className="button-group">
          <button className="primary" onClick={resetGame}>
            Play Again
          </button>
          <button className="primary" onClick={() => setView("dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="card">
        <h2>Quiz Challenge</h2>
        <p>
          Question {currentQuestion + 1} of {questions.length}
        </p>

        <div className="players">
          <div className={`player ${currentPlayer === 1 ? "active" : ""}`}>
            <div className="player-name">Player 1</div>
            <div className="player-score">{player1Score}</div>
          </div>
          <div className={`player ${currentPlayer === 2 ? "active" : ""}`}>
            <div className="player-name">Player 2</div>
            <div className="player-score">{player2Score}</div>
          </div>
        </div>

        <div className="question">{questions[currentQuestion].question}</div>

        <div className="options">
          {questions[currentQuestion].options.map((option, index) => (
            <div
              key={index}
              className={`option ${selectedOption === index ? "selected" : ""}`}
              onClick={() => setSelectedOption(index)}
            >
              {option}
            </div>
          ))}
        </div>

        <button
          className="primary"
          onClick={handleAnswer}
          disabled={selectedOption === null}
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
}

function MemoryGame({ user, setView, updateStats }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  React.useEffect(() => {
    const symbols = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const items = [...symbols, ...symbols];
    const shuffled = items.sort(() => Math.random() - 0.5);

    setCards(shuffled);
  }, []);

  React.useEffect(() => {
    if (flipped.length === 2) {
      const [firstIndex, secondIndex] = flipped;

      if (cards[firstIndex] === cards[secondIndex]) {
        setSolved([...solved, firstIndex, secondIndex]);
        if (currentPlayer === 1) {
          setPlayer1Score(player1Score + 1);
        } else {
          setPlayer2Score(player2Score + 1);
        }
      }

      setTimeout(() => {
        setFlipped([]);
        setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
      }, 1000);
    }
  }, [flipped, cards, solved, currentPlayer, player1Score, player2Score]);

  const handleClick = (index) => {
    if (
      flipped.length < 2 &&
      !flipped.includes(index) &&
      !solved.includes(index)
    ) {
      setFlipped([...flipped, index]);
    }
  };

  const resetGame = () => {
    setFlipped([]);
    setSolved([]);
    setCurrentPlayer(1);
    setPlayer1Score(0);
    setPlayer2Score(0);

    const symbols = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const items = [...symbols, ...symbols];
    const shuffled = items.sort(() => Math.random() - 0.5);

    setCards(shuffled);
  };

  const isGameComplete = solved.length === cards.length;

  if (isGameComplete) {
    updateStats(user.id, 1, player1Score + player2Score);
  }

  return (
    <div>
      <div className="card">
        <h2>Memory Match</h2>
        <p>Match pairs of symbols. Current player: {currentPlayer}</p>

        <div className="players">
          <div className={`player ${currentPlayer === 1 ? "active" : ""}`}>
            <div className="player-name">Player 1</div>
            <div className="player-score">{player1Score}</div>
          </div>
          <div className={`player ${currentPlayer === 2 ? "active" : ""}`}>
            <div className="player-name">Player 2</div>
            <div className="player-score">{player2Score}</div>
          </div>
        </div>

        <div className="memory-grid">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`memory-card ${
                solved.includes(index) ? "solved" : ""
              } ${flipped.includes(index) ? "flipped" : ""}`}
              onClick={() => handleClick(index)}
            >
              {solved.includes(index) || flipped.includes(index) ? card : "?"}
            </div>
          ))}
        </div>

        <div className="button-group">
          <button className="primary" onClick={resetGame}>
            Reset Game
          </button>
          <button className="primary" onClick={() => setView("dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
