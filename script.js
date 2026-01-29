// --- Authentication Check ---
(function checkAuth() {
    // Wait for body if not ready (but try to check class if possible)
    const check = () => {
        if (!document.body) {
            setTimeout(check, 10);
            return;
        }

        if (document.body.classList.contains('no-auth')) return;

        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const currentPath = window.location.pathname;
        const isLoginPage = currentPath.includes('login.html');
        const isSignupPage = currentPath.includes('signup.html');
        const isStartPage = currentPath.includes('start.html');

        // Dev bypass
        const urlParams = new URLSearchParams(window.location.search);
        const devMode = urlParams.get('dev') === 'true' || localStorage.getItem('devMode') === 'true';

        if (devMode || isStartPage) return;

        if (!isLoggedIn && !isLoginPage && !isSignupPage) {
            // Safer redirect for GitHub Pages (avoids losing repo subfolder)
            const newLoc = isLoginPage ? 'login.html' : (currentPath.endsWith('/') ? 'login.html' : './login.html');
            window.location.href = 'login.html';
        } else if (isLoggedIn && (isLoginPage || isSignupPage)) {
            window.location.href = 'index.html';
        }
    };
    check();
})();

// --- THEME INITIALIZATION ---
(function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
})();

window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('theme', target);

    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.innerHTML = target === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    }
    showToast(`${target === 'dark' ? 'Tungi' : 'Kunduzgi'} rejim yoqildi`, 'info');
};


// --- TOAST SYSTEM ---
window.showToast = function (message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// --- DASHBOARD UPDATER ---
window.updateDashboard = function () {
    const welcome = document.getElementById('userWelcomeName');
    const watchedCount = document.getElementById('statsWatchedCount');
    const quizCount = document.getElementById('statsQuizCount');

    if (welcome) {
        const user = JSON.parse(localStorage.getItem('currentUser') || '{"email":"Mehmon"}');
        welcome.innerText = user.name || user.email.split('@')[0];
    }
    if (watchedCount) {
        const watched = JSON.parse(localStorage.getItem(getStorageKey('watchedVideos')) || '[]');
        watchedCount.innerText = watched.length;
    }
    if (quizCount) {
        const results = JSON.parse(localStorage.getItem(getStorageKey('quizResults')) || '[]');
        quizCount.innerText = results.length;
    }

    // Progress Bar
    const progFill = document.getElementById('progressBarFill');
    const progText = document.getElementById('progressPercent');
    if (progFill && progText && window.videos) {
        const watched = JSON.parse(localStorage.getItem(getStorageKey('watchedVideos')) || '[]');
        const total = window.videos.length || 1;
        const percent = Math.round((watched.length / total) * 100);
        progFill.style.width = percent + '%';
        progText.innerText = percent + '%';
    }

    // --- XP & Level System ---
    updateXPDisplay();
};

function updateXPDisplay() {
    const watched = JSON.parse(localStorage.getItem(getStorageKey('watchedVideos')) || '[]');
    const results = JSON.parse(localStorage.getItem(getStorageKey('quizResults')) || '[]');
    const tasks = JSON.parse(localStorage.getItem(getStorageKey('submissions')) || '[]'); // Assuming submissions for tasks

    // XP Logic: Video = 10XP, Quiz = 50XP, Task = 100XP
    const totalXP = (watched.length * 10) + (results.length * 50) + (tasks.length * 100);
    const level = Math.floor(totalXP / 500) + 1;
    const nextLevelXP = level * 500;
    const currentLevelXP = totalXP % 500;
    const xpPercent = Math.round((currentLevelXP / 500) * 100);

    const xpElement = document.getElementById('userXP');
    const levelElement = document.getElementById('userLevel');
    const xpProgressFill = document.getElementById('xpProgressFill');

    if (xpElement) xpElement.innerText = `${totalXP} XP`;
    if (levelElement) levelElement.innerText = `Level ${level}`;
    if (xpProgressFill) xpProgressFill.style.width = `${xpPercent}%`;

    // Save level to current user
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (user.email && user.level !== level) {
        user.level = level;
        user.xp = totalXP;
        localStorage.setItem('currentUser', JSON.stringify(user));
    }
}

// --- WATCHED LOGIC ---
window.toggleWatched = function (videoId) {
    const key = getStorageKey('watchedVideos');
    let watched = JSON.parse(localStorage.getItem(key) || '[]');
    const idx = watched.indexOf(videoId);
    if (idx > -1) {
        watched.splice(idx, 1);
        showToast('Video ko\'rilmaganlar ro\'yxatiga qaytarildi', 'info');
    } else {
        watched.push(videoId);
        showToast('Video ko\'rilgan deb belgilandi!', 'success');
    }
    localStorage.setItem(key, JSON.stringify(watched));
    updateDashboard();
};

// --- STORAGE HELPERS ---
function getStorageKey(base) {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return user.email ? (base + '_' + user.email) : base;
}

function isWatched(id) {
    const watched = JSON.parse(localStorage.getItem(getStorageKey('watchedVideos')) || '[]');
    return watched.includes(id);
}

// --- VIDEO GRID RENDERING ---
window.renderVideoGrid = function (containerId, filterFn, limit) {
    const container = document.getElementById(containerId);
    let vds = window.videos || [];
    if (!container) return;

    if (vds.length === 0) {
        container.innerHTML = '<div class="empty-state">Hali videolar yo\'q</div>';
        return;
    }

    let filtered = filterFn ? vds.filter(filterFn) : vds;
    if (limit) filtered = filtered.slice().reverse().slice(0, limit);

    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 40px;">Hech narsa topilmadi</div>';
        return;
    }

    container.innerHTML = filtered.map(video => {
        let watchPath = 'watch.html';
        const watchedTag = isWatched(video.id) ? '<div class="watched-badge">✅ Ko\'rilgan</div>' : '';

        const thumbUrl = `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`;
        const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270"><rect width="100%" height="100%" fill="%23222"/><text x="50%" y="50%" fill="%23bbb" font-size="20" text-anchor="middle" dy=".3em">Thumbnail mavjud emas</text></svg>';

        return `
            <a href="${watchPath}?id=${video.id}" class="video-card" aria-label="${video.title}" data-video-id="${video.id}">
                <div class="video-thumbnail" role="img" aria-label="${video.title} thumbnail">
                    <img loading="lazy" src="${thumbUrl}" title="${video.title}" alt="${video.title} video thumbnail"
                        onerror="(function(el){el.onerror=null; if(el.src.indexOf('/maxresdefault.jpg')!==-1){el.src=el.src.replace('/maxresdefault.jpg','/hqdefault.jpg'); el.onerror=function(){this.onerror=null; this.src='${placeholder}';}; } else {el.src='${placeholder}';}})(this);">
                    <span class="video-duration">${video.duration}</span>
                    ${watchedTag}
                </div>
                <div class="video-info">
                    <h3 class="video-title">${video.title}</h3>
                    <div class="video-meta">
                        <span>${video.date}</span>
                        <span>${video.views} ko'rish</span>
                    </div>
                </div>
            </a>
        `;
    }).join('');

    const cards = container.querySelectorAll('.video-card');
    cards.forEach((c, i) => {
        c.classList.add('card-entrance');
        setTimeout(() => { c.classList.add('active'); }, i * 30);
    });
};

