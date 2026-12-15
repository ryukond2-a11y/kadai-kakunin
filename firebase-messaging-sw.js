importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAFUWr0LuCCzMWQplhDEBx2vs8PRDYHlxI",
  authDomain: "kadai-kakunin.firebaseapp.com",
  projectId: "kadai-kakunin",
  storageBucket: "kadai-kakunin.firebasestorage.app",
  messagingSenderId: "1022278077213",
  appId: "1:1022278077213:web:fc78cf3a7f8f784a64eff4"
});

const messaging = firebase.messaging();

// バックグラウンド（アプリを閉じている時）に通知を受信した時の処理
messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification?.title || '提出期限のお知らせ';
  const notificationOptions = {
    body: payload.notification?.body || '未提出の課題があります！確認してください。',
    icon: '/icon-192.png',
    badge: '/icon-192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
