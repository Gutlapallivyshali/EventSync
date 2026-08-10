import {
    db,
    collection,
    getDocs
} from "./firebase.js";

const tbody = document.getElementById("historyBody");

async function loadHistory() {

    tbody.innerHTML = "";

    const snapshot = await getDocs(collection(db, "hall_requests"));

    snapshot.forEach(doc => {

        const data = doc.data();

        tbody.innerHTML += `

        <tr>

            <td>${data.eventName}</td>

            <td>${data.hall}</td>

            <td>${data.eventDate}</td>

            <td>${data.fromTime} - ${data.toTime}</td>

            <td>${data.status}</td>

        </tr>

        `;

    });

}

loadHistory();