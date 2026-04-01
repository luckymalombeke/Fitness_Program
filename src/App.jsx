import React, { useState } from 'react';
import './index.css';

// --- SVG Icons ---
const CheckIcon = () => (
  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

// --- Mock Data ---

const userDatabase = {
  sarah: {
    id: 'sarah',
    username: 'sarah',
    password: '123',
    name: 'Sarah Wijaya',
    level: 4,
    streak: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    stats: { totalSessions: 12, milestone: 'Level 5 (3 sesi lagi)' },
    habits: [
      { id: 1, title: 'Minum Air Putih 2L', description: '500ml tersisa', icon: '💧', completed: false },
      { id: 2, title: 'Pemanasan 10 Menit', description: 'Persiapan sebelum sesi', icon: '🏃‍♂️', completed: true },
      { id: 3, title: 'Tidur 7-8 Jam', description: 'Pemulihan otot penting', icon: '💤', completed: false }
    ],
    focus: {
      title: 'Upper Body Strength & Core',
      trainer: 'Trainer Budi',
      time: '15:00'
    }
  },
  andi: {
    id: 'andi',
    username: 'andi',
    password: '123',
    name: 'Andi Pratama',
    level: 2,
    streak: 2,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    stats: { totalSessions: 3, milestone: 'Level 3 (2 sesi lagi)' },
    habits: [
      { id: 1, title: 'Push Up Pagi 50x', description: 'Rutinitas bangkit tidur', icon: '💪', completed: false },
      { id: 2, title: 'Lari 3 KM', description: 'Kardio pagi sebelum aktivitas', icon: '🏃‍♂️', completed: false }
    ],
    focus: {
      title: 'Stamina & Leg Day',
      trainer: 'Trainer Siti',
      time: '09:00'
    }
  }
};

const mockTrainers = [
  {
    id: 1,
    name: 'Budi Santoso',
    expertise: 'Strength & Conditioning',
    available: 'Hari ini, 15:00',
    tags: ['Angkat Beban', 'Hipertrofi'],
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 2,
    name: 'Siti Aminah',
    expertise: 'Calisthenics & Core',
    available: 'Besok, 09:00',
    tags: ['Bodyweight', 'Mobility'],
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  }
];

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [habits, setHabits] = useState([]);

  // Login Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const user = userDatabase[username.toLowerCase()];
    if (user && user.password === password) {
      setCurrentUser(user);
      setHabits(user.habits);
      setLoginError('');
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Username atau password salah. Coba: sarah / andi, password: 123');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setHabits([]);
  };

  const autofillLogin = (usr) => {
    setUsername(usr);
    setPassword('123');
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, completed: !h.completed } : h
    ));
  };


  // --- Render Login Screen ---
  if (!currentUser) {
    return (
      <div className="login-container">
        <div className="login-card glass-card">
          <h2>FitHabit</h2>
          <p>Login ke Dashboard Pelatihan Kamu</p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {loginError && <div style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>{loginError}</div>}

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                className="form-input"
                placeholder="Masukkan username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Masukkan password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary">Masuk</button>
          </form>

          <div>
            <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem', marginTop: '1rem' }}>Atau gunakan akun testing cepat:</p>
            <div className="quick-logins">
              <div className="user-badge" onClick={() => autofillLogin('sarah')}>Akun Sarah</div>
              <div className="user-badge" onClick={() => autofillLogin('andi')}>Akun Andi</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Render Dashboard ---
  const completedCount = habits.filter(h => h.completed).length;

  return (
    <div className="app-container">
      {/* Sidebar Profile */}
      <aside className="sidebar">
        <div className="avatar">
          <img src={currentUser.avatar} alt="Profile" />
        </div>

        <div className="user-info">
          <h2>{currentUser.name}</h2>
          <p>Level {currentUser.level} · Konsisten {currentUser.streak} Hari 🔥</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{completedCount}/{habits.length}</div>
            <div className="stat-label">Habit Selesai</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{currentUser.stats.totalSessions}</div>
            <div className="stat-label">Sesi Training</div>
          </div>
        </div>

        <div className="stat-card" style={{ width: '100%', marginTop: '1rem', background: 'rgba(59, 130, 246, 0.1)' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Next Milestone:</p>
          <p style={{ color: 'var(--accent-color)', fontWeight: 600 }}>{currentUser.stats.milestone}</p>
        </div>

        <button className="btn-logout" onClick={handleLogout}>
          Keluar (Logout)
        </button>
      </aside>

      {/* Main Panel */}
      <main className="main-content">

        {/* Dynamic Focus Header */}
        <div className="focus-habit">
          <div className="focus-info">
            <h3>Jadwal Latihanmu Terdekat</h3>
            <p>Fokus: {currentUser.focus.title} bersama {currentUser.focus.trainer}</p>
          </div>
          <button className="btn-start">Mulai Sesi ({currentUser.focus.time})</button>
        </div>

        {/* Habit Tracker Section */}
        <section className="glass-card">
          <div className="section-header">
            <h2 className="section-title">Habit Tracker Harian</h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Memengaruhi menu latihan besok
            </div>
          </div>

          <div className="habit-list">
            {habits.map(habit => (
              <div
                key={habit.id}
                className={`habit-item ${habit.completed ? 'completed' : ''}`}
                onClick={() => toggleHabit(habit.id)}
              >
                <div className="habit-info">
                  <div className="habit-icon">{habit.icon}</div>
                  <div className="habit-text">
                    <h4>{habit.title}</h4>
                    <p>{habit.description}</p>
                  </div>
                </div>
                <div className="check-circle">
                  {habit.completed && <CheckIcon />}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Booking Section */}
        <section className="glass-card">
          <div className="section-header">
            <h2 className="section-title">Booking Trainer (Next Session)</h2>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-color)' }}>
              <CalendarIcon /> Lihat Semua Jadwal
            </span>
          </div>

          <div className="trainers-grid">
            {mockTrainers.map(trainer => (
              <div key={trainer.id} className="trainer-card glass-card" style={{ padding: '1.5rem' }}>
                <div className="trainer-header">
                  <img src={trainer.image} alt={trainer.name} className="trainer-avatar" />
                  <div className="trainer-info">
                    <h4>{trainer.name}</h4>
                    <p>{trainer.expertise}</p>
                  </div>
                </div>

                <div style={{ margin: '1rem 0' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Fokus:</div>
                  <div className="tags">
                    {trainer.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div style={{ margin: '1rem 0', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--success)' }}>Tersedia:</strong> {trainer.available}
                </div>

                <button className="btn-book" onClick={() => alert(`Booking sesi dengan ${trainer.name} berhasil!`)}>
                  Booking Sekarang
                </button>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
