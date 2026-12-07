startPage();
let db = null;
const filesInput = document.querySelector("#files");




async function startPage(){
    const history = await loadData();
    if (history !== undefined){
        dataUploadedContinue();
    } else {
        document.querySelector("#import-sec").hidden = false;
        filesInput.addEventListener("change", fileAdded);
    }

    navBarListeners();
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

function fileAdded(){
    if ((filesInput.files.length > 0) && (!(document.querySelector("#get-files-button")))){
        const importDiv = document.querySelector("#import-div");
        const button = document.createElement("button");
        button.id = "get-files-button";
        button.textContent = "Get statistics!"
        button.classList.add("files-uploaded-button");

        button.addEventListener("click", dataUploaded);
        importDiv.append(button);
    }
}

async function dataUploaded(){
    await initDatabase();
    await prepareData();
    await saveData(db.export());
    dataUploadedContinue();
}

async function getHistory(){
    const bytes = await loadData();
    const SQL = await initSqlJs({locateFile: locateSqlFile});
    db = new SQL.Database(bytes);
    dataUploadedContinue();
}


function dataUploadedContinue(){
    const importBox = document.querySelector("#import-sec");
    importBox.style.display = "none";
    const p = document.createElement("p");
    p.textContent = "Your files have been uploaded, you may continue:) "
    document.querySelector("#content").append(p);

    addDeleteHistoryButton();
}

function addDeleteHistoryButton(){
    const button = document.createElement("button");
    button.textContent = "Delete history";
    button.addEventListener("click", deleteDataAndStartPage);
    button.classList.add("delete-data-button");
    document.querySelector("#content").append(button);
}

async function deleteDataAndStartPage(){
    await deleteData();
    location.reload();
}