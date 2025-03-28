"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createChatViewProvider = exports.ChatViewProvider = void 0;
const vscode = __importStar(require("vscode"));
const clineApi_1 = require("./clineApi");
/**
 * Manages the chat view webview panel.
 */
class ChatViewProvider {
    constructor(_extensionUri) {
        this._extensionUri = _extensionUri;
    }
    /**
     * Resolves the webview view.
     * @param webviewView The webview view to resolve.
     * @param context The context in which the view is being resolved.
     * @param token A cancellation token that indicates the result is no longer needed.
     */
    resolveWebviewView(webviewView) {
        this._view = webviewView;
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };
        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
        // Handle messages from the webview
        webviewView.webview.onDidReceiveMessage((message) => __awaiter(this, void 0, void 0, function* () {
            switch (message.command) {
                case 'sendMessage':
                    yield this._sendMessage(message.text);
                    break;
                case 'clearHistory':
                    this._clearHistory();
                    break;
            }
        }));
        // Update the webview with the current conversation history
        this._updateWebview();
    }
    /**
     * Sends a message to Cline.
     * @param text The message text.
     */
    _sendMessage(text) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!text.trim()) {
                return;
            }
            try {
                // Add the message to the conversation history
                (0, clineApi_1.addMessageToHistory)('user', text);
                // Update the webview
                this._updateWebview();
                // Send the message to Cline
                yield (0, clineApi_1.sendMessageToCline)(text);
                // Simulate a response from Cline (since we can't get the actual response)
                // In a real implementation, we would capture the response from Cline
                setTimeout(() => {
                    (0, clineApi_1.addMessageToHistory)('assistant', 'This is a simulated response from Cline. In a real implementation, we would capture the actual response from Cline.');
                    this._updateWebview();
                }, 1000);
            }
            catch (error) {
                vscode.window.showErrorMessage(`Failed to send message: ${error}`);
            }
        });
    }
    /**
     * Clears the conversation history.
     */
    _clearHistory() {
        // Clear the conversation history
        vscode.commands.executeCommand('clineChat.clearHistory');
        // Update the webview
        this._updateWebview();
    }
    /**
     * Updates the webview with the current conversation history.
     */
    _updateWebview() {
        if (this._view) {
            const history = (0, clineApi_1.getConversationHistory)();
            this._view.webview.postMessage({
                command: 'updateHistory',
                history
            });
        }
    }
    /**
     * Gets the HTML for the webview.
     * @param webview The webview.
     * @returns The HTML for the webview.
     */
    _getHtmlForWebview(webview) {
        // Use a nonce to whitelist which scripts can be run
        const nonce = this._getNonce();
        return `<!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';">
      <style>
        body {
          font-family: var(--vscode-font-family);
          font-size: var(--vscode-font-size);
          color: var(--vscode-foreground);
          background-color: var(--vscode-editor-background);
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          height: 100vh;
        }
        
        #chat-history {
          flex: 1;
          overflow-y: auto;
          padding: 10px;
        }
        
        .message {
          margin-bottom: 10px;
        }
        
        .user {
          text-align: right;
        }
        
        .user .bubble {
          background-color: var(--vscode-button-background);
          color: var(--vscode-button-foreground);
          border-radius: 10px;
          padding: 8px 12px;
          display: inline-block;
          max-width: 80%;
          word-wrap: break-word;
        }
        
        .assistant .bubble {
          background-color: var(--vscode-editor-inactiveSelectionBackground);
          color: var(--vscode-foreground);
          border-radius: 10px;
          padding: 8px 12px;
          display: inline-block;
          max-width: 80%;
          word-wrap: break-word;
        }
        
        .timestamp {
          font-size: 0.8em;
          color: var(--vscode-descriptionForeground);
          margin-top: 2px;
        }
        
        #input-area {
          display: flex;
          padding: 10px;
          border-top: 1px solid var(--vscode-panel-border);
        }
        
        #message-input {
          flex: 1;
          padding: 8px;
          background-color: var(--vscode-input-background);
          color: var(--vscode-input-foreground);
          border: 1px solid var(--vscode-input-border);
          border-radius: 2px;
        }
        
        #send-button {
          margin-left: 10px;
          background-color: var(--vscode-button-background);
          color: var(--vscode-button-foreground);
          border: none;
          padding: 0 10px;
          cursor: pointer;
          border-radius: 2px;
        }
        
        #send-button:hover {
          background-color: var(--vscode-button-hoverBackground);
        }
        
        #toolbar {
          display: flex;
          justify-content: flex-end;
          padding: 5px 10px;
          border-bottom: 1px solid var(--vscode-panel-border);
        }
        
        #clear-button {
          background-color: transparent;
          color: var(--vscode-button-foreground);
          border: none;
          cursor: pointer;
          font-size: 0.9em;
        }
        
        #clear-button:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <div id="toolbar">
        <button id="clear-button">Clear History</button>
      </div>
      <div id="chat-history"></div>
      <div id="input-area">
        <input type="text" id="message-input" placeholder="Type a message...">
        <button id="send-button">Send</button>
      </div>
      
      <script nonce="${nonce}">
        const vscode = acquireVsCodeApi();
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
      </script>
    </body>
    </html>`;
    }
    /**
     * Generates a nonce.
     * @returns A nonce.
     */
    _getNonce() {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 32; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    }
}
exports.ChatViewProvider = ChatViewProvider;
ChatViewProvider.viewType = 'clineChat.chatView';
/**
 * Creates a chat view provider.
 * @param context The extension context.
 * @returns The chat view provider.
 */
function createChatViewProvider(context) {
    const provider = new ChatViewProvider(context.extensionUri);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider(ChatViewProvider.viewType, provider));
    return provider;
}
exports.createChatViewProvider = createChatViewProvider;
//# sourceMappingURL=chatView.js.map