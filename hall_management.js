// ===========================================
// HALL MANAGEMENT SYSTEM
// PART 1
// ===========================================


// ===============================
// FIREBASE IMPORT
// ===============================

import {

    db,
    collection,
    getDocs,
    addDoc,
    doc,
    updateDoc,
    deleteDoc

} from "./firebase.js";


// ===============================
// HALL DATA
// ===============================

let halls = [];



// ===============================
// LOAD HALLS FROM FIRESTORE
// ===============================

async function loadHalls(){

    try{

        halls = [];

        const snapshot = await getDocs(
            collection(db,"halls")
        );


        snapshot.forEach((document)=>{

            halls.push({

                id: document.id,
                ...document.data()

            });

        });



        loadTable(halls);

        updateStatistics();


    }
    catch(error){

        console.error(
            "Error loading halls:",
            error
        );

    }

}



// ===============================
// TABLE
// ===============================


const table =
document.getElementById("hallTable");



function loadTable(data){


    if(!table)
        return;



    table.innerHTML="";



    data.forEach((hall,index)=>{


        table.innerHTML += `


        <tr>


        
<td>
${hall.hall || hall.hallName || hall.name || "N/A"}
</td>

        <td>
        ${hall.capacity || "-"}
        </td>


        <td>


        <button class="${hall.status}">

        ${
        hall.status=="booked"
        ?
        "🔴 Booked"
        :
        "🟢 Available"
        }


        </button>


        </td>



        <td>


        <button 
        class="viewBtn"
        onclick="viewHall('${hall.id}')">

        View

        </button>



        <button
        class="editBtn"
        onclick="editHall('${hall.id}')">

        Edit

        </button>



        </td>


        </tr>


        `;



    });


}




// ===============================
// SEARCH
// ===============================


const searchBox =
document.getElementById("searchHall");



if(searchBox){


searchBox.addEventListener(
"keyup",
function(){


let value =
this.value.toLowerCase();



let result =
halls.filter(
hall =>
hall.hall
.toLowerCase()
.includes(value)
);



loadTable(result);



});


}




// ===============================
// FILTER
// ===============================


const filter =
document.getElementById("filterStatus");



if(filter){


filter.addEventListener(
"change",
function(){


let value=this.value;



if(value=="all"){

    loadTable(halls);

}

else{


loadTable(

halls.filter(
hall =>
hall.status==value
)

);


}



});


}





// LOAD DATA

loadHalls();
// ===========================================
// PART 2
// VIEW + EDIT + DELETE HALL
// ===========================================



// ===============================
// VIEW HALL MODAL
// ===============================


const viewModal =
document.getElementById("viewModal");


const closeView =
document.getElementById("closeModal");



if(closeView && viewModal){


closeView.onclick=function(){

    viewModal.style.display="none";

};


}




const closeButton =
document.querySelector(".close");



if(closeButton && viewModal){


closeButton.onclick=function(){

    viewModal.style.display="none";

};


}




// ===============================
// VIEW FUNCTION
// ===============================


async function viewHall(id) {

    const hall = halls.find(h => h.id === id);

    if (!hall) return;
    // Find approved booking for this hall
const snapshot = await getDocs(collection(db, "hall_requests"));

let booking = null;

snapshot.forEach((doc) => {

    const data = doc.data();

    if (
        data.hall === hall.hall &&
        data.status === "Approved"
    ) {

        booking = data;

    }

});

    viewModal.style.display = "flex";

    document.getElementById("hallName").innerHTML =
        hall.hall || hall.hallName || hall.name;

    document.getElementById("hallCapacity").innerHTML =
        hall.capacity;

    document.getElementById("hallStatus").innerHTML =
        hall.status == "booked"
            ? "🔴 Booked"
            : "🟢 Available";

    document.getElementById("bookedBy").innerHTML =
    booking ? booking.faculty : "-";

document.getElementById("clubName").innerHTML =
    booking ? booking.club : "-";

document.getElementById("eventName").innerHTML =
    booking ? booking.eventName : "-";

document.getElementById("hallDate").innerHTML =
    booking ? booking.eventDate : "-";

document.getElementById("hallTime").innerHTML =
    booking
        ? `${booking.fromTime} - ${booking.toTime}`
        : "-";
}




// ===============================
// EDIT HALL
// ===============================


let editHallId = null;

function editHall(id) {

    editHallId = id;

    const hall = halls.find(h => h.id === id);

    if (!hall) return;

    document.getElementById("editHallName").value =
hall.hall || hall.hallName || hall.name;

    document.getElementById("editCapacity").value =
        hall.capacity;

    document.getElementById("editStatus").value =
        hall.status;

    document.getElementById("editModal").style.display = "flex";
}
const saveEdit = document.getElementById("saveEdit");

