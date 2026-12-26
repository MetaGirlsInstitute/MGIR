
const admissionForm = document.getElementById("admissionForm");
if (admissionForm) {
  admissionForm.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");
    if (feedback) feedback.textContent = "Thank you. This is a front-end demo; connect a secure form service to receive inquiries.";
    admissionForm.reset();
  });
}
