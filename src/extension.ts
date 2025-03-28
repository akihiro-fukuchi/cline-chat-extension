import * as vscode from 'vscode';
import {
  addMessageToHistory,
  clearConversationHistory,
  getOutputChannel,
  loadConversationHistory,
  saveConversationHistory
} from './clineApi';
import { createChatViewProvider } from './chatView';

// This method is called when the extension is activated
export async function activate(context: vscode.ExtensionContext) {
  console.log('Cline Chat extension is now active!');
  
  // Load conversation history
  await loadConversationHistory(context);
  
  // Create output channel
  const outputChannel = getOutputChannel();
  outputChannel.appendLine('Cline Chat extension activated');
  outputChannel.show();
  
  // Create chat view provider
  const chatViewProvider = createChatViewProvider(context);
  
  // Register commands
  const openChatCommand = vscode.commands.registerCommand('clineChat.openChat', () => {
    vscode.commands.executeCommand('clineChat.chatView.focus');
  });
  
  const clearHistoryCommand = vscode.commands.registerCommand('clineChat.clearHistory', () => {
    clearConversationHistory();
    outputChannel.appendLine('Conversation history cleared');
  });
  
  // Simulate capturing Cline responses
  // In a real implementation, we would need to find a way to capture responses from Cline
  // This could be done by extending the Cline API or using other techniques
  
  // Add commands to subscriptions
  context.subscriptions.push(
    openChatCommand,
    clearHistoryCommand
  );
}

// This method is called when the extension is deactivated
export function deactivate() {
  console.log('Cline Chat extension is now deactivated!');
}
