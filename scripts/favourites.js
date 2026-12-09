
let limit = 5;
let order = "DESC";

startPage();

async function startPage(){
    db = await openDatabase();
    navBarListeners();
    createFilters();
    modeSelectors(["track", "artist", "album", "podcast_name"]);
    limitListener();
    document.querySelector("#top").addEventListener("click", topFavouriteListener);
    document.querySelector("#least").addEventListener("click",leastFavouriteListener);
    document.querySelector("#show-results-button").addEventListener("click", showTableHandler(true));
}

function limitListener(){
    function changeLimit(){
        limit = Number(button.value);
    }
    const button = document.querySelector("#limit");
    button.addEventListener("change", changeLimit);
}

function getFilters(){
    let filters = {year: null, month: null, day: null, day_of_week: null, hour: null};
    const yearOptions = document.querySelector("#year-filter");
    const monthOptions = document.querySelector("#month-filter");
    const dayOptions = document.querySelector("#day-filter");
    const dayOfWeekOptions = document.querySelector("#day-of-week-filter")
    const hourOptions = document.querySelector("#hour-filter");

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



function getResult(){
    return favourites(db, chosenMode, getFilters());
}

function topFavouriteListener(){
    if (order !== "DESC"){
        order = "DESC";
        document.querySelector("#top").classList.add("chosen-mode");
        document.querySelector("#least").classList.remove("chosen-mode");
    }
    
}
function leastFavouriteListener(){
    if (order !== "ASC"){
        order = "ASC";
        document.querySelector("#top").classList.remove("chosen-mode");
        document.querySelector("#least").classList.add("chosen-mode");
    }

}


function favourites(db, mode, filters){
    let where = "WHERE seconds_played >= 10";

    let source;
    if (mode == "podcast_name"){
        source = "podcasts"
    } else{
        source = "music";
    }

    for (const f of ["year", "month", "day", "day_of_week", "hour"]){
        if (filters[f] !== null){
            where += " AND " + f + " = " + filters[f];
        }
    }

    let other_atributes = "";
    if (mode === "track"){
        other_atributes = ", artist, album"
    } else if (mode === "album"){
        other_atributes = ", artist"
    }

    const result = db.exec(`
        SELECT ${mode}${other_atributes}, COUNT (ts) AS played_x_times
        FROM ${source}
        ${where}
        GROUP BY ${mode}${other_atributes}
        ORDER BY played_x_times ${order}
        LIMIT ${limit}
        `);
    return result;
}
