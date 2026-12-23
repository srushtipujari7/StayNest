console.log("CSRF Upload Script Loaded");

document.querySelectorAll(".csrf-upload-form")
    .forEach((form) => {

        console.log("CSRF Form Found:", form.action);

        form.addEventListener("submit", async (event) => {

            event.preventDefault();

            console.log("Form Submit Event Triggered");

            if (!form.checkValidity()) {
                form.classList.add("was-validated");
                return;
            }

            const submitButton =
                form.querySelector('button[type="submit"]');

            const formData = new FormData(form);

            const csrfToken = formData.get("_csrf");

            // Debugging
            console.log("Form Action:", form.action);

            console.log(
                "CSRF Token Available:",
                Boolean(csrfToken)
            );

            if (!csrfToken) {
                alert("Security token missing. Refresh the page.");
                return;
            }

            formData.delete("_csrf");

            if (submitButton) {
                submitButton.disabled = true;
            }

            try {

                const response = await fetch(form.action, {

                    method: "POST",

                    credentials: "same-origin",

                    headers: {
                        "X-CSRF-Token": csrfToken
                    },

                    body: formData

                });

                console.log("Response Status:", response.status);
                console.log("Redirected:", response.redirected);

                if (response.redirected) {

                    window.location.assign(response.url);

                } else if (!response.ok) {

                    alert(
                        "Request failed. Refresh the page and try again."
                    );

                } else {

                    window.location.assign("/listings");

                }

            } catch (error) {

                console.error(error);

                alert("Something went wrong. Please try again.");

            } finally {

                if (submitButton) {
                    submitButton.disabled = false;
                }

            }

        });

    });