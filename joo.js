// ========================================
// الجوو Gym - Professional JavaScript
// ========================================

// ============ SOUND EFFECTS ============
const sounds = {
    click: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleQQAq+7xqmkeBwOr6vCtaB8IAqfq8K1nIAkAiNz0wG0fBwGj6vCtbSEKAH/b9L1wHwoBoOrvrWkeDAGf6u+tax4OAJ3r8K1sIAwAAgAAAA=='),
    complete: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBf4GGh3Z0cnF0e35/iJFwcnN1en6EjI9xeXuAjpFxeXuBjo9xeXuBjZBxeXuCjZBxeXuCjZFxeXuDjZJxeXuDjZJxeXuDjZJxeXuEjZJxeXuEjZJxeXuEjZJxeXuFjZJxeXuFjZJxeXuFjZJxeXuGjZJxeXuGjZJxeXuGjZJxeXuHjZJxeXuHjZJxeXuHjZJxeXuIjZJxeXuIjZJxeXuIjZJxeXuJjZJxeXuJjZJxeXuJjZJxeXuKjZJxeXuKjZJxeXuKjZJxeXuLjZJxeXuLjZJxeXuLjZJxeXuMjZJxeXuMjZJxeXuMjZJxeXuNjZJxeXuNjZJxeXuNjZJxeXuPjZJxeXuPjZJxeXuPjZJxeXuQjZJxeXuQjZJxeXuQjZJxeXuRjZJxeXuRjZJxeXuRjZJxeXuSjZJxeXuSjZJxeXuSjZJxeXuTjZJxeXuTjZJxeXuTjZJxeXuUjZJxeXuUjZJxeXuUjZJxeXuVjZJxeXuVjZJxeXuVjZJxeXuWjZJxeXuWjZJxeXuWjZJxeXuXjZJxeXuXjZJxeXuXjZJxeXuYjZJxeXuYjZJxeXuYjZJxeXuZjZJxeXuZjZJxeXuZjZJxeXuajZJxeXuajZJxeXuajZJxeXubjZJxeXubjZJxeXubjZJxeXucjZJxeXucjZJxeXucjZJxeXudjZJxeXudjZJxeXudjZJxeXuejZJxeXuejZJxeXuejZJxeXufjZJxeXufjZJxeXufjZJxeXugjZJxeXugjZJxeXugjZJxeXuhjZJxeXuhjZJxeXuhjZJxeXuijZJxeXuijZJxeXuijZJxeXujjZJxeXujjZJxeXujjZJxeXukjZJxeXukjZJxeXukjZJxeXuljZJxeXuljZJxeXuljZJxeXumjZJxeXumjZJxeXumjZJxeXunjZJxeXunjZJxeXunjZJxeXuo'),
    success: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleQQAq+7xqmkeBwOr6vCtaB8IAqfq8K1nIAkAiNz0wG0fBwGj6vCtbSEKAH/b9L1wHwoBoOrvrWkeDAGf6u+tax4OAJ3r8K1sIAwAAgAAAA==')
};

function playSound(type) {
    try {
        sounds[type].currentTime = 0;
        sounds[type].play().catch(() => {});
    } catch (e) {}
}

// ============ DARK/LIGHT THEME TOGGLE ============
function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
        playSound('click');
        const root = document.documentElement;
        const isLight = root.getAttribute('data-theme') === 'light';
        
        if (isLight) {
            root.setAttribute('data-theme', 'dark');
            localStorage.setItem('site-theme', 'dark');
            btn.innerHTML = '🌙';
        } else {
            root.setAttribute('data-theme', 'light');
            localStorage.setItem('site-theme', 'light');
            btn.innerHTML = '☀️';
        }
    });
}

function applySavedTheme() {
    const pref = localStorage.getItem('site-theme') || 'dark';
    const root = document.documentElement;
    
    if (pref === 'light') {
        root.setAttribute('data-theme', 'light');
    } else {
        root.setAttribute('data-theme', 'dark');
    }
    
    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.innerHTML = pref === 'light' ? '☀️' : '🌙';
    }
}