if (saveEdit) {

    saveEdit.onclick = async function () {

        if (!editHallId) return;

        await updateDoc(
            doc(db, "halls", editHallId),
            {
                hall: document.getElementById("editHallName").value,
                capacity: Number(document.getElementById("editCapacity").value),
                status: document.getElementById("editStatus").value
            }
        );

        alert("Hall Updated Successfully");

        document.getElementById("editModal").style.display = "none";

        await loadHalls();
    };

}

// ===============================
// CLOSE EDIT MODAL
// ===============================


const closeEdit =
document.getElementById("closeEdit");



if(closeEdit){


closeEdit.onclick=function(){


let modal =
document.getElementById("editModal");


if(modal){

modal.style.display="none";

}


};


}





// ===============================
// DELETE HALL
// ===============================



async function deleteHall(index){


    let confirmDelete =
    confirm(
    "Delete this hall?"
    );



    if(!confirmDelete)
        return;




    let hall =
    halls[index];



    if(!hall)
        return;



    await deleteDoc(

        doc(
            db,
            "halls",
            hall.id
        )

    );



    alert(
    "Hall deleted successfully"
    );



    loadHalls();


}




const deleteButton =
document.getElementById("deleteHall");



if(deleteButton){


deleteButton.onclick=function(){


    deleteHall(halls.findIndex(h => h.id === editHallId));



    let modal =
    document.getElementById("editModal");



    if(modal){

        modal.style.display="none";

    }


};


}




// ===============================
// EXPORT FUNCTIONS FOR HTML
// ===============================


window.viewHall =
viewHall;


window.editHall =
editHall;


window.deleteHall =
deleteHall;
// ===========================================
// PART 3
// CALENDAR SYSTEM (FIXED)
// ===========================================

// ===============================
// CALENDAR DATA FROM FIRESTORE
// ===============================

let calendarData = {};
async function loadCalendarData() {

    calendarData = {};

    const snapshot = await getDocs(collection(db, "hall_requests"));

    snapshot.forEach((doc) => {

        const data = doc.data();

        if (data.status !== "Approved") return;

        const day = Number(data.eventDate.split("-")[2]);

        if (!calendarData[day]) {

            calendarData[day] = {
                bookedHalls: [],
                available: []
            };

        }

        if (!calendarData[day].bookedHalls.includes(data.hall)) {

            calendarData[day].bookedHalls.push(data.hall);

            calendarData[day].available.push({
                hall: data.hall,
                time: `${data.fromTime} - ${data.toTime}`
            });

        }

    });

    Object.keys(calendarData).forEach(day => {

        const booked = calendarData[day].bookedHalls.length;

        if (booked === 0) {
            calendarData[day].status = "green";
        }
        else if (booked < 5) {
            calendarData[day].status = "yellow";
        }
        else {
            calendarData[day].status = "red";
        }

    });

}
// ===============================
// CALENDAR DATA
// ===============================




let currentMonth = 6;
let currentYear = 2026;



const months=[

"January",
"February",
"March",
"April",
"May",
"June",
"July",
"August",
"September",
"October",
"November",
"December"

];




// ===============================
// GENERATE CALENDAR
// ===============================


function generateCalendar(){



const calendar =
document.getElementById("calendar");



if(!calendar)
return;



calendar.innerHTML="";



let days = 
new Date(
currentYear,
currentMonth+1,
0
)
.getDate();




for(
let i=1;
i<=days;
i++
){



let day =
document.createElement("div");



day.classList.add("day");


day.dataset.day=i;


let data;

if (calendarData[i]) {

    data = calendarData[i];

} else {

    data = {
        status: "green",
        available: []
    };

}
if (data.status == "green") {

    day.classList.add("availableDay");

}
else if (data.status == "yellow") {

    day.classList.add("partialDay");

}
else {

    day.classList.add("bookedDay");

}








day.innerHTML=i;



calendar.appendChild(day);


}




let title =
document.getElementById("monthTitle");



if(title){


title.innerHTML =
months[currentMonth]
+
" "
+
currentYear;


}



}




// LOAD CALENDAR

generateCalendar();




// ===============================
// NEXT MONTH
// ===============================


const nextMonth =
document.getElementById("nextMonth");



if(nextMonth){


nextMonth.onclick=function(){


currentMonth++;



if(currentMonth>11){

currentMonth=0;

currentYear++;

}



generateCalendar();


};


}





// ===============================
// PREVIOUS MONTH
// ===============================


const prevMonth =
document.getElementById("prevMonth");



if(prevMonth){


prevMonth.onclick=function(){


currentMonth--;



if(currentMonth<0){


currentMonth=11;

currentYear--;


}



generateCalendar();


};


}





// ===============================
// CALENDAR CLICK DETAILS
// ===============================


