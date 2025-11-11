// Assuming your HTML has elements with these IDs:
// <form id="chat-form">
// <input id="user-input">
// <div id="chat-box">

const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

/**
 * Creates and appends a message element to the chat box.
 * @param {string} sender - The sender of the message ('user' or 'bot').
 * @param {string} message - The text content of the message.
 * @returns {HTMLElement} The newly created message element.
 */
function appendMessage(sender, message) {
  const messageContainer = document.createElement("div");
  messageContainer.classList.add("message-container", `${sender}-container`);

  const messageElement = document.createElement("div");
  messageElement.classList.add("message");
  messageElement.textContent = message;

  messageContainer.appendChild(messageElement);
  chatBox.appendChild(messageContainer);
  chatBox.scrollTop = chatBox.scrollHeight;
  return messageElement;
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const userMessage = input.value.trim();
  if (!userMessage) return;

  // 1. Add user's message to the UI
  appendMessage("user", userMessage);
  input.value = "";

  // 2. Show a "..." message while waiting for the response
  const botMessageElement = appendMessage("bot", "...");

  // 3. Send the message to the backend and get the response
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: userMessage }],
      }),
    });

    if (!response.ok) {
      throw new Error("Network response was not ok.");
    }

    const data = await response.json();

    // 4. Replace "..." with the actual response or an error
    if (data && data.result) {
      botMessageElement.textContent = data.result;
    } else {
      botMessageElement.textContent = "Sorry, no response received.";
    }
  } catch (error) {
    console.error("Error fetching from API:", error);
    botMessageElement.textContent = "Failed to get response from server.";
  }
});
