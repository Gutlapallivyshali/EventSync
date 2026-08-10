// ================================
// Firebase Imports
// ================================

import {
    db,
    collection,
    addDoc,
    serverTimestamp
} from "./firebase.js";


// ================================
// Check Hall Availability
// ================================

function checkAvailability() {

    const hall = document.getElementById("hall").value;
    const date = document.getElementById("eventDate").value;
    const fromTime = document.getElementById("fromTime").value;
    const toTime = document.getElementById("toTime").value;

    if (!hall || !date || !fromTime || !toTime) {

        alert("Please select Hall, Date, From Time and To Time.");

        return;

    }

    // Store values for next pages
    localStorage.setItem("selectedHall", hall);
    localStorage.setItem("selectedDate", date);
    localStorage.setItem("selectedFrom", fromTime);
    localStorage.setItem("selectedTo", toTime);

    // Open Available Slots page
    window.location.href = "available_slots.html";

}


// Make function available to HTML onclick
window.checkAvailability = checkAvailability;


// ================================
// Submit Hall Booking Request
// ================================

document.getElementById("bookingForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    try {

        await addDoc(collection(db, "hall_requests"), {

            eventName: document.getElementById("eventName").value,

            club: document.getElementById("club").value,

            category: document.getElementById("category").value,

            hall: document.getElementById("hall").value,

            participants: Number(document.getElementById("participants").value),

            eventDate: document.getElementById("eventDate").value,

            fromTime: document.getElementById("fromTime").value,

            toTime: document.getElementById("toTime").value,

            faculty: document.getElementById("faculty").value,

            description: document.getElementById("description").value,

            status: "Pending",

            createdAt: serverTimestamp()

        });

        alert("✅ Hall Booking Request Submitted Successfully!");

        window.location.href = "coordinator_dashboard.html";

    }

    catch (error) {

        console.error(error);

        alert(error.message);

    }

});