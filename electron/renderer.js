const input = document.getElementById("prompt");
const responseDiv = document.getElementById("response");
const responseText = document.getElementById("responseText");
const loader = document.getElementById("loader");

async function runCommand() {

  const command = input.value.trim();

  if (!command) return;

  // Hide Launcher
  if (command.toLowerCase() === "off") {

    window.electronAPI.hideWindow();

    input.value = "";

    return;
  }

  loader.classList.remove("hidden");

  responseDiv.classList.add("hidden");

  try {

    const response = await fetch(
      "http://localhost:5000/command",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: command
        })
      }
    );

    const data = await response.json();

    console.log(data);

    responseText.innerText =
      data.message ||
      JSON.stringify(data, null, 2);

    responseDiv.classList.remove("hidden");

  }

  catch (err) {

    console.error(err);

    responseText.innerText =
      "Something went wrong. Please try again.";

    responseDiv.classList.remove("hidden");

  }

  finally {

    loader.classList.add("hidden");

    input.value = "";

    input.focus();

  }

}

// Enter Key
input.addEventListener("keydown", (e) => {

  if (e.key === "Enter" && !e.shiftKey) {

    e.preventDefault();

    runCommand();

  }

});

// First Load Focus
document.addEventListener("DOMContentLoaded", () => {

  input.focus();

});

// Ctrl + Shift + P Focus
window.electronAPI.onFocusInput(() => {

  input.focus();

  input.select();

});