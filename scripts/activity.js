let db;
startPage();

let chosenMode = null;

async function startPage(){
    db = await openDatabase();
    navBarListeners();
    createFilters();
    modeSelectors();
    document.querySelector("#show-results-button").addEventListener("click", showTable);
}

function navBarListeners(){
    const navBarButton = document.querySelector("#nav-button");
    const navBar = document.querySelector("#nav-bar");
    const mainContent = document.querySelector("#main-content");

    function closeNavBar() {
        navBar.classList.remove("open");
    }

    function openNavBar(e){
        e.stopPropagation();
        navBar.classList.toggle("open");
    }


    mainContent.addEventListener("click", closeNavBar);
    navBarButton.addEventListener("click", openNavBar);
}

function showResultsButton(){
    const button = document.querySelector("#show-results-button");
    button.disabled = false;
}


function createFilters(){
    function fillWithNumbers(select, from, to) {
        for (let i = from; i <= to; i++) {
            const option = document.createElement("option");
            option.value = i;
            option.textContent = i;
            select.append(option);
        }
    }

    const yearOptions = document.querySelector("#year-filter");
    const monthOptions = document.querySelector("#month-filter");
    const dayOptions = document.querySelector("#day-filter");
    const dayOfWeekOptions = document.querySelector("#day-of-week-filter")
    const hourOptions = document.querySelector("#hour-filter");

    const beginYear = getTimeWindow(db)[0].values[0][3];
    fillWithNumbers(yearOptions, beginYear, new Date().getFullYear());
    fillWithNumbers(monthOptions, 1, 12);
    fillWithNumbers(dayOptions, 1, 31);
    fillWithNumbers(dayOfWeekOptions, 1, 7);
    fillWithNumbers(hourOptions, 0, 23);
}

function getFilters(){
    let filters = {year: null, month: null, day: null, day_of_week: null, hour: null, musicOrPodcasts: null};
    const yearOptions = document.querySelector("#year-filter");
    const monthOptions = document.querySelector("#month-filter");
    const dayOptions = document.querySelector("#day-filter");
    const dayOfWeekOptions = document.querySelector("#day-of-week-filter")
    const hourOptions = document.querySelector("#hour-filter");
    const musicOrPodcastsOptions = document.querySelector("#music-or-podcasts")

    if (musicOrPodcastsOptions.value !== "music-and-podcasts"){
        filters.musicOrPodcasts = musicOrPodcastsOptions.value;
    }
    if (yearOptions.value !== "none"){
        filters.year = yearOptions.value; 
    }
    if (monthOptions.value !== "none"){
        filters.month = monthOptions.value;
    }
    if (dayOptions.value !== "none"){
        filters.day = dayOptions.value;
    }
    if (dayOfWeekOptions.value !== "none"){
        filters.day_of_week = dayOfWeekOptions.value;
    }
    if (hourOptions.value !== "none"){
        filters.hour = hourOptions.value;
    }
    return filters;
}


function modeSelectors(){
    for (const mode of ["year", "month", "day", "day_of_week", "hour"]){
        const modeButton = document.querySelector("#" + mode);
        modeButton.addEventListener("click", modeSelectedHandler(mode));
    }
}

function modeSelectedHandler(mode){
    function modeSelected(){
        if (chosenMode !== null){
            resetModeButton(chosenMode);
        }
        chosenMode = mode;
        const modeButton = document.querySelector("#" + mode);
        modeButton.classList.add("chosen-mode");
        showResultsButton();
    }
    return modeSelected;
}


function resetModeButton(id){
    const modeButton = document.querySelector("#" + id);
    modeButton.classList.remove("chosen-mode");
}

function showTable(){
    const result = activity(db, chosenMode, getFilters());
    const resultsHead = document.querySelector("#results-head");

    resultsHead.replaceChildren();

    const firstCol = document.createElement("th");
    firstCol.textContent = "#";
    resultsHead.append(firstCol);

    for (const col of result[0].columns){
        const newColumn = document.createElement("th");
        newColumn.textContent = col;
        resultsHead.append(newColumn);
    }
    writeResults(result);
}

function writeResults(result){
    const resultsBody = document.querySelector("#results-body");
    resultsBody.replaceChildren();
    const values = result[0].values;

    for (let i = 0; i < values.length; i ++){
        const rowElement = document.createElement("tr");
        const numItem = document.createElement("td");
        numItem.textContent = i + 1;
        rowElement.append(numItem);

        for (const item of values[i]){
            const rowItem = document.createElement("td");
            rowItem.textContent = item;
            rowElement.append(rowItem);
        }
        resultsBody.append(rowElement);
    }
}