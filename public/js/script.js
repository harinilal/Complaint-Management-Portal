
const complaintForm = document.getElementById("complaintForm");

complaintForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const complaint = {
        name: document.getElementById("name").value.trim(),
        employeeId: document.getElementById("employeeId").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        location: document.getElementById("location").value.trim(),
        department: document.getElementById("department").value.trim(),
        equipment: document.getElementById("equipment").value.trim(),
        description: document.getElementById("description").value.trim(),
        priority: document.getElementById("priority").value
    };

    // Check required fields
    const requiredFields = [
        ["name", "Employee Name"],
        ["employeeId", "Employee ID"],
        ["email", "Email"],
        ["mobile", "Mobile Number"],
        ["location", "Location"],
        ["department", "Department"],
        ["equipment", "Equipment"],
        ["description", "Description"],
        ["priority", "Priority"]
    ];

    for (const [field, label] of requiredFields) {
        if (!complaint[field]) {
            alert("Please enter " + label + ".");
            document.getElementById(field).focus();
            return;
        }
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(complaint.email)) {
        alert("Please enter a valid email address.");
        document.getElementById("email").focus();
        return;
    }

    // Validate mobile number
    const mobileDigits = complaint.mobile.replace(/\D/g, "");
    const validMobile = /^(\d{10}|91\d{10})$/.test(mobileDigits);

    if (!validMobile) {
        alert("Please enter a valid 10-digit mobile number.");
        document.getElementById("mobile").focus();
        return;
    }

    try {
        const response = await fetch("/api/complaints", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(complaint)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to submit complaint.");
        }

        document.querySelector(".complaint-form").style.display = "none";

        document.getElementById("displayComplaintId").textContent =
            "#" + result.complaintId;

        document.getElementById("successScreen").style.display = "block";

    } catch (error) {
        alert("Error submitting complaint: " + error.message);
    }
});
