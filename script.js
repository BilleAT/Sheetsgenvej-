const addBtn = document.getElementById('addBtn');
const nameInput = document.getElementById('sheetName');
const urlInput = document.getElementById('sheetUrl');
const linkList = document.getElementById('linkList');

// Hent gemte links når siden indlæses
document.addEventListener('DOMContentLoaded', getLinks);

addBtn.addEventListener('click', () => {
    const name = nameInput.value;
    const url = urlInput.value;

    if (name && url) {
        const sheetObj = { name, url };
        saveLocal(sheetObj);
        createListItem(sheetObj);
        
        nameInput.value = '';
        urlInput.value = '';
    } else {
        alert("Udfyld venligst begge felter");
    }
});

function createListItem(sheet) {
    const li = document.createElement('li');
    li.innerHTML = `
        <a href="${sheet.url}" target="_blank">${sheet.name}</a>
        <button class="delete-btn" onclick="removeLink(this, '${sheet.name}')">Slet</button>
    `;
    linkList.appendChild(li);
}

function saveLocal(sheet) {
    let sheets = localStorage.getItem('mySheets') ? JSON.parse(localStorage.getItem('mySheets')) : [];
    sheets.push(sheet);
    localStorage.setItem('mySheets', JSON.stringify(sheets));
}

function getLinks() {
    let sheets = localStorage.getItem('mySheets') ? JSON.parse(localStorage.getItem('mySheets')) : [];
    sheets.forEach(sheet => createListItem(sheet));
}

function removeLink(button, name) {
    // Fjern fra skærmen
    button.parentElement.remove();
    
    // Fjern fra LocalStorage
    let sheets = JSON.parse(localStorage.getItem('mySheets'));
    const filteredSheets = sheets.filter(s => s.name !== name);
    localStorage.setItem('mySheets', JSON.stringify(filteredSheets));
}