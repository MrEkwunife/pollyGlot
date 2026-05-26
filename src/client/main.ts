import "./style.css";

const messagesContainer = document.querySelector(".messages")!;
const form = document.querySelector("form")!;
const promptInputEl =
  document.querySelector<HTMLInputElement>("#prompt-input")!;

function addMessage(text: string, isAI: boolean) {
  const messageEl = document.createElement("p");
  messageEl.className = `msg ${isAI ? "msg-ai" : "msg-human"}`;
  messageEl.textContent = text;

  messagesContainer.appendChild(messageEl);

  // Scroll to bottom to reveal new message
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  console.log(messagesContainer);
}

async function displayAIResponse(text: string, language: string) {
  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text,
        language: language,
      }),
    });
    const data = await response.json();
    addMessage(data.translation, true);
  } catch (error) {
    console.error(error);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formDataObject = Object.fromEntries(new FormData(form));

  const prompt = String(formDataObject?.prompt || "").trim();
  const country = String(formDataObject?.country);
  if (prompt.length <= 0) {
    return;
  }
  addMessage(prompt, false);
  promptInputEl.value = "";
  promptInputEl.disabled = true;
  await displayAIResponse(prompt, country);
  promptInputEl.disabled = false;
});
