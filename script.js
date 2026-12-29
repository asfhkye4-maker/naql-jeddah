document.body.insertAdjacentHTML('beforeend', `
  <button id="chatBtn" class="btn">💬 اسألنا</button>
  <div id="chatBox" hidden>
    <div id="messages"><p>أهلا، أقدر أساعدك إزاي؟</p></div>
    <input id="userInput" placeholder="اكتب سؤالك">
    <button id="sendBtn" class="btn">إرسال</button>
  </div>
  <style>
    #chatBtn { position: fixed; bottom: 20px; left: 20px; border: 0; }
    #chatBox { position: fixed; bottom: 80px; left: 20px; width: 290px; background: white; border: 2px solid #C2570C; border-radius: 12px; padding: 10px; }
    #messages { height: 250px; overflow-y: auto; }
    #userInput { width: 100%; padding: 8px; margin-bottom: 8px; }
  </style>
`);

const chatBox = document.getElementById('chatBox');
const messages = document.getElementById('messages');
const userInput = document.getElementById('userInput');

function addMessage(text) {
  const p = document.createElement('p');
  p.textContent = text;
  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}

document.getElementById('chatBtn').onclick = () => {
  chatBox.hidden = !chatBox.hidden;
};

document.getElementById('sendBtn').onclick = async () => {
  const question = userInput.value.trim();
  if (!question) return;
  addMessage('إنت: ' + question);
  userInput.value = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    });
    const data = await res.json();
    addMessage('المساعد: ' + data.answer);
  } catch {
    addMessage('المساعد: حصلت مشكلة، جرب تاني.');
  }
};