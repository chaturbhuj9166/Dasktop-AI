# PREM AI 

A local desktop AI assistant built using Electron, Node.js, Express, and Ollama.

## Features

### AI Chat

* Ask general questions
* Coding help
* Learning assistance
* Explanations
* Local AI powered by Ollama

### App Launcher

Examples:

* open blender
* open vscode
* open chrome

Launch installed applications directly from PREM AI.

### Website Launcher

Examples:

* open github
* open youtube
* open chatgpt
* open shopify

Open websites instantly.

### Google Search

Examples:

* search react tutorial
* search mongodb aggregation
* search best shopify themes

Search Google directly.

### Window Controls

Hide Launcher:

off

Show Launcher:

Ctrl + Shift + P

### Auto Startup

When Windows starts:

* Ollama starts automatically
* Backend starts automatically
* Electron starts automatically
* PREM AI becomes available immediately

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* Electron

### Backend

* Node.js
* Express.js

### AI

* Ollama
* Qwen 2.5 3B

## Project Structure

AI-LAUNCHER/

electron/

* main.js
* preload.js
* renderer.js
* index.html
* style.css

server/

* index.js
* tools.js
* apps.json
* package.json

startup.bat

README.md

## Current Commands

### Open Apps

open blender

open vscode

open chrome

### Open Websites

open github

open youtube

open chatgpt

### Search

search react tutorial

search electron app

### AI Questions

What is CSS?

Explain MongoDB aggregation.

How does Kafka work?

## Planned Features

### Project Search

Examples:

open ai-launcher in vscode

open forest-drive in vscode

open garud-express in vscode

PREM AI will:

1. Search project folders
2. Locate project automatically
3. Open project in VS Code

### Voice Assistant

Examples:

* Open GitHub
* Open VS Code
* Search React Tutorial

### Memory System

Remember user preferences.

### System Controls

* Shutdown PC
* Restart PC
* Lock PC
* Sleep PC

## Installation

### Install Dependencies

npm install

### Install Ollama

Download and install Ollama.

Pull model:

ollama pull qwen2.5:3b

### Start Backend

node index.js

### Start Electron

npm run electron

## Author

Prem

Built as a personal desktop AI assistant powered by local LLMs.
