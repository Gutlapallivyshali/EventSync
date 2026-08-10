import {
    db,
    doc,
    getDoc,
    getDocs,
    collection,
    updateDoc
} from "./firebase.js";

const params = new URLSearchParams(window.location.search);

const requestId = params.get("id");


console.log("Request ID:", requestId);


// =======================
// LOAD DETAILS FROM FIREBASE
// =======================

async function loadRequestDetails() {

    try {

        const requestRef = doc(
            db,
            "hall_requests",
            requestId
        );


        const snapshot = await getDoc(requestRef);


        if(snapshot.exists()) {


            const data = snapshot.data();


            document.getElementById("coordinatorName").innerText =
                data.faculty;


            document.getElementById("club").innerText =
                data.club;


            document.getElementById("eventName").innerText =
                data.eventName;


            document.getElementById("description").innerText =
                data.description;


            document.getElementById("date").innerText =
                data.eventDate;


            document.getElementById("time").innerText =
                data.fromTime + " - " + data.toTime;


            document.getElementById("venue").innerText =
                data.hall;


            document.getElementById("participants").innerText =
                data.participants;


            document.getElementById("faculty").innerText =
                data.faculty;


            const statusElement =
                document.getElementById("status");


            statusElement.innerText =
                data.status;


            statusElement.className =
                data.status.toLowerCase();


        }


    }

    catch(error) {

        console.log(error);

    }

}


loadRequestDetails();



// =======================
// APPROVE / REJECT
// =======================
// =======================
// APPROVE / REJECT
// =======================

async function updateStatus(status) {
        alert("Approve button clicked");

    try {

        const requestRef = doc(db, "hall_requests", requestId);

        const snapshot = await getDoc(requestRef);

        if (!snapshot.exists()) {

            alert("Request not found");

            return;

        }

        const data = snapshot.data();

        await updateDoc(requestRef, {

            status: status

        });
        alert(data.hall);



const hallsSnapshot = await getDocs(collection(db, "halls"));

for (const hallDoc of hallsSnapshot.docs) {

    alert(hallDoc.data().hall);

    if (hallDoc.data().hall === data.hall) {

        await updateDoc(
            doc(db, "halls", hallDoc.id),
            {
                status: status === "Approved"
                    ? "booked"
                    : "available"
            }
        );

        alert("Hall Updated");
        break;
    }
}

alert("Request " + status + " Successfully!");

window.location.href = "hall_requests.html";
    }

    catch(error){

        console.log(error);

        alert(error.message);

    }

}

function goBack(){

    window.location.href="hall_requests.html";

}

window.updateStatus=updateStatus;

window.goBack=goBack;

window.goBack = goBack;