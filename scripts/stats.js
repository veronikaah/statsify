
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




