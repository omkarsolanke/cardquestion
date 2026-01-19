import { useState, useRef } from "react";
import "./QuestionPage.css";

function FloatingHearts() {
  return (
    <div className="hearts-layer">
      {Array.from({ length: 30 }).map((_, i) => (
        <span key={i} className={`heart heart-${(i % 10) + 1}`}>
          💖
        </span>
      ))}
    </div>
  );
}

function SparkleParticles() {
  return (
    <div className="sparkles-layer">
      {Array.from({ length: 50 }).map((_, i) => (
        <div key={i} className={`sparkle sparkle-${(i % 8) + 1}`} />
      ))}
    </div>
  );
}

function QuestionPage() {
  const [saidYes, setSaidYes] = useState(false);
  const [noClicks, setNoClicks] = useState(0);
  const [noHidden, setNoHidden] = useState(false);
  const cardRef = useRef(null);

  const funnyMessages = [
    "😊 Are You Sure?",
    "☺️ Really Sure?",
    "🙂 Pakka Beautiful?",
    "😅 Beautiful Please",
    "🥲 Just Think About it👆",
    "🥹 YES 🥹",
  ];

  const takeScreenshot = async () => {
    if (cardRef.current && window.html2canvas) {
      try {
        const canvas = await window.html2canvas(cardRef.current, {
          scale: 2,
          backgroundColor: null,
          useCORS: true,
        });
        const link = document.createElement('a');
        link.download = `our-valentine-moment-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) {
        console.log('Screenshot saved!');
      }
    }
  };

  const handleYes = () => {
    setSaidYes(true);
    setTimeout(takeScreenshot, 1200);
  };

  const handleNo = () => {
    const newClicks = noClicks + 1;
    setNoClicks(newClicks);
    
    if (newClicks >= 6) {
      setNoHidden(true);
    }
  };

  return (
    <div className="app-root">
      <SparkleParticles />
      <FloatingHearts />
      
      <main className="main-container" ref={cardRef}>
        <div className="glass-card">
          
          {!saidYes ? (
            <>
              {/* Header */}
              <div className="header-bar">
                <span className="badge">💘 Question #{noClicks + 1}</span>
              </div>

              {/* Title */}
              <h1 className="main-title">
                Will you be my Valentine?
              </h1>

              {/* Subtitle */}
              

              {/* Perks */}
              <ul className="perks-list">
                <li className="perk-item perk-1">
                  <span className="perk-icon">💌</span>
                  <span>Daily "thinking of you" texts</span>
                </li>
                <li className="perk-item perk-2">
                  <span className="perk-icon">🌙</span>
                  <span>Late night voice notes included</span>
                </li>
                <li className="perk-item perk-3">
                  <span className="perk-icon">👑</span>
                  <span>Forever #1 in my heart</span>
                </li>
              </ul>

              {/* BATTLE ZONE */}
              <div className="battle-zone">
                
                {/* MEGA YES BUTTON */}
                <button 
                  className={`yes-button yes-level-${noClicks} ${noHidden ? 'yes-final' : ''}`}
                  onClick={handleYes}
                >
                  <span className="yes-text">YES</span>
                  <span className="yes-emoji">💖✨</span>
                  <span className="yes-power">
                    
                  </span>
                </button>

                {/* NO BUTTON */}
                {!noHidden ? (
                  <button 
                    className={`no-button no-move-${noClicks % 6}`}
                    onClick={handleNo}
                  >
                    <span className="no-text">NO?</span>
                    <span className="no-emoji">🙈</span>
                  </button>
                ) : (
                  <div className="no-defeated">
                    <div className="tombstone">☺️</div>
                    <div className="defeat-text">No DEFEATED By My ❤️ </div>
                    <div className="victory-badge">YES 🥹</div>
                  </div>
                )}
              </div>

              {/* Live Announcer */}
              <div className={`announcer ${noClicks > 0 ? 'announcer-active' : ''}`}>
                <p className="announcer-text">
                  {noClicks === 0 
                    ? "✨ Psst… your heart already knows the answer" 
                    : funnyMessages[Math.min(noClicks - 1, funnyMessages.length - 1)]
                  }
                </p>
              </div>
            </>
          ) : (
            /* VICTORY SCREEN */
            <div className="victory-screen">
              <div className="fireworks">
                <div className="firework firework-1"></div>
                <div className="firework firework-2"></div>
                <div className="firework firework-3"></div>
              </div>

              <h1 className="victory-title">
                YES! I KNEW IT! 🥹💗
              </h1>
              
              <p className="victory-text">
                You're officially my favorite person! 
                <br />
                <span className="victory-highlight">📸 Screenshot auto-saved! as a proof of love ❤️</span>
              </p>
              
            </div>
          )} 
        </div>
      </main>
    </div>
  );
}

export default QuestionPage;
