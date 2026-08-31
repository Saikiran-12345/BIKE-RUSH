import React, { useState, useEffect, useRef } from 'react';

type GameStatus = 'menu' | 'playing' | 'paused' | 'gameover';

interface Obstacle {
  id: number;
  lane: number;
  y: number;
  type: 'Car' | 'Rock' | 'Cone';
  passed: boolean;
}

interface Coin {
  id: number;
  lane: number;
  y: number;
  collected: boolean;
}

const App = () => {
  const [status, setStatus] = useState<GameStatus>('menu');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Normal' | 'Hard'>('Normal');
  const [sound, setSound] = useState(true);
  
  // Game states
  const [score, setScore] = useState(0);
  const [distance, setDistance] = useState(0);
  const [coins, setCoins] = useState(0);
  const [lives, setLives] = useState(3);
  const [speed, setSpeed] = useState(5);
  
  // Stats
  const [highScore, setHighScore] = useState(0);
  const [bestDistance, setBestDistance] = useState(0);
  const [gamesPlayed, setGamesPlayed] = useState(0);

  // Canvas & Game Loop references
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusRef = useRef<GameStatus>('menu');
  
  // Gameplay variables (outside React state for high performance 60fps loop)
  const gameVars = useRef({
    playerLane: 1, // 0: Left, 1: Center, 2: Right
    playerX: 150,
    targetX: 150,
    obstacles: [] as Obstacle[],
    coinsList: [] as Coin[],
    distanceRun: 0,
    coinsCollected: 0,
    currentScore: 0,
    currentLives: 3,
    currentSpeed: 5,
    lastSpawnTime: 0,
    lastCoinSpawnTime: 0,
    roadOffset: 0
  });

  useEffect(() => {
    // Load local storage values
    setHighScore(Number(localStorage.getItem('bikerush_highScore') || '0'));
    setBestDistance(Number(localStorage.getItem('bikerush_bestDistance') || '0'));
    setGamesPlayed(Number(localStorage.getItem('bikerush_gamesPlayed') || '0'));
  }, []);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const startGame = () => {
    const startSpeed = difficulty === 'Easy' ? 4 : difficulty === 'Hard' ? 7 : 5.5;
    
    gameVars.current = {
      playerLane: 1,
      playerX: 150,
      targetX: 150,
      obstacles: [],
      coinsList: [],
      distanceRun: 0,
      coinsCollected: 0,
      currentScore: 0,
      currentLives: 3,
      currentSpeed: startSpeed,
      lastSpawnTime: 0,
      lastCoinSpawnTime: 0,
      roadOffset: 0
    };

    setScore(0);
    setDistance(0);
    setCoins(0);
    setLives(3);
    setSpeed(startSpeed);
    setStatus('playing');
    
    const newGamesPlayed = gamesPlayed + 1;
    setGamesPlayed(newGamesPlayed);
    localStorage.setItem('bikerush_gamesPlayed', newGamesPlayed.toString());
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (statusRef.current !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key === 'a') {
        moveLeft();
      }
      if (e.key === 'ArrowRight' || e.key === 'd') {
        moveRight();
      }
      if (e.key === ' ') {
        e.preventDefault();
        setStatus('paused');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const moveLeft = () => {
    if (gameVars.current.playerLane > 0) {
      gameVars.current.playerLane -= 1;
    }
  };

  const moveRight = () => {
    if (gameVars.current.playerLane < 2) {
      gameVars.current.playerLane += 1;
    }
  };

  // Canvas render loop
  useEffect(() => {
    let animationFrameId: number;
    
    const updateAndRender = () => {
      if (statusRef.current !== 'playing') {
        animationFrameId = requestAnimationFrame(updateAndRender);
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const vars = gameVars.current;
      
      // Update logic
      vars.roadOffset = (vars.roadOffset + vars.currentSpeed) % 40;
      vars.distanceRun += vars.currentSpeed * 0.01;
      vars.currentSpeed += 0.0005; // Gradual speed increase

      // Smooth lane movement
      const laneWidth = canvas.width / 3;
      vars.targetX = vars.playerLane * laneWidth + laneWidth / 2;
      vars.playerX += (vars.targetX - vars.playerX) * 0.25;

      // Spawn Obstacles
      const now = Date.now();
      const spawnInterval = difficulty === 'Easy' ? 2200 : difficulty === 'Hard' ? 1200 : 1600;
      if (now - vars.lastSpawnTime > spawnInterval) {
        vars.obstacles.push({
          id: now,
          lane: Math.floor(Math.random() * 3),
          y: -50,
          type: Math.random() > 0.4 ? 'Car' : Math.random() > 0.5 ? 'Rock' : 'Cone',
          passed: false
        });
        vars.lastSpawnTime = now;
      }

      // Spawn Coins
      if (now - vars.lastCoinSpawnTime > 1000) {
        vars.coinsList.push({
          id: now + 1,
          lane: Math.floor(Math.random() * 3),
          y: -30,
          collected: false
        });
        vars.lastCoinSpawnTime = now;
      }

      // Update Obstacles
      vars.obstacles.forEach(obs => {
        obs.y += vars.currentSpeed;

        // Bounding Box Collision
        const obsX = obs.lane * laneWidth + laneWidth / 2;
        const playerY = canvas.height - 180;
        
        // Horizontal distance for Risk Ride checks
        const distX = Math.abs(obsX - vars.playerX);
        const distY = Math.abs(obs.y - playerY);

        if (distY < 70 && distX < 40) {
          // Crash!
          vars.currentLives -= 1;
          vars.obstacles = vars.obstacles.filter(o => o.id !== obs.id);
          
          if (vars.currentLives <= 0) {
            setStatus('gameover');
            // Check High Scores
            const finalScore = Math.floor(vars.distanceRun * 10 + vars.coinsCollected * 50);
            const savedHighScore = Number(localStorage.getItem('bikerush_highScore') || '0');
            const savedBestDist = Number(localStorage.getItem('bikerush_bestDistance') || '0');

            if (finalScore > savedHighScore) {
              localStorage.setItem('bikerush_highScore', finalScore.toString());
              setHighScore(finalScore);
            }
            if (vars.distanceRun > savedBestDist) {
              localStorage.setItem('bikerush_bestDistance', Math.floor(vars.distanceRun).toString());
              setBestDistance(Math.floor(vars.distanceRun));
            }
          }
        } else if (obs.y > playerY && !obs.passed) {
          obs.passed = true;
          // Risk Ride Mechanic (Close passes)
          if (distX > 35 && distX < 85) {
            // Close Pass
            vars.currentScore += 50;
            vars.distanceRun += 5; // Distance bonus
          }
        }
      });

      // Update Coins
      vars.coinsList.forEach(coin => {
        coin.y += vars.currentSpeed;
        const coinX = coin.lane * laneWidth + laneWidth / 2;
        const playerY = canvas.height - 180;

        if (Math.abs(coinX - vars.playerX) < 35 && Math.abs(coin.y - playerY) < 60) {
          coin.collected = true;
          vars.coinsCollected += 1;
          vars.currentScore += 100;
        }
      });

      // Filter passed/collected items
      vars.obstacles = vars.obstacles.filter(obs => obs.y < canvas.height);
      vars.coinsList = vars.coinsList.filter(c => c.y < canvas.height && !c.collected);

      // Render Road background
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Lanes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(laneWidth, 0);
      ctx.lineTo(laneWidth, canvas.height);
      ctx.moveTo(laneWidth * 2, 0);
      ctx.lineTo(laneWidth * 2, canvas.height);
      ctx.stroke();

      // Draw Moving Road Dashes
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 6;
      ctx.setLineDash([20, 20]);
      ctx.beginPath();
      ctx.moveTo(laneWidth, vars.roadOffset - 40);
      ctx.lineTo(laneWidth, canvas.height + 40);
      ctx.moveTo(laneWidth * 2, vars.roadOffset - 40);
      ctx.lineTo(laneWidth * 2, canvas.height + 40);
      ctx.stroke();
      ctx.setLineDash([]); // Reset dash

      // Draw Coins
      vars.coinsList.forEach(coin => {
        const cx = coin.lane * laneWidth + laneWidth / 2;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(cx, coin.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('$', cx, coin.y + 3);
      });

      // Draw Obstacles
      vars.obstacles.forEach(obs => {
        const ox = obs.lane * laneWidth + laneWidth / 2;
        if (obs.type === 'Car') {
          ctx.fillStyle = '#dc2626'; // Red Car obstacle
          ctx.fillRect(ox - 24, obs.y - 35, 48, 70);
          ctx.fillStyle = '#94a3b8'; // windshield
          ctx.fillRect(ox - 18, obs.y - 20, 36, 12);
        } else if (obs.type === 'Rock') {
          ctx.fillStyle = '#64748b'; // Rock
          ctx.beginPath();
          ctx.arc(ox, obs.y, 20, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#f97316'; // Cone
          ctx.beginPath();
          ctx.moveTo(ox, obs.y - 20);
          ctx.lineTo(ox - 15, obs.y + 20);
          ctx.lineTo(ox + 15, obs.y + 20);
          ctx.closePath();
          ctx.fill();
        }
      });

      // Draw Player Bike (Endless Bike representation using custom vectors)
      const py = canvas.height - 180; // Center y-coordinate of bike

      // 1. Draw handlebars
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(vars.playerX - 25, py - 20);
      ctx.lineTo(vars.playerX + 25, py - 20);
      ctx.stroke();

      // Handlebar grips
      ctx.fillStyle = '#000000';
      ctx.fillRect(vars.playerX - 28, py - 24, 6, 8);
      ctx.fillRect(vars.playerX + 22, py - 24, 6, 8);

      // 2. Wheels (Tires) - Black with white hubcaps
      // Front Wheel
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(vars.playerX, py - 35, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(vars.playerX, py - 35, 4, 0, Math.PI * 2);
      ctx.fill();

      // Rear Wheel
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(vars.playerX, py + 25, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(vars.playerX, py + 25, 4, 0, Math.PI * 2);
      ctx.fill();

      // 3. Bike Chassis (Bright Neon Green body)
      ctx.fillStyle = '#22c55e'; 
      ctx.fillRect(vars.playerX - 6, py - 30, 12, 55);

      // Seat (Saddle)
      ctx.fillStyle = '#000000';
      ctx.fillRect(vars.playerX - 8, py, 16, 12);

      // 4. Rider's Helmet (Bright Orange, centered)
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(vars.playerX, py - 10, 10, 0, Math.PI * 2);
      ctx.fill();

      // Flashing taillight
      ctx.fillStyle = (Date.now() % 500 < 250) ? '#ef4444' : '#7f1d1d';
      ctx.beginPath();
      ctx.arc(vars.playerX, py + 32, 5, 0, Math.PI * 2);
      ctx.fill();

      // UI HUD Updates
      setScore(Math.floor(vars.distanceRun * 10 + vars.coinsCollected * 50 + vars.currentScore));
      setDistance(Math.floor(vars.distanceRun));
      setCoins(vars.coinsCollected);
      setLives(vars.currentLives);
      setSpeed(Number(vars.currentSpeed.toFixed(1)));

      animationFrameId = requestAnimationFrame(updateAndRender);
    };

    animationFrameId = requestAnimationFrame(updateAndRender);
    return () => cancelAnimationFrame(animationFrameId);
  }, [difficulty]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 select-none bg-black text-slate-100 font-sans">
      
      {/* Title */}
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black shadow-[0_0_20px_rgba(37,99,235,0.4)]">BR</div>
        <h1 className="text-xl font-black tracking-tighter text-white">BIKE<span className="text-blue-500">RUSH</span></h1>
      </div>

      {status === 'menu' && (
        <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500 max-w-md w-full">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
              BIKE RUSH
            </h1>
            <p className="text-lg text-slate-400 font-medium">Rush down the endless lanes. Secure your run.</p>
          </div>

          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
              <span>Personal Best Score</span>
              <span className="text-white font-mono">{highScore} pts</span>
            </div>
            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
              <span>Best Distance Run</span>
              <span className="text-white font-mono">{bestDistance} m</span>
            </div>
            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
              <span>Runs Completed</span>
              <span className="text-white font-mono">{gamesPlayed}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={startGame}
              className="py-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-xl rounded-full shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all hover:scale-105"
            >
              LAUNCH GAME
            </button>
            <div className="flex gap-4">
              <select 
                value={difficulty} 
                onChange={e => setDifficulty(e.target.value as any)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-slate-300 outline-none"
              >
                <option value="Easy">Easy Mode</option>
                <option value="Normal">Normal Mode</option>
                <option value="Hard">Hard Mode</option>
              </select>
              <button 
                onClick={() => setSound(!sound)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-6 text-sm font-bold text-slate-300"
              >
                Volume: {sound ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      )}

      {status === 'playing' && (
        <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
          
          {/* Game HUD */}
          <div className="flex w-full justify-between max-w-md px-4 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Score</p>
              <p className="text-xl font-black text-white">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Distance</p>
              <p className="text-xl font-black text-blue-400">{distance}m</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Coins</p>
              <p className="text-xl font-black text-yellow-400">🪙 {coins}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Lives</p>
              <p className="text-xl font-black text-red-500">{'❤️'.repeat(lives)}</p>
            </div>
            <button 
              onClick={() => setStatus('paused')}
              className="text-xs font-bold text-slate-400 hover:text-white"
            >
              PAUSE
            </button>
          </div>

          {/* Endless Lane Runner Canvas */}
          <div className="border-4 border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
            <canvas ref={canvasRef} width={360} height={560} className="block" />
          </div>

          {/* On-screen control buttons */}
          <div className="flex gap-12 w-full max-w-xs justify-center">
            <button 
              onClick={moveLeft}
              className="w-16 h-16 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold rounded-2xl transition-all text-xl"
            >
              ◀
            </button>
            <button 
              onClick={moveRight}
              className="w-16 h-16 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold rounded-2xl transition-all text-xl"
            >
              ▶
            </button>
          </div>
        </div>
      )}

      {status === 'paused' && (
        <div className="text-center space-y-6 max-w-sm w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl">
          <h2 className="text-4xl font-black text-white">RACE PAUSED</h2>
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setStatus('playing')}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl"
            >
              RESUME RACE
            </button>
            <button 
              onClick={() => setStatus('menu')}
              className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl"
            >
              EXIT RUN
            </button>
          </div>
        </div>
      )}

      {status === 'gameover' && (
        <div className="text-center space-y-8 max-w-sm w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl">
          <h2 className="text-5xl font-black text-red-500">RACE CRASHED</h2>
          
          <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
              <span>Final Score</span>
              <span className="text-white font-mono">{score} pts</span>
            </div>
            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
              <span>Distance Traveled</span>
              <span className="text-white font-mono">{distance} m</span>
            </div>
            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
              <span>Coins Collected</span>
              <span className="text-white font-mono">🪙 {coins}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={startGame}
              className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-black text-lg rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              RIDE AGAIN
            </button>
            <button 
              onClick={() => setStatus('menu')}
              className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl"
            >
              BACK TO MAIN MENU
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
