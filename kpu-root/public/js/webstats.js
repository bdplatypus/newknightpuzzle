function showStats(data) {
    let main = document.getElementById("main");
    let ml = `
    <div class="division-h">
        <p>Date</p>
        <p>Total unique</p>
        <p>Perfect unique</p>
    </div>`;
    for (let date in data.done) {
        let total = data["done"][date].length;
        let perfect = data["done-perfect"][date].length;
        ml += `
        <div class="division-h">
            <div class="bold-circle empty">${date}</div>
            <div class="bold-circle done">${total}</div>
            <div class="bold-circle freeze">${perfect}</div>
        </div>`;
    }
    main.innerHTML = ml;
}

function getStats() {
    fetch("/stats", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: "{}",
    })
    .then(response => response.json())
    .then(response => {
        showStats(response);
    })
    .catch(error => {
        console.error("Error getting webstats: ", error);
    })
}

getStats();