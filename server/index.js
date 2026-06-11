const express = require("express");
const cors = require("cors");
const { Ollama } = require("ollama");

const {
  openApp,
  openWebsite,
  searchGoogle,
  findProjectAndOpenVSCode
} = require("./tools");

const app = express();
const ollama = new Ollama();

app.use(cors());
app.use(express.json());

app.post("/command", async (req, res) => {

  try {
    const { prompt } = req.body;
    console.log(`\n--- New Command ---`);
    console.log(`Received prompt: "${prompt}"`); // Debug log 1: Raw incoming prompt

    const lowerCasePrompt = prompt.toLowerCase();

    // Check for VS Code command before sending to Ollama
    if (
      lowerCasePrompt.includes("vscode") ||
      lowerCasePrompt.includes("vs code")
    ) {
      console.log("DEBUG: Detected VS Code command. Bypassing Ollama."); // Debug log 2

      // Extract project name more robustly
      let projectName = "";
      const openKeywordIndex = lowerCasePrompt.indexOf("open");
      let inVscodeIndex = lowerCasePrompt.indexOf("in vscode");
      if (inVscodeIndex === -1) { // Check for "vs code" if "vscode" not found
        inVscodeIndex = lowerCasePrompt.indexOf("in vs code");
      }

      if (openKeywordIndex !== -1 && inVscodeIndex !== -1 && inVscodeIndex > openKeywordIndex) {
        projectName = lowerCasePrompt.substring(openKeywordIndex + "open".length, inVscodeIndex).trim();
      } else {
        // Fallback for less structured prompts or if "open ... in vscode" pattern is not strictly followed
        projectName = lowerCasePrompt
          .replace(/open\s*/, "") // Remove "open "
          .replace(/folder\s*/, "") // Remove "folder "
          .replace(/project\s*/, "") // Remove "project "
          .replace(/in\s*vscode\s*/, "") // Remove "in vscode "
          .replace(/in\s*vs\s*code\s*/, "") // Remove "in vs code "
          .trim();
      }

      console.log(`DEBUG: Extracted project name: "${projectName}"`); // Debug log 3

      const result = findProjectAndOpenVSCode(projectName);
      console.log("DEBUG: Result from findProjectAndOpenVSCode:", result); // Debug log 4
      return res.json(result); // Return immediately if handled directly
    }

    // If not a direct VS Code command, proceed with Ollama
    console.log("DEBUG: Not a direct VS Code command. Sending to Ollama."); // Debug log 5
    console.log("DEBUG: Prompt sent to Ollama:", prompt); // Debug log 6

    const response = await ollama.chat({
      model: "qwen2.5:3b",
      messages: [
        {
          role: "system",
          content: `
You are PREM AI.

If the user wants to perform an action,
return ONLY JSON.

Examples:

open blender

{"action":"open_app","target":"blender"}

open github

{"action":"open_website","target":"github"}

search react tutorial

{"action":"search_google","query":"react tutorial"}

For normal questions,
coding help,
learning,
conversations,
or explanations:

DO NOT RETURN JSON.

Answer normally as PREM AI.

open ai-launcher in vscode

{"action":"open_project","target":"ai-launcher"}

open forest-drive in vscode

{"action":"open_project","target":"forest-drive"}

Rules:

Projects in VS Code => open_project
`
        },
        {
          role: "user",
          content: prompt
        }
      ]
    });

    const aiResponse = response.message.content.trim();
    console.log("DEBUG: AI Raw Response from Ollama:", aiResponse); // Debug log 7

    let result;

    try {
      const action = JSON.parse(aiResponse);
      console.log("DEBUG: Parsed AI Action:", action); // Debug log 8
      console.log("DEBUG: Action type from Ollama:", action.action); // Debug log 9

      if (action.action === "open_app") {
        result = openApp(action.target);
      } else if (action.action === "open_website") {
        result = openWebsite(action.target);
      } else if (action.action === "search_google") {
        result = searchGoogle(action.query);
      } else if (action.action === "open_project") {
        result = findProjectAndOpenVSCode(action.target);
      } else {
        result = {
          success: false,
          message: "Unknown action from Ollama. Action type: " + action.action // Clarify source of "Unknown action"
        };
      }
    }
    catch (jsonParseError) {
      console.error("DEBUG: Error parsing AI response as JSON:", jsonParseError.message); // Debug log 10
      // If Ollama's response is not valid JSON, treat it as a conversational message
      result = {
        success: true,
        message: aiResponse
      };
    }

    res.json(result);

  }

  catch (err) {
    console.error("ERROR: Unhandled error in /command route:", err); // Debug log 11

    res.status(500).json({
      success: false,
      message: err.message
    });

  }

});

app.listen(5000, () => {

  console.log(
    "🚀 PREM AI Server Running"
  );

  console.log(
    "http://localhost:5000"
  );

});