// ============ CIRCULAR TIMER ============
class CircularTimer {
    constructor() {
        this.interval = null;
        this.timeLeft = 60;
        this.totalTime = 60;
        this.isRunning = false;
    }

    start(seconds = 60) {
        if (this.isRunning) this.stop();
        
        this.timeLeft = seconds;
        this.totalTime = seconds;
        this.isRunning = true;
        
        playSound('click');
        this.updateDisplay();
        
        this.interval = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.stop();
                playSound('complete');
                this.showCompleteNotification();
            }
        }, 1000);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.isRunning = false;
    }

    reset() {
        this.stop();
        this.timeLeft = this.totalTime;
        this.updateDisplay();
    }

    updateDisplay() {
        const display = document.getElementById('timerDisplay');
        const progress = document.querySelector('.timer-circle .progress');
        
        if (display) {
            const mins = Math.floor(this.timeLeft / 60);
            const secs = this.timeLeft % 60;
            display.innerHTML = `${String(mins).padStart(2, '0')}:<span>${String(secs).padStart(2, '0')}</span>`;
        }
        
        if (progress) {
            const circumference = 2 * Math.PI * 80;
            const offset = circumference * (1 - this.timeLeft / this.totalTime);
            progress.style.strokeDashoffset = offset;
        }
    }

    showCompleteNotification() {
        // Create notification
        const notif = document.createElement('div');
        notif.className = 'timer-notification';
        notif.innerHTML = `
            <div class="notif-content">
                <span class="notif-icon">⏰</span>
                <span class="notif-text">انتهت فترة الراحة!</span>
            </div>
        `;
        document.body.appendChild(notif);
        
        setTimeout(() => notif.classList.add('show'), 100);
        setTimeout(() => {
            notif.classList.remove('show');
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }
}

const timer = new CircularTimer();

// ============ STREAK SYSTEM ============
class StreakSystem {
    constructor() {
        this.streak = this.calculateStreak();
    }

    getWorkoutDates() {
        const data = JSON.parse(localStorage.getItem('workouts') || '{}');
        return Object.keys(data).sort().reverse();
    }

    calculateStreak() {
        const dates = this.getWorkoutDates();
        if (dates.length === 0) return 0;
        
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        for (let i = 0; i < 365; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateStr = checkDate.toISOString().split('T')[0];
            
            if (dates.includes(dateStr)) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }
        
        return streak;
    }

    checkAndShowBanner() {
        const streak = this.calculateStreak();
        const banner = document.getElementById('streakBanner');
        
        if (streak >= 3 && banner) {
            banner.querySelector('h3').textContent = `🔥 You're On Fire! ${streak} Days!`;
            banner.classList.add('show');
            
            setTimeout(() => {
                banner.classList.remove('show');
            }, 5000);
        }
        
        return streak;
    }

    updateDisplay() {
        const streak = this.calculateStreak();
        const el = document.getElementById('streakCount');
        if (el) el.textContent = streak;
        return streak;
    }
}

const streakSystem = new StreakSystem();

// ============ HAMBURGER MENU ============
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            playSound('click');
            navMenu.classList.toggle('open');
            hamburger.classList.toggle('active');
        });

        // Close on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
            }
        });
    }
}

// ============ EXERCISE TRACKER ============
class ExerciseTracker {
    constructor() {
        this.workouts = JSON.parse(localStorage.getItem('workouts')) || {};
    }

    logExercise(name, sets, reps, weight) {
        const today = new Date().toISOString().split('T')[0];
        
        if (!this.workouts[today]) {
            this.workouts[today] = [];
        }

        this.workouts[today].push({
            exercise: name,
            sets: sets,
            reps: reps,
            weight: weight,
            timestamp: new Date().toLocaleTimeString()
        });

        this.save();
        playSound('success');
        
        // Check streak after workout
        streakSystem.checkAndShowBanner();
    }

