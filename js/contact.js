
document.addEventListener("DOMContentLoaded", () => {
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const attachment = document.getElementById("attachment");
  const fileName = document.getElementById("fileName");
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  // Character counter
  messageInput.addEventListener("input", () => {
    charCount.textContent = messageInput.value.length;
  });

  // File upload validation (5MB maximum)
  attachment.addEventListener("change", () => {
    const file = attachment.files[0];

    if (!file) {
      fileName.textContent = "";
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      alert("File size must be less than 5MB.");
      attachment.value = "";
      fileName.textContent = "";
      return;
    }

    fileName.textContent = "Selected: " + file.name;
  });

  // Form submission - Supabase
contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = messageInput.value.trim();

    if (!name || !email || !subject || !message) {
        formMessage.textContent = "Please fill in all required fields.";
        formMessage.style.color = "#dc3545";
        return;
    }

    if (message.length > 500) {
        formMessage.textContent = "Message must not exceed 500 characters.";
        formMessage.style.color = "#dc3545";
        return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
        const { data, error } = await window.supabaseClient
            .from("contact_messages")
            .insert([
                {
                    full_name: name,
                    email: email,
                    subject: subject,
                    message: message
                }
            ]);

        if (error) {
            throw error;
        }

        formMessage.textContent =
            "Thank you! Your message has been sent successfully.";
        formMessage.style.color = "#078457";

        contactForm.reset();
        charCount.textContent = "0";
        fileName.textContent = "";

    } catch (error) {
        console.error("Contact form error:", error);

        formMessage.textContent =
            "Failed to send message. Please try again.";
        formMessage.style.color = "#dc3545";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});
});