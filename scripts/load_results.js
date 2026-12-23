
const headerNames = {
    year: "Year",
    month: "Month", 
    day: "Day of month",
    day_of_week: "Day of week",
    hour: "Hour",
    track: "Track name",
    album: "Album",
    artist: "Artist",
    show_name: "Show name",
    podcast_name: "Podcast name",
    minutes_played: "Minutes played",
    count: "Times skipped",
    played_x_times: "Times played"
}

function showTableHandler(rank){
    function showTable(){
        const result = getResult();
        if (result.length == 0){
            document.querySelector("#no-results").hidden = false;
            return;
        }

        document.querySelector("#no-results").hidden = true;

        const resultsHead = document.querySelector("#results-head");

        resultsHead.replaceChildren();
        if (rank){
            const firstCol = document.createElement("th");
            firstCol.textContent = "#";
            resultsHead.append(firstCol);
        }
        

        for (const col of result[0].columns){
            const newColumn = document.createElement("th");
            newColumn.textContent = headerNames[col];
            resultsHead.append(newColumn);
        }
        writeResults(result, rank);
    }

    return showTable;
}

function writeResults(result, rank){
    const resultsBody = document.querySelector("#results-body");
    resultsBody.replaceChildren();
    let values = result[0].values;
    
    for (let i = 0; i < values.length; i ++){
        const rowElement = document.createElement("tr");

        if (rank){
            const num = document.createElement("td");
            num.textContent = i + 1;
            rowElement.append(num);
        }

        for (const item of values[i]){
            const rowItem = document.createElement("td");
            rowItem.textContent = item;
            rowElement.append(rowItem);
        }
        resultsBody.append(rowElement);
    }
}