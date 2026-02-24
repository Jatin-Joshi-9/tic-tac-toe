# Tic Tac Toe Game

## Problem Statement

Design and implement a Tic Tac Toe game that allows two players to play against each other on a 3x3 grid. The game should follow standard Tic Tac Toe rules and declare a winner or a draw based on the moves made by the players.

## How to Play

Follow these instructions to play the Tic Tac Toe game:

### Start the Game

- Open the application in your browser.
- The game board (3x3 grid) will be displayed.
- Player **X** always starts first.

---

### Make a Move

- Click on any empty box on the grid.
- The current player's symbol (**X** or **O**) will appear in the selected box.
- Players take turns alternately.

---

### Winning Rules

A player wins if they align three of their symbols:

- Horizontally
- Vertically
- Diagonally

Once a player wins:

- The game will stop.
- A winner message will be displayed.

---

### Draw Condition

- If all 9 boxes are filled
- And no player has formed a winning combination

The game will end in a **Draw**.

---

### Reset the Game

- Click the **"Reset Game"** button.
- The board will clear.
- The game will restart from the beginning.

---

## Game Logic Overview

- The board state is managed using React's `useState`.
- Player turns alternate after every valid move.
- The system checks for:
  - Row combinations
  - Column combinations
  - Diagonal combinations
- Invalid moves (clicking an already filled box) are ignored.

## Running the Project Locally

Clone the repository:

```bash
git clone https://github.com/Jatin-Joshi-9/tic-tac-toe.git
````

Navigate to the project folder:

```bash
cd tic-tac-toe
```

Install dependencies:

```bash
npm install 
```

Start the development server:

```bash
npm start
```

Open your browser and go to:

```
http://localhost:3000
```

---

## Requirements

- Node.js (v14 or above recommended)
- npm or yarn
