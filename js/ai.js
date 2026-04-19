/* =====================================================
   ai.js — AI travel guide chat inside the modal
   Uses keyword matching against AI_ANSWERS in data.js
====================================================== */

// =================== INIT CHAT (called when AI modal opens) ===================
function initAIChat() {
  const chat = document.getElementById('ai-chat');
  if (!chat || chat.children.length > 0) return; // already has messages

  appendAIMsg('bot',
    'NAMASHKAR! I am your Gamefield AI Guide for West Bengal! ' +
    'Ask me anything about Kolkata, transport, food, places, or scam prices!'
  );
}

// =================== SEND MESSAGE ===================
function sendAI() {
  const inp = document.getElementById('ai-inp');
  if (!inp || !inp.value.trim()) return;

  const msg = inp.value.trim();
  inp.value = '';
  appendAIMsg('user', msg);

  // Show typing indicator
  const typing = document.createElement('div');
  typing.className = 'ai-msg bot';
  typing.innerHTML = '<div class="sender">🤖 AI GUIDE</div><span class="ai-typing-dot">▍</span>';
  document.getElementById('ai-chat').appendChild(typing);
  document.getElementById('ai-chat').scrollTop = 9999;

  // Simulate thinking delay, then reply
  setTimeout(() => {
    typing.innerHTML = `<div class="sender">🤖 AI GUIDE</div>${getAIReply(msg)}`;
    document.getElementById('ai-chat').scrollTop = 9999;
    addXP(5);
  }, 900);
}

// =================== KEYWORD MATCHING ===================
function getAIReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes('puchka') || msg.includes('street food'))
    return AI_ANSWERS.puchka;

  if (msg.includes('metro') || msg.includes('subway'))
    return AI_ANSWERS.metro;

  if (msg.includes('transport') || msg.includes('bus') || msg.includes('tram') || msg.includes('auto'))
    return AI_ANSWERS.transport;

  if (msg.includes('food') || msg.includes('eat') || msg.includes('mishti') ||
      msg.includes('biryani') || msg.includes('rasgolla') || msg.includes('kathi'))
    return AI_ANSWERS.food;

  if (msg.includes('victoria') || msg.includes('memorial'))
    return AI_ANSWERS.victoria;

  if (msg.includes('darjeeling') || msg.includes('toy train') || msg.includes('tea'))
    return AI_ANSWERS.darjeeling;

  if (msg.includes('sundarbans') || msg.includes('tiger') || msg.includes('mangrove'))
    return AI_ANSWERS.sundarbans;

  if (msg.includes('scam') || msg.includes('price') || msg.includes('cheat') || msg.includes('overcharge'))
    return AI_ANSWERS.scam;

  if (msg.includes('hotel') || msg.includes('stay') || msg.includes('sleep') || msg.includes('hostel'))
    return AI_ANSWERS.hotel;

  if (msg.includes('howrah') || msg.includes('bridge'))
    return AI_ANSWERS.howrah;

  return AI_ANSWERS.default;
}

// =================== APPEND A MESSAGE TO CHAT ===================
function appendAIMsg(role, text) {
  const chat = document.getElementById('ai-chat');
  if (!chat) return;

  const div = document.createElement('div');
  div.className = 'ai-msg ' + role;
  div.innerHTML = `<div class="sender">${role === 'user' ? 'YOU' : '🤖 AI GUIDE'}</div>${text}`;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}
