// Ask for username
let username = prompt("Enter your username:");
if(!username) username = "Anonymous";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDGidioUIvXOZQDlGvOZey2xPT-b4_jRyE",
  authDomain: "chat-app-19a47.firebaseapp.com",
  databaseURL: "https://chat-app-19a47-default-rtdb.firebaseio.com",
  projectId: "chat-app-19a47",
  storageBucket: "chat-app-19a47.firebasestorage.app",
  messagingSenderId: "472504521199",
  appId: "1:472504521199:web:06660d7c7f83fdc802661a",
  measurementId: "G-Z67CZR7Q0V"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const messagesRef = database.ref('messages');

// DOM Elements
const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

// Send message function
function sendMessage() {
  const msg = messageInput.value.trim();
  if(msg){
    messagesRef.push({ 
      username: username,
      text: msg,
      timestamp: Date.now() 
    });
    messageInput.value = '';
  }
}

// Send on button click
sendBtn.addEventListener('click', sendMessage);

// Send on Enter key
messageInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') sendMessage();
});

// Listen for new messages
messagesRef.on('child_added', (snapshot) => {
  const msgData = snapshot.val();
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message');

  // Add class for sender
  if(msgData.username === username) {
    msgDiv.classList.add('you');
  } else {
    msgDiv.classList.add('other');
  }

  // Format timestamp
  const date = new Date(msgData.timestamp);
  const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Replace emoji shortcuts with actual emojis (optional)
  let textWithEmojis = msgData.text
    .replace(/:smile:/g, '😄')
    .replace(/:laugh:/g, '😂')
    .replace(/:heart:/g, '❤️')
    .replace(/:thumbsup:/g, '👍')
    .replace(/:cry:/g, '😢');

  // Wrap message content inside `.message-content`
  msgDiv.innerHTML = `
    <div class="message-content">
      <span class="username">${msgData.username}</span>
      <span class="text">${textWithEmojis}</span>
      <span class="timestamp">${time}</span>
    </div>
  `;
  
  messagesDiv.appendChild(msgDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
