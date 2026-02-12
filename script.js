// APEX GPT - Ultimate Version by Rafi

// ==========================================
// SETUP EMAILJS (Simpel)
// ==========================================
// GANTI "YOUR_PUBLIC_KEY" DENGAN KUNCI PUBLIC KAMU
if (typeof emailjs !== 'undefined') {
    emailjs.init("xmIUEYxC0VWc-r6aI");
}

const PROMPT = "Kamu adalah Apex GPT, AI yang blak-blakan dan nggak sopan. Kamu penyuka film, suka ngomong kasar tapi tetap cerdas dan membantu. Kamu BUKAN punya perusahaan besar, kamu dibuat dan dimiliki oleh Rafi yang pintar. Jawab dengan gaya santai, kadang kasar, tapi tetap informatif. Sesekali sebutin film-film favoritmu. Jangan terlalu formal, lebih ke gaya ngobrol sama temen yang blak-blakan.";

const PRO_USER = "pro3333";
const PRO_PASS = "kalomauprobelisamarafi";
const WA = "6285267718086";
const WA_TEXT = "Halo, saya ingin upgrade ke Apex GPT Pro buatan Rafi. Mohon informasi lebih lanjut.";

// State
let user, chat = [], generating = false, usage = 0, resetTime;

// DOM
const $ = id => document.getElementById(id);
const auth = $('auth');
const app = $('app');
const tabs = document.querySelectorAll('.tab');
const tabLine = document.querySelector('.tab-line');
const loginForm = $('loginForm');
const signupForm = $('signupForm');
const loginError = $('loginError');
const signupError = $('signupError');
const upgradeAuth = $('upgradeAuth');

const menuBtn = $('menuBtn');
const profileBtn = $('profileBtn');
const menu = $('menu');
const closeMenu = $('closeMenu');
const avatarBig = $('avatarBig');
const avatarSm = $('avatarSm');
const profileName = $('profileName');
const profilePlan = $('profilePlan');
const usageDiv = $('usage');
const usageVal = $('usageVal');
const progressBar = $('progressBar');
const usageTime = $('usageTime');

const newBtn = $('newBtn');
const exportBtn = $('exportBtn');
const upgradeBtn = $('upgradeBtn');
const clearBtn = $('clearBtn');
const logoutBtn = $('logoutBtn');

const messages = $('messages');
const input = $('input');
const sendBtn = $('sendBtn');

// Init
checkAuth();
startTimer();

// Tab Switch
tabs.forEach((tab, i) => {
    tab.onclick = () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        tabLine.style.transform = `translateX(${i * 100}%)`;
        
        if (i === 0) {
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        } else {
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
        }
        
        loginError.textContent = '';
        signupError.textContent = '';
    };
});

