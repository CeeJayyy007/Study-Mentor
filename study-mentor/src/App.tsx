import { ThemeToggle } from './components/theme-toggle';
import { useTheme } from './components/theme-provider';

function App() {
  const { theme } = useTheme();
  console.log('Current theme:', theme);

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Top Navigation */}
      <nav className="nav-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-nav-text">Study Mentor</h1>
            <div className="flex items-center gap-6">
              <a href="#" className="nav-item">
                <span>📚</span>
                Learning Plan
              </a>
              <a href="#" className="nav-item">
                <span>👥</span>
                People
              </a>
              <a href="#" className="nav-item">
                <span>⏰</span>
                Schedule
              </a>
              <a href="#" className="nav-item">
                <span>📅</span>
                Calendar
              </a>
              <a href="#" className="nav-item">
                <span>⚡</span>
                Dashboard
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center gap-3">
              <div className="avatar large">👤</div>
              <div>
                <p className="text-nav-text font-medium">John Doe</p>
                <p className="text-nav-text/70 text-sm">john@example.com</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        <div className="flex gap-6">
          {/* Left Sidebar */}
          <div className="sidebar-left">
            <div className="sidebar-icon active">👤</div>
            <div className="sidebar-icon">☰</div>
            <div className="sidebar-icon">⚡</div>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Learning Plan */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-text-primary">
                  My Learning Plan ⏰
                </h2>
              </div>

              {/* Search Bar */}
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="search-bar flex-1"
                />
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-3 gap-4">
                <div className="summary-card">
                  <div className="text-3xl font-bold text-text-primary">26</div>
                  <div className="text-sm text-text-secondary">Total</div>
                </div>
                <div className="summary-card completed">
                  <div className="text-3xl font-bold text-text-primary">2</div>
                  <div className="text-sm text-text-secondary">
                    Completed 🎉
                  </div>
                </div>
                <div className="summary-card upcoming">
                  <div className="text-3xl font-bold text-text-primary">23</div>
                  <div className="text-sm text-text-secondary">Upcoming</div>
                </div>
              </div>

              {/* Course Cards */}
              <div className="space-y-4">
                <div className="course-card completed">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Medical Terminology
                      </h3>
                      <p className="text-text-secondary text-sm mb-3">
                        Learn basic medical language for effective
                        communication.
                      </p>
                      <div className="status-badge status-completed">
                        ✅ Completed ✨
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-accent-green">+</span>
                      <span className="text-text-tertiary">⋯</span>
                      <span className="text-text-tertiary">✕</span>
                      <span className="text-accent-green">✓</span>
                    </div>
                  </div>
                </div>

                <div className="progress-line"></div>

                <div className="course-card active">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Pharmacology Basics
                      </h3>
                      <p className="text-text-secondary text-sm mb-3">
                        Learn basic medical language for effective
                        communication.
                      </p>
                      <div className="status-badge status-active">
                        ⏱️ Watching 00:30
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-bg-secondary rounded-full flex items-center justify-center border border-border-light">
                        ▶️
                      </div>
                      <div className="flex -space-x-2">
                        <div className="avatar">👤</div>
                        <div className="avatar">👤</div>
                        <div className="avatar">👤</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="progress-line"></div>

                <div className="course-card completed">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Anatomy and Physiology
                      </h3>
                      <p className="text-text-secondary text-sm mb-3">
                        Understand the structure and function of the human body.
                      </p>
                      <div className="status-badge status-completed">
                        ✅ Completed ✨
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-accent-green">🧠</span>
                      <span className="text-text-tertiary">⋯</span>
                      <span className="text-text-tertiary">✕</span>
                      <span className="text-accent-green">✓</span>
                    </div>
                  </div>
                </div>

                <div className="progress-line"></div>

                <div className="course-card upcoming">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Medical Ethics and Professionalism
                      </h3>
                      <p className="text-text-secondary text-sm mb-3">
                        Understand ethical principles and professionalism in
                        healthcare.
                      </p>
                      <div className="status-badge status-upcoming">
                        ⏰ Upcoming
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-text-tertiary">🔒</span>
                      <span className="text-text-tertiary">⋯</span>
                    </div>
                  </div>
                </div>

                <div className="progress-line"></div>

                <div className="course-card upcoming">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Disease Pathophysiology
                      </h3>
                      <p className="text-text-secondary text-sm mb-3">
                        Study the cellular and molecular basis of common
                        diseases.
                      </p>
                      <div className="status-badge status-upcoming">
                        ⏰ Upcoming
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <span className="text-text-tertiary">🔔</span>
                        <span className="absolute -top-1 -right-1 bg-accent-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          29
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <button className="w-6 h-6 bg-bg-secondary border border-border-light rounded text-text-tertiary text-xs">
                          +
                        </button>
                        <button className="w-6 h-6 bg-bg-secondary border border-border-light rounded text-text-tertiary text-xs">
                          -
                        </button>
                      </div>
                      <span className="text-text-tertiary">🔒</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Events */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-text-primary">
                My Events 😊
              </h2>

              <div className="space-y-4">
                <div className="event-card">
                  <div className="flex items-start justify-between mb-3">
                    <div className="avatar">👤</div>
                    <span className="text-text-secondary text-sm">
                      Tu, 25.03
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Webinar
                  </h3>
                  <p className="text-text-secondary text-sm mb-3">
                    Understanding medical research, critical appraisal skills,
                    and applying evidence-based guidelines in practice
                  </p>
                  <button className="status-badge status-active">
                    ⏰ Start at 12:30
                  </button>
                </div>

                <div className="event-card purple">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-accent-purple">🎵</div>
                    <span className="text-text-secondary text-sm">
                      We, 26.03
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Lesson
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Overview of healthcare delivery systems, health policy, and
                    their impact on patient care.
                  </p>
                </div>

                <div className="event-card">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-accent-orange">⭐</div>
                    <span className="text-text-secondary text-sm">
                      Th, 27.03
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Task
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Examination of major global health issues, including
                    infectious diseases, non-communicable diseases, and
                    healthcare disparities.
                  </p>
                </div>

                <div className="event-card rotated">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-accent-orange">⭐</div>
                    <span className="text-text-secondary text-sm">
                      Fr, 28.03
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Task
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Importance of teamwork and communication among healthcare
                    professionals for optimal patient outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Toolbar */}
        <div className="bottom-toolbar">
          <div className="toolbar-icons">
            <div className="toolbar-icon">T</div>
            <div className="toolbar-icon">A</div>
            <div className="toolbar-icon">🖼️</div>
            <div className="toolbar-icon">📁</div>
            <div className="toolbar-icon">⭕</div>
            <div className="toolbar-icon">😊</div>
            <div className="toolbar-icon">+</div>
          </div>
          <div className="toolbar-icon">🔒</div>
        </div>
      </div>
    </div>
  );
}

export default App;
