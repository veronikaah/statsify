
function openStorage(){
    function waitForStorage(resolve, reject){
        const request = indexedDB.open("statify", 1);

        request.onupgradeneeded = function (){
            request.result.createObjectStore("data");
        };
        request.onsuccess = function () {
            resolve(request.result);
        };
        request.onerror = function () { 
            reject(request.error);
        };
    }
    return new Promise(waitForStorage);
}

function waitForCompletingTask(transact){
    function waitForTransact(resolve, reject){
        transact.oncomplete = function() {resolve()};
        transact.onabort = function() {reject(transact.error)};
    }
    return new Promise(waitForTransact);
}

async function saveData(data){
    const storage = await openStorage();
    const transact = storage.transaction("data", "readwrite");
    const box = transact.objectStore("data");
    box.put(data, "database");
    await waitForCompletingTask(transact);
}

async function loadData(){
    const storage = await openStorage();
    const transact = storage.transaction("data", "readonly");
    const request = transact.objectStore("data").get("database");
    await waitForCompletingTask(transact);
    return request.result;
}

async function deleteData(){
    const storage = await openStorage();
    const transact = storage.transaction("data", "readwrite");
    transact.objectStore("data").delete("database");
    await waitForCompletingTask(transact);
}


function locateSqlFile(filename){
    return "libs/" + filename;
}

async function openDatabase(){
    const bytes = await loadData();
    const SQL = await initSqlJs({locateFile: locateSqlFile});
    return new SQL.Database(bytes);
}