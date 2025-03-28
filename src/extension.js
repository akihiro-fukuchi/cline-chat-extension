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
exports.deactivate = exports.activate = void 0;
const vscode = __importStar(require("vscode"));
const clineApi_1 = require("./clineApi");
const chatView_1 = require("./chatView");
// This method is called when the extension is activated
function activate(context) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('Cline Chat extension is now active!');
        // Load conversation history
        yield (0, clineApi_1.loadConversationHistory)(context);
        // Create output channel
        const outputChannel = (0, clineApi_1.getOutputChannel)();
        outputChannel.appendLine('Cline Chat extension activated');
        outputChannel.show();
        // Create chat view provider
        const chatViewProvider = (0, chatView_1.createChatViewProvider)(context);
        // Register commands
        const openChatCommand = vscode.commands.registerCommand('clineChat.openChat', () => {
            vscode.commands.executeCommand('clineChat.chatView.focus');
        });
        const clearHistoryCommand = vscode.commands.registerCommand('clineChat.clearHistory', () => {
            (0, clineApi_1.clearConversationHistory)();
            outputChannel.appendLine('Conversation history cleared');
        });
        // Simulate capturing Cline responses
        // In a real implementation, we would need to find a way to capture responses from Cline
        // This could be done by extending the Cline API or using other techniques
        // Add commands to subscriptions
        context.subscriptions.push(openChatCommand, clearHistoryCommand);
    });
}
exports.activate = activate;
// This method is called when the extension is deactivated
function deactivate() {
    console.log('Cline Chat extension is now deactivated!');
}
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map