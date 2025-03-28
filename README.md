# VS Code Extension Dev Environment Setup

This document outlines the steps required to launch and confirm the devcontainer environment for VS Code extension development.

## Prerequisites
- Docker is installed and running.
- VS Code is installed with the **Remote - Containers** extension.

## Steps to Launch the Devcontainer Environment

1. **Open the Project in VS Code:**
   - Open the project root directory (where the `.devcontainer` folder is located) in VS Code.

2. **Reopen in Container:**
   - Open the command palette by pressing `F1` or `Ctrl+Shift+P` (on macOS, use `Cmd+Shift+P`).
   - Select the command **Remote-Containers: Reopen in Container**.
   - VS Code will read the `.devcontainer/devcontainer.json` file and build the container using the specified Ubuntu base image.

3. **Container Setup and Verification:**
   - Wait for the container to build and for VS Code to reconnect inside the container.
   - Open a new terminal in VS Code.
   - Verify the following:
     - Node.js and npm are installed (check using commands like `node -v` and `npm -v`).
     - The `vsce` command is available globally (installed via the postCreateCommand).
     - The extension **saoudrizwan.claude-dev** is automatically installed.

4. **Development Environment Ready:**
   - Once the above verification steps are complete, the devcontainer environment is ready for extension development.


# Cline Chat Extension

A simple VSCode extension that provides a chat interface for Cline.

## Features

- Chat interface in the sidebar
- Send messages to Cline
- View responses from Cline
- Conversation history
- Clear conversation history

## Requirements

- VSCode 1.80.0 or higher
- Cline extension (`saoudrizwan.claude-dev`)

## Usage

1. Install the Cline extension from the VSCode marketplace
2. Install this extension
3. Click on the Cline Chat icon in the activity bar
4. Type a message in the input field and press Enter or click Send
5. View the response from Cline in the chat history

## Commands

- `Cline Chat: Open Chat` - Open the chat interface
- `Cline Chat: Send Message` - Send a message to Cline
- `Cline Chat: Clear History` - Clear the conversation history

## Known Issues

- The extension currently simulates responses from Cline, as there is no direct way to capture the actual responses from the Cline API.
- In a real implementation, the Cline API would need to be extended to provide a way to get responses.

## Development

### Building the Extension

1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm run compile` to compile the TypeScript code
4. Press F5 to launch the extension in debug mode

### Project Structure

- `src/extension.ts` - Main extension code
- `src/clineApi.ts` - Cline API integration
- `src/chatView.ts` - Chat interface implementation
- `media/style.css` - Styles for the chat interface
- `media/main.js` - JavaScript for the chat interface