// --- COMMENTS LOGIC ---
window.renderComments = function (videoId) {
    const commentsList = document.getElementById('commentsList');
    if (!commentsList) return;

    const allComments = JSON.parse(localStorage.getItem('videoComments') || '{}');
    const comments = allComments[videoId] || [];

    if (comments.length === 0) {
        commentsList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">Hozircha izohlar yo\'q. Birinchi bo\'ling!</p>';
        return;
    }

    commentsList.innerHTML = comments.map(comment => `
        <div class="comment-item">
            <div class="comment-avatar">${comment.user.charAt(0).toUpperCase()}</div>
            <div class="comment-content">
                <h4 style="color: var(--primary); margin-bottom: 5px;">${comment.user} <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: normal; margin-left: 10px;">${comment.date}</span></h4>
                <p style="color: white;">${comment.text}</p>
            </div>
        </div>
    `).join('');
};

window.addComment = function (videoId) {
    const input = document.getElementById('commentInput');
    if (!input || !input.value.trim()) return;

    const allComments = JSON.parse(localStorage.getItem('videoComments') || '{}');
    if (!allComments[videoId]) allComments[videoId] = [];

    const user = JSON.parse(localStorage.getItem('currentUser') || '{"email":"Mehmon"}');
    const userName = user.email.split('@')[0];

    const newComment = {
        user: userName,
        text: input.value.trim(),
        date: new Date().toLocaleDateString()
    };

    allComments[videoId].unshift(newComment);
    localStorage.setItem('videoComments', JSON.stringify(allComments));
    input.value = '';
    renderComments(videoId);
    showToast('Izoh qoldirildi!', 'success');
};

