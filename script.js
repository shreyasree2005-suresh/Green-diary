/* =====================================================
   SMART WASTE DIARY
   JAVASCRIPT
===================================================== */


/* ================= DATA ================= */

let wasteRecords =
    JSON.parse(localStorage.getItem("wasteRecords")) || [];


/* ================= ELEMENTS ================= */

const wasteForm = document.getElementById("wasteForm");

const wasteName = document.getElementById("wasteName");

const wasteCategory =
    document.getElementById("wasteCategory");

const quantity =
    document.getElementById("quantity");

const wasteDate =
    document.getElementById("wasteDate");

const wasteTableBody =
    document.getElementById("wasteTableBody");

const emptyState =
    document.getElementById("emptyState");


/* ================= DATE ================= */

const today = new Date();

const formattedToday =
    today.toISOString().split("T")[0];

wasteDate.value = formattedToday;


/* ================= ADD WASTE ================= */

wasteForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        wasteName.value.trim();

    const category =
        wasteCategory.value;

    const qty =
        Number(quantity.value);

    const date =
        wasteDate.value;


    /* VALIDATION */

    if (
        name === "" ||
        category === "" ||
        qty <= 0 ||
        date === ""
    ) {

        alert("Please fill in all the details.");

        return;

    }


    /* CREATE RECORD */

    const newRecord = {

        id: Date.now(),

        name: name,

        category: category,

        quantity: qty,

        date: date

    };


    /* ADD RECORD */

    wasteRecords.push(newRecord);


    /* SAVE */

    saveData();


    /* UPDATE WEBSITE */

    displayRecords();

    updateStatistics();


    /* RESET FORM */

    wasteForm.reset();

    wasteDate.value = formattedToday;


    /* SUCCESS MESSAGE */

    alert("Waste successfully added to your diary! 🌱");

});


/* ================= DISPLAY RECORDS ================= */

function displayRecords() {

    wasteTableBody.innerHTML = "";


    if (wasteRecords.length === 0) {

        emptyState.style.display = "block";

        return;

    }


    emptyState.style.display = "none";


    /* NEWEST FIRST */

    const sortedRecords =
        [...wasteRecords].reverse();


    sortedRecords.forEach(function(record) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${formatDate(record.date)}
            </td>

            <td>
                <strong>${escapeHTML(record.name)}</strong>
            </td>

            <td>
                <span class="category-badge">
                    ${record.category}
                </span>
            </td>

            <td>
                ${record.quantity}
            </td>

            <td>

                <button
                    class="delete-button"
                    onclick="deleteRecord(${record.id})"
                >
                    Delete
                </button>

            </td>

        `;


        wasteTableBody.appendChild(row);

    });

}


/* ================= FORMAT DATE ================= */

function formatDate(dateString) {

    const date =
        new Date(dateString + "T00:00:00");


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* ================= DELETE RECORD ================= */

function deleteRecord(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this record?"
        );


    if (!confirmed) {

        return;

    }


    wasteRecords =
        wasteRecords.filter(
            record => record.id !== id
        );


    saveData();

    displayRecords();

    updateStatistics();

}


/* ================= CLEAR DIARY ================= */

function clearDiary() {

    if (wasteRecords.length === 0) {

        alert("Your diary is already empty.");

        return;

    }


    const confirmed =
        confirm(
            "Are you sure you want to clear your entire diary?"
        );


    if (!confirmed) {

        return;

    }


    wasteRecords = [];


    saveData();

    displayRecords();

    updateStatistics();

}


/* ================= STATISTICS ================= */

function updateStatistics() {

    let total = 0;

    let plastic = 0;

    let organic = 0;

    let paper = 0;


    wasteRecords.forEach(function(record) {

        total += record.quantity;


        if (record.category === "Plastic") {

            plastic += record.quantity;

        }


        if (record.category === "Organic") {

            organic += record.quantity;

        }


        if (record.category === "Paper") {

            paper += record.quantity;

        }

    });


    document.getElementById(
        "totalWaste"
    ).textContent = total;


    document.getElementById(
        "plasticWaste"
    ).textContent = plastic;


    document.getElementById(
        "organicWaste"
    ).textContent = organic;


    document.getElementById(
        "paperWaste"
    ).textContent = paper;

}


/* ================= SAVE DATA ================= */

function saveData() {

    localStorage.setItem(
        "wasteRecords",
        JSON.stringify(wasteRecords)
    );

}


/* ================= SAFE TEXT ================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* ================= NAVIGATION ================= */

function scrollToAddWaste() {

    document
        .getElementById("add-waste")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function scrollToDiary() {

    document
        .getElementById("diary")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ================= INITIAL LOAD ================= */

displayRecords();

updateStatistics();