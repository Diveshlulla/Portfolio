function openProject(project){

    let title = document.getElementById("modalTitle");
    let description = document.getElementById("modalDescription");

    if(project === "student"){

        title.innerHTML = "Student Profile Management System";

        description.innerHTML = `
        Technologies Used:
        HTML, CSS, JavaScript, PHP, MySQL

        <br><br>

        Features:
        <ul>
            <li>Role-Based Login System</li>
            <li>Achievement Upload Module</li>
            <li>Notice Management</li>
            <li>Student Dashboard</li>
        </ul>
        `;

    }

    else if(project === "cutoff"){

        title.innerHTML = "College Cutoff Predictor";

        description.innerHTML = `
        Technologies Used:
        Python, Pandas, Scikit-Learn, Streamlit

        <br><br>

        Features:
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

function closeProject(){
    document.getElementById("projectModal").style.display = "none";
}

function showEducation(id){

    let sections = document.querySelectorAll(".edu-info");
    let tabs = document.querySelectorAll(".edu-tab");

    sections.forEach(section=>{
        section.classList.remove("active-edu");
    });

    tabs.forEach(tab=>{
        tab.classList.remove("active");
    });

    document.getElementById(id).classList.add("active-edu");

    event.target.classList.add("active");
}

emailjs.init("6lg9AtPL6aYgE4Wd5");

document.getElementById("contact-form").addEventListener("submit", function(event){

    event.preventDefault();

    let params = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value
    };

    emailjs.send(
    "service_atr2qux",
    "template_f07dxjw",
    params
)
    .then(function(){

        alert("Message Sent Successfully!");

        document.getElementById("contact-form").reset();

    })
    .catch(function(error){

    console.log("FULL ERROR:", error);

    alert(error.text);

});

});