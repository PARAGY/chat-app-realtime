const socket = io();

const form = document.getElementById('form');
const input = document.getElementById('input');
const chat = document.getElementById('chat');
const emojiBtn = document.getElementById('emoji-btn');

// Emoji Picker setup
const picker = new EmojiButton();
emojiBtn.addEventListener('click', () => picker.togglePicker(emojiBtn));
picker.on('emoji', emoji => {
  input.value += emoji;
});

// Send message with timestamp
form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (input.value.trim()) {
    const msg = {
      text: input.value.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    socket.emit('chat message', msg);
    input.value = '';
  }
});

// Receive and display message
socket.on('chat message', function(msg) {
  const item = document.createElement('li');
  item.innerHTML = `<span>${escapeHtml(msg.text)}</span>
    <span style="float:right; font-size:0.8em; color:gray;">${msg.time}</span>`;
  chat.appendChild(item);
  chat.scrollTop = chat.scrollHeight;
});

// Escape HTML (prevent XSS)
function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}
