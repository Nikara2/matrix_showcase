import { useState, useEffect } from 'react';
import styles from './LoadingScreen.module.css';

const LoadingScreen = ({ onLoadComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const bootSequence = [
    '> SYSTEM INITIALIZATION...',
    '> LOADING CORE MODULES...',
    '> COMPILING NEURAL PATHWAYS...',
    '> ESTABLISHING SECURE CONNECTION...',
    '> DECRYPTING DATA STREAMS...',
    '> MOUNTING VIRTUAL ENVIRONMENT...',
    '> ACTIVATING MATRIX PROTOCOL...',
    '> SYNCHRONIZING NETWORK NODES...',
    '> INITIALIZING USER INTERFACE...',
    '> MATRIX READY.'
  ];

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    // Terminal lines animation
    const lineInterval = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev >= bootSequence.length - 1) {
          clearInterval(lineInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 300);

    // Complete animation and trigger callback
    const completeTimeout = setTimeout(() => {
      setIsComplete(true);
      setTimeout(() => {
        onLoadComplete();
      }, 500);
    }, 3500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(lineInterval);
      clearTimeout(completeTimeout);
    };
  }, [onLoadComplete, bootSequence.length]);

  return (
    <div className={`${styles.loadingScreen} ${isComplete ? styles.fadeOut : ''}`}>
      <div className={styles.terminal}>
        {/* Matrix Logo ASCII */}
        <div className={styles.asciiLogo}>
          <pre>{`
███╗   ███╗ █████╗ ████████╗██████╗ ██╗██╗  ██╗
████╗ ████║██╔══██╗╚══██╔══╝██╔══██╗██║╚██╗██╔╝
██╔████╔██║███████║   ██║   ██████╔╝██║ ╚███╔╝
██║╚██╔╝██║██╔══██║   ██║   ██╔══██╗██║ ██╔██╗
██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║██╔╝ ██╗
╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝
          `}</pre>
        </div>

        {/* Boot sequence */}
        <div className={styles.bootSequence}>
          {bootSequence.slice(0, currentLine + 1).map((line, index) => (
            <div
              key={index}
              className={`${styles.terminalLine} ${
                index === currentLine ? styles.currentLine : ''
              }`}
            >
              {line}
              {index === currentLine && <span className={styles.cursor}>_</span>}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className={styles.progressContainer}>
          <div className={styles.progressLabel}>
            INITIALIZING MATRIX... [{progress}%]
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressBarOuter}>
              <div
                className={styles.progressBarInner}
                style={{ width: `${progress}%` }}
              >
                <div className={styles.progressBarGlow}></div>
              </div>
            </div>
          </div>
          <div className={styles.progressBlocks}>
            {Array.from({ length: 50 }).map((_, i) => (
              <span
                key={i}
                className={`${styles.block} ${
                  i < (progress / 2) ? styles.active : ''
                }`}
              >
                █
              </span>
            ))}
          </div>
        </div>

        {/* System info */}
        <div className={styles.systemInfo}>
          <span className={styles.infoItem}>CORE v4.2.1</span>
          <span className={styles.separator}>|</span>
          <span className={styles.infoItem}>BUILD 2026.02.20</span>
          <span className={styles.separator}>|</span>
          <span className={styles.infoItem}>STATUS: {progress === 100 ? 'ONLINE' : 'LOADING'}</span>
        </div>
      </div>

      {/* Scanline effect */}
      <div className={styles.scanline}></div>

      {/* Matrix rain effect - Binary numbers */}
      <div className={styles.matrixRain}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={styles.rainColumn}
            style={{
              left: `${i * 5}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          >
            {Array.from({ length: 20 }).map((_, j) => (
              <span key={j}>
                {Math.random() > 0.5 ? '1' : '0'}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
