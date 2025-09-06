import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import { ThemeToggle } from './components/theme-toggle';
import { useTheme } from './components/theme-provider';

function App() {
  const [count, setCount] = useState(0);
  const { theme } = useTheme();

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Header with theme toggle */}
      <header className="nav-top flex justify-between items-center">
        <h1 className="text-2xl font-bold text-text-primary">Study Mentor</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">Theme: {theme}</span>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto py-8">
        <div className="text-center space-y-8">
          {/* Logo section */}
          <div className="flex justify-center gap-8 animate-fade-in">
            <a
              href="https://vite.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-105"
            >
              <img src={viteLogo} className="logo" alt="Vite logo" />
            </a>
            <a
              href="https://react.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-105"
            >
              <img src={reactLogo} className="logo react" alt="React logo" />
            </a>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl font-bold text-text-primary animate-slide-up">
            Welcome to Study Mentor
          </h1>

          <p className="text-lg text-text-secondary max-w-2xl mx-auto animate-fade-in">
            Your AI-powered learning companion designed to make studying more
            effective, engaging, and personalized.
          </p>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="card-feature animate-scale-in">
              <div className="w-12 h-12 bg-accent-blue rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Chat</h3>
              <p className="text-sm text-text-secondary">
                Get instant help with your questions and explanations tailored
                to your learning style.
              </p>
            </div>

            <div
              className="card-feature animate-scale-in"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="w-12 h-12 bg-accent-green rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Quizzes</h3>
              <p className="text-sm text-text-secondary">
                Test your knowledge with adaptive quizzes that adjust to your
                progress.
              </p>
            </div>

            <div
              className="card-feature animate-scale-in"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="w-12 h-12 bg-accent-purple rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-sm text-text-secondary">
                Monitor your learning journey with detailed analytics and
                insights.
              </p>
            </div>
          </div>

          {/* Interactive demo card */}
          <div className="card max-w-md mx-auto animate-slide-up">
            <h2 className="text-2xl font-semibold mb-4">Try It Out</h2>
            <button
              onClick={() => setCount(count => count + 1)}
              className="btn-primary w-full mb-4"
            >
              Click count: {count}
            </button>
            <p className="text-sm text-text-secondary">
              Edit{' '}
              <code className="bg-bg-secondary px-1 rounded text-xs">
                src/App.tsx
              </code>{' '}
              and save to test HMR
            </p>
          </div>

          {/* Typography showcase */}
          <div className="card max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-2xl font-semibold mb-6">
              Design System Typography
            </h2>
            <div className="space-y-4 text-left">
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  Heading 1 - Page Title
                </h1>
                <p className="text-sm text-text-secondary">
                  36px, Bold, Tight line height
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-semibold mb-2">
                  Heading 2 - Section Title
                </h2>
                <p className="text-sm text-text-secondary">
                  30px, Semibold, Snug line height
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">
                  Heading 3 - Subsection
                </h3>
                <p className="text-sm text-text-secondary">
                  24px, Semibold, Snug line height
                </p>
              </div>
              <div>
                <h4 className="text-xl font-medium mb-2">
                  Heading 4 - Card Title
                </h4>
                <p className="text-sm text-text-secondary">
                  20px, Medium, Normal line height
                </p>
              </div>
              <div>
                <p className="text-base mb-2">
                  Body text - Default paragraph style with loose line height for
                  optimal readability.
                </p>
                <p className="text-sm text-text-secondary">
                  16px, Normal, Loose line height
                </p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">
                  Small text for captions and secondary information.
                </p>
                <p className="text-xs text-text-tertiary">
                  14px, Normal, Relaxed line height
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-text-tertiary animate-fade-in">
            Click on the Vite and React logos to learn more about the technology
            stack
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
