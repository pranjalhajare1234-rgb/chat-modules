const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');

// Sample responses for the chat bot
const botResponses = [
    "good morning",
    "hi",
    "hello",
    "my name is chat module",
    "what is your name?",
    "how are you?",
    "what can you do?",
    "tell me a joke",
    "bye"
];

function sendMessage() {
    const message = messageInput.value.trim();
    
    if (message === '') return;

    // Add user message to chat
    addMessage(message, 'user');
    messageInput.value = '';
    messageInput.focus();

    // Simulate bot typing and response
    showTypingIndicator();
    setTimeout(() => {
        removeTypingIndicator();
        const botReply = botResponses[Math.floor(Math.random() * botResponses.length)];
        addMessage(botReply, 'bot');
    }, 800);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = text;

    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.id = 'typingIndicator';

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';

    bubble.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;

    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Allow sending message with Enter key
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Focus on input on page load
window.addEventListener('load', () => {
    messageInput.focus();
});