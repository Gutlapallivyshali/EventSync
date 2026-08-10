import {
    db,
    collection,
    getDocs
} from "./firebase.js";


console.log("Hall Requests JS Loaded");
console.log("Firebase DB:", db);


const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const tableBody = document.getElementById("requestTable");


console.log(searchInput);
console.log(statusFilter);
console.log(tableBody);


// ==========================
// LOAD REQUESTS FROM FIREBASE
// ==========================

async function loadRequests() {

    try {

        tableBody.innerHTML = "";

        const querySnapshot = await getDocs(
            collection(db, "hall_requests")
        );
        console.log("Documents found:", querySnapshot.size);
        
querySnapshot.forEach((doc) => {
    console.log(doc.id, doc.data());
});


        console.log("Documents found:", querySnapshot.size);


        let count = 1;

let total = 0;
let pending = 0;
let approved = 0;
let rejected = 0;
        querySnapshot.forEach((doc) => {


            console.log(doc.id, doc.data());


            const data = doc.data();
            total++;

if (data.status === "Pending") {
    pending++;
}
else if (data.status === "Approved") {
    approved++;
}
else if (data.status === "Rejected") {
    rejected++;
}


            tableBody.innerHTML += `

            <tr>

                <td>${count++}</td>

                <td>${data.faculty || "-"}</td>

                <td>${data.club || "-"}</td>

                <td>${data.eventName || "-"}</td>

                <td>${data.hall || "-"}</td>

                <td>${data.eventDate || "-"}</td>

                <td>
                    ${data.fromTime || "-"} - ${data.toTime || "-"}
                </td>


                <td>
                    <span class="${(data.status || "Pending").toLowerCase()}">
                        ${data.status || "Pending"}
                    </span>
                </td>


                <td>

                    <a 
                    href="request_details.html?id=${doc.id}" 
                    class="view-btn">
                        View
                    </a>

                </td>


            </tr>

            `;


        });

document.getElementById("totalCount").innerText = total;
document.getElementById("pendingCount").innerText = pending;
document.getElementById("approvedCount").innerText = approved;
document.getElementById("rejectedCount").innerText = rejected;

    }

    catch(error) {

        console.error("Firebase Error:", error);

    }

}


// Load when page opens
loadRequests();




// ==========================
// SEARCH & FILTER
// ==========================


function filterTable() {


    const search = searchInput.value.toLowerCase();

    const status = statusFilter.value;


    const rows = document.querySelectorAll("#requestTable tr");


    rows.forEach(row => {


        const text = row.innerText.toLowerCase();


        const statusElement = row.querySelector("span");


        const rowStatus = statusElement 
            ? statusElement.innerText 
            : "";


        const matchSearch = text.includes(search);


        const matchStatus =
            status === "All" || rowStatus === status;



        row.style.display =
            (matchSearch && matchStatus)
            ? ""
            : "none";


    });


}




searchInput.addEventListener(
    "keyup",
    filterTable
);


statusFilter.addEventListener(
    "change",
    filterTable
);




// ==========================
// FILTER FROM DASHBOARD URL
// ==========================


const params = new URLSearchParams(
    window.location.search
);


const filterStatus = params.get("status");


if(filterStatus){

    statusFilter.value = filterStatus;

}