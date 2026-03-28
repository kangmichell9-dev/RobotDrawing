import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { GAME1_LEVELS } from './game1Data';

export default function Game1({ onBack }) {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [completedCommands, setCompletedCommands] = useState([]);
  const [userDrawingUrl, setUserDrawingUrl] = useState('');
  const [currentInstIndex, setCurrentInstIndex] = useState(0);
  const [undoHistory, setUndoHistory] = useState([]);

  const levelData = GAME1_LEVELS.find(l => l.id === currentLevel);

  useEffect(() => {
    initLevel();
  }, [currentLevel]);

  const initLevel = () => {
    setCompletedCommands(Array(levelData.instructions.length).fill(false));
    setShowModal(false);
    setUserDrawingUrl('');
    setCurrentInstIndex(0);
    setUndoHistory([]);
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }, 0);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    setUndoHistory([]); // Clear history on global reset
  };

  const handleUndo = () => {
    if (undoHistory.length === 0) {
      clearCanvas();
      return;
    }
    const lastState = undoHistory[undoHistory.length - 1];
    setUndoHistory(prev => prev.slice(0, -1)); // pop the history

    const img = new Image();
    img.src = lastState;
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      // Clear before drawing the image
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
  };

  // Disable scrolling while touching canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const preventScroll = (e) => e.preventDefault();
    canvas.addEventListener('touchmove', preventScroll, { passive: false });
    return () => canvas.removeEventListener('touchmove', preventScroll);
  }, []);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    // Scale coordinates based on actual rendering size vs canvas internal size
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX = e.clientX;
    let clientY = e.clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Save state before this stroke starts
    setUndoHistory(prev => [...prev, canvas.toDataURL()]);

    const { x, y } = getCoordinates(e);
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#490B3D';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.closePath();
      setIsDrawing(false);
    }
  };

  const toggleCommand = (index) => {
    const newCompleted = [...completedCommands];
    newCompleted[index] = !newCompleted[index];
    setCompletedCommands(newCompleted);
  };

  const checkAnswer = () => {
    setUserDrawingUrl(canvasRef.current.toDataURL());
    setShowModal(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#F92A82', '#4CB5F5', '#FFE75E', '#F27A18', '#4BB543']
    });
  };

  const nextLevel = () => {
    if (currentLevel < GAME1_LEVELS.length) {
      setCurrentLevel(prev => prev + 1);
    } else {
      setCurrentLevel(1);
    }
  };

  const handleNextInstruction = () => {
    if (currentInstIndex < levelData.instructions.length - 1) {
      setCurrentInstIndex(prev => prev + 1);
    }
  };

  return (
    <div className="game-wrapper">
      <div className="top-bar">
        <button className="btn btn-reset" onClick={onBack}>메인으로</button>
        <h2 className="game-title">로봇화가 1: 문장으로 그리기</h2>
      </div>

      <div className="level-selector">
        {GAME1_LEVELS.map(level => (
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
          <div className="algo-desc">순서대로 읽고 내 도화지에 그려봐요!</div>
          <div className="instructions-list pop-in">
            {levelData.instructions.slice(0, currentInstIndex + 1).map((inst, index) => (
              <div
                key={`${currentLevel}-${index}`}
                className={`instruction-item ${completedCommands[index] ? 'done' : ''}`}
                onClick={() => toggleCommand(index)}
              >
                <div className="cb">{completedCommands[index] ? '✅' : '⬜'}</div>
                <div className="txt"><strong>{index + 1}.</strong> {inst}</div>
              </div>
            ))}
          </div>

          <div className="action-buttons" style={{ marginTop: '20px', justifyContent: 'center' }}>
            {currentInstIndex < levelData.instructions.length - 1 ? (
              <button
                className="btn"
                style={{ backgroundColor: 'var(--color-blue)', width: '100%' }}
                onClick={handleNextInstruction}
              >
                다음 명령 보기
              </button>
            ) : (
              <div style={{ color: 'var(--color-green)', fontSize: '1.5rem', fontWeight: 'bold' }}>
                모든 명령을 확인했어요!
              </div>
            )}
          </div>
        </div>

        <div className="panel board-panel">
          <h2>내 도화지</h2>
          <div className="algo-desc">명령서를 보고 똑같이 그려보자!</div>
          <div className="canvas-container pop-in">
            <canvas
              ref={canvasRef}
              width={500}
              height={500}
              className="drawing-canvas"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              onTouchCancel={stopDrawing}
            />
          </div>

          <div className="action-buttons" style={{ display: 'flex', gap: '8px', width: '100%', flexWrap: 'nowrap' }}>
            <button className="btn btn-reset" style={{ flex: 1, padding: '12px 10px', fontSize: '1.1rem' }} onClick={clearCanvas}>다시<br />그리기</button>
            <button className="btn btn-reset" style={{ flex: 1, padding: '12px 10px', fontSize: '1.1rem', backgroundColor: '#F27A18' }} onClick={handleUndo}>되돌<br />리기</button>
            <button className="btn btn-check" style={{ flex: 1.5, padding: '12px 10px', fontSize: '1.3rem' }} onClick={checkAnswer}>정답<br />확인</button>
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
            <h2 className="modal-title">정말 잘 그렸어요!</h2>
            <div className="modal-message">내 그림과 로봇의 완성 그림을 비교해 볼까요?</div>

            <div className="compare-container">
              <div className="compare-item">
                <h3>내 그림</h3>
                <img src={userDrawingUrl} alt="My Drawing" className="compare-canvas-img" />
              </div>

              <div className="compare-item">
                <h3>정답 그림</h3>
                <div className="compare-svg-wrapper">
                  {levelData.answerSvg}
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
