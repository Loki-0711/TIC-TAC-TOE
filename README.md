Tic-Tac-Toe | React
A simple interactive two-player Tic-Tac-Toe game built using React and Vite. The game demonstrates React fundamentals, state management, and time-travel functionality through move history.
Features
- Two-player gameplay (X and O)
- Automatic player switching
- Winner and draw detection
- Prevention of invalid moves
- Move history and time travel
- Return to the beginning of the game
- Dark-themed interface
Tech Stack
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Node.js and npm
Installation and Setup
Make sure Node.js and npm are installed.
git clone https://github.com/Loki-0711/TIC-TAC-TOE.git
cd TIC-TAC-TOE
npm install
npm start
Open http://localhost:5173 in your browser, or use the URL displayed in your terminal.
Project Structure
TIC-TAC-TOE/
├── App.js          # Game components and logic
├── main.jsx        # React entry point
├── index.html      # HTML entry point
├── style.css       # Game styling
├── package.json    # Dependencies and scripts
├── vite.config.js  # Vite configuration
└── README.md       # Project documentation
How to Play
1. Player X starts the game.
2. Players take turns selecting empty squares.
3. The first player to place three matching symbols in a row, column, or diagonal wins.
4. If all squares are filled without a winner, the game ends in a draw.
5. Use the move history to revisit earlier moves or return to the game start.
React Concepts Used
- Functional components: Square, Board, and Game
- Props and event handling
- State management using useState
- Lifting state up
- Conditional rendering
- Array immutability and spread syntax
- Rendering lists using map()
Learning Outcomes
This project provides practical experience in building interactive React applications, managing component state, implementing game logic, and maintaining application history.
Author
M S LOKESH
