import React, { useState, useEffect } from 'react';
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

const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MessageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

// --- Extended Database ---

const INITIAL_DATABASE = {
  sarah: {
    id: 'user_1',
    role: 'user',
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
    trainerId: 'trainer_1',
    advice: 'Jangan lupa fokus pada core hari ini ya Sarah! Semangat!',
    focus: { title: 'Upper Body Strength & Core', trainer: 'Budi Santoso', time: '15:00' }
  },
  andi: {
    id: 'user_2',
    role: 'user',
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
    trainerId: 'trainer_1',
    advice: 'Lari pagi jangan terlalu dipaksakan, Andi. Dengarkan tubuhmu.',
    focus: { title: 'Stamina & Leg Day', trainer: 'Siti Aminah', time: '09:00' }
  },
  budi: {
    id: 'trainer_1',
    role: 'trainer',
    username: 'budi',
    password: '123',
    name: 'Budi Santoso',
    expertise: 'Strength & Conditioning',
    avatar: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    studentIds: ['user_1', 'user_2']
  }
};

function App() {
  const [db, setDb] = useState(INITIAL_DATABASE);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [newAdvice, setNewAdvice] = useState('');

  // Login Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const user = Object.values(db).find(u => u.username === username.toLowerCase());
    if (user && user.password === password) {
      setCurrentUser(user);
      setLoginError('');
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Username/password salah. Coba: sarah (user) atau budi (trainer), pass: 123');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedStudentId(null);
  };

  const toggleHabit = (userId, habitId) => {
    const updatedDb = { ...db };
    const userKey = Object.keys(db).find(key => db[key].id === userId);
    if (userKey) {
      updatedDb[userKey].habits = updatedDb[userKey].habits.map(h =>
        h.id === habitId ? { ...h, completed: !h.completed } : h
      );
      setDb(updatedDb);
      // Update current user if it's the one logged in
      if (currentUser.id === userId) {
        setCurrentUser(updatedDb[userKey]);
      }
    }
  };

  const sendAdvice = () => {
    if (!selectedStudentId || !newAdvice) return;
    const updatedDb = { ...db };
    const studentKey = Object.keys(db).find(key => db[key].id === selectedStudentId);
    if (studentKey) {
      updatedDb[studentKey].advice = newAdvice;
      setDb(updatedDb);
      setNewAdvice('');
      alert(`Pesan berhasil dikirim ke ${updatedDb[studentKey].name}`);
    }
  };

  // --- Render Login Screen ---
  if (!currentUser) {
    return (
      <div className="login-container">
        <div className="login-card glass-card">
          <h2>FitHabit</h2>
          <p>Pilih Portal & Masuk ke Akun Anda</p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {loginError && <div style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>{loginError}</div>}

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                className="form-input"
                placeholder="sarah atau budi..."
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
                placeholder="123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary">Masuk ke Portal</button>
          </form>

          <div style={{ marginTop: '1rem' }}>
            <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Atau klik cepat untuk mencoba:</p>
            <div className="quick-logins">
              <div className="user-badge" onClick={() => { setUsername('sarah'); setPassword('123'); }}>🔑 Portal User (Sarah)</div>
              <div className="user-badge" onClick={() => { setUsername('budi'); setPassword('123'); }}>🔥 Portal Trainer (Budi)</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- TRAINER PORTAL ---
  if (currentUser.role === 'trainer') {
    const students = currentUser.studentIds.map(id => Object.values(db).find(u => u.id === id));
    const selectedStudent = students.find(s => s.id === selectedStudentId);

    return (
      <div className="app-container">
        <aside className="sidebar">
          <div className="avatar">
            <img src={currentUser.avatar} alt="Trainer" />
          </div>
          <div className="user-info">
            <h2>{currentUser.name} (Trainer)</h2>
            <p>{currentUser.expertise}</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{students.length}</div>
              <div className="stat-label">Total Student</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">5</div>
              <div className="stat-label">Sesi Besok</div>
            </div>
          </div>

          <button className="btn-logout" onClick={handleLogout}>Keluar</button>
        </aside>

        <main className="main-content">
          <section className="glass-card">
            <h2 className="section-title">Manajemen Siswa</h2>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              {students.map(student => (
                <div 
                  key={student.id} 
                  className={`trainer-student-card ${selectedStudentId === student.id ? 'active' : ''}`}
                  onClick={() => setSelectedStudentId(student.id)}
                >
                  <img src={student.avatar} alt={student.name} />
                  <div>
                    <h4>{student.name}</h4>
                    <p>Level {student.level} · {student.streak}🔥</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {selectedStudent && (
            <div style={{ animation: 'slideUp 0.4s ease-out' }}>
              <section className="glass-card" style={{ marginBottom: '2rem' }}>
                <div className="section-header">
                  <h2 className="section-title">Progress: {selectedStudent.name}</h2>
                  <span style={{ color: 'var(--success)' }}>Online</span>
                </div>
                <div className="habit-list">
                  {selectedStudent.habits.map(h => (
                    <div key={h.id} className={`habit-item ${h.completed ? 'completed' : ''}`} style={{ cursor: 'default' }}>
                      <div className="habit-info">
                        <div className="habit-icon">{h.icon}</div>
                        <div className="habit-text">
                          <h4>{h.title}</h4>
                          <p>{h.completed ? 'Selesai' : 'Sedang Dikerjakan'}</p>
                        </div>
                      </div>
                      <div className="check-circle">{h.completed && <CheckIcon />}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="glass-card">
                <h2 className="section-title">Beri Instruksi / Goals</h2>
                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <textarea 
                    className="form-input" 
                    rows="3" 
                    placeholder={`Kirim pesan untuk ${selectedStudent.name}...`}
                    value={newAdvice}
                    onChange={(e) => setNewAdvice(e.target.value)}
                    style={{ background: 'rgba(0,0,0,0.3)', width: '100%' }}
                  />
                  <button className="btn-primary" onClick={sendAdvice}>
                    <MessageIcon /> Kirim ke Dashboard Siswa
                  </button>
                </div>
              </section>
            </div>
          )}

          {!selectedStudent && (
            <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
              <UserIcon />
              <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                Pilih seorang siswa di atas untuk melihat progress dan memberikan instruksi.
              </p>
            </div>
          )}
        </main>
      </div>
    );
  }

  // --- USER PORTAL ---
  const completedCount = currentUser.habits.filter(h => h.completed).length;

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="avatar">
          <img src={currentUser.avatar} alt="User" />
        </div>
        <div className="user-info">
          <h2>{currentUser.name}</h2>
          <p>Level {currentUser.level} · Consistent {currentUser.streak} Days 🔥</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{completedCount}/{currentUser.habits.length}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{currentUser.stats.totalSessions}</div>
            <div className="stat-label">Sessions</div>
          </div>
        </div>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </aside>

      <main className="main-content">
        {/* Interaction Notification from Trainer */}
        {currentUser.advice && (
          <div className="trainer-message-bubble">
            <div className="bubble-header">
              <MessageIcon />
              <span>Instruksi dari {currentUser.focus.trainer}</span>
            </div>
            <p>"{currentUser.advice}"</p>
          </div>
        )}

        <div className="focus-habit">
          <div className="focus-info">
            <h3>Jadwal Latihanmu Terdekat</h3>
            <p>Fokus: {currentUser.focus.title} bersama {currentUser.focus.trainer}</p>
          </div>
          <button className="btn-start">Mulai Sesi ({currentUser.focus.time})</button>
        </div>

        <section className="glass-card">
          <div className="section-header">
            <h2 className="section-title">Habit Tracker Harian</h2>
          </div>
          <div className="habit-list">
            {currentUser.habits.map(habit => (
              <div
                key={habit.id}
                className={`habit-item ${habit.completed ? 'completed' : ''}`}
                onClick={() => toggleHabit(currentUser.id, habit.id)}
              >
                <div className="habit-info">
                  <div className="habit-icon">{habit.icon}</div>
                  <div className="habit-text">
                    <h4>{habit.title}</h4>
                    <p>{habit.description}</p>
                  </div>
                </div>
                <div className="check-circle">{habit.completed && <CheckIcon />}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

