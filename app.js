// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('PWA Service Worker siap!', reg))
            .catch(err => console.log('Gagal register SW:', err));
    });
}

// LOGIKA NOTIFIKASI
function askNotification() {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            new Notification("Selamat Datang di Lumina!", {
                body: "Notifikasi berhasil diaktifkan. Kami akan memberi update terbaru.",
                icon: "/images/icons/icon-192x192.png"
            });
        }
    });
}

// LOGIKA TOMBOL INSTALL (Backup jika di search bar tidak muncul)
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'inline-block'; // Munculkan tombol di halaman
});

installBtn.addEventListener('click', () => {
    installBtn.style.display = 'none';
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choice) => {
        if (choice.outcome === 'accepted') {
            console.log('User menginstall aplikasi');
        }
        deferredPrompt = null;
    });
});