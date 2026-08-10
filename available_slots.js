function submitSlot() {

    const date = document.getElementById("date").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (date === "" || from === "" || to === "") {
        alert("Please fill all the details!");
        return;
    }

    localStorage.setItem("selectedDate", date);
    localStorage.setItem("selectedFrom", from);
    localStorage.setItem("selectedTo", to);

    window.location.href = "available_halls.html";
    window.submitSlot = submitSlot;
}