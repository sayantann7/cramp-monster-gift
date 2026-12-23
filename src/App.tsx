import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import type { ScreenId } from './config/gameConfig';
import { FloatingParticles, ClickSparkleLayer } from './components/FloatingParticles';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { IntroScreen } from './components/screens/IntroScreen';
import { BattleScreen } from './components/screens/BattleScreen';
import { VictoryScreen } from './components/screens/VictoryScreen';
import { LetterScreen } from './components/screens/LetterScreen';
import { GiftScreen } from './components/screens/GiftScreen';

export function App() {
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [playCount, setPlayCount] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleRestart = () => {
    setPlayCount((c) => c + 1);
    setScreen('welcome');
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <main className="relative min-h-[100dvh] w-full overflow-x-hidden">
        {/* Ambient floating petals, hearts, stars, and sparkles */}
        <FloatingParticles
          intense={screen === 'victory' || screen === 'gift'}
          reducedMotion={reducedMotion}
        />

        {/* Button click sparkle effect */}
        <ClickSparkleLayer enabled={!reducedMotion} />

        {/* Subtle sound, music & motion controls */}
        <TopBar
          sfxEnabled={sfxEnabled}
          onToggleSfx={() => setSfxEnabled((v) => !v)}
          musicEnabled={musicEnabled}
          onToggleMusic={() => setMusicEnabled((v) => !v)}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
        />

        {/* Screen state machine with smooth transitions */}
        <AnimatePresence mode="wait">
          {screen === 'welcome' && (
            <WelcomeScreen
              key={`welcome-${playCount}`}
              onStart={() => setScreen('intro')}
            />
          )}

          {screen === 'intro' && (
            <IntroScreen
              key={`intro-${playCount}`}
              onBeginBattle={() => setScreen('battle')}
            />
          )}

          {screen === 'battle' && (
            <BattleScreen
              key={`battle-${playCount}`}
              onVictory={() => setScreen('victory')}
              reducedMotion={reducedMotion}
            />
          )}

          {screen === 'victory' && (
            <VictoryScreen
              key={`victory-${playCount}`}
              onClaimReward={() => setScreen('letter')}
              reducedMotion={reducedMotion}
            />
          )}

          {screen === 'letter' && (
            <LetterScreen
              key={`letter-${playCount}`}
              onNext={() => setScreen('gift')}
              reducedMotion={reducedMotion}
            />
          )}

          {screen === 'gift' && (
            <GiftScreen
              key={`gift-${playCount}`}
              onPlayAgain={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

export default App;
