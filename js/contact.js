
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const messageInput = document.getElementById("message");
    const charCount = document.getElementById("charCount");
    const attachment = document.getElementById("attachment");
    const fileName = document.getElementById("fileName");
    const formMessage = document.getElementById("formMessage");

    const MAX_FILE_SIZE = 5 * 1024 * 1024;
    const BUCKET_NAME = "contact-attachments";

    // Character counter
    messageInput.addEventListener("input", () => {
        charCount.textContent = messageInput.value.length;
    });

    // File validation
    attachment.addEventListener("change", () => {
        const file = attachment.files[0];

        if (!file) {
            fileName.textContent = "";
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            alert("File size must be less than 5MB.");
            attachment.value = "";
            fileName.textContent = "";
            return;
        }

        fileName.textContent = "Selected: " + file.name;
    });

    // Show status message
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.style.color =
            type === "success" ? "#078457" : "#dc3545";
    }

    // Form submission
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const subject = document.getElementById("subject").value;
        const message = messageInput.value.trim();
        const file = attachment.files[0];

        if (!name || !email || !subject || !message) {
            showMessage("Please fill in all required fields.", "error");
            return;
        }

        if (message.length > 500) {
            showMessage("Message must not exceed 500 characters.", "error");
            return;
        }

        if (file && file.size > MAX_FILE_SIZE) {
            showMessage("File size must be less than 5MB.", "error");
            return;
        }

        if (!window.supabaseClient) {
            showMessage("Supabase connection not found. Check supabase.js.", "error");
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            let attachmentPath = null;

            // Upload attachment to Supabase Storage
            if (file) {
                const safeFileName = file.name.replace(
                    /[^a-zA-Z0-9._-]/g,
                    "_"
                );

                attachmentPath =
                    `contact/${Date.now()}-${safeFileName}`;

                const { error: uploadError } =
                    await window.supabaseClient.storage
                        .from(BUCKET_NAME)
                        .upload(attachmentPath, file, {
                            cacheControl: "3600",
                            upsert: false,
                            contentType: file.type || "application/octet-stream"
                        });

                if (uploadError) {
                    throw uploadError;
                }
            }

            // Save contact details in database
            const { error: insertError } =
                await window.supabaseClient
                    .from("contact_messages")
                    .insert({
                        full_name: name,
                        email: email,
                        mobile: mobile || null,
                        subject: subject,
                        message: message,
                        attachment_path: attachmentPath
                    });

            if (insertError) {
                throw insertError;
            }

            showMessage(
                "Thank you! Your message has been sent successfully.",
                "success"
            );

            contactForm.reset();
            charCount.textContent = "0";
            fileName.textContent = "";

        } catch (error) {
            console.error("Contact form error:", error);

            showMessage(
                error.message || "Failed to send message. Please try again.",
                "error"
            );

        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML =
                'Send Message <i class="fa-solid fa-arrow-right"></i>';
        }
    });
});
