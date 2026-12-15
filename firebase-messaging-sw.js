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

// アプリが閉じている／バックグラウンド時の通知表示
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || '提出期限のお知らせ';
  const body = payload.notification?.body || payload.data?.body || '未提出の課題があります！確認してください。';
  const url = payload.data?.url || 'https://kadai-kakunin.onrender.com/';

  self.registration.showNotification(title, {
    body: body,
    data: { url: url },
    tag: payload.data?.tag || 'kadai-reminder'
  });
});

// 通知をタップした時の処理
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || 'https://kadai-kakunin.onrender.com/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.startsWith(targetUrl) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
