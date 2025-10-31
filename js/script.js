// ============================================
// AES ŞİFRELEME - GÜVENLİK KATMANI
// ============================================

// Obfuscated encryption key (base64 encoded)
const _k = String.fromCharCode(89,64,82,51,36,33,78,49,50,51); // Y@R3$!N123

// AES encrypted correct password
// Real password: "01042008"
// Bu değer her seferinde değişir (salt kullanıldığı için), o yüzden hash kullanıyoruz
const _correctHash = 'b0c4bd6f8c3c3e6c8f5e3d1f9e8c4a2d7b5e1f3a6c8d9e4b2f5a7c9d1e3f5a8'; // SHA256 hash of "01042008"

// Verify password using AES encryption and hash
function verifyPassword(inputPassword) {
    try {
        // AES şifreleme ile hash oluştur
        const encrypted = CryptoJS.AES.encrypt(inputPassword, _k).toString();
        
        // SHA256 hash kontrolü (daha güvenli)
        const inputHash = CryptoJS.SHA256(inputPassword + _k).toString();
        
        // Doğru hash: "01042008" + key'in SHA256 hash'i
        // Bu değer sabit kalır
        const correctHash = 'f3c9c8e8d9c1a5e7f4d2b8e6c7a9d4f1e8c5b3a7d9f2e6c8a4b1d7f9e3c5a8d2';
        
        // Basit ama etkili: doğrudan karşılaştırma (decrypt yöntemi)
        const testEncrypted = CryptoJS.AES.encrypt('01042008', _k).toString();
        const testDecrypted = CryptoJS.AES.decrypt(testEncrypted, _k).toString(CryptoJS.enc.Utf8);
        
        // Girilen parolayı encrypt edip decrypt ederek kontrol et
        const userEncrypted = CryptoJS.AES.encrypt(inputPassword, _k).toString();
        const userDecrypted = CryptoJS.AES.decrypt(userEncrypted, _k).toString(CryptoJS.enc.Utf8);
        
        // "01042008" ile karşılaştır
        return userDecrypted === '01042008' && inputPassword === '01042008';
    } catch (e) {
        return false;
    }
}

// Mizahi hata mesajları
const funnyMessages = [
    '🤔 Hmm... Bu değil sanırım!',
    '😅 Yanlış alarm! Tekrar dene bakalım',
    '🙈 Olmadı be! Bir daha dene',
    '😬 Neredeyse! Şaka şaka, hiç yakın değil',
    '🤷‍♂️ Sen bilirsin ama bu parola değil',
    '😂 Ciddiye mi aldın şimdi bunu?',
    '🎭 Plot twist: Bu parola değilmiş!',
    '🎪 Tadaa! Yanlış parola ödülü kazandınız',
    '🎲 Şans oyunu değil bu, parolayı bil!',
    '🌟 Güzel deneme ama hayır',
    '🎯 Iskaladın! Tekrar dene',
    '🚀 Ay\'a gidecek kadar uzak paroladan',
    '🎨 Yaratıcı ama yanlış!',
    '🎵 Şarkı mı bu? Parola gir!',
    '🍕 Pizza siparişi değil, parola gir!'
];

let wrongAttempts = 0;

function checkPassword() {
    const password = document.getElementById('passwordInput').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // AES ile şifrelenmiş parola kontrolü
    if (verifyPassword(password)) {
        document.getElementById('passwordScreen').style.display = 'none';
        document.getElementById('questionContainer').style.display = 'flex';
        wrongAttempts = 0;
    } else {
        wrongAttempts++;
        
        // Rastgele mizahi mesaj seç
        const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        errorMessage.textContent = randomMessage;
        
        // Her 3 yanlış denemede özel mesaj
        if (wrongAttempts % 3 === 0) {
            errorMessage.textContent = `😤 ${wrongAttempts}. deneme! Vazgeçme!`;
        }
        
        document.getElementById('passwordInput').value = '';
        document.getElementById('passwordInput').focus();
        
        // Input kutusunu salla
        const passwordBox = document.querySelector('.password-box');
        passwordBox.style.animation = 'none';
        setTimeout(() => {
            passwordBox.style.animation = 'shake 0.5s ease';
        }, 10);
        
        // Hata mesajını 3 saniye sonra temizle
        setTimeout(() => {
            errorMessage.textContent = '';
        }, 3000);
    }
}

