import "./style.css";

const messagesContainer = document.querySelector(".messages")!;

function addMessage(text: string, isAI: boolean) {
  const messageEl = document.createElement("p");
  messageEl.className = `msg ${isAI ? "msg-ai" : "msg-human"}`;
  messageEl.textContent = text;

  messagesContainer.appendChild(messageEl);

  // Scroll to bottom to reveal new message
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  console.log(messagesContainer);
}
