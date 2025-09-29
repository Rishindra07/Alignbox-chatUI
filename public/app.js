let incognitoMode = false; 
let responseIndex = 0; // track which bot response to send next
let lastMessageTime = null; 
let botResponses = []; // store bot messages locally

const incognitoBtn = document.querySelector(".incognito a i");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatArea = document.getElementById("chatArea");
const incognitoNotice = document.getElementById("incognitoNotice");

// 🔹 Toggle Incognito
document.querySelector(".incognito a").addEventListener("click", (e) => {
  e.preventDefault();
  incognitoMode = !incognitoMode;

  if (incognitoMode) {
    incognitoBtn.style.color = "white";
    incognitoBtn.style.background = "maroon";
    incognitoBtn.style.borderRadius = "50%";
    incognitoBtn.style.padding = "6px";

    // show notice
    incognitoNotice.style.display = "block";
  } else {
    incognitoBtn.style.color = "black";
    incognitoBtn.style.background = "transparent";
    incognitoBtn.style.padding = "0";

    // hide notice
    incognitoNotice.style.display = "none";
  }
});

// 🔹 Add Message to UI
// 🔹 Add Message to UI
function addMessage(sender, text, anonymous = false, createdAt = new Date().toISOString()) {
  const div = document.createElement("div");
  const isMine = sender === "User";

  div.classList.add("msg");
  if (isMine) div.classList.add("right");

  const date = new Date(createdAt);
  const formattedTime = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // Determine avatar image
  let avatarSrc = "";
  if (anonymous) {
    avatarSrc = "./images/anonymous.jpg"; // Path to anonymous avatar
  } 
  else {
    avatarSrc = "./images/img1.jpg"; // Default avatar for others
  }

  div.innerHTML = `
    ${!isMine ? `<div class="avatar"><img src="${avatarSrc}" alt="${sender}"></div>` : ''}
    <div class="bubble">
      ${text}
      <div class="meta">${formattedTime}</div>
    </div>
    ${isMine ? `<div class="avatar"><img src="${avatarSrc}" alt="${sender}"></div>` : ''}
  `;
  
  chatArea.appendChild(div);
  chatArea.scrollTop = chatArea.scrollHeight;
}


// 🔹 Send Message
sendBtn.addEventListener("click", async () => {
  const text = messageInput.value.trim();
  if (!text) return;

  const payload = {
    sender_name: "User",
    anonymous: incognitoMode,
    text,
  };

  try {
    // Save user message to DB
    await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // Display user message
    addMessage(payload.sender_name, payload.text, payload.anonymous);
    messageInput.value = "";

    // Display next bot response from local array
    if (botResponses.length > 0) {
      const reply = botResponses[responseIndex] || botResponses[0];
      addMessage(reply.sender_name, reply.text, reply.anonymous, reply.created_at);

      // Move to next response
      responseIndex++;
      if (responseIndex >= botResponses.length) responseIndex = 0;
    }

  } catch (err) {
    console.error("Error sending message", err);
  }
});

// 🔹 Fetch all messages once on load
async function loadMessages() {
  try {
    const res = await fetch("/api/messages");
    const data = await res.json();

    if (!data.rows) return;

    // Separate user and bot messages
    botResponses = data.rows.filter(msg => msg.sender_name !== "User");

    data.rows.forEach(msg => {
      if (!lastMessageTime || new Date(msg.created_at) > new Date(lastMessageTime)) {
        addMessage(msg.sender_name, msg.text, msg.anonymous, msg.created_at);
        lastMessageTime = msg.created_at;
      }
    });
  } catch (err) {
    console.error("Error loading messages", err);
  }
}

// 🔹 Allow Enter key to send
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendBtn.click();
  }
});

// Initial load
loadMessages();
