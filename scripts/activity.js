const limit = null;
startPage();


async function startPage(){
    db = await openDatabase();
    navBarListeners();
    createFilters();
    modeSelectors(["year", "month", "day", "day_of_week", "hour"]);
    document.querySelector("#show-results-button").addEventListener("click", showTableHandler(false));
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


function getResult(){
    return activity(db, chosenMode, getFilters());
}

function activity(db, mode, filters){
    // filters will be a constraint field: [year, month, day, day_of_week, hour, music_or_podcasts]
    let where = "WHERE 1=1"
    
    let source;
    if (filters.musicOrPodcasts === null) {
        source = `(SELECT year, month, day, day_of_week, hour, seconds_played FROM music
                    UNION ALL
                    SELECT year, month, day, day_of_week, hour, seconds_played FROM podcasts)`;
    } else {
        source = filters.musicOrPodcasts;
    }
    for (const f of ["year", "month", "day", "day_of_week", "hour"]){
        if (filters[f] !== null){
            where += " AND " + f + " = " + filters[f];
        }
    }

    const result = db.exec(`
        SELECT ${mode}, CAST(ROUND(SUM(seconds_played) / 60.0, 0) AS INTEGER) AS minutes_played
        FROM ${source}
        ${where}
        GROUP BY ${mode}
        ORDER BY ${mode}
        `);
    return result;
}