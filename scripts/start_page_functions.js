
let db;
let chosenMode = null;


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

    function fillDaysOfWeek(element){
        const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        for (let i = 1; i <= 7; i ++){
            const option = document.createElement("option");
            option.value = i;
            option.textContent = names[i - 1];
            element.append(option);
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
    fillDaysOfWeek(dayOfWeekOptions);
    fillWithNumbers(hourOptions, 0, 23);
}



function resetModeButton(id){
    const modeButton = document.querySelector("#" + id);
    modeButton.classList.remove("chosen-mode");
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

function modeSelectors(selectors){
    for (const mode of selectors){
        const modeButton = document.querySelector("#" + mode);
        modeButton.addEventListener("click", modeSelectedHandler(mode));
    }
}