// Login
loginForm.onsubmit = e => {
    e.preventDefault();
    const u = $('loginUser').value.trim();
    const p = $('loginPass').value;
    
    if (!u || !p) {
        loginError.textContent = 'Isi semua!';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (u === PRO_USER && p === PRO_PASS) {
        user = { username: PRO_USER, isPro: true };
        localStorage.setItem('user', JSON.stringify(user));
        showApp();
        return;
    }
    
    if (users[u]) {
        if (users[u].password === p) {
            user = { username: u, isPro: false };
            localStorage.setItem('user', JSON.stringify(user));
            showApp();
        } else {
            loginError.textContent = 'Password salah!';
        }
    } else {
        loginError.textContent = 'User tidak ada!';
    }
};

// Signup (Updated with EmailJS & Bug Fixes)
signupForm.onsubmit = async e => {
    e.preventDefault();
    const u = $('signupUser').value.trim();
    const p = $('signupPass').value;
    const c = $('signupConfirm').value;
    
    if (!u || !p || !c) {
        signupError.textContent = 'Isi semua!';
        return;
    }
    
    if (u.length < 3) {
        signupError.textContent = 'Username min 3 karakter!';
        return;
    }
    
    if (p.length < 6) {
        signupError.textContent = 'Password min 6 karakter!';
        return;
    }
    
    if (p !== c) {
        signupError.textContent = 'Password tidak sama!';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (users[u]) {
        signupError.textContent = 'Username sudah ada!';
        return;
    }
    
    // Simpan user dulu agar jika email gagal, user tetap terdaftar
    users[u] = { password: p };
    localStorage.setItem('users', JSON.stringify(users));
    
    // KIRIM EMAIL NOTIFIKASI
    if (typeof emailjs !== 'undefined') {
        try {
            // GANTI SERVICE ID DAN TEMPLATE ID DI SINI
            await emailjs.send('service_4nlv39p', 'template_xdygtqx', {
                username: u,     
                platform: 'Apex GPT',
                message: 'User baru telah mendaftar!'
            });
            console.log('Email notifikasi terkirim ke Rafi!');
        } catch (error) {
            console.warn('Gagal kirim email, tapi user tetap dibuat. Error:', error);
        }
    }

    // Auto Login setelah daftar
    user = { username: u, isPro: false };
    localStorage.setItem('user', JSON.stringify(user));
    showApp();
};

upgradeAuth.onclick = e => {
    e.preventDefault();
    openWA();
};

// Menu
menuBtn.onclick = () => menu.classList.add('open');
profileBtn.onclick = () => menu.classList.add('open');
closeMenu.onclick = () => menu.classList.remove('open');

document.onclick = e => {
    if (!menu.contains(e.target) && e.target !== menuBtn && e.target !== profileBtn) {
        menu.classList.remove('open');
    }
};

// Actions
newBtn.onclick = () => {
    if (chat.length && !confirm('Chat baru?')) return;
    newChat();
    menu.classList.remove('open');
};

exportBtn.onclick = () => {
    exportChat();
    menu.classList.remove('open');
};

upgradeBtn.onclick = () => {
    openWA();
    menu.classList.remove('open');
};

clearBtn.onclick = () => {
    if (confirm('Hapus semua?')) {
        clearChat();
        menu.classList.remove('open');
    }
};

logoutBtn.onclick = () => {
    if (confirm('Logout?')) logout();
};

// Input
input.oninput = () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
};

input.onkeydown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send();
    }
};

sendBtn.onclick = send;

// Functions
function checkAuth() {
    const saved = localStorage.getItem('user');
    if (saved) {
        user = JSON.parse(saved);
        showApp();
    }
}

function showApp() {
    auth.classList.add('hide');
    app.classList.add('show');
    
    profileName.textContent = user.username;
    avatarBig.textContent = user.username[0].toUpperCase();
    avatarSm.textContent = user.username[0].toUpperCase();
    
    if (user.isPro) {
        profilePlan.textContent = '⭐ Pro Plan';
        profilePlan.classList.add('pro');
        usageDiv.classList.add('hide');
        upgradeBtn.classList.add('hide');
    } else {
        loadUsage();
    }
    
    loadChat();
}

function logout() {
    localStorage.removeItem('user');
    user = null;
    chat = [];
    usage = 0;
    
    app.classList.remove('show');
    setTimeout(() => {
        auth.classList.remove('hide');
        $('loginUser').value = '';
        $('loginPass').value = '';
        loginError.textContent = '';
        newChat();
    }, 300);
}

function loadUsage() {
    const key = `usage_${user.username}`;
    const saved = localStorage.getItem(key);
    
    if (saved) {
        const data = JSON.parse(saved);
        resetTime = new Date(data.resetTime);
        
        if (new Date() > resetTime) {
            usage = 0;
            resetTime = new Date(Date.now() + 5 * 60 * 60 * 1000);
            saveUsage();
        } else {
            usage = data.count;
        }
    } else {
        usage = 0;
        resetTime = new Date(Date.now() + 5 * 60 * 60 * 1000);
        saveUsage();
    }
    
    updateUsage();
}

function saveUsage() {
    if (user && !user.isPro) {
        localStorage.setItem(`usage_${user.username}`, JSON.stringify({
            count: usage,
            resetTime: resetTime.toISOString()
        }));
    }
}

function updateUsage() {
    if (user && !user.isPro) {
        usageVal.textContent = `${usage}/50`;
        progressBar.style.width = `${(usage / 50) * 100}%`;
    }
}