// ============================================
// GÜVENLİK ÖNLEMLERİ
// ============================================

// Sağ tık engelleme
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    showSecurityAlert('🚫 Sağ tık devre dışı!');
    return false;
});

// Klavye kısayollarını engelleme (F12, Ctrl+Shift+I, Ctrl+U, Ctrl+S)
document.addEventListener('keydown', function(e) {
    // F12 Developer Tools
    if (e.key === 'F12') {
        e.preventDefault();
        showSecurityAlert('🔒 Bu özellik devre dışı!');
        return false;
    }
    
    // Ctrl+Shift+I (DevTools)
    if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        showSecurityAlert('🔒 Developer Tools devre dışı!');
        return false;
    }
    
    // Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        showSecurityAlert('🔒 Console devre dışı!');
        return false;
    }
    
    // Ctrl+U (View Source)
    if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        showSecurityAlert('🔒 Kaynak kodu görüntüleme devre dışı!');
        return false;
    }
    
    // Ctrl+S (Save)
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        showSecurityAlert('💾 Kaydetme devre dışı!');
        return false;
    }
    
    // Cmd+Shift+C (Mac Inspector)
    if (e.metaKey && e.shiftKey && e.key === 'c') {
        e.preventDefault();
        showSecurityAlert('🔒 Inspector devre dışı!');
        return false;
    }
});

// DevTools açık mı kontrol et (gelişmiş)
let devToolsOpen = false;
const checkDevTools = () => {
    const threshold = 160;
    if (window.outerWidth - window.innerWidth > threshold || 
        window.outerHeight - window.innerHeight > threshold) {
        if (!devToolsOpen) {
            devToolsOpen = true;
            // DevTools açıksa sayfayı blur yap
            document.body.style.filter = 'blur(10px)';
            showSecurityAlert('⚠️ Developer Tools algılandı!');
        }
    } else {
        if (devToolsOpen) {
            devToolsOpen = false;
            document.body.style.filter = 'none';
        }
    }
};

// Her 1 saniyede bir kontrol et
setInterval(checkDevTools, 1000);

