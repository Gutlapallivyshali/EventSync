import {
    db,
    collection,
    getDocs
} from "./firebase.js";


async function loadCoordinatorRequest(){


    try{


        const snapshot = await getDocs(
            collection(db,"hall_requests")
        );


        if(snapshot.empty){

            return;

        }


        let latestRequest = null;



        snapshot.forEach((doc)=>{


            latestRequest = doc.data();


        });



        if(latestRequest){


            document.getElementById("noRequest")
            .classList.add("hidden");


            document.getElementById("eventDetails")
            .classList.remove("hidden");


            document.getElementById("warning")
            .classList.remove("hidden");



            document.getElementById("eventName")
            .innerText =
            latestRequest.eventName;



            document.getElementById("clubName")
            .innerText =
            latestRequest.club;



            document.getElementById("hall")
            .innerText =
            latestRequest.hall;



            document.getElementById("date")
            .innerText =
            latestRequest.eventDate;



            document.getElementById("totalEvents")
            .innerText =
            snapshot.size;



            document.getElementById("requestStatus")
            .innerText =
            latestRequest.status;



            document.getElementById("hallName")
            .innerText =
            latestRequest.hall;



            document.getElementById("eventDate")
            .innerText =
            latestRequest.eventDate;


            const statusElement =
            document.querySelector("#eventDetails .pending");


            if(statusElement){

                statusElement.innerText =
                latestRequest.status;


                statusElement.className =
                latestRequest.status.toLowerCase();

            }


        }


    }


    catch(error){

        console.log(error);

    }


}



loadCoordinatorRequest();
function logout() {

    // Optional: clear login data
    localStorage.removeItem("loggedInCoordinator");

    // Login page ki redirect
    window.location.href = "coordinator_login.html";

}

window.logout = logout;