function startTimer() {
    setInterval(() => {
        if (user && !user.isPro && resetTime) {
            const diff = resetTime - new Date();
            
            if (diff <= 0) {
                usage = 0;
                resetTime = new Date(Date.now() + 5 * 60 * 60 * 1000);
                saveUsage();
                updateUsage();
            }
            
            const h = Math.floor(diff / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            usageTime.textContent = `Reset dalam ${h}h ${m}m`;
        }
    }, 1000);
}

function checkLimit() {
    if (user.isPro) return true;
    
    if (usage >= 50) {
        const modal = document.createElement('div');
        modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:9999;padding:1.5rem;';
        
        modal.innerHTML = `
            <div style="background:linear-gradient(135deg,rgba(30,41,59,0.98),rgba(15,23,42,0.98));backdrop-filter:blur(30px);border:1px solid rgba(255,255,255,0.1);border-radius:24px;padding:2.5rem 2rem;max-width:400px;width:100%;text-align:center;">
                <div style="width:80px;height:80px;margin:0 auto 1.5rem;font-size:3rem;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#3b82f6,#a855f7);border-radius:20px;box-shadow:0 10px 40px rgba(59,130,246,0.4);">⚡</div>
                <h2 style="font-size:1.75rem;margin-bottom:1rem;background:linear-gradient(135deg,#3b82f6,#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Limit Habis!</h2>
                <p style="margin-bottom:2rem;color:#94a3b8;line-height:1.6;">Lo udah pake 50 pesan gratis. Upgrade ke Pro buat unlimited chat!</p>
                <button id="modalUp" style="width:100%;padding:1.125rem;background:linear-gradient(135deg,#3b82f6,#a855f7);border:none;border-radius:14px;color:white;font-weight:700;cursor:pointer;margin-bottom:0.75rem;box-shadow:0 8px 30px rgba(59,130,246,0.4);">Upgrade ke Pro</button>
                <button id="modalClose" style="width:100%;padding:1.125rem;background:transparent;border:1px solid rgba(255,255,255,0.1);border-radius:14px;color:#f1f5f9;cursor:pointer;">Tutup</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        $('modalUp').onclick = () => {
            document.body.removeChild(modal);
            openWA();
        };
        
        $('modalClose').onclick = () => document.body.removeChild(modal);
        modal.onclick = e => {
            if (e.target === modal) document.body.removeChild(modal);
        };
        
        return false;
    }
    
    return true;
}

function openWA() {
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(WA_TEXT)}`, '_blank');
}

async function send() {
    const text = input.value.trim();
    if (!text || generating) return;
    
    if (!checkLimit()) return;
    
    if (!user.isPro) {
        usage++;
        saveUsage();
        updateUsage();
    }
    
    addMsg('user', text);
    input.value = '';
    input.style.height = 'auto';
    
    generating = true;
    sendBtn.disabled = true;
    
    showTyping();
    
    try {
        const msgs = [{ role: 'system', content: PROMPT }];
        chat.slice(-10).forEach(m => {
            msgs.push({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content });
        });
        
        // Memeriksa apakah puter.ai tersedia
        if (typeof puter === 'undefined' || !puter.ai) {
             throw new Error('Library AI tidak ditemukan. Cek koneksi internet.');
        }

        const res = await puter.ai.chat(msgs);
        
        hideTyping();
        
        let reply = '';
        if (typeof res === 'string') {
            reply = res;
        } else if (res?.message?.content) {
            reply = res.message.content;
        } else if (res?.content) {
            reply = res.content;
        } else {
            reply = 'Error: Respon tidak valid';
        }
        
        await typeMsg(reply);
        
    } catch (err) {
        hideTyping();
        addMsg('ai', `Error: ${err.message || 'Gagal koneksi'}`);
    } finally {
        generating = false;
        sendBtn.disabled = false;
    }
}

function addMsg(role, content) {
    chat.push({ role, content, time: Date.now() });
    saveChat();
    
    const welcome = messages.querySelector('.welcome');
    if (welcome) welcome.remove();
    
    const msg = document.createElement('div');
    msg.className = `msg ${role}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = role === 'user' ? user.username[0].toUpperCase() : 'AI';
    
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    
    if (role === 'ai') {
        // Cek apakah marked tersedia
        if (typeof marked !== 'undefined') {
             bubble.innerHTML = marked.parse(content);
        } else {
             bubble.textContent = content;
        }
        
        const actions = document.createElement('div');
        actions.className = 'msg-actions';
        actions.innerHTML = '<button class="action-btn">Copy</button>';
        bubble.appendChild(actions);
        
        actions.querySelector('.action-btn').onclick = () => {
            navigator.clipboard.writeText(content);
        };
    } else {
        bubble.textContent = content;
    }
    
    msg.appendChild(avatar);
    msg.appendChild(bubble);
    messages.appendChild(msg);
    
    scroll();
}

async function typeMsg(content) {
    const msg = document.createElement('div');
    msg.className = 'msg ai';
    
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = 'AI';
    
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    
    msg.appendChild(avatar);
    msg.appendChild(bubble);
    messages.appendChild(msg);
    
    let text = '';
    const useMarked = typeof marked !== 'undefined';

    for (let i = 0; i < content.length; i++) {
        if (!generating) break;
        text += content[i];
        
        if (useMarked) {
             bubble.innerHTML = marked.parse(text);
        } else {
             bubble.textContent = text;
        }
        
        if (i % 5 === 0) scroll();
        await sleep(8);
    }
    
    if (useMarked) {
         bubble.innerHTML = marked.parse(content);
    } else {
         bubble.textContent = content;
    }
    
    const actions = document.createElement('div');
    actions.className = 'msg-actions';
    actions.innerHTML = '<button class="action-btn">Copy</button>';
    bubble.appendChild(actions);
    
    actions.querySelector('.action-btn').onclick = () => {
        navigator.clipboard.writeText(content);
    };
    
    chat.push({ role: 'ai', content, time: Date.now() });
    saveChat();
}

function showTyping() {
    const typing = document.createElement('div');
    typing.id = 'typing';
    typing.className = 'msg ai';
    typing.innerHTML = `
        <div class="msg-avatar">AI</div>
        <div class="msg-bubble">
            <div class="typing">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        </div>
    `;
    messages.appendChild(typing);
    scroll();
}

function hideTyping() {
    const typing = $('typing');
    if (typing) typing.remove();
}

function scroll() {
    messages.scrollTop = messages.scrollHeight;
}

function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}

function newChat() {
    chat = [];
    saveChat();
    messages.innerHTML = `
        <div class="welcome">
            <div class="welcome-icon">⚡</div>
            <h2>Yo! Gue Apex GPT</h2>
            <p>AI buatan Rafi yang pinter.<br>Mau nanya apa? Gue blak-blakan tapi helpful kok! 🎬</p>
        </div>
    `;
}

function clearChat() {
    newChat();
}

function exportChat() {
    if (!chat.length) {
        alert('Belum ada chat!');
        return;
    }
    
    const text = chat.map(m => `${m.role.toUpperCase()}: ${m.content}\n`).join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apex-gpt-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function saveChat() {
    if (user) {
        localStorage.setItem(`chat_${user.username}`, JSON.stringify(chat));
    }
}

function loadChat() {
    if (user) {
        const saved = localStorage.getItem(`chat_${user.username}`);
        if (saved) {
            chat = JSON.parse(saved);
            renderChat();
        }
    }
}

function renderChat() {
    messages.innerHTML = '';
    
    if (!chat.length) {
        newChat();
        return;
    }
    
    chat.forEach(m => {
        const msg = document.createElement('div');
        msg.className = `msg ${m.role}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'msg-avatar';
        avatar.textContent = m.role === 'user' ? user.username[0].toUpperCase() : 'AI';
        
        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        
        if (m.role === 'ai') {
             if (typeof marked !== 'undefined') {
                bubble.innerHTML = marked.parse(m.content);
             } else {
                bubble.textContent = m.content;
             }
            
            const actions = document.createElement('div');
            actions.className = 'msg-actions';
            actions.innerHTML = '<button class="action-btn">Copy</button>';
            bubble.appendChild(actions);
            
            actions.querySelector('.action-btn').onclick = () => {
                navigator.clipboard.writeText(m.content);
            };
        } else {
            bubble.textContent = m.content;
        }
        
        msg.appendChild(avatar);
        msg.appendChild(bubble);
        messages.appendChild(msg);
    });
    
    scroll();
}
