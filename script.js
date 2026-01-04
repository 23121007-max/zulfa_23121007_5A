const WEBHOOK_URL = "https://n8n-re9macilutpq.kol.sumopod.my.id/webhook/sembako"; // GANTI

const chatMessages = document.getElementById("chatMessages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = sender;
  div.innerText = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    const data = await res.json();
    console.log("n8n response:", data);

    addMessage(data.reply || data.output || "Tidak ada balasan.", "bot");

  } catch (err) {
    console.error(err);
    addMessage("Gagal terhubung ke server.", "bot");
  }
}
