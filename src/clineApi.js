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
exports.loadConversationHistory = exports.saveConversationHistory = exports.clearConversationHistory = exports.addMessageToHistory = exports.getConversationHistory = exports.logMessage = exports.getOutputChannel = exports.startNewTask = exports.sendMessageToCline = exports.isClineAvailable = exports.getClineAPI = void 0;
const vscode = __importStar(require("vscode"));
/**
 * Gets the Cline API instance from the Cline extension.
 * Activates the extension if it's not already active.
 * @returns A promise that resolves to the Cline API instance.
 * @throws An error if the Cline extension is not installed or the API is not available.
 */
function getClineAPI() {
    return __awaiter(this, void 0, void 0, function* () {
        // Get the Cline extension
        const extension = vscode.extensions.getExtension('saoudrizwan.claude-dev');
        if (!extension) {
            throw new Error('Cline extension is not installed. Please install the Cline extension from the marketplace.');
        }
        // Activate the extension if it's not already active
        if (!extension.isActive) {
            yield extension.activate();
        }
        // Get the API from the extension exports
        const api = extension.exports;
        if (!api) {
            throw new Error('Cline API is not available. Please check if the Cline extension is properly installed.');
        }
        return api;
    });
}
exports.getClineAPI = getClineAPI;
/**
 * Checks if the Cline extension is installed and available.
 * @returns A promise that resolves to true if the Cline extension is available, false otherwise.
 */
function isClineAvailable() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield getClineAPI();
            return true;
        }
        catch (error) {
            return false;
        }
    });
}
exports.isClineAvailable = isClineAvailable;
/**
 * Sends a message to Cline.
 * @param message The message to send.
 * @returns A promise that resolves when the message is sent.
 */
function sendMessageToCline(message) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const api = yield getClineAPI();
            yield api.sendMessage(message);
            logMessage('user', message);
        }
        catch (error) {
            const errorMsg = error instanceof Error ? error.message : String(error);
            vscode.window.showErrorMessage(`Failed to send message to Cline: ${errorMsg}`);
            throw error;
        }
    });
}
exports.sendMessageToCline = sendMessageToCline;
/**
 * Starts a new task in Cline.
 * @param task The task message.
 * @returns A promise that resolves when the task is started.
 */
function startNewTask(task) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const api = yield getClineAPI();
            yield api.startNewTask(task);
            logMessage('user', task);
        }
        catch (error) {
            const errorMsg = error instanceof Error ? error.message : String(error);
            vscode.window.showErrorMessage(`Failed to start new task in Cline: ${errorMsg}`);
            throw error;
        }
    });
}
exports.startNewTask = startNewTask;
// Output channel for logging
let outputChannel;
/**
 * Gets the output channel for logging.
 * Creates it if it doesn't exist.
 * @returns The output channel.
 */
function getOutputChannel() {
    if (!outputChannel) {
        outputChannel = vscode.window.createOutputChannel('Cline Chat');
    }
    return outputChannel;
}
exports.getOutputChannel = getOutputChannel;
/**
 * Logs a message to the output channel.
 * @param role The role of the message sender ('user' or 'assistant').
 * @param content The message content.
 */
function logMessage(role, content) {
    const channel = getOutputChannel();
    const timestamp = new Date().toISOString();
    channel.appendLine(`[${timestamp}] ${role.toUpperCase()}: ${content}`);
}
exports.logMessage = logMessage;
let conversationHistory = [];
/**
 * Gets the conversation history.
 * @returns The conversation history.
 */
function getConversationHistory() {
    return [...conversationHistory];
}
exports.getConversationHistory = getConversationHistory;
/**
 * Adds a message to the conversation history.
 * @param role The role of the message sender ('user' or 'assistant').
 * @param content The message content.
 */
function addMessageToHistory(role, content) {
    const timestamp = new Date().toISOString();
    conversationHistory.push({ role, content, timestamp });
    logMessage(role, content);
}
exports.addMessageToHistory = addMessageToHistory;
/**
 * Clears the conversation history.
 */
function clearConversationHistory() {
    conversationHistory = [];
    getOutputChannel().clear();
}
exports.clearConversationHistory = clearConversationHistory;
/**
 * Saves the conversation history to a file.
 * @param context The extension context.
 */
function saveConversationHistory(context) {
    return __awaiter(this, void 0, void 0, function* () {
        yield context.globalState.update('clineChat.conversationHistory', conversationHistory);
    });
}
exports.saveConversationHistory = saveConversationHistory;
/**
 * Loads the conversation history from a file.
 * @param context The extension context.
 */
function loadConversationHistory(context) {
    return __awaiter(this, void 0, void 0, function* () {
        const history = context.globalState.get('clineChat.conversationHistory');
        if (history) {
            conversationHistory = history;
        }
    });
}
exports.loadConversationHistory = loadConversationHistory;
//# sourceMappingURL=clineApi.js.map