// --- SAVED VIDEOS LOGIC ---
window.toggleSaved = function (videoId) {
    let saved = JSON.parse(localStorage.getItem('savedVideos') || '[]');
    const idx = saved.indexOf(videoId);
    let isNowSaved = false;
    if (idx > -1) {
        saved.splice(idx, 1);
        showToast('Video saqlanganlardan olib tashlandi', 'info');
    } else {
        saved.push(videoId);
        showToast('Video saqlab qo\'yildi!', 'success');
        isNowSaved = true;
    }
    localStorage.setItem('savedVideos', JSON.stringify(saved));
    return isNowSaved;
};

document.addEventListener('DOMContentLoaded', () => {
    console.log('Code Uz Clone Loaded');

    // --- Dynamic Navigation & Auth Icons ---
    const sidebarMenu = document.querySelector('.sidebar-menu');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const isLoginPage = window.location.pathname.includes('login.html');
    const isSignupPage = window.location.pathname.includes('signup.html');

    if (isLoggedIn && !isLoginPage && !isSignupPage) {
        // --- Sidebar Links ---
        if (!document.querySelector('a[href="#"][style*="marginTop: auto"]')) {
            const logoutLink = document.createElement('a');
            logoutLink.href = '#';
            logoutLink.className = 'menu-item';
            logoutLink.innerHTML = '<i class="fas fa-sign-out-alt"></i><span>Chiqish</span>';
            logoutLink.style.marginTop = 'auto';
            logoutLink.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('currentUser');
                localStorage.removeItem('autoLogin');
                localStorage.removeItem('rememberedEmail');
                window.location.href = 'login.html';
            });
            sidebarMenu.appendChild(logoutLink);
        }

        // Ensure current static links are active
        const currentPath = window.location.pathname;
        const sidebarLinks = sidebarMenu.querySelectorAll('.menu-item');
        sidebarLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && currentPath.includes(href)) {
                link.classList.add('active');
            } else {
                // Only remove active if it's not the one we just matched
                // (prevents issues with index.html being partially matched)
            }
        });
    }

    // Check if profile link already exists in header (id="profileHeaderLink")
    const headerActions = document.querySelector('.header-actions');
    if (headerActions && !document.querySelector('.header-profile-btn') && !document.getElementById('profileHeaderLink')) {
        const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const initial = (user.name || user.email || 'U').charAt(0).toUpperCase();

        const profileBtn = document.createElement('a');
        profileBtn.href = 'profile.html';
        profileBtn.className = 'header-profile-btn';
        profileBtn.innerHTML = `<div class="profile-initial">${initial}</div>`;
        profileBtn.style.cssText = `
                width: 40px;
                height: 40px;
                background: linear-gradient(45deg, var(--primary), var(--secondary));
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                text-decoration: none;
                transition: var(--transition);
                border: 2px solid var(--glass-border);
            `;
        headerActions.prepend(profileBtn);
    }

    // --- SIDEBAR MOBILE LOGIC ---
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.menu-toggle');
    if (sidebarToggle && sidebar) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);

        sidebarToggle.onclick = () => {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        };
        overlay.onclick = () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        };
    }

    // --- REVEAL ANIMATION ON SCROLL ---
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', reveal);
    reveal(); // Initial check

    // --- TYPEWRITER EFFECT ---
    const heroText = document.querySelector('.hero-subtitle');
    if (heroText) {
        const fullText = "Dasturlash dunyosiga biz bilan birga qadam qo'ying. Noldan mukammallikkacha.";
        heroText.innerText = '';
        let i = 0;
        function type() {
            if (i < fullText.length) {
                heroText.innerHTML += fullText.charAt(i);
                i++;
                setTimeout(type, 40);
            }
        }
        setTimeout(type, 500); // Start after a short delay for better effect
    }

    updateDashboard();

    // --- SEARCH LOGIC ---
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.oninput = (e) => {
            const query = e.target.value.toLowerCase();
            const grid = document.querySelector('.grid[id]');
            if (!grid) return;

            // Get category from URL if we are on course.html
            const urlParams = new URLSearchParams(window.location.search);
            const urlCategory = urlParams.get('type');

            renderVideoGrid(grid.id, v => {
                const titleMatch = v.title.toLowerCase().includes(query);
                const descMatch = v.description.toLowerCase().includes(query);
                const match = titleMatch || descMatch;
                return urlCategory ? (match && v.category === urlCategory) : match;
            });
        };
    }

    // --- THEME TOGGLE EVENT ---
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        themeBtn.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
        themeBtn.onclick = toggleTheme;
    }
});
