
const services = [
    {
        id: "cleaning",
        name: "Home Cleaning",
        price: 799
    },
    {
        id: "plumbing",
        name: "Plumbing",
        price: 599
    },
    {
        id: "electrical",
        name: "Electrical Service",
        price: 999
    }
];

const container = document.getElementById("service-list");
const select = document.getElementById("service");

services.forEach(service => {

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
        <h3>${service.name}</h3>
        <p>Professional ${service.name} service</p>
        <p>Price: ₹${service.price}</p>
    `;

    container.appendChild(card);

    const option = document.createElement("option");

    option.value = service.id;
    option.textContent =
        service.name + " - ₹" + service.price;

    select.appendChild(option);
});

const dateInput = document.getElementById("date");

const today = new Date();

dateInput.min = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    const name = this.elements["name"].value.trim();

    if (name.length < 2) {
        event.preventDefault();
        alert("Please enter a valid name.");
    }

    if (dateInput.value < dateInput.min) {
        event.preventDefault();
        alert("Please select today or a future date.");
    }
});
