import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { sound } from './SoundManager';
import { Mascot } from './Mascot';

interface MiniGameProps {
  onClose: () => void;
}

interface GameObject {
  x: number;
  y: number;
  speed: number;
  width: number;
  height: number;
  type: 'bean' | 'fire' | 'golden-bean';
}

export const MiniGame: React.FC<MiniGameProps> = ({ onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('coffee_game_highscore') || '0', 10);
  });
  const [lives, setLives] = useState(3);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');

  // Game state variables kept in refs for rendering loop consistency
  const playerRef = useRef({ x: 200, width: 60, height: 60 });
  const objectsRef = useRef<GameObject[]>([]);
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const animationFrameRef = useRef<number | null>(null);

  // Set up keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  const startGame = () => {
    setScore(0);
    setLives(3);
    setGameState('playing');
    objectsRef.current = [];
    playerRef.current.x = 170; // Center in 400px canvas
    sound.playSFX('steam');
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let spawnTimer = 0;
    let localScore = 0;
    let localLives = 3;

    const gameLoop = () => {
      // 1. Update Player position (Arrow keys or A/D)
      const speed = 7;
      if (keysRef.current['ArrowLeft'] || keysRef.current['a'] || keysRef.current['A']) {
        playerRef.current.x = Math.max(0, playerRef.current.x - speed);
      }
      if (keysRef.current['ArrowRight'] || keysRef.current['d'] || keysRef.current['D']) {
        playerRef.current.x = Math.min(canvas.width - playerRef.current.width, playerRef.current.x + speed);
      }

      // 2. Spawn coffee beans or fire obstacles
      spawnTimer++;
      if (spawnTimer > 35) {
        spawnTimer = 0;
        const randomType = Math.random();
        let type: 'bean' | 'fire' | 'golden-bean' = 'bean';
        if (randomType > 0.85) {
          type = 'fire';
        } else if (randomType > 0.75) {
          type = 'golden-bean';
        }

        objectsRef.current.push({
          x: Math.random() * (canvas.width - 25),
          y: -20,
          speed: Math.random() * 2 + 3,
          width: 25,
          height: 25,
          type
        });
      }

      // 3. Clear canvas & draw background
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Grid/lined paper background style inside the console screen
      ctx.strokeStyle = '#e1dcd6';
      ctx.lineWidth = 1;
      for (let y = 20; y < canvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(220, 100, 100, 0.2)'; // margins
      ctx.beginPath();
      ctx.moveTo(40, 0);
      ctx.lineTo(40, canvas.height);
      ctx.stroke();

      // 4. Update and Draw Objects
      objectsRef.current.forEach((obj, index) => {
        obj.y += obj.speed;

        // Collision Check with Player
        const p = playerRef.current;
        if (
          obj.x < p.x + p.width &&
          obj.x + obj.width > p.x &&
          obj.y < canvas.height - 30 && // player is grounded near bottom
          obj.y + obj.height > canvas.height - 30 - p.height
        ) {
          // Remove object
          objectsRef.current.splice(index, 1);

          if (obj.type === 'bean') {
            localScore += 10;
            setScore(localScore);
            sound.playSFX('bean');
          } else if (obj.type === 'golden-bean') {
            localScore += 30;
            setScore(localScore);
            sound.playSFX('bean');
            sound.playSFX('steam');
            confetti({ particleCount: 15, origin: { x: obj.x / canvas.width, y: 0.8 } });
          } else if (obj.type === 'fire') {
            localLives--;
            setLives(localLives);
            sound.playSFX('cup'); // thud
            if (localLives <= 0) {
              setGameState('gameover');
              // Save highscore
              if (localScore > highScore) {
                localStorage.setItem('coffee_game_highscore', localScore.toString());
                setHighScore(localScore);
                confetti({ particleCount: 150, spread: 80 });
              }
            }
          }
          return;
        }

        // Out of bounds check
        if (obj.y > canvas.height) {
          objectsRef.current.splice(index, 1);
          return;
        }

        // Draw Object (coffee bean or fire)
        if (obj.type === 'bean') {
          // Dark brown Coffee Bean shape
          ctx.fillStyle = '#3a2418';
          ctx.beginPath();
          ctx.ellipse(obj.x + 12, obj.y + 12, 12, 8, Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();
          // center seam
          ctx.strokeStyle = '#eadcc9';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(obj.x + 4, obj.y + 20);
          ctx.quadraticCurveTo(obj.x + 12, obj.y + 12, obj.x + 20, obj.y + 4);
          ctx.stroke();
        } else if (obj.type === 'golden-bean') {
          // Gold shiny bean
          ctx.fillStyle = '#d4af37';
          ctx.beginPath();
          ctx.ellipse(obj.x + 12, obj.y + 12, 12, 8, Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();
          // gleam
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(obj.x + 8, obj.y + 8, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (obj.type === 'fire') {
          // Hot water droplet or flame obstacle
          ctx.fillStyle = '#d9534f';
          ctx.beginPath();
          ctx.moveTo(obj.x + 12, obj.y);
          ctx.quadraticCurveTo(obj.x + 24, obj.y + 18, obj.x + 12, obj.y + 24);
          ctx.quadraticCurveTo(obj.x, obj.y + 18, obj.x + 12, obj.y);
          ctx.fill();
        }
      });

      // 5. Draw Player Mascot
      const p = playerRef.current;
      // Draw Mascot body (simplified cute bean shape)
      ctx.fillStyle = '#3a2418';
      ctx.beginPath();
      ctx.ellipse(p.x + p.width / 2, canvas.height - 40, p.width / 2.5, p.height / 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      // center crease
      ctx.strokeStyle = '#faf8f5';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(p.x + p.width / 2, canvas.height - 70);
      ctx.lineTo(p.x + p.width / 2, canvas.height - 15);
      ctx.stroke();
      // Eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x + p.width / 2 - 8, canvas.height - 48, 5, 0, Math.PI * 2);
      ctx.arc(p.x + p.width / 2 + 8, canvas.height - 48, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3a2418';
      ctx.beginPath();
      ctx.arc(p.x + p.width / 2 - 8, canvas.height - 48, 2.5, 0, Math.PI * 2);
      ctx.arc(p.x + p.width / 2 + 8, canvas.height - 48, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Smile
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x + p.width / 2, canvas.height - 38, 5, 0, Math.PI);
      ctx.stroke();

      // Loop
      if (localLives > 0) {
        animationFrameRef.current = requestAnimationFrame(gameLoop);
      }
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [gameState]);

  // Handle mobile mouse dragging on the canvas
  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const touchX = e.touches[0].clientX - rect.left;
    playerRef.current.x = Math.max(0, Math.min(canvasRef.current.width - playerRef.current.width, touchX - playerRef.current.width / 2));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    playerRef.current.x = Math.max(0, Math.min(canvasRef.current.width - playerRef.current.width, mouseX - playerRef.current.width / 2));
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(58, 36, 24, 0.4)',
        backdropFilter: 'blur(8px)',
        zIndex: 5000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      {/* Retro Arcade Paper Game Cabinet */}
      <div
        className="polaroid wiggle-always"
        style={{
          width: '100%',
          maxWidth: '460px',
          background: 'var(--bg-warm-ivory)',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 25px 50px -12px rgba(58, 36, 24, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          border: '3px solid var(--color-espresso)',
          cursor: 'default',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Masking tape details */}
        <div className="tape" style={{ top: '-15px', left: '10%' }} />
        <div className="tape" style={{ top: '-15px', right: '10%', transform: 'rotate(8deg)' }} />

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '15px' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontSize: '2rem', lineHeight: 1 }}>
            BEAN CATCHER
          </h2>
          <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.5rem', color: 'var(--color-gold)', margin: 0 }}>
            Retro Arcade Edition
          </p>
        </div>

        {/* Game Stats */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            fontFamily: 'var(--font-sans)',
            fontWeight: 800,
            fontSize: '0.9rem',
            color: 'var(--color-espresso)',
            padding: '8px 12px',
            background: 'var(--color-sand)',
            borderRadius: '6px',
            marginBottom: '12px',
            border: '2px solid var(--color-espresso)',
          }}
        >
          <div>SCORE: {score}</div>
          <div>LIVES: {'❤️'.repeat(lives)}</div>
          <div>HIGH: {highScore}</div>
        </div>

        {/* Console Screen Canvas */}
        <div
          style={{
            width: '100%',
            height: '400px',
            backgroundColor: '#FAF8F5',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '3px solid var(--color-espresso)',
            position: 'relative',
          }}
        >
          {gameState === 'idle' && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(250, 248, 245, 0.95)',
                padding: '20px',
                textAlign: 'center',
                zIndex: 10,
              }}
            >
              <Mascot emotion="dancing" floating={true} scale={0.9} />
              <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontSize: '1.4rem', marginTop: '10px' }}>
                Help Bean Catch Coffee!
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-espresso)', opacity: 0.8, marginTop: '5px' }}>
                Use <b>A / D</b>, <b>Left / Right arrows</b>, or <b>Mouse drag</b> to move the mascot. Avoid the red fireballs!
              </p>
              <button
                onClick={startGame}
                className="custom-btn wiggle-hover"
                style={{ marginTop: '20px' }}
              >
                Insert Coin (Play)
              </button>
            </div>
          )}

          {gameState === 'gameover' && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(250, 248, 245, 0.95)',
                textAlign: 'center',
                zIndex: 10,
              }}
            >
              <Mascot emotion="sleeping" floating={false} scale={0.9} />
              <h3 style={{ fontFamily: 'var(--font-serif)', color: 'red', fontSize: '1.8rem', marginTop: '10px' }}>
                GAME OVER
              </h3>
              <p style={{ fontWeight: 800, color: 'var(--color-espresso)' }}>
                Final Score: <span style={{ color: 'var(--color-gold)', fontSize: '1.4rem' }}>{score}</span>
              </p>
              <button
                onClick={startGame}
                className="custom-btn wiggle-hover"
                style={{ marginTop: '20px' }}
              >
                Play Again
              </button>
            </div>
          )}

          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            onTouchMove={handleTouchMove}
            onMouseMove={handleMouseMove}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              cursor: 'none',
            }}
          />
        </div>

        {/* Console controller buttons decorator */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            marginTop: '20px',
            alignItems: 'center',
          }}
        >
          {/* D-Pad */}
          <div style={{ position: 'relative', width: '70px', height: '70px' }}>
            <div style={{ position: 'absolute', left: '25px', width: '20px', height: '70px', backgroundColor: 'var(--color-espresso)', borderRadius: '3px' }} />
            <div style={{ position: 'absolute', top: '25px', left: '0', width: '70px', height: '20px', backgroundColor: 'var(--color-espresso)', borderRadius: '3px' }} />
          </div>

          <button
            onClick={onClose}
            className="custom-btn custom-btn-secondary"
            style={{ padding: '8px 16px', fontSize: '0.75rem' }}
          >
            Shutdown Console
          </button>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ width: '25px', height: '25px', borderRadius: '50%', backgroundColor: 'var(--color-gold)', border: '2px solid var(--color-espresso)', boxShadow: '0 2px 0 var(--color-espresso)' }} />
            <div style={{ width: '25px', height: '25px', borderRadius: '50%', backgroundColor: 'red', border: '2px solid var(--color-espresso)', boxShadow: '0 2px 0 var(--color-espresso)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};
