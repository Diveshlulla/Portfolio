function openProject(project) {
    const title = document.getElementById("modalTitle");
    const description = document.getElementById("modalDescription");

    if (project === "billing") {
        title.textContent = "Billing, Ledger & Invoice Management System";
        description.innerHTML = `
            <strong>Technologies Used:</strong>
            Python, Flask, SQLite, Jinja2, HTML5, CSS3, JavaScript, PyInstaller
            <br><br>
            <strong>Features:</strong>
            <ul>
                <li>Multi-page invoicing with searchable dropdowns &amp; live calculations</li>
                <li>FIFO payment settlement &amp; automatic bill recalculation</li>
                <li>2-up PDF/HTML printing, date-range ledgers &amp; bulk ZIP/CSV export</li>
                <li>PBKDF2-HMAC-SHA256 auth, .db backup/restore &amp; 11 automated tests</li>
            </ul>
        `;
    } else if (project === "student") {
        title.textContent = "Student Profile Management System";
        description.innerHTML = `
            <strong>Technologies Used:</strong>
            HTML, CSS, JavaScript, PHP, MySQL
            <br><br>
            <strong>Features:</strong>
            <ul>
                <li>Role-Based Login System</li>
                <li>Achievement Upload Module</li>
                <li>Notice Management</li>
                <li>Student Dashboard</li>
            </ul>
        `;
    } else if (project === "cutoff") {
        title.textContent = "College Cutoff Predictor";
        description.innerHTML = `
            <strong>Technologies Used:</strong>
            Python, Pandas, Scikit-Learn, Streamlit
            <br><br>
            <strong>Features:</strong>
            <ul>
                <li>87.36% Accuracy</li>
                <li>Historical Data Analysis</li>
                <li>Machine Learning Model</li>
                <li>Real-Time Prediction</li>
            </ul>
        `;
    }

    document.getElementById("projectModal").style.display = "flex";
}

function closeProject() {
    document.getElementById("projectModal").style.display = "none";
}

function handleModalBackdrop(event) {
    if (event.target.id === "projectModal") {
        closeProject();
    }
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProject();
    }
});

function showEducation(id, clickedBtn) {
    const sections = document.querySelectorAll(".edu-info");
    const tabs = document.querySelectorAll(".edu-tab");

    sections.forEach((section) => section.classList.remove("active-edu"));
    tabs.forEach((tab) => tab.classList.remove("active"));

    document.getElementById(id).classList.add("active-edu");
    if (clickedBtn) {
        clickedBtn.classList.add("active");
    }
}

// Smooth scroll reveal animation
const revealSections = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );
    revealSections.forEach((sec) => observer.observe(sec));
} else {
    revealSections.forEach((sec) => sec.classList.add("visible"));
}

// EmailJS Contact Form
if (typeof emailjs !== "undefined") {
    emailjs.init("6lg9AtPL6aYgE4Wd5");
}

const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (typeof emailjs === "undefined") {
            formStatus.textContent = "Email service failed to load. Please email directly.";
            formStatus.className = "form-status error";
            return;
        }

        const params = {
            from_name: document.getElementById("name").value.trim(),
            from_email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            message: document.getElementById("message").value.trim(),
        };

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        formStatus.textContent = "";
        formStatus.className = "form-status";

        emailjs
            .send("service_atr2qux", "template_f07dxjw", params)
            .then(function () {
                formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
                formStatus.className = "form-status success";
                contactForm.reset();
            })
            .catch(function (error) {
                console.error("EmailJS Error:", error);
                formStatus.textContent = "Could not send message: " + (error.text || "Please try again.");
                formStatus.className = "form-status error";
            })
            .finally(function () {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            });
    });
}
