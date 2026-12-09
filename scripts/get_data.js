
async function initDatabase(){
    const SQL = await initSqlJs({locateFile: locateSqlFile});
    db = new SQL.Database();
    createTables(db);
}


function createTables(db){
    db.run(`CREATE TABLE music (seconds_played INTEGER,
                        year INTEGER, 
                        month INTEGER, 
                        day INTEGER, 
                        day_of_week INTEGER, 
                        hour INTEGER,
                        minute INTEGER,
                        second INTEGER,
                        ts TEXT,

                        track TEXT,
                        album TEXT,
                        artist TEXT,
                        id TEXT,

                        reason_start TEXT,
                        reason_end TEXT,
                        country TEXT,
                        shuffle INTEGER,
                        skipped INTEGER,
                        UNIQUE(year, month, day, hour, minute, second, id)
    )`);
    db.run(`CREATE TABLE podcasts (seconds_played INTEGER,
                        year INTEGER, 
                        month INTEGER, 
                        day INTEGER,
                        day_of_week INTEGER, 
                        hour INTEGER,
                        minute INTEGER,
                        second INTEGER,
                        ts TEXT,

                        podcast_name TEXT,
                        show_name TEXT,
                        id TEXT,

                        reason_start TEXT,
                        reason_end TEXT,
                        country TEXT,
                        shuffle INTEGER,
                        skipped INTEGER,
                        UNIQUE(year, month, day, hour, minute, second, id)
    )`);
}

function checkStructure(record){
    const atributes = [
        "ts",
        "platform",
        "ms_played",
        "conn_country",
        "ip_addr",
        "master_metadata_track_name",
        "master_metadata_album_artist_name",
        "master_metadata_album_album_name",
        "spotify_track_uri",
        "episode_name",
        "episode_show_name",
        "spotify_episode_uri",
        "reason_start",
        "reason_end",
        "shuffle",
        "skipped",
        "offline",
        "offline_timestamp",
        "incognito_mode"
    ]
    for (const key of atributes){
        if (!(key in record)){
            return false;
        }
    }
    return true;
}

function toBool(value){
    if (value == true){
        return 1;
    }
    return 0;
}

function enterData(db, allData){
    db.run("BEGIN");
    /*8 casovych atributu, 4 dulezite data, 5 doplnujici */
    const insertToMusic = db.prepare("INSERT OR IGNORE INTO music VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    const insertToPodcasts = db.prepare("INSERT OR IGNORE INTO podcasts VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")

    for (const record of allData){
        
        const d = new Date(record.ts);

        const year = d.getUTCFullYear();
        const month = d.getUTCMonth() + 1;
        const day = d.getUTCDate();
        const dayOfWeek = d.getUTCDay() || 7;

        const hour = d.getUTCHours();   
        const minute = d.getUTCMinutes();
        const second = d.getUTCSeconds();

        const seconds_played = Math.round(record.ms_played / 1000);
        if ((record.master_metadata_track_name !== null)){
            insertToMusic.run([
                seconds_played,
                year,
                month,
                day,
                dayOfWeek,
                hour,
                minute,
                second,
                record.ts,

                record.master_metadata_track_name,
                record.master_metadata_album_album_name,
                record.master_metadata_album_artist_name,
                record.spotify_track_uri,

                record.reason_start,
                record.reason_end,
                record.conn_country,
                toBool(record.shuffle),
                toBool(record.skipped)
            ]);
        } else {
            insertToPodcasts.run([
                seconds_played,
                year,
                month,
                day,
                dayOfWeek,
                hour,
                minute,
                second,
                record.ts,

                record.episode_name,
                record.episode_show_name,
                record.spotify_episode_uri,

                record.reason_start,
                record.reason_end,
                record.conn_country,
                toBool(record.shuffle),
                toBool(record.skipped)
            ]);
        }
        
    }
    insertToMusic.free();
    insertToPodcasts.free();
    db.run("COMMIT");
}


function isValidFile(fileData){
    if (!Array.isArray(fileData)){
        return false;
    }
    for (const record of fileData){
        if (!checkStructure(record)){
            return false;
        }
    }
    return true;
}

async function loadFile(file) {
    const text = await file.text();   // přečte soubor jako text
    return JSON.parse(text);          // text převede na pole objektů
}

async function loadRecords(fileList){
    const records = [];

    for (const file of fileList){
        const fileData = await loadFile(file);
        if (!isValidFile(fileData)){
            console.log("Error: The file has a wrong structure, skipped. File: ", file.name);
            continue;
        }

        for (const record of fileData){
            records.push(record);
        }
    }
    return records;
}

async function prepareData(){
    const allData = await loadRecords(filesInput.files);
    enterData(db, allData);
}