import React, { useState } from 'react';
import './additional.css';
import Game1 from './Game1';
import Game2 from './Game2';

function App() {
  const [activeScreen, setActiveScreen] = useState('menu'); // 'menu', 'game1', 'game2'

  const renderScreen = () => {
    switch(activeScreen) {
      case 'game1':
        return <Game1 onBack={() => setActiveScreen('menu')} />;
      case 'game2':
        return <Game2 onBack={() => setActiveScreen('menu')} />;
      case 'menu':
      default:
        return (
          <div className="main-menu pop-in">
            <div className="title-container">
              <h1 className="main-title" style={{ fontSize: '4.5rem' }}>
                <span className="char">로</span>
                <span className="char">봇</span>
                <span className="char">화</span>
                <span className="char">가</span>
              </h1>
              <div className="subtitle" style={{ fontSize: '1.8rem', marginTop: '10px' }}>
                알고리즘을 배우는 재미있는 그리기 게임! 🎨
              </div>
            </div>

            <div className="menu-cards">
              <div className="menu-card" onClick={() => setActiveScreen('game1')}>
                <div className="menu-icon">💬</div>
                <h2>로봇화가 1</h2>
                <h3>문장으로 그리기</h3>
                <p>로봇의 설명을 듣고 똑같이 그림을 그려보는 게임이에요. 창의력을 발휘해봐요!</p>
              </div>

              <div className="menu-card" onClick={() => setActiveScreen('game2')}>
                <div className="menu-icon">🤖</div>
                <h2>로봇화가 2</h2>
                <h3>기호로 그리기</h3>
                <p>로봇의 기호 명령을 순서대로 따라 색칠하는 게임이에요. 알고리즘을 배워봐요!</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

export default App;
