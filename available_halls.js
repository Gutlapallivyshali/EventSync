// ======================================
// Firebase Imports
// ======================================

import {
    db,
    collection,
    getDocs
} from "./firebase.js";


// ======================================
// Hall Details
// ======================================

const halls = [

    {
        name: "A Block Seminar Hall",
        capacity: 150
    },

    {
        name: "B Block Seminar Hall",
        capacity: 120
    },

    {
        name: "C Block Seminar Hall",
        capacity: 200
    },

    {
        name: "Open Auditorium",
        capacity: 500
    },

    {
        name: "Seetha Auditorium",
        capacity: 350
    }

];


// ======================================
// Selected Slot
// ======================================

const selectedDate = localStorage.getItem("selectedDate");
const selectedFrom = localStorage.getItem("selectedFrom");
const selectedTo = localStorage.getItem("selectedTo");

document.getElementById("date").textContent = selectedDate;
document.getElementById("from").textContent = selectedFrom;
document.getElementById("to").textContent = selectedTo;


// ======================================
// Time Overlap Function
// ======================================

function isOverlap(start1, end1, start2, end2) {

    return start1 < end2 && start2 < end1;

}


// ======================================
// Load Available Halls
// ======================================

async function loadAvailableHalls() {

    const tbody = document.getElementById("hallBody");

    tbody.innerHTML = "";

    try {

        const snapshot = await getDocs(collection(db, "hall_requests"));

        let bookedHalls = [];

        snapshot.forEach(doc => {

            const data = doc.data();

            if (
                data.status !== "Rejected" &&
                data.eventDate === selectedDate &&
                isOverlap(
                    selectedFrom,
                    selectedTo,
                    data.fromTime,
                    data.toTime
                )
            ) {

                bookedHalls.push(data.hall);

            }

        });

        const available = halls.filter(hall =>
            !bookedHalls.includes(hall.name)
        );

        if (available.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align:center;color:red;font-weight:bold;">
                        No Halls Available
                    </td>
                </tr>
            `;

            return;

        }

        available.forEach(hall => {

            tbody.innerHTML += `
                <tr>
                    <td>${hall.name}</td>
                    <td>${selectedFrom}</td>
                    <td>${selectedTo}</td>
                    <td>${hall.capacity}</td>
                </tr>
            `;

        });

    }

    catch (error) {

        console.error(error);

        alert(error.message);

    }

}

loadAvailableHalls();