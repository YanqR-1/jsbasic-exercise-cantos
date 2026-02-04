const input = document.getElementById("elements");
const output = document.getElementById("Arr");

let items = [];

function addItem() {
    const value = input.value.trim();

    if (value !== "") {
        items.push(value);
        displayArray();
        input.value = "";
    }
}

function displayArray() {
    output.innerHTML = items.join("<br>");
}

function clearEntries() {
    items = [];
    output.innerHTML = "";
}
