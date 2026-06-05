

document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let package = document.getElementById("package").value;
    let message = document.getElementById("message").value;

    let text =
`👰 New Booking Received

Name: ${name}
Phone: ${phone}
Date: ${date}
Package: ${package}
Details: ${message}`;

    localStorage.setItem("lastBooking", text);

    window.location.href = "thankyou.html";
});