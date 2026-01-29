// Minimal React components to render Video Grid without build tools.
// Uses window.videos array (from js/videos.js).
(function (window) {
    const e = React.createElement;

    // Check if video is watched
    function isWatched(id) {
        const watched = JSON.parse(localStorage.getItem('watchedVideos') || '[]');
        return watched.includes(id);
    }

    function tryThumbnail(yid) {
        return `https://img.youtube.com/vi/${yid}/maxresdefault.jpg`;
    }

    function VideoCard(props) {
        const v = props.video;
        const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270"><rect width="100%" height="100%" fill="%23222"/><text x="50%" y="50%" fill="%23bbb" font-size="20" text-anchor="middle" dy=".3em">Thumbnail mavjud emas</text></svg>';

        const onError = function (ev) {
            const el = ev.target;
            if (el.src.indexOf('/maxresdefault.jpg') !== -1) {
                el.src = el.src.replace('/maxresdefault.jpg', '/hqdefault.jpg');
                el.onerror = function () { this.onerror = null; this.src = placeholder; };
            } else {
                el.src = placeholder;
            }
        };

        return e('a', { href: `watch.html?id=${v.id}`, className: 'video-card', 'aria-label': v.title },
            e('div', { className: 'video-thumbnail', role: 'img', 'aria-label': `${v.title} thumbnail` },
                e('img', { loading: 'lazy', src: tryThumbnail(v.youtubeId), alt: `${v.title} video thumbnail`, title: v.title, onError }),
                e('span', { className: 'video-duration' }, v.duration),
                (isWatched(v.id) ? e('div', { className: 'watched-badge' }, "✅ Ko'rilgan") : null)
            ),
            e('div', { className: 'video-info' },
                e('h3', { className: 'video-title' }, v.title),
                e('div', { className: 'video-meta' },
                    e('span', null, v.date),
                    e('span', null, `${v.views} ko'rish`)
                )
            )
        );
    }

    function VideoGrid(props) {
        const cat = props.category || 'python';
        const list = (window.videos || []).filter(v => v.category === cat);
        console.log('VideoGrid - category:', cat, 'total videos:', window.videos ? window.videos.length : 0, 'filtered:', list.length);
        return e('div', { className: 'grid' },
            list.map(v => e(VideoCard, { key: v.id, video: v }))
        );
    }

    // expose
    window.VideoGrid = VideoGrid;
})(window);

