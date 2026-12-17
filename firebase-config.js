// Firebase の設定（hoken-dome）
window.firebaseConfig = {
  apiKey: "AIzaSyBK0yh78Beg1ras9h2A5VAtlICHFjuzMXw",
  authDomain: "hoken-dome.firebaseapp.com",
  projectId: "hoken-dome",
  storageBucket: "hoken-dome.firebasestorage.app",
  messagingSenderId: "325917143700",
  appId: "1:325917143700:web:860c7d71f29ba55fcf7a81"
};

/* Firestore セキュリティルール（Firestore Database →「ルール」タブに貼り付けて「公開」）
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /insurance/{code}/{col}/{doc} {
      allow read, write: if code.size() >= 4;
    }
  }
}
*/
