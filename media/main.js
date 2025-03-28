// Get VS Code API
const vscode = acquireVsCodeApi();

// Get DOM elements
const chatHistory = document.getElementById('chat-history');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');
const clearButton = document.getElementById('clear-button');

// Send a message to the extension
function sendMessage() {
  const text = messageInput.value.trim();
  if (text) {
    vscode.postMessage({
      command: 'sendMessage',
      text: text
    });
    
    // Clear the input field
    messageInput.value = '';
  }
}

// Clear the conversation history
function clearHistory() {
  vscode.postMessage({
    command: 'clearHistory'
  });
}

// Add a message to the chat history
function addMessage(role, content, timestamp) {
  const messageDiv = document.createElement('div');
  messageDiv.className = 'message ' + role;
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'bubble';
  bubbleDiv.textContent = content;
  
  const timestampDiv = document.createElement('div');
  timestampDiv.className = 'timestamp';
  timestampDiv.textContent = new Date(timestamp).toLocaleTimeString();
  
  messageDiv.appendChild(bubbleDiv);
  messageDiv.appendChild(timestampDiv);
  chatHistory.appendChild(messageDiv);
  
  // Scroll to the bottom
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Handle messages from the extension
window.addEventListener('message', event => {
  const message = event.data;
  
  switch (message.command) {
    case 'updateHistory':
      // Clear the chat history
      chatHistory.innerHTML = '';
      
      // Add each message to the chat history
      message.history.forEach(msg => {
        addMessage(msg.role, msg.content, msg.timestamp);
      });
      break;
  }
});

// Send button click handler
sendButton.addEventListener('click', sendMessage);

// Clear button click handler
clearButton.addEventListener('click', clearHistory);

// Enter key handler
messageInput.addEventListener('keypress', event => {
  if (event.key === 'Enter') {
    sendMessage();
  }
});

// Focus the input field
messageInput.focus();
