import {
    db,
    collection,
    getDocs
} from "./firebase.js";


async function loadDashboardCounts(){


    try{


        const snapshot = await getDocs(
            collection(db,"hall_requests")
        );


        let approved = 0;
        let rejected = 0;
        let pending = 0;
        let total = snapshot.size;



        snapshot.forEach((doc)=>{


            const data = doc.data();


            if(data.status === "Approved"){

                approved++;

            }


            else if(data.status === "Rejected"){

                rejected++;

            }


            else{

                pending++;

            }


        });



        document.querySelector(".approved-count").innerHTML =
            approved;


        document.querySelector(".rejected-count").innerHTML =
            rejected;



        console.log({
            total,
            pending,
            approved,
            rejected
        });


    }


    catch(error){

        console.log(error);

    }


}


loadDashboardCounts();