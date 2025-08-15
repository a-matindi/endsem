let events = JSON.parse(localStorage.getItem("events")) || [
    { name: "Cultural Day", date: "2025-10-11", venue: "Main Hall", slots: 3 },
    { name: "Tech Talk", date: "2025-09-15", venue: "Auditorium", slots: 3 },
    { name: "Sports Fest", date: "2025-09-12", venue: "Sports Ground", slots: 3 },
    { name: "Career Fair", date: "2025-09-03", venue: "Conference Room", slots: 2 },
    { name: "Music Night", date: "2025-08-25", venue: "Student Center", slots: 1 }
];

const eventTableBody = document.getElementById("eventTableBody");
const eventSelect = document.getElementById("eventSelect");
const formMessage = document.getElementById("formMessage");

function renderEvents() {
    eventTableBody.innerHTML = "";
    eventSelect.innerHTML = "";
    events.forEach((event, index) => {

        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${event.name}</td>
            <td>${event.date}</td>
            <td>${event.venue}</td>
            <td id="slots-${index}">${event.slots}</td>
            <td>
                <button 
                    ${event.slots === 0 ? "disabled" : ""} 
                    onclick="registerFromTable(${index})">
                    ${event.slots === 0 ? "Fully Booked" : "Register"}
                </button>
            </td>
        `;
        eventTableBody.appendChild(row);

        if (event.slots > 0) {
            let option = document.createElement("option");
            option.value = event.name;
            option.textContent = event.name;
            eventSelect.appendChild(option);
        }
    });
    localStorage.setItem("events", JSON.stringify(events));
}

function registerFromTable(index) {
    if (events[index].slots > 0) {
        events[index].slots--;
        alert(`Successfully registered for ${events[index].name}`);
        renderEvents();
    }
}

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name").value.trim();
    let studentId = document.getElementById("studentId").value.trim();
    let selectedEvent = document.getElementById("eventSelect").value;

    if (!name || !studentId || !selectedEvent) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
        return;
    }

    let eventIndex = events.findIndex(e => e.name === selectedEvent);
    if (eventIndex >= 0 && events[eventIndex].slots > 0) {
        events[eventIndex].slots--;
        localStorage.setItem("events", JSON.stringify(events));
        formMessage.innerHTML = `<strong>Success!</strong> ${name} (ID: ${studentId}) registered for ${selectedEvent}.`;
        formMessage.style.color = "green";
        renderEvents();
    } else {
        formMessage.textContent = "Selected event is fully booked.";
        formMessage.style.color = "red";
    }
});

renderEvents();
