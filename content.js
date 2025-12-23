const userData = {
  name: "Aditya Semalti",
  email: "aditya@example.com",
  phone: "9876543210",
  skills: "MERN Stack Developer with experience in React, Node.js, MongoDB"
};

chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "AUTOFILL_FORM") {
    autofillForm();
  }
});

function autofillForm() {
  const inputs = document.querySelectorAll("input, textarea");

  inputs.forEach((field) => {
    const placeholder = field.placeholder?.toLowerCase() || "";
    const nameAttr = field.name?.toLowerCase() || "";
    const idAttr = field.id?.toLowerCase() || "";

    const combined = placeholder + nameAttr + idAttr;

    if (combined.includes("name")) {
      field.value = userData.name;
    }

    if (combined.includes("email")) {
      field.value = userData.email;
    }

    if (combined.includes("phone") || combined.includes("mobile")) {
      field.value = userData.phone;
    }

    if (
      combined.includes("skill") ||
      combined.includes("experience") ||
      field.tagName === "TEXTAREA"
    ) {
      field.value = userData.skills;
    }
  });

  alert("Form autofilled successfully ✅");
}
