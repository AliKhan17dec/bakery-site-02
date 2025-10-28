'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';

interface GameState {
  birdY: number;
  birdVelocity: number;
  pipes: Pipe[];
  gameStarted: boolean;
  gameOver: boolean;
  score: number;
  highScore: number;
}

interface Pipe {
  id: number;
  x: number;
  gapY: number;
  passed: boolean;
}

const FlappyBird: React.FC = () => {
  // Game constants
  const GRAVITY = 0.5;
  const JUMP_STRENGTH = -10;
  const PIPE_SPEED = 3;
  const PIPE_SPACING = 200;
  const PIPE_GAP = 120;
  const BIRD_SIZE = 30;
  const GROUND_HEIGHT = 80;
  
  // Game state
  const [gameState, setGameState] = useState<GameState>({
    birdY: 300,
    birdVelocity: 0,
    pipes: [],
    gameStarted: false,
    gameOver: false,
    score: 0,
    highScore: typeof window !== 'undefined' ? parseInt(localStorage.getItem('flappyBirdHighScore') || '0') : 0,
  });

  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(0);
  const lastPipeIdRef = useRef(0);

  // Game loop
  const gameLoop = useCallback(() => {
    setGameState(prev => {
      if (!prev.gameStarted || prev.gameOver) return prev;

      // Update bird position
      let newBirdY = prev.birdY + prev.birdVelocity;
      let newBirdVelocity = prev.birdVelocity + GRAVITY;

      // Check ground collision
      const gameAreaHeight = gameAreaRef.current?.clientHeight || 600;
      if (newBirdY >= gameAreaHeight - GROUND_HEIGHT - BIRD_SIZE) {
        newBirdY = gameAreaHeight - GROUND_HEIGHT - BIRD_SIZE;
        return { ...prev, gameOver: true, birdY: newBirdY };
      }

      // Check ceiling collision
      if (newBirdY <= 0) {
        newBirdY = 0;
        newBirdVelocity = 0;
      }

      // Update pipes
      const newPipes = prev.pipes.map(pipe => ({
        ...pipe,
        x: pipe.x - PIPE_SPEED,
      })).filter(pipe => pipe.x > -100);

      // Add new pipes
      let latestPipe = newPipes[newPipes.length - 1];
      if (!latestPipe || latestPipe.x <= 600 - PIPE_SPACING) {
        const gapY = Math.floor(Math.random() * 200) + 100;
        newPipes.push({
          id: ++lastPipeIdRef.current,
          x: 600,
          gapY,
          passed: false,
        });
      }

      // Check collisions and score
      let newScore = prev.score;
      const birdRect = {
        x: 100,
        y: newBirdY,
        width: BIRD_SIZE,
        height: BIRD_SIZE,
      };

      for (const pipe of newPipes) {
        const pipeRectTop = {
          x: pipe.x,
          y: 0,
          width: 60,
          height: pipe.gapY - PIPE_GAP / 2,
        };
        
        const pipeRectBottom = {
          x: pipe.x,
          y: pipe.gapY + PIPE_GAP / 2,
          width: 60,
          height: gameAreaHeight,
        };

        if (
          birdRect.x < pipeRectTop.x + pipeRectTop.width &&
          birdRect.x + birdRect.width > pipeRectTop.x &&
          birdRect.y < pipeRectTop.y + pipeRectTop.height &&
          birdRect.y + birdRect.height > pipeRectTop.y
        ) {
          return { ...prev, gameOver: true };
        }

        if (
          birdRect.x < pipeRectBottom.x + pipeRectBottom.width &&
          birdRect.x + birdRect.width > pipeRectBottom.x &&
          birdRect.y < pipeRectBottom.y + pipeRectBottom.height &&
          birdRect.y + birdRect.height > pipeRectBottom.y
        ) {
          return { ...prev, gameOver: true };
        }

        // Update score
        if (!pipe.passed && pipe.x + 60 < 100) {
          pipe.passed = true;
          newScore += 1;
        }
      }

      // Update high score
      let newHighScore = prev.highScore;
      if (newScore > prev.highScore) {
        newHighScore = newScore;
        if (typeof window !== 'undefined') {
          localStorage.setItem('flappyBirdHighScore', newHighScore.toString());
        }
      }

      return {
        ...prev,
        birdY: newBirdY,
        birdVelocity: newBirdVelocity,
        pipes: newPipes,
        score: newScore,
        highScore: newHighScore,
      };
    });

    animationFrameRef.current = requestAnimationFrame(gameLoop);
  }, []);

  // Jump function
  const jump = useCallback(() => {
    if (gameState.gameOver) {
      resetGame();
      return;
    }

    if (!gameState.gameStarted) {
      setGameState(prev => ({ ...prev, gameStarted: true }));
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    }

    setGameState(prev => ({
      ...prev,
      birdVelocity: JUMP_STRENGTH,
    }));
  }, [gameState.gameOver, gameState.gameStarted, gameLoop]);

  // Reset game
  const resetGame = useCallback(() => {
    cancelAnimationFrame(animationFrameRef.current);
    setGameState({
      birdY: 300,
      birdVelocity: 0,
      pipes: [],
      gameStarted: false,
      gameOver: false,
      score: 0,
      highScore: gameState.highScore,
    });
  }, [gameState.highScore]);

  // Event handlers
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        jump();
      }
    };

    const handleClick = () => {
      jump();
    };

    window.addEventListener('keydown', handleKeyPress);
    if (gameAreaRef.current) {
      gameAreaRef.current.addEventListener('click', handleClick);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      if (gameAreaRef.current) {
        gameAreaRef.current.removeEventListener('click', handleClick);
      }
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [jump]);

  // Render game elements
  const renderPipes = () => {
    const gameAreaHeight = gameAreaRef.current?.clientHeight || 600;
    
    return gameState.pipes.map(pipe => (
      <React.Fragment key={pipe.id}>
        {/* Top pipe */}
        <div
          className="absolute bg-green-500 border-2 border-green-700 rounded-t-lg"
          style={{
            left: `${pipe.x}px`,
            top: '0px',
            width: '60px',
            height: `${pipe.gapY - PIPE_GAP / 2}px`,
          }}
        >
          <div className="absolute bottom-0 w-full h-4 bg-green-600 border-t-2 border-green-800"></div>
        </div>
        
        {/* Bottom pipe */}
        <div
          className="absolute bg-green-500 border-2 border-green-700 rounded-b-lg"
          style={{
            left: `${pipe.x}px`,
            top: `${pipe.gapY + PIPE_GAP / 2}px`,
            width: '60px',
            height: `${gameAreaHeight - (pipe.gapY + PIPE_GAP / 2)}px`,
          }}
        >
          <div className="absolute top-0 w-full h-4 bg-green-600 border-b-2 border-green-800"></div>
        </div>
      </React.Fragment>
    ));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-400 to-blue-600 p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
          Flappy Bird
        </h1>
        <div className="flex gap-8 justify-center text-white text-xl">
          <div className="bg-black bg-opacity-30 px-4 py-2 rounded-lg">
            Score: <span className="font-bold">{gameState.score}</span>
          </div>
          <div className="bg-black bg-opacity-30 px-4 py-2 rounded-lg">
            Best: <span className="font-bold">{gameState.highScore}</span>
          </div>
        </div>
      </div>

      {/* Game Container */}
      <div className="relative bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-white border-opacity-20 overflow-hidden">
        {/* Game Area */}
        <div
          ref={gameAreaRef}
          className="relative w-full max-w-md h-[600px] bg-gradient-to-b from-sky-300 to-blue-400 overflow-hidden cursor-pointer"
        >
          {/* Sky elements */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-20 w-16 h-16 bg-white bg-opacity-20 rounded-full"></div>
            <div className="absolute top-20 right-32 w-12 h-12 bg-white bg-opacity-15 rounded-full"></div>
            <div className="absolute top-40 left-40 w-20 h-20 bg-white bg-opacity-10 rounded-full"></div>
          </div>

          {/* Pipes */}
          {renderPipes()}

          {/* Bird */}
          <div
            className={`absolute w-8 h-8 transition-transform duration-100 ${
              gameState.birdVelocity < 0 ? 'rotate-[-20deg]' : 'rotate-[20deg]'
            }`}
            style={{
              left: '100px',
              top: `${gameState.birdY}px`,
            }}
          >
            <div className="w-full h-full bg-yellow-400 rounded-full relative border-2 border-yellow-500">
              {/* Bird eye */}
              <div className="absolute top-1 left-4 w-3 h-3 bg-white rounded-full">
                <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-black rounded-full"></div>
              </div>
              {/* Bird beak */}
              <div className="absolute top-3 left-6 w-4 h-2 bg-orange-500 rounded-r-lg"></div>
              {/* Bird wing */}
              <div className="absolute top-4 left-2 w-4 h-3 bg-yellow-500 rounded-full"></div>
            </div>
          </div>

          {/* Ground */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-green-600 border-t-4 border-green-800"
            style={{ height: `${GROUND_HEIGHT}px` }}
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-green-700"></div>
            <div className="absolute top-2 left-0 right-0 h-1 bg-green-800"></div>
          </div>

          {/* Game Over Overlay */}
          {gameState.gameOver && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
              <div className="bg-white rounded-2xl p-8 text-center max-w-xs mx-4 shadow-2xl">
                <h2 className="text-3xl font-bold text-red-600 mb-4">Game Over!</h2>
                <p className="text-xl text-gray-700 mb-2">Your score: {gameState.score}</p>
                <p className="text-lg text-gray-600 mb-6">Best: {gameState.highScore}</p>
                <button
                  onClick={resetGame}
                  className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Play Again
                </button>
              </div>
            </div>
          )}

          {/* Start Screen Overlay */}
          {!gameState.gameStarted && !gameState.gameOver && (
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="bg-white rounded-2xl p-8 text-center max-w-xs mx-4 shadow-2xl">
                <h2 className="text-3xl font-bold text-blue-600 mb-4">Ready to Fly?</h2>
                <p className="text-gray-600 mb-2">Click or press Space to jump</p>
                <p className="text-gray-500 text-sm mb-6">Avoid the pipes and don't hit the ground!</p>
                <button
                  onClick={jump}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Start Game
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 text-white text-center max-w-md">
        <p className="text-lg mb-2">💡 <strong>How to Play:</strong></p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="bg-black bg-opacity-20 px-3 py-2 rounded-lg">
            🖱️ Click or
          </div>
          <div className="bg-black bg-opacity-20 px-3 py-2 rounded-lg">
            ⌨️ Press Space
          </div>
          <div className="bg-black bg-opacity-20 px-3 py-2 rounded-lg">
            📱 Tap on mobile
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-white text-opacity-70 text-sm">
        Made with ❤️ using Next.js & Tailwind CSS
      </div>
    </div>
  );
};

export default FlappyBird;