const calendar =
document.getElementById("calendar");



if(calendar){



calendar.addEventListener(
"click",
function(e){



if(
!e.target.classList.contains("day")
)
return;



let day =
e.target.dataset.day;



let data =
calendarData[day] ||
{
status:"green"
};



let title =
document.getElementById(
"calendarTitle"
);



let content =
document.getElementById(
"calendarContent"
);



if(title){

title.innerHTML =
"Date : "
+
day
+
" "
+
months[currentMonth]
+
" "
+
currentYear;

}




if(content){



if (data.status === "green") {

    content.innerHTML = `
        <h2>🟢 All Halls Available</h2>
        <p>All 5 halls are available.</p>
    `;

}
else {

    let html = `
        <h2>Booked Halls</h2>
        <hr>
    `;

    data.available.forEach(item => {

        html += `
            <p><b>${item.hall}</b></p>
            <p>${item.time}</p>
            <hr>
        `;

    });

    if (data.status === "yellow") {

        html += `<p><b>Remaining halls are available.</b></p>`;

    } else {

        html += `<p><b>All halls are booked.</b></p>`;

    }

    content.innerHTML = html;

}

}




let modal =
document.getElementById(
"calendarModal"
);



if(modal){

modal.style.display="flex";

}



});



}





// ===============================
// CLOSE CALENDAR MODAL
// ===============================


const closeCalendar =
document.getElementById(
"closeCalendar"
);



if(closeCalendar){


closeCalendar.onclick=function(){


let modal =
document.getElementById(
"calendarModal"
);



if(modal){

modal.style.display="none";

}


};


}
// ===========================================
// PART 4
// DASHBOARD STATISTICS + FINAL CLEANUP
// ===========================================



// ===============================
// DASHBOARD STATISTICS
// ===============================


function updateStatistics(){



const total =
document.getElementById(
"totalHalls"
);



const available =
document.getElementById(
"availableHalls"
);



const booked =
document.getElementById(
"bookedHalls"
);




let totalCount =
halls.length;



let availableCount =
halls.filter(
hall =>
hall.status=="available"
)
.length;



let bookedCount =
halls.filter(
hall =>
hall.status=="booked"
)
.length;




if(total){

total.innerHTML =
totalCount;

}



if(available){

available.innerHTML =
availableCount;

}



if(booked){

booked.innerHTML =
bookedCount;

}



}





// ===============================
// CLOSE ALL MODALS OUTSIDE CLICK
// ===============================


window.onclick=function(event){



const modals=[


"viewModal",

"editModal",

"historyModal",

"calendarModal"


];



modals.forEach(
(id)=>{


let modal =
document.getElementById(id);



if(
modal &&
event.target==modal
){


modal.style.display="none";


}



});


};





// ===============================
// HISTORY MODAL
// ===============================


function openHistory(){


let modal =
document.getElementById(
"historyModal"
);



if(modal){

modal.style.display="flex";

}


}




function closeHistory(){


let modal =
document.getElementById(
"historyModal"
);



if(modal){

modal.style.display="none";

}


}




const closeHistoryBtn =
document.getElementById(
"closeHistory"
);



if(closeHistoryBtn){


closeHistoryBtn.onclick =
function(){


closeHistory();


};


}




// ===============================
// SYSTEM REFRESH
// ===============================

async function refreshSystem() {

    await loadHalls();

    await loadCalendarData();

    generateCalendar();

    updateStatistics();

}




// ===============================
// EXPORT
// ===============================


window.openHistory =
openHistory;


window.closeHistory =
closeHistory;


window.refreshSystem =
refreshSystem;



console.log(
"Hall Management System Loaded Successfully"
);
async function initialize() {

    await loadHalls();
    await loadCalendarData();
    generateCalendar();
    updateStatistics();

}

initialize();
// ===============================
// ADD HALL
// ===============================

const addHallBtn = document.getElementById("addHallBtn");

if(addHallBtn){

addHallBtn.onclick=function(){

document.getElementById("addHallModal").style.display="flex";

};

}

const closeAddHall=document.getElementById("closeAddHall");

if(closeAddHall){

closeAddHall.onclick=function(){

document.getElementById("addHallModal").style.display="none";

};

}

const saveHall=document.getElementById("saveHall");

if(saveHall){

saveHall.onclick=async function(){

const hallName=document.getElementById("newHallName").value;

const capacity=Number(document.getElementById("newCapacity").value);

if(!hallName || !capacity){

alert("Please fill all fields");

return;

}

await addDoc(collection(db,"halls"),{

hall:hallName,

hallName:hallName,

capacity:capacity,

status:"available"

});

alert("Hall Added Successfully");

document.getElementById("addHallModal").style.display="none";

loadHalls();

};

}