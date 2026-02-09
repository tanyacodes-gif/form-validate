function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();
    let error = document.getElementById("error");

    error.innerHTML = "";
    if (name === "" || email === "" || phone === "" || message === "") {
        error.innerHTML = "All fields are required!";
        return false;
    }
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        error.innerHTML = "Please enter a valid email!";
        return false;
    }
    if (phone.length !== 10 || isNaN(phone)) {
        error.innerHTML = "Phone number must be 10 digits!";
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}
