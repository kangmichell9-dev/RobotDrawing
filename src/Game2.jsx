import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { LEVELS, computeAnswerGrid } from './levels';

const COMMAND_ICONS = {
  UP: '⬆️',
  DOWN: '⬇️',
  LEFT: '⬅️',
  RIGHT: '➡️',
  PAINT: '🎨',
};

export default function Game2({ onBack }) {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [grid, setGrid] = useState([]);
  const [completedCommands, setCompletedCommands] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [answerGrid, setAnswerGrid] = useState([]);
  const [gems, setGems] = useState(0);
  const [clearedLevels, setClearedLevels] = useState(new Set());

  const levelData = LEVELS.find(l => l.id === currentLevel);

  useEffect(() => {
    initLevel();
  }, [currentLevel]);

  const initLevel = () => {
    const emptyGrid = Array(levelData.size).fill(null).map(() => Array(levelData.size).fill(''));
    setGrid(emptyGrid);
    setCompletedCommands(Array(levelData.commands.length).fill(false));
    setShowModal(false);
    setAnswerGrid(computeAnswerGrid(levelData.size, levelData.start, levelData.commands, levelData.color));
  };

  const handleCellClick = (r, c) => {
    const newGrid = [...grid];
    newGrid[r] = [...newGrid[r]];
    if (newGrid[r][c] === levelData.color) {
      newGrid[r][c] = '';
    } else {
      newGrid[r][c] = levelData.color;
    }
    setGrid(newGrid);
  };

  const toggleCommand = (index) => {
    const newCompleted = [...completedCommands];
    newCompleted[index] = !newCompleted[index];
    setCompletedCommands(newCompleted);
  };

  const checkAnswer = () => {
    let correct = true;
    for (let r = 0; r < levelData.size; r++) {
      for (let c = 0; c < levelData.size; c++) {
        if (grid[r][c] !== answerGrid[r][c]) {
          correct = false;
          break;
        }
      }
    }

    setIsCorrect(correct);
    setShowModal(true);

    if (correct) {
      if (!clearedLevels.has(currentLevel)) {
        setClearedLevels(prev => {
          const newSet = new Set(prev);
          newSet.add(currentLevel);
          return newSet;
        });
        setGems(prev => prev + 1);
      }

      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F92A82', '#4CB5F5', '#FFE75E', '#F27A18', '#4BB543']
      });
    }
  };

  const nextLevel = () => {
    if (currentLevel < 10) {
      setCurrentLevel(prev => prev + 1);
    } else {
      setCurrentLevel(1);
    }
  };

  return (
    <div className="game-wrapper">
      <div style={{ width: '100%', marginBottom: '20px' }}>
        <div className="top-bar" style={{ marginBottom: '5px' }}>
          <button className="btn btn-reset" onClick={onBack}>메인으로</button>
          <h2 className="game-title">로봇화가 2: 기호로 그리기</h2>
        </div>
        <div className="gem-counter" style={{ textAlign: 'right', fontSize: '1.5rem', fontWeight: 'bold' }}>획득 보석 💎 {gems}</div>
      </div>

      <div className="level-selector">
        {LEVELS.map(level => (
          <button
            key={level.id}
            className={`level-btn ${currentLevel === level.id ? 'active' : ''}`}
            onClick={() => setCurrentLevel(level.id)}
          >
            단계 {level.id}
          </button>
        ))}
      </div>

      <div className="game-area">
        <div className="panel algo-panel">
          <h2>알고리즘 명령서</h2>
          <div className="algo-desc">명령을 클릭해서 내가 한 곳을 기억하자!</div>
          <div className="commands-container pop-in">
            {levelData.commands.map((cmd, index) => (
              <div
                key={`${currentLevel}-${index}`}
                className={`command-item ${completedCommands[index] ? 'done' : ''}`}
                onClick={() => toggleCommand(index)}
                title={cmd}
              >
                {COMMAND_ICONS[cmd]}
              </div>
            ))}
          </div>
        </div>

        <div className="panel board-panel">
          <h2>내 도화지</h2>
          <div className="algo-desc">로봇에서 시작해서 명령대로 칠해보자!</div>
          <div
            className="grid pop-in"
            style={{
              gridTemplateColumns: `repeat(${levelData.size}, 50px)`,
              gridTemplateRows: `repeat(${levelData.size}, 50px)`
            }}
          >
            {grid.map((row, rIndex) => (
              row.map((cellColor, cIndex) => {
                const isStart = rIndex === levelData.start.r && cIndex === levelData.start.c;
                return (
                  <div
                    key={`${rIndex}-${cIndex}`}
                    className={`cell ${isStart ? 'start' : ''}`}
                    style={{ backgroundColor: cellColor || 'white' }}
                    onClick={() => handleCellClick(rIndex, cIndex)}
                  >
                  </div>
                );
              })
            ))}
          </div>

          <div className="action-buttons">
            <button className="btn btn-reset" onClick={initLevel}>다시하기</button>
            <button className="btn btn-check" onClick={checkAnswer}>정답 확인</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content pop-in" style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
            >
              ❌
            </button>
            <h2 className="modal-title">{isCorrect ? '정답입니다! 🎉' : '아쉬워요! 다시 해볼까요? 🤔'}</h2>
            <div className="modal-message">
              {isCorrect
                ? '와! 로봇의 명령을 완벽하게 따라했어요!'
                : '틀린 곳이 없는지 정답 그림과 비교해 봐요!'}
            </div>

            <div className="compare-container">
              <div className="compare-item">
                <h3>내 그림</h3>
                <div
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${levelData.size}, 40px)`,
                    gridTemplateRows: `repeat(${levelData.size}, 40px)`
                  }}
                >
                  {grid.map((row, rIndex) => (
                    row.map((cellColor, cIndex) => (
                      <div
                        key={`user-modal-${rIndex}-${cIndex}`}
                        className="cell"
                        style={{
                          width: '40px', height: '40px',
                          backgroundColor: cellColor || 'white',
                          cursor: 'default'
                        }}
                      />
                    ))
                  ))}
                </div>
              </div>

              <div className="compare-item">
                <h3>정답 그림</h3>
                <div
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${levelData.size}, 40px)`,
                    gridTemplateRows: `repeat(${levelData.size}, 40px)`
                  }}
                >
                  {answerGrid.map((row, rIndex) => (
                    row.map((cellColor, cIndex) => (
                      <div
                        key={`ans-modal-${rIndex}-${cIndex}`}
                        className="cell"
                        style={{
                          width: '40px', height: '40px',
                          backgroundColor: cellColor || 'white',
                          cursor: 'default'
                        }}
                      />
                    ))
                  ))}
                </div>
              </div>
            </div>

            <div className="action-buttons" style={{ justifyContent: 'center' }}>
              <button className="btn btn-check" onClick={() => { setShowModal(false); nextLevel(); }}>다음 단계로</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
