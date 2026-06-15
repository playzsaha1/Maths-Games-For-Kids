import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, AlertTriangle, HelpCircle, Trophy, Shield, Zap, Sparkles, Heart } from 'lucide-react';

interface MiniGamesProps {
  points: number;
  onEarnPoints: (amount: number) => void;
  onDeductPoints: (amount: number) => void;
  onTriggerGamePlay: () => void;
}

export const MiniGames: React.FC<MiniGamesProps> = ({
  points,
  onEarnPoints,
  onDeductPoints,
  onTriggerGamePlay
}) => {
  const [activeGame, setActiveGame] = useState<'selection' | 'grid_quest' | 'factor_collapse' | 'cosmic_blaster'>('selection');

  // Mini-game price entry costs
  const GAME_COSTS = {
    grid_quest: 100,
    factor_collapse: 120,
    cosmic_blaster: 150
  };

  const handleLaunchGame = (gameKey: keyof typeof GAME_COSTS) => {
    const cost = GAME_COSTS[gameKey];
    if (points < cost) {
      alert(`You need at least ${cost} Math Points to play this challenger mini-game! Solves some homework problems first.`);
      return;
    }
    onDeductPoints(cost);
    onTriggerGamePlay(); // Record mini-game play statistics for achievement tracking
    setActiveGame(gameKey);
  };

  const handleExitGame = () => {
    setActiveGame('selection');
  };

  return (
    <div className="flex flex-col gap-6 text-white p-2">
      <AnimatePresence mode="wait">
        {activeGame === 'selection' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col gap-6"
          >
            {/* INSTRUCTION HEADER */}
            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 shadow-xl overflow-hidden relative">
              <div className="absolute right-0 bottom-0 -mr-6 -mt-6 w-32 h-32 rounded-full bg-sky-500/10 blur-xl pointer-events-none" />
              <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                <span>🛸</span> High-Stakes Math Arcade
              </h2>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                These are challenging, premium math tournaments. They require significant focal point entry fees to unlock,
                but reward top marks with legendary point scores! Choose your arena:
              </p>
            </div>

            {/* PRESETS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* GAME 1: FACTOR MATRIX CROSSING */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between group hover:border-sky-500/40 transition-colors">
                <div>
                  <div className="w-full h-32 bg-sky-500/10 border border-sky-500/20 rounded-xl mb-4 flex items-center justify-center text-4xl select-none relative overflow-hidden">
                    💎
                    <div className="absolute inset-x-0 bottom-0 bg-sky-500/10 py-1 text-center font-mono text-[9px] uppercase tracking-wider text-sky-400">MATH PATHFINDER</div>
                  </div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-sky-300">Path of Factors</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Navigate a dangerous grid river. You can only step on cells satisfying specific divisibility properties (e.g. factors, primes) to reach the legendary gold chest.
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-slate-400">ENTRY TICKET</span>
                    <span className="text-yellow-400 font-bold">{GAME_COSTS.grid_quest} pts</span>
                  </div>
                  <button
                    onClick={() => handleLaunchGame('grid_quest')}
                    className="w-full py-2 bg-sky-500 hover:bg-sky-450 active:scale-95 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-4 h-4 fill-slate-950" /> Play Pathfinder
                  </button>
                </div>
              </div>

              {/* GAME 2: FACTOR COLLAPSE */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between group hover:border-[#10b981]/40 transition-colors">
                <div>
                  <div className="w-full h-32 bg-emerald-500/10 border border-emerald-500/20 rounded-xl mb-4 flex items-center justify-center text-4xl select-none relative overflow-hidden">
                    🧩
                    <div className="absolute inset-x-0 bottom-0 bg-emerald-500/10 py-1 text-center font-mono text-[9px] uppercase tracking-wider text-emerald-400">MATH SUM COLLAPSE</div>
                  </div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-emerald-300">Sum Collapse Puzzle</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    A dynamic strategy block game. Find and click adjacent cells whose sum adds up exactly to the shifting Target Numbers before the board completely fills!
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-slate-400">ENTRY TICKET</span>
                    <span className="text-yellow-400 font-bold">{GAME_COSTS.factor_collapse} pts</span>
                  </div>
                  <button
                    onClick={() => handleLaunchGame('factor_collapse')}
                    className="w-full py-2 bg-emerald-500 hover:bg-emerald-450 active:scale-95 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-4 h-4 fill-slate-950" /> Play Collapse
                  </button>
                </div>
              </div>

              {/* GAME 3: COSMIC BLASTER */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between group hover:border-[#ec4899]/40 transition-colors">
                <div>
                  <div className="w-full h-32 bg-pink-500/10 border border-pink-500/20 rounded-xl mb-4 flex items-center justify-center text-4xl select-none relative overflow-hidden">
                    🚀
                    <div className="absolute inset-x-0 bottom-0 bg-pink-500/10 py-1 text-center font-mono text-[9px] uppercase tracking-wider text-pink-400">RETRO CALC DEFENDER</div>
                  </div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-pink-300">Cosmic Equation Blaster</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Interstellar math rocks are descending! Pilot your starfighter, calculate equations in real time, and blast those that match the active arithmetic rules.
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-slate-400">ENTRY TICKET</span>
                    <span className="text-yellow-400 font-bold">{GAME_COSTS.cosmic_blaster} pts</span>
                  </div>
                  <button
                    onClick={() => handleLaunchGame('cosmic_blaster')}
                    className="w-full py-2 bg-pink-500 hover:bg-pink-450 active:scale-95 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-4 h-4 fill-slate-950" /> Play Cosmic Blaster
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ======================================= */}
        {/* GAME: PATH OF FACTORS (GRID QUEST)       */}
        {/* ======================================= */}
        {activeGame === 'grid_quest' && (
          <MathPathFinderGame onEarn={onEarnPoints} onExit={handleExitGame} />
        )}

        {/* ======================================= */}
        {/* GAME: SUM COLLAPSE (FACTOR COLLAPSE)     */}
        {/* ======================================= */}
        {activeGame === 'factor_collapse' && (
          <MathCollapseGame onEarn={onEarnPoints} onExit={handleExitGame} />
        )}

        {/* ======================================= */}
        {/* GAME: RETRO COSMIC CALC DEFENDER        */}
        {/* ======================================= */}
        {activeGame === 'cosmic_blaster' && (
          <CosmicBlasterGame onEarn={onEarnPoints} onExit={handleExitGame} />
        )}
      </AnimatePresence>
    </div>
  );
};


/* ========================================================================= */
/* SUB-GAME: PATH OF FACTORS                                                 */
/* ========================================================================= */
const MathPathFinderGame: React.FC<{ onEarn: (p: number) => void; onExit: () => void }> = ({ onEarn, onExit }) => {
  // Game state: cross a 5x5 matrix
  const ROW_COUNT = 5;
  const COL_COUNT = 5;

  interface Cell {
    val: number;
    isPrime: boolean;
    isMultipleOfFour: boolean;
    isMultipleOfThree: boolean;
  }

  const [grid, setGrid] = useState<Cell[][]>([]);
  const [currentRow, setCurrentRow] = useState(4); // Starts at bottom
  const [currentCol, setCurrentCol] = useState(2); // Mid-column
  const [rule, setRule] = useState<'prime' | 'mult_3' | 'mult_4'>('mult_3');
  const [lives, setLives] = useState(3);
  const [isWon, setIsWon] = useState(false);
  const [scoreGranted, setScoreGranted] = useState(0);

  // Helper check prime
  const checkPrime = (num: number): boolean => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  const getRuleDesc = () => {
    switch (rule) {
      case 'prime': return 'Prime Numbers Only!';
      case 'mult_4': return 'Multiples of 4 ONLY!';
      case 'mult_3':
      default:
        return 'Multiples of 3 ONLY!';
    }
  };

  const initGame = () => {
    // Determine random rule for this trip
    const rules: Array<'prime' | 'mult_3' | 'mult_4'> = ['prime', 'mult_3', 'mult_4'];
    const chosenRule = rules[Math.floor(Math.random() * rules.length)];
    setRule(chosenRule);

    const generatedGrid: Cell[][] = [];
    for (let r = 0; r < ROW_COUNT; r++) {
      const colCells: Cell[] = [];
      for (let c = 0; c < COL_COUNT; c++) {
        // Generate values carefully ensuring at least some fulfill chosen rules
        let val = 0;
        if (chosenRule === 'prime') {
          // Put some prime and some composite
          const pool = Math.random() > 0.4 ? [2, 3, 5, 7, 11, 13, 17, 19, 23] : [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20];
          val = pool[Math.floor(Math.random() * pool.length)];
        } else if (chosenRule === 'mult_3') {
          const pool = Math.random() > 0.4 ? [3, 6, 9, 12, 15, 18, 21, 24, 27] : [2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20];
          val = pool[Math.floor(Math.random() * pool.length)];
        } else {
          const pool = Math.random() > 0.4 ? [4, 8, 12, 16, 20, 24, 28, 32] : [2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15, 17, 18, 19, 21];
          val = pool[Math.floor(Math.random() * pool.length)];
        }
        colCells.push({
          val,
          isPrime: checkPrime(val),
          isMultipleOfFour: val % 4 === 0,
          isMultipleOfThree: val % 3 === 0
        });
      }
      generatedGrid.push(colCells);
    }

    // Force starting spot (bottom-mid row=4 col=2) to ALWAYS satisfy selected rule so user can start
    let startVal = 6;
    if (chosenRule === 'prime') startVal = 5;
    else if (chosenRule === 'mult_4') startVal = 8;
    generatedGrid[4][2] = {
      val: startVal,
      isPrime: checkPrime(startVal),
      isMultipleOfFour: startVal % 4 === 0,
      isMultipleOfThree: startVal % 3 === 0
    };

    // Force ending chests on top row (row=0) to have valid lanes
    for (let i = 0; i < COL_COUNT; i++) {
      let cellVal = 10;
      if (chosenRule === 'prime') cellVal = 17;
      else if (chosenRule === 'mult_3') cellVal = 12;
      else if (chosenRule === 'mult_4') cellVal = 16;
      
      if (Math.random() > 0.5) {
        generatedGrid[0][i] = {
          val: cellVal,
          isPrime: checkPrime(cellVal),
          isMultipleOfFour: cellVal % 4 === 0,
          isMultipleOfThree: cellVal % 3 === 0
        };
      }
    }

    setGrid(generatedGrid);
    setCurrentRow(4);
    setCurrentCol(2);
    setLives(3);
    setIsWon(false);
    setScoreGranted(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCellClick = (r: number, c: number) => {
    if (lives <= 0 || isWon) return;

    // Must be adjacent (up, left, right, diagonally up)
    const rowDiff = Math.abs(currentRow - r);
    const colDiff = Math.abs(currentCol - c);
    
    // Allow step if adjacent
    if (rowDiff <= 1 && colDiff <= 1 && !(rowDiff === 0 && colDiff === 0)) {
      const targetCell = grid[r][c];
      
      // Check validation
      let passed = false;
      if (rule === 'prime') passed = targetCell.isPrime;
      else if (rule === 'mult_3') passed = targetCell.isMultipleOfThree;
      else if (rule === 'mult_4') passed = targetCell.isMultipleOfFour;

      if (passed) {
        // Step forward/sideways safely
        setCurrentRow(r);
        setCurrentCol(c);

        // Check Win (reached top row 0)
        if (r === 0) {
          setIsWon(true);
          const prizePoints = 250; // High stakes return
          setScoreGranted(prizePoints);
          onEarn(prizePoints);
        }
      } else {
        // Damage life!
        setLives(prev => {
          const l = prev - 1;
          if (l <= 0) {
            // trigger small compensation points so it does not feel totally dry
            onEarn(30);
          }
          return l;
        });
        alert(`BZZZ! ${targetCell.val} does not satisfy the active rule: ${getRuleDesc()} You suffered shield damage.`);
      }
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 rounded-3xl flex flex-col gap-6 max-w-2xl mx-auto shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
        <div>
          <h3 className="text-xl font-extrabold flex items-center gap-2">
            🧭 Path of Factors
          </h3>
          <p className="text-xs text-slate-400 mt-1">Cross the river matrix from bottom to top row by calculating factors and divisors!</p>
        </div>
        <button onClick={onExit} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 text-xs font-semibold">
          Quit Game
        </button>
      </div>

      {lives > 0 && !isWon ? (
        <React.Fragment>
          {/* DASHBOARD BAR */}
          <div className="flex flex-wrap items-center justify-between bg-slate-950/80 p-4 rounded-xl border border-slate-800 gap-3">
            <div>
              <p className="text-[10px] text-slate-400 font-mono uppercase font-bold text-sky-400">Survival Rule</p>
              <h4 className="text-base font-extrabold flex items-center gap-1.5 mt-0.5">
                <Sparkles className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                {getRuleDesc()}
              </h4>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1 bg-slate-900/90 py-1.5 px-3 rounded-lg border border-slate-800 text-rose-400 font-bold leading-none">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                LIVES: {lives}/3
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-slate-400 font-semibold mb-1">
            *Tap adjacent tiles (including diagonals) that fit the rule to crawl safely up!
          </div>

          {/* GRID MATRIX RENDER */}
          <div className="flex flex-col gap-2.5 max-w-[320px] sm:max-w-[400px] mx-auto bg-slate-950 p-4 rounded-2xl border border-slate-800">
            {grid.map((row, r) => (
              <div key={r} className="flex justify-between gap-2.5">
                {row.map((cell, c) => {
                  const isPlayer = currentRow === r && currentCol === c;
                  const isStart = r === 4 && c === 2;
                  const isGoal = r === 0;

                  // CSS styling rules
                  let styleClass = 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-slate-700 cursor-pointer';
                  if (isPlayer) {
                    styleClass = 'bg-sky-500/35 border-sky-450 text-white font-extrabold scale-102 shadow-lg shadow-sky-500/20';
                  } else if (isStart && r === currentRow && c === currentCol) {
                    styleClass = 'bg-emerald-500/30 border-emerald-400';
                  } else if (isGoal) {
                    styleClass = 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20';
                  }

                  return (
                    <button
                      key={c}
                      onClick={() => handleCellClick(r, c)}
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl border flex flex-col items-center justify-center font-mono text-sm sm:text-base font-bold transition-all relative ${styleClass}`}
                    >
                      {isPlayer ? (
                        <div className="flex flex-col items-center justify-center">
                          <span className="text-lg">⭐</span>
                          <span className="text-[9px] font-bold text-sky-300">{cell.val}</span>
                        </div>
                      ) : isGoal && r === 0 && !isPlayer ? (
                        <div className="flex flex-col items-center justify-center">
                          <span>👑</span>
                          <span className="text-[10px] font-bold text-amber-400">{cell.val}</span>
                        </div>
                      ) : (
                        <span>{cell.val}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </React.Fragment>
      ) : (
        <div className="bg-slate-950/60 p-10 rounded-2xl border border-slate-800 flex flex-col items-center text-center max-w-[400px] mx-auto shadow-inner">
          {isWon ? (
            <React.Fragment>
              <Trophy className="w-16 h-16 text-yellow-400 mb-4 animate-bounce" />
              <h4 className="text-xl font-extrabold text-[#e2e8f0]">Victory! safely Crossed 🏆</h4>
              <p className="text-xs text-slate-400 mt-2 mb-6 leading-relaxed">
                Your arithmetic navigation was perfect. You safely conquered the river and unlocked the king gold vault!
              </p>
              <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 text-sm font-bold font-mono tracking-wider mb-6">
                GRAND PRIZE: +{scoreGranted} pts
              </div>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <AlertTriangle className="w-16 h-16 text-rose-500 mb-4 animate-pulse" />
              <h4 className="text-xl font-extrabold text-[#e2e8f0]">River Swept! 🌊</h4>
              <p className="text-xs text-slate-400 mt-2 mb-6 leading-relaxed">
                You suffered excessive shield damage trying to step on non-matching variables.
              </p>
              <div className="px-4 py-1.5 bg-rose-500/15 border border-rose-500/20 rounded-lg text-rose-300 text-xs font-bold mb-6 font-mono">
                Consolation Points: +30 pts
              </div>
            </React.Fragment>
          )}

          <div className="flex gap-2 w-full">
            <button
              onClick={initGame}
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Try Again
            </button>
            <button
              onClick={onExit}
              className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-700 active:scale-95"
            >
              Exit to Arcade
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


/* ========================================================================= */
/* SUB-GAME: MATH SUM COLLAPSE                                               */
/* ========================================================================= */
const MathCollapseGame: React.FC<{ onEarn: (p: number) => void; onExit: () => void }> = ({ onEarn, onExit }) => {
  // A board of numbers. The player clicks adjacent cells that sum up to the active target value.
  const GRID_ROWS = 4;
  const GRID_COLS = 5;

  const [grid, setGrid] = useState<number[][]>([]);
  const [selectedCells, setSelectedCells] = useState<{ r: number; c: number }[]>([]);
  const [targetSum, setTargetSum] = useState(10);
  const [round, setRound] = useState(1);
  const [movesLeft, setMovesLeft] = useState(10);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const initGame = () => {
    // Generate a beautiful arithmetic matrix of numbers 1-9
    const newGrid: number[][] = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const rowArr: number[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        rowArr.push(Math.floor(Math.random() * 9) + 1); // 1-9
      }
      newGrid.push(rowArr);
    }
    setGrid(newGrid);
    setSelectedCells([]);
    setMovesLeft(10);
    setRound(1);
    setPointsEarned(0);
    setGameOver(false);
    
    // Choose random starting target sum matching a potential pair
    const targets = [10, 11, 12, 13, 14, 15];
    setTargetSum(targets[Math.floor(Math.random() * targets.length)]);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCellClick = (r: number, c: number) => {
    if (gameOver) return;

    // Is it already selected? If so, deselect
    const existingIndex = selectedCells.findIndex(cell => cell.r === r && cell.c === c);
    
    if (existingIndex !== -1) {
      // Remove it and all items selected AFTER it to keep cohesive selections
      setSelectedCells(prev => prev.slice(0, existingIndex));
      return;
    }

    // Must be adjacent to the last selected element (if any)
    if (selectedCells.length > 0) {
      const last = selectedCells[selectedCells.length - 1];
      const rowDiff = Math.abs(last.r - r);
      const colDiff = Math.abs(last.c - c);
      const isNeighbor = (rowDiff <= 1 && colDiff <= 1) && !(rowDiff === 0 && colDiff === 0);

      if (!isNeighbor) {
        alert('You must select adjacent linking grid numbers!');
        return;
      }
    }

    // Add to matches
    const newSelections = [...selectedCells, { r, c }];
    setSelectedCells(newSelections);

    // Evaluate sum of selections
    const currentTotal = newSelections.reduce((sum, cell) => sum + grid[cell.r][cell.c], 0);

    if (currentTotal === targetSum) {
      // SUCCESS! WE CRUMBLED THE BLOCKS!
      const pointsGain = targetSum * 3; // e.g. earning 15 * 3 = 45 points per block crumble!
      setPointsEarned(prev => prev + pointsGain);

      // Re-trigger random digits for selected boxes (crumbling blocks)
      const updatedGrid = [...grid];
      newSelections.forEach(cell => {
        updatedGrid[cell.r][cell.c] = Math.floor(Math.random() * 9) + 1; // replaces with random block digits
      });
      setGrid(updatedGrid);
      setSelectedCells([]);

      // Setup next target & decrements moves
      const nextTargets = [9, 10, 12, 14, 15, 16, 18];
      setTargetSum(nextTargets[Math.floor(Math.random() * nextTargets.length)]);
      setRound(prev => prev + 1);
      
      setMovesLeft(prev => {
        const m = prev - 1;
        if (m <= 0) {
          setGameOver(true);
          onEarn(pointsEarned + pointsGain);
        }
        return m;
      });
    } else if (currentTotal > targetSum) {
      // OVERFLOWED! Clear matches
      alert(`Oops! That selection sum totals ${currentTotal}, which overflows the Target Sum of ${targetSum}. Resetting selection.`);
      setSelectedCells([]);
    }
  };

  const getSelectionSum = () => {
    return selectedCells.reduce((sum, c) => sum + grid[c.r][c.c], 0);
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 rounded-3xl flex flex-col gap-6 max-w-2xl mx-auto shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
        <div>
          <h3 className="text-xl font-extrabold flex items-center gap-2">
            🧩 Sum Collapse Challenge
          </h3>
          <p className="text-xs text-slate-400 mt-1">Combine adjacent grid blocks to sum exactly to the target to demolish them!</p>
        </div>
        <button onClick={onExit} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 text-xs font-semibold">
          Quit Game
        </button>
      </div>

      {!gameOver ? (
        <React.Fragment>
          {/* HEADER METRICS */}
          <div className="grid grid-cols-3 gap-3 bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-center">
            <div>
              <p className="text-[9px] text-[#22c55e] font-mono tracking-wider font-extrabold uppercase">Shifting Target</p>
              <h4 className="text-xl font-black text-emerald-400 mt-0.5">{targetSum}</h4>
            </div>

            <div className="border-x border-slate-800">
              <p className="text-[9px] text-[#ec4899] font-mono tracking-wider font-extrabold uppercase">Moves Remaining</p>
              <h4 className="text-xl font-black text-pink-400 mt-0.5">{movesLeft}</h4>
            </div>

            <div>
              <p className="text-[9px] text-yellow-450 font-mono tracking-wider font-extrabold uppercase">Points Earned</p>
              <h4 className="text-xl font-black text-yellow-400 mt-0.5">+{pointsEarned} pts</h4>
            </div>
          </div>

          <div className="text-center text-xs text-indigo-300 font-bold bg-indigo-500/10 py-2 px-4 rounded-lg border border-indigo-500/25">
            Active Selection Sum: <span className="text-sm font-extrabold text-white">{getSelectionSum()}</span> / {targetSum}
          </div>

          {/* GRID BOARD COLUMN */}
          <div className="flex flex-col gap-2.5 max-w-[340px] mx-auto bg-slate-950 p-4 rounded-2xl border border-slate-800 shadow-inner">
            {grid.map((row, r) => (
              <div key={r} className="flex justify-between gap-2.5">
                {row.map((val, c) => {
                  const isSelected = selectedCells.some(cell => cell.r === r && cell.c === c);

                  return (
                    <button
                      key={c}
                      onClick={() => handleCellClick(r, c)}
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center font-mono font-black text-lg transition-all ${
                        isSelected
                          ? 'bg-sky-500/35 border-sky-400 text-white font-black scale-102 shadow-lg shadow-sky-500/15'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </React.Fragment>
      ) : (
        <div className="bg-slate-950/60 p-10 rounded-2xl border border-slate-800 flex flex-col items-center text-center max-w-[400px] mx-auto shadow-inner">
          <Trophy className="w-16 h-16 text-yellow-400 mb-4 animate-bounce" />
          <h4 className="text-xl font-extrabold text-[#e2e8f0]">Moves Finished! 🎯</h4>
          <p className="text-xs text-slate-400 mt-2 mb-6 leading-relaxed">
            Your collapsing combinations were highly impressive. You crumbles massive rows of math cards!
          </p>
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 text-sm font-bold font-mono tracking-wider mb-6">
            MATH CASH PAYOUT: +{pointsEarned} pts
          </div>

          <div className="flex gap-2 w-full">
            <button
              onClick={initGame}
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Reset Board
            </button>
            <button
              onClick={onExit}
              className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-700 active:scale-95"
            >
              Exit to Arcade
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


/* ========================================================================= */
/* SUB-GAME: RETRO COSMIC CALC DEFENDER                                     */
/* ========================================================================= */
interface Asteroid {
  id: string;
  val: number;
  label: string; // e.g. "9" or "4/8"
  isTarget: boolean;
  y: number; // 0 to 100 representing percentage down
  x: number; // 10 to 90 representing horizontal track
}

const CosmicBlasterGame: React.FC<{ onEarn: (p: number) => void; onExit: () => void }> = ({ onEarn, onExit }) => {
  const [score, setScore] = useState(0);
  const [shield, setShield] = useState(100);
  const [rule, setRule] = useState<'odd' | 'prime' | 'mult_3' | 'even'>('even');
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [laserPulse, setLaserPulse] = useState<number | null>(null); // X pos of laser visual shot

  const loopRef = useRef<NodeJS.Timeout | null>(null);
  const spawnRef = useRef<NodeJS.Timeout | null>(null);

  const getRuleHeading = () => {
    switch (rule) {
      case 'even': return 'Shoot Even Numbers!';
      case 'odd': return 'Shoot Odd Numbers!';
      case 'prime': return 'Shoot Prime Numbers!';
      case 'mult_3': return 'Shoot Multiples of 3!';
    }
  };

  const checkCompliance = (val: number, currentRule: typeof rule): boolean => {
    if (currentRule === 'even') return val % 2 === 0;
    if (currentRule === 'odd') return val % 2 !== 0;
    if (currentRule === 'mult_3') return val % 3 === 0;
    if (currentRule === 'prime') {
      if (val <= 1) return false;
      for (let i = 2; i <= Math.sqrt(val); i++) {
        if (val % i === 0) return false;
      }
      return true;
    }
    return false;
  };

  const getRulePointsPotential = () => {
    return 30; // 30 points per correct asteroid shot!
  };

  const startBlaster = () => {
    // Determine random matching rules set
    const rules: Array<'odd' | 'prime' | 'mult_3' | 'even'> = ['odd', 'prime', 'mult_3', 'even'];
    const selectedRule = rules[Math.floor(Math.random() * rules.length)];
    setRule(selectedRule);

    setScore(0);
    setShield(100);
    setAsteroids([]);
    setGameOver(false);
  };

  // Run loops
  useEffect(() => {
    startBlaster();
    return () => {
      stopLoops();
    };
  }, []);

  // Update Game asteroids moving down loop
  useEffect(() => {
    if (gameOver) {
      stopLoops();
      return;
    }

    loopRef.current = setInterval(() => {
      setAsteroids(prev => {
        let hitCity = false;
        const updated = prev.map(ast => {
          return { ...ast, y: ast.y + 1.2 }; // fall speed
        }).filter(ast => {
          if (ast.y >= 90) {
            // It reached base! If it was a target and we let it pass, we deduct shield
            if (ast.isTarget) {
              setShield(sh => {
                const s = sh - 15;
                if (s <= 0) {
                  setGameOver(true);
                }
                return Math.max(0, s);
              });
            }
            return false;
          }
          return true;
        });

        return updated;
      });
    }, 45); // fps style ticks

    // Spawn loop
    spawnRef.current = setInterval(() => {
      setAsteroids(prev => {
        if (prev.length >= 6) return prev;

        const val = Math.floor(Math.random() * 29) + 2; // numbers matching 2-30
        const isTarget = checkCompliance(val, rule);

        const newAsteroid: Asteroid = {
          id: Math.random().toString(),
          val,
          label: String(val),
          isTarget,
          y: 0,
          x: Math.floor(Math.random() * 70) + 15 // keep bound
        };

        return [...prev, newAsteroid];
      });
    }, 1500); // spawn rate

    return () => {
      stopLoops();
    };
  }, [gameOver, rule]);

  const stopLoops = () => {
    if (loopRef.current) clearInterval(loopRef.current);
    if (spawnRef.current) clearInterval(spawnRef.current);
  };

  const shootAsteroid = (ast: Asteroid) => {
    if (gameOver) return;

    // Pulse laser visually to asteroid horizontal coordinate x
    setLaserPulse(ast.x);
    setTimeout(() => setLaserPulse(null), 300);

    // Filter asteroid out of sky
    setAsteroids(prev => prev.filter(a => a.id !== ast.id));

    if (ast.isTarget) {
      // Correct shoot!
      const pointsGain = getRulePointsPotential();
      setScore(prev => prev + pointsGain);
    } else {
      // Incorrect shoot! Decays shields
      setShield(sh => {
        const s = sh - 20;
        if (s <= 0) {
          setGameOver(true);
          onEarn(score);
        }
        return Math.max(0, s);
      });
      alert(`BZZZT! Incorrect target calculation! ${ast.val} does not fit the rule: ${getRuleHeading()}. Shield damaged!`);
    }
  };

  const handleFinishTotal = () => {
    onEarn(score);
    setGameOver(true);
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 rounded-3xl flex flex-col gap-6 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2 z-10">
        <div>
          <h3 className="text-xl font-extrabold flex items-center gap-2">
            🚀 Cosmic Equation Blaster
          </h3>
          <p className="text-xs text-slate-400 mt-1">Defend your math-cruiser! Compute and blast asteroids that fit the mission parameters!</p>
        </div>
        <button onClick={onExit} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 text-xs font-semibold">
          Quit Game
        </button>
      </div>

      {!gameOver ? (
        <React.Fragment>
          {/* MULTIPLE STATUS BARS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950/90 p-4 rounded-xl border border-slate-800 z-10">
            <div>
              <p className="text-[9px] text-[#db2777] font-mono tracking-wider font-extrabold uppercase">Mission Objective</p>
              <h4 className="text-sm font-extrabold text-pink-400 mt-0.5">{getRuleHeading()}</h4>
            </div>

            <div className="sm:border-x sm:border-slate-800 px-2">
              <p className="text-[9px] text-emerald-450 font-mono tracking-wider font-extrabold uppercase">Shield Health</p>
              <div className="w-full bg-slate-920 h-3.5 rounded mt-1 border border-slate-700 overflow-hidden relative">
                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${shield}%` }} />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-extrabold text-white">{shield}%</span>
              </div>
            </div>

            <div className="text-right sm:text-center">
              <p className="text-[9px] text-yellow-450 font-mono tracking-wider font-extrabold uppercase">Bonus Payout</p>
              <h4 className="text-sm font-extrabold text-yellow-400 mt-0.5">+{score} pts</h4>
            </div>
          </div>

          <div className="text-center text-xs text-slate-400 leading-normal select-none">
            *Click/Tap descending algebra meteors to fire lasers! Double calculate your divisor tables.
          </div>

          {/* SIMULATED OUTER SPACE STAGE SCREEN */}
          <div className="w-full h-80 bg-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden flex flex-col justify-end">
            {/* Stars background detail decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950 pointer-events-none" />

            {/* Pulsing Stars */}
            <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse" />
            <div className="absolute top-24 right-16 w-1 h-1 bg-white rounded-full opacity-60 animate-pulse" />
            <div className="absolute top-44 left-32 w-1.5 h-1.5 bg-sky-300 rounded-full opacity-55 animate-pulse" />
            <div className="absolute top-16 right-44 w-1 h-1 bg-yellow-300 rounded-full opacity-80 animate-pulse" />

            {/* Visual Laser Fire Bolt Line */}
            {laserPulse !== null && (
              <svg className="absolute inset-0 pointer-events-none w-full h-full">
                <line
                  x1="50%"
                  y1="90%"
                  x2={`${laserPulse}%`}
                  y2="10%"
                  stroke="#fb7185"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="animate-pulse"
                />
              </svg>
            )}

            {/* Asteroids Render map */}
            <AnimatePresence>
              {asteroids.map(ast => (
                <button
                  key={ast.id}
                  onClick={() => shootAsteroid(ast)}
                  style={{ top: `${ast.y}%`, left: `${ast.x}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-slate-800 bg-slate-900 flex items-center justify-center font-mono font-black text-xs text-white shadow-xl hover:bg-slate-850 hover:border-pink-500 hover:scale-105 active:scale-95 transition-all outline-none"
                >
                  <span className="relative z-10">{ast.val}</span>
                  <div className="absolute inset-0 rounded-full bg-slate-950 opacity-15" />
                  {/* Flery trails */}
                  <div className="absolute -top-1.5 h-1.5 w-6 bg-gradient-to-b from-orange-500/0 to-orange-500/30 rounded blur-xs" />
                </button>
              ))}
            </AnimatePresence>

            {/* Star Fighter Spacecraft Bottom Center */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center select-none pointer-events-none">
              <span className="text-3xl animate-bounce">🛸</span>
              <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping mt-1" />
            </div>

            {/* Shields visual alert */}
            {shield <= 40 && (
              <div className="absolute inset-0 border border-red-500/30 bg-red-500/5 animate-pulse pointer-events-none flex items-center justify-center font-mono text-[9px] font-black text-rose-500 uppercase">
                CRITICAL WARNING: SHEILDS REDUCED BELOW 40%
              </div>
            )}
          </div>

          <button
            onClick={handleFinishTotal}
            className="w-full py-2.5 bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 text-center"
          >
            Settle Mission & Payout Prizing
          </button>
        </React.Fragment>
      ) : (
        <div className="bg-slate-950/60 p-10 rounded-2xl border border-slate-800 flex flex-col items-center text-center max-w-[400px] mx-auto shadow-inner">
          <Trophy className="w-16 h-16 text-yellow-400 mb-4 animate-bounce" />
          <h4 className="text-xl font-extrabold text-[#e2e8f0]">Mission Complete! 🛸</h4>
          <p className="text-xs text-slate-400 mt-2 mb-6 leading-relaxed">
            Your rapid calculating lasers blasted massive targets out of orbit! The space academy awards you points:
          </p>
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 text-sm font-bold font-mono tracking-wider mb-6">
            COMMERCIAL LAUNCH REVENUE: +{score} pts
          </div>

          <div className="flex gap-2 w-full">
            <button
              onClick={startBlaster}
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Next Mission
            </button>
            <button
              onClick={onExit}
              className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-700 active:scale-95"
            >
              Exit to Arcade
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