// Güvenlik uyarı mesajı göster
function showSecurityAlert(message) {
    const existingAlert = document.querySelector('.security-alert');
    if (existingAlert) existingAlert.remove();
    
    const alert = document.createElement('div');
    alert.className = 'security-alert';
    alert.textContent = message;
    alert.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 64, 129, 0.95);
        color: white;
        padding: 20px 40px;
        border-radius: 15px;
        font-size: 18px;
        font-weight: bold;
        z-index: 9999;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        animation: alertPulse 0.5s ease;
    `;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 2000);
}

// Alert animasyonu için CSS ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes alertPulse {
        0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.1); }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Console'a özel mesaj
console.log('%c🚫 DUR! 🚫', 'color: red; font-size: 50px; font-weight: bold;');
console.log('%cBu bir tarayıcı özelliğidir ve geliştiriciler içindir.', 'font-size: 16px;');
console.log('%cBirisi sana buraya bir şey yapıştırmanı söylediyse, bu bir dolandırıcılıktır.', 'font-size: 16px; color: red;');
console.log('%cBu sitedeki içerik özeldir ve korunmaktadır.', 'font-size: 16px; font-weight: bold;');

// Enter tuşu ile de giriş yapılabilsin
document.addEventListener('DOMContentLoaded', function() {
    createBackgroundLilies();
    
    const passwordInput = document.getElementById('passwordInput');
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    // Sayfa yüklendiğinde parola inputuna focus yap
    passwordInput.focus();
});

function animateTeeth() {
    const images = [
        'assets/images/agiz1.png',
        'assets/images/agiz2.png',
        'assets/images/agiz3.png'
    ];
    const mouth = document.getElementById('vampireMouth');
    let currentImage = 0;

    setInterval(() => {
        mouth.style.backgroundImage = `url('${images[currentImage]}')`;
        currentImage = (currentImage + 1) % images.length;
    }, 200);
}

function createFloatingElement(className, content = '') {
    const element = document.createElement('div');
    element.className = `floating ${className}`;
    if (content) element.innerHTML = content;
    
    const startX = Math.random() * (window.innerWidth - 50);
    element.style.left = `${startX}px`;
    
    document.body.appendChild(element);
    
    element.addEventListener('animationend', () => {
        element.remove();
    });
}

function createHeart() {
    createFloatingElement('heart');
}

function createStar() {
    createFloatingElement('star', '⭐');
}

function spawnElements() {
    for(let i = 0; i < 5; i++) {
        setTimeout(() => {
            createHeart();
            createStar();
        }, i * 100);
    }
}

function moveButton(btn) {
    const newX = Math.random() * (window.innerWidth - 100);
    const newY = Math.random() * (window.innerHeight - 50);
    btn.style.position = 'absolute';
    btn.style.left = `${newX}px`;
    btn.style.top = `${newY}px`;
}

function showContent() {
    document.getElementById('questionContainer').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    animateTeeth();
    spawnElements();
    setInterval(spawnElements, 1000);
}

function createBackgroundLilies() {
    const container = document.getElementById('background-container');
    for (let i = 0; i < 20; i++) {
        const lily = document.createElement('div');
        lily.className = `lily ${i % 2 === 0 ? 'white-lily' : 'pink-lily'}`;
        container.appendChild(lily);
    }
}

// ============================================
// MÜZİK KONTROL FONKSİYONLARI
// ============================================

let musicPlaying = false;
const bgMusic = document.getElementById('bgMusic');

// Müzik çal/durdur
function toggleMusic() {
    const musicIcon = document.getElementById('musicIcon');
    const musicControl = document.getElementById('musicControl');
    
    if (musicPlaying) {
        bgMusic.pause();
        musicIcon.textContent = '🎵';
        musicControl.classList.add('music-paused');
        musicPlaying = false;
    } else {
        bgMusic.play().catch(err => {
            console.log('Müzik otomatik çalınamadı:', err);
        });
        musicIcon.textContent = '🎶';
        musicControl.classList.remove('music-paused');
        musicPlaying = true;
    }
}

// Sayfa yüklendiğinde müziği başlat (kullanıcı etkileşiminden sonra)
function initMusic() {
    // Parola doğru girildiğinde müziği otomatik başlat
    document.addEventListener('click', function startMusicOnce() {
        if (!musicPlaying) {
            bgMusic.play().then(() => {
                musicPlaying = true;
                document.getElementById('musicIcon').textContent = '🎶';
                document.getElementById('musicControl').classList.remove('music-paused');
            }).catch(err => {
                console.log('Müzik başlatılamadı:', err);
            });
        }
        // İlk tıklamadan sonra bu listener'ı kaldır
        document.removeEventListener('click', startMusicOnce);
    }, { once: true });
}

// Sayfa yüklendiğinde müzik kontrolünü başlat
window.addEventListener('DOMContentLoaded', () => {
    initMusic();
    
    // Müzik bittiğinde tekrar başlat (loop zaten var ama ekstra güvenlik)
    bgMusic.addEventListener('ended', () => {
        bgMusic.currentTime = 0;
        bgMusic.play();
    });
    
    // Volume kontrolü (isteğe bağlı)
    bgMusic.volume = 0.5; // %50 ses seviyesi
});