    save() {
        localStorage.setItem('workouts', JSON.stringify(this.workouts));
    }

    getWorkouts(date) {
        return this.workouts[date] || [];
    }

    getWeeklyStats() {
        const today = new Date();
        let total = 0;
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            total += (this.workouts[dateStr] || []).length;
        }
        
        return total;
    }
}

const tracker = new ExerciseTracker();

// ============ LOGGER UI ============
function initLogger() {
    const form = document.getElementById('loggerForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('exerciseName').value.trim();
        const sets = parseInt(document.getElementById('sets').value) || 0;
        const reps = document.getElementById('reps').value.trim();
        const weight = parseFloat(document.getElementById('weight').value) || 0;

        if (!name) {
            alert('أدخل اسم التمرين');
            return;
        }

        tracker.logExercise(name, sets, reps, weight);
        
        // Show success
        const btn = form.querySelector('.cta-button');
        const originalText = btn.textContent;
        btn.textContent = '✅ تم!';
        setTimeout(() => btn.textContent = originalText, 1500);
        
        form.reset();
        updateStats();
    });

    // Export CSV
    const exportBtn = document.getElementById('exportCsv');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportToCSV);
    }
}

function exportToCSV() {
    const data = tracker.workouts;
    let csv = 'التاريخ,التمرين,المجموعات,العدات,الوزن,الوقت\n';
    
    Object.keys(data).forEach(date => {
        data[date].forEach(w => {
            csv += `${date},${w.exercise},${w.sets},${w.reps},${w.weight},${w.timestamp}\n`;
        });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'تمارين_الجوو.csv';
    a.click();
}

function updateStats() {
    const totalEl = document.getElementById('totalWorkouts');
    const weeklyEl = document.getElementById('thisWeek');
    
    if (totalEl) {
        let total = 0;
        Object.values(tracker.workouts).forEach(arr => total += arr.length);
        totalEl.textContent = `إجمالي التمارين: ${total}`;
    }
    
    if (weeklyEl) {
        weeklyEl.textContent = `هذا الأسبوع: ${tracker.getWeeklyStats()}`;
    }
    
    streakSystem.updateDisplay();
}

// ============ TIMER CONTROLS ============
function initTimerControls() {
    const startBtn = document.getElementById('startTimer');
    const stopBtn = document.getElementById('stopTimer');
    const setBtns = document.querySelectorAll('.timer-preset');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            timer.start(60);
        });
    }

    if (stopBtn) {
        stopBtn.addEventListener('click', () => {
            timer.stop();
            playSound('click');
        });
    }

    // Preset buttons
    if (setBtns) {
        setBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const seconds = parseInt(btn.dataset.time);
                timer.start(seconds);
            });
        });
    }
}

// ============ SCROLL ANIMATIONS ============
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.day-card, .tip-card, .meal-card, .schedule-day').forEach(el => {
        observer.observe(el);
    });
}

// ============ PAGE TRANSITIONS ============
function initPageTransitions() {
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.endsWith('.html')) {
                document.body.classList.add('page-exit');
            }
        });
    });
}

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    // Init all features
    initHamburger();
    initThemeToggle();
    applySavedTheme();
    initLogger();
    initTimerControls();
    initScrollAnimations();
    initPageTransitions();
    
    // Update stats
    updateStats();
    
    // Check streak
    streakSystem.checkAndShowBanner();
    
    console.log('💪 الجوو Gym - Loaded!');
});

// ============ EXPOSE GYM TOOLS ============
window.gymTools = {
    tracker: tracker,
    timer: timer,
    streak: streakSystem,
    logExercise: (name, sets, reps, weight) => tracker.logExercise(name, sets, reps, weight),
    getWeeklyStats: () => tracker.getWeeklyStats(),
    getStreak: () => streakSystem.calculateStreak()
};

console.log('💪 Use window.gymTools to access gym features');
