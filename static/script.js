async function sendMessage() {

    const inputField = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const userMessage = inputField.value.trim();

    if (userMessage === "") {
        return;
    }

    // Show user message
    chatBox.innerHTML += `
        <div class="message user">
            ${userMessage}
        </div>
    `;

    inputField.value = "";

    // Auto-scroll
    chatBox.scrollTop = chatBox.scrollHeight;

    // Show typing indicator
    chatBox.innerHTML += `
        <div class="message bot" id="typing">
            AI is typing...
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage
            })
        });

        const data = await response.json();

        // Remove typing indicator
        const typingIndicator = document.getElementById("typing");

        if (typingIndicator) {
            typingIndicator.remove();
        }

        // Show AI response
        chatBox.innerHTML += `
            <div class="message bot">
                ${data.response}
            </div>
        `;

    } catch (error) {

        const typingIndicator = document.getElementById("typing");

        if (typingIndicator) {
            typingIndicator.remove();
        }

        chatBox.innerHTML += `
            <div class="message bot">
                Error: Unable to connect to server.
            </div>
        `;
    }

    // Auto-scroll
    chatBox.scrollTop = chatBox.scrollHeight;
}


// Enter key support
document.getElementById("user-input")
.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});