// --- Video Player App ---
(function (window) {
    const e = React.createElement;
    const { useState, useEffect } = React;

    function getVideoIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    }

    function Comments({ videoId }) {
        const [comments, setComments] = useState(() => {
            try { return JSON.parse(localStorage.getItem('videoComments') || '{}')[videoId] || []; } catch (e) { return [] }
        });
        const [text, setText] = useState('');

        function add() {
            if (!text.trim()) return;
            const all = JSON.parse(localStorage.getItem('videoComments') || '{}');
            if (!all[videoId]) all[videoId] = [];
            const user = JSON.parse(localStorage.getItem('currentUser') || '{"email":"Mehmon"}');
            const name = (user.email || 'Mehmon').split('@')[0];
            const item = { user: name, text: text.trim(), date: new Date().toLocaleDateString() };
            all[videoId].unshift(item);
            localStorage.setItem('videoComments', JSON.stringify(all));
            setComments(all[videoId]);
            setText('');
        }

        return e('div', { className: 'comments-app' },
            e('div', { className: 'comment-input-group' },
                e('input', { type: 'text', placeholder: 'Fikringizni qoldiring...', value: text, onChange: (ev) => setText(ev.target.value) }),
                e('button', { className: 'comment-btn', onClick: add }, 'Yuborish')
            ),
            e('div', null, comments.length === 0 ? e('p', { style: { color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' } }, "Hozircha izohlar yo'q.") : comments.map((c, i) => e('div', { key: i, className: 'comment-item' },
                e('div', { className: 'comment-avatar' }, c.user.charAt(0).toUpperCase()),
                e('div', { className: 'comment-content' }, e('h4', { style: { color: 'var(--primary)', marginBottom: '5px' } }, c.user, e('span', { style: { fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'normal', marginLeft: '10px' } }, c.date)), e('p', { style: { color: 'white' } }, c.text))))
            )
        );
    }

    function Related({ category, excludeId }) {
        const list = (window.getRelatedVideos ? window.getRelatedVideos(category) : (window.videos || []).filter(v => v.category === category).slice(0, 3))
            .filter(v => v.id !== excludeId);
        return e('div', { className: 'grid' }, list.map(v => e(VideoCard, { key: v.id, video: v })));
    }

    function VideoPlayerApp() {
        const [video, setVideo] = useState(null);
        const [available, setAvailable] = useState(true);

        useEffect(() => {
            const id = getVideoIdFromUrl();
            if (!id) return;
            const v = window.getVideoById ? window.getVideoById(id) : (window.videos || []).find(x => x.id === id);
            setVideo(v || null);
            if (v) {
                // check thumbnail availability
                const img = new Image();
                img.onload = () => setAvailable(true);
                img.onerror = () => setAvailable(false);
                img.src = `https://img.youtube.com/vi/${v.youtubeId}/maxresdefault.jpg`;
            }
        }, []);

        if (!video) return e('div', { style: { color: 'white' } }, 'Video topilmadi');

        return e('div', { className: 'watch-app' },
            e('div', { className: 'video-container', style: { position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 12, overflow: 'hidden', background: '#000', marginBottom: 20 }, role: 'region', 'aria-label': 'Video player container' },
                available ? e('iframe', { src: `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`, frameBorder: 0, allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture', allowFullScreen: true, title: video.title, style: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' } }) : e('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#ddd' } }, e('div', { style: { fontSize: 48, marginBottom: 10 } }, '⚠️'), e('h2', null, 'Video mavjud emas'), e('p', { style: { color: 'var(--text-secondary)' } }, "Bu video YouTube tomonidan o'chirilgan yoki mintaqangizda mavjud emas."), e('a', { href: `https://www.youtube.com/watch?v=${video.youtubeId}`, target: '_blank', rel: 'noopener', style: { color: 'var(--primary)', textDecoration: 'underline' } }, 'YouTube-da ochish'))
            ),
            e('div', { className: 'video-detail', style: { background: 'var(--dark-surface)', padding: 25, borderRadius: 12, border: '1px solid var(--border)' } },
                e('div', { style: { display: 'flex', gap: 15, marginBottom: 20 } },
                    e('button', { className: 'mark-watched-btn', onClick: () => { if (window.toggleWatched) window.toggleWatched(video.id); } }, e('i', { className: 'fas fa-check' }), ' Ko\'rilgan deb belgilash'),
                    e('button', { className: 'mark-watched-btn', style: { background: 'rgba(255,255,255,0.05)' }, onClick: () => { if (window.toggleSaved) window.toggleSaved(video.id); } }, e('i', { className: 'far fa-bookmark' }), ' Saqlash')
                ),
                e('h1', { style: { color: 'white', fontSize: '1.5rem', margin: '15px 0' } }, video.title),
                e('div', { className: 'video-stats', style: { color: 'var(--text-secondary)', marginBottom: 15 } }, e('span', null, e('i', { className: 'fas fa-eye' }), ` ${video.views} ko'rish`), '   •   ', e('span', null, e('i', { className: 'fas fa-history' }), ` ${video.date}`)),
                e('div', { className: 'video-description', style: { color: 'var(--text-primary)', lineHeight: 1.6, paddingTop: 15, borderTop: '1px solid var(--border)', marginBottom: 20 } }, video.description),
                video.content ? e('div', { id: 'textContent', className: 'lesson-text', style: { marginTop: 20, padding: 20, background: 'rgba(255,255,255,0.02)', borderRadius: 10, borderLeft: '4px solid var(--primary)' } }, e('h3', { style: { marginBottom: 10, color: 'var(--primary)' } }, 'Nazariy Ma\'lumot'), e('p', null, video.content)) : null,
                video.code ? e('div', { id: 'codeSection', className: 'code-box', style: { marginTop: 20 } }, e('div', { style: { background: '#1a1a1a', padding: '10px 15px', borderRadius: '8px 8px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border)' } }, e('span', { style: { fontSize: '0.8rem', color: 'var(--text-secondary)' } }, e('i', { className: 'fas fa-code' }), ' MANBA KODI'), e('button', { onClick: () => { navigator.clipboard.writeText(video.code).then(() => { if (window.showToast) window.showToast('Kod nusxalandi!', 'success'); }); }, style: { background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.8rem' } }, e('i', { className: 'far fa-copy' }), ' Nusxa olish')), e('pre', { style: { margin: 0, padding: 20, background: '#000', color: '#00ff00', borderRadius: '0 0 8px 8px', overflowX: 'auto', fontFamily: "Consolas, monospace", border: '1px solid var(--border)', borderTop: 'none' } }, e('code', null, video.code))) : null
            ),
            e('section', { className: 'comments-section' }, e('h3', null, 'Izohlar'), e(Comments, { videoId: video.id })),
            e('h2', { className: 'section-title' }, 'Tafsiya etiladi'),
            e('div', { className: 'grid', id: 'relatedVideos' }, (window.getRelatedVideos ? window.getRelatedVideos(video.category) : (window.videos || []).filter(v => v.category === video.category)).filter(v => v.id !== video.id).map(rv => e(VideoCard, { key: rv.id, video: rv })))
        );
    }

    // Auto-mount if watch mount exists
    try {
        const mount = document.getElementById('reactWatchApp');
        if (mount && window.React && window.ReactDOM) {
            ReactDOM.createRoot(mount).render(e(VideoPlayerApp));
        }
    } catch (e) {
        console.warn('React watch mount failed', e);
    }

})(window);
