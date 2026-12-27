function downloadCSV() {
    let csv = 'game,score\n';
    const points = JSON.parse(localStorage.getItem("chartData")) || [];
    points.forEach(point => {
        csv += `${point.x},${point.y}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'dive-scores.csv';
    a.click();

    URL.revokeObjectURL(url);
}

function downloadSeedQuest() {
    let txt = "value,date\n"
    const points = JSON.parse(localStorage.getItem("seedQuest")) || [];
    points.forEach(point => {
        txt += `${point.value},${point.date.toLocaleString([], {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
})}\n`;
    });
    const blob = new Blob([txt], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'seed-quest.csv';
    a.click();

    URL.revokeObjectURL(url);
}

function copySeedsSeen() {

    var q = game.tilesSeen;

    navigator.clipboard.writeText("[" + q.join(", ") + "]");
}

function resetData() {
    game.actuator.score_points = []
    game.actuator.seedquest = [{date:new Date(), value:2}]
    localStorage.setItem("chartData", JSON.stringify(game.actuator.score_points));
    localStorage.setItem("seedQuest", JSON.stringify(game.actuator.seedquest));

    game.actuator.refreshChart()
    game.actuator.updateAo10()
    game.actuator.clearContainer(document.querySelector(".seed-quest"));
}

function downloadGame() {
    var replayString = "";
    for (var i in game.actuator.moves) {
        const g = game.actuator.moves[i];
        if (i == 0) replayString += g.starttilespawn[0][0] + "," + g.starttilespawn[0][1] + "," +g.starttilespawn[1][0] + "," + g.starttilespawn[1][1] + ";"
        else {
            replayString += `${g.dir},${g.tilespawn[0]},${g.tilespawn[1]},${g.tilespawn[2]};`
        }
    }
    const blob = new Blob([replayString], { type: 'text' })
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dive-game.txt';
    a.click();

    URL.revokeObjectURL(url);
}
function uploadGame() {
    const input = document.getElementById('fileInput');
    input.click();
    input.addEventListener('change', async () => {
        const file = input.files[0];
        if (!file) return;
        console.log(file.name, file.size, file.type);
        const text = await file.text();
        game.actuator.generateMoveList(text);
    });
}