const form = document.getElementById("guestForm");
const messagesDiv = document.getElementById("messages");

// Load existing messages
async function loadMessages() {

    const res = await fetch("http://localhost:4000/messages");

    const data = await res.json();

    messagesDiv.innerHTML = "";

    data.forEach(item => {

        messagesDiv.innerHTML += `
            <div class="message-card">
                <h3>${item.name}</h3>
                <p>${item.message}</p>
            </div>
        `;

    });

}

// Submit new message
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const message = document.getElementById("message").value;

    await fetch("http://localhost:4000/messages", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            name,

            message

        })

    });

    form.reset();

    loadMessages();

});

loadMessages();