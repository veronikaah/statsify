
const filesInput = document.querySelector("#files")

filesInput.addEventListener("change", () => {
  if (filesInput.files.length > 0) {
    const importDiv = document.querySelector("#import-div");
    const button = document.createElement("button");
    button.textContent = "Get statistics!"
    button.classList.add("files-uploaded");

    importDiv.append(button);

  }
});


const navBarButton = document.querySelector("#nav-button");
const navBar = document.querySelector("#nav-bar");
const mainContent = document.querySelector("#main-content");

function closeNavBar() {
  navBar.classList.remove("open");
}

navBarButton.addEventListener("click", (e) => {
  e.stopPropagation();
  navBar.classList.toggle("open");
});

mainContent.addEventListener("click", closeNavBar);