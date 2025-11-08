const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// Function to display messages
function addMessage(sender, text) {
  const message = document.createElement('div');
  message.classList.add('message', sender);
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Handle form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  addMessage('user', userMessage);
  input.value = '';

  addMessage('bot', 'Typing...');

  try {
    const res = await fetch('https://chatbot-s.onrender.com/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await res.json();
    document.querySelector('.bot:last-child').textContent = data.reply;
  } catch (err) {
    document.querySelector('.bot:last-child').textContent =
      '⚠ Error connecting to server.';
    console.error('Frontend error:', err);
  }
});
