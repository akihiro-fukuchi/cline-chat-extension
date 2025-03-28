import * as vscode from 'vscode';
import { ClineAPI } from './cline';

/**
 * Gets the Cline API instance from the Cline extension.
 * Activates the extension if it's not already active.
 * @returns A promise that resolves to the Cline API instance.
 * @throws An error if the Cline extension is not installed or the API is not available.
 */
export async function getClineAPI(): Promise<ClineAPI> {
  // Get the Cline extension
  const extension = vscode.extensions.getExtension<ClineAPI>('saoudrizwan.claude-dev');
  
  if (!extension) {
    throw new Error('Cline extension is not installed. Please install the Cline extension from the marketplace.');
  }
  
  // Activate the extension if it's not already active
  if (!extension.isActive) {
    await extension.activate();
  }
  
  // Get the API from the extension exports
  const api = extension.exports;
  
  if (!api) {
    throw new Error('Cline API is not available. Please check if the Cline extension is properly installed.');
  }
  
  return api;
}

/**
 * Checks if the Cline extension is installed and available.
 * @returns A promise that resolves to true if the Cline extension is available, false otherwise.
 */
export async function isClineAvailable(): Promise<boolean> {
  try {
    await getClineAPI();
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Sends a message to Cline.
 * @param message The message to send.
 * @returns A promise that resolves when the message is sent.
 */
export async function sendMessageToCline(message: string): Promise<void> {
  try {
    const api = await getClineAPI();
    await api.sendMessage(message);
    logMessage('user', message);
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage(`Failed to send message to Cline: ${errorMsg}`);
    throw error;
  }
}

/**
 * Starts a new task in Cline.
 * @param task The task message.
 * @returns A promise that resolves when the task is started.
 */
export async function startNewTask(task: string): Promise<void> {
  try {
    const api = await getClineAPI();
    await api.startNewTask(task);
    logMessage('user', task);
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    vscode.window.showErrorMessage(`Failed to start new task in Cline: ${errorMsg}`);
    throw error;
  }
}

// Output channel for logging
let outputChannel: vscode.OutputChannel | undefined;

/**
 * Gets the output channel for logging.
 * Creates it if it doesn't exist.
 * @returns The output channel.
 */
export function getOutputChannel(): vscode.OutputChannel {
  if (!outputChannel) {
    outputChannel = vscode.window.createOutputChannel('Cline Chat');
  }
  return outputChannel;
}

/**
 * Logs a message to the output channel.
 * @param role The role of the message sender ('user' or 'assistant').
 * @param content The message content.
 */
export function logMessage(role: 'user' | 'assistant', content: string): void {
  const channel = getOutputChannel();
  const timestamp = new Date().toISOString();
  channel.appendLine(`[${timestamp}] ${role.toUpperCase()}: ${content}`);
}

// Conversation history
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

let conversationHistory: Message[] = [];

/**
 * Gets the conversation history.
 * @returns The conversation history.
 */
export function getConversationHistory(): Message[] {
  return [...conversationHistory];
}

/**
 * Adds a message to the conversation history.
 * @param role The role of the message sender ('user' or 'assistant').
 * @param content The message content.
 */
export function addMessageToHistory(role: 'user' | 'assistant', content: string): void {
  const timestamp = new Date().toISOString();
  conversationHistory.push({ role, content, timestamp });
  logMessage(role, content);
}

/**
 * Clears the conversation history.
 */
export function clearConversationHistory(): void {
  conversationHistory = [];
  getOutputChannel().clear();
}

/**
 * Saves the conversation history to a file.
 * @param context The extension context.
 */
export async function saveConversationHistory(context: vscode.ExtensionContext): Promise<void> {
  await context.globalState.update('clineChat.conversationHistory', conversationHistory);
}

/**
 * Loads the conversation history from a file.
 * @param context The extension context.
 */
export async function loadConversationHistory(context: vscode.ExtensionContext): Promise<void> {
  const history = context.globalState.get<Message[]>('clineChat.conversationHistory');
  if (history) {
    conversationHistory = history;
  }
}
