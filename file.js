const contactForm = document.getElementById("contactForm");
const messageOutput = document.getElementById("message");
const submitButton = contactForm.querySelector("button[type='submit']");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    messageOutput.textContent = "";

    if (contactForm.action.includes("your-email@example.com")) {
        messageOutput.textContent = "Please replace the placeholder email in the form action with your real email address.";
        messageOutput.style.color = "#ffb3b3";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const formData = new FormData(contactForm);
    try {
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            body: formData,
            headers: {
                Accept: "application/json",
            },
        });

        let result = null;
        const responseText = await response.text();
        try {
            result = JSON.parse(responseText);
        } catch (parseError) {
            result = null;
        }

        if (response.ok && (result?.success === "true" || response.status === 200)) {
            messageOutput.textContent = "Message sent! I will reply soon.";
            messageOutput.style.color = "#8ef3a8";
            contactForm.reset();
        } else {
            throw new Error("Submission failed: " + responseText);
        }
    } catch (error) {
        console.error(error);
        messageOutput.textContent = "Sorry, there was a problem sending your message. Please try again or email me directly at mauricembugua00@gmail.com.";
        messageOutput.style.color = "#ffb3b3";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});