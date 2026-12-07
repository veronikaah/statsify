


function getTimeWindow(db){
    const result = db.exec(`
        WITH plays AS(
            SELECT day, month, year FROM music
            UNION ALL
            SELECT day, month, year FROM podcasts
        )
        SELECT * FROM (
            SELECT 'min' AS type, day, month, year
            FROM plays
            ORDER BY year, month, day
            LIMIT 1
        )
        UNION ALL
        SELECT * FROM (
            SELECT 'max' AS type, day, month, year
            FROM plays
            ORDER BY year DESC, month DESC, day DESC
            LIMIT 1
        )`);
    return result;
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



function limitResults(values){
    return values.slice(0, limit);
}