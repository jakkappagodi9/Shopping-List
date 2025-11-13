const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
const clearAllButton = document.getElementById('clear');
const inputFilter = document.getElementById('filter');
const formBtn = itemForm.querySelector('button');
let isEditable = false;

function displayItems() {
  const itemsFromStorage = getItemFromStorage();
  itemsFromStorage.forEach((item) => {
    addItemToDom(item);
  });
}

function addItem(event) {
  event.preventDefault();

  const newItem = itemInput.value;
  if (newItem === '') {
    alert('Please Enter the Item');
    return;
  }

  // check for edit mode
  if (isEditable) {
    const itemToEdit = itemList.querySelector('.edit-mode');

    removeItemFromStorage(itemToEdit.textContent);
    itemToEdit.classList.remove('edit-mode');
    itemToEdit.remove();
    isEditable = false;
  } else {
    if (checkForduplicates(newItem)) {
      alert('Item Already exists');
      return;
    }
  }

  //creating the new list item from user input
  addItemToDom(newItem);
  addItemToLocalStore(newItem);
  itemInput.value = '';
}

function addItemToDom(newItem) {
  const newListItem = document.createElement('li');
  newListItem.textContent = newItem;

  const newButton = document.createElement('button');
  newButton.className = 'remove-item btn-link text-red';

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-xmark';

  newButton.appendChild(icon);
  newListItem.appendChild(newButton);
  itemList.appendChild(newListItem);
  checkUI();
}

function onClickRemoveButton(e) {
  if (e.target.classList.contains('fa-xmark')) {
    removeItem(e.target.parentElement.parentElement);
  } else {
    setToEditMode(e.target);
  }
}

function setToEditMode(item) {
  isEditable = true;
  itemList
    .querySelectorAll('li')
    .forEach((i) => i.classList.remove('edit-mode'));
  item.classList.add('edit-mode');
  formBtn.innerHTML = '<i class = "fa-solid fa-pen"></i> Update Item';
  itemInput.value = item.textContent;
  formBtn.style.backgroundColor = 'rgba(30, 179, 70, 1)';
}

function removeItem(item) {
  if (confirm('Are you sure ? ')) {
    item.remove();
    removeItemFromStorage(item.textContent);
    checkUI();
  }
}

function removeItemFromStorage(itemName) {
  const itemsFromStorage = getItemFromStorage().filter(
    (item) => item !== itemName
  );
  localStorage.setItem('items', JSON.stringify(itemsFromStorage));
}

function clearAll(event) {
  if (confirm('Are you sure to clear all ? ')) {
    itemList.innerHTML = '';
    localStorage.clear();
  }

  checkUI();
}

function checkUI() {
  const items = itemList.querySelectorAll('li');

  if (items.length === 0) {
    clearAllButton.style.display = 'none';
    inputFilter.style.display = 'none';
  } else {
    clearAllButton.style.display = 'block';
    inputFilter.style.display = 'block';
  }
  formBtn.innerHTML = '<i class = "fa-solid fa-plus"></i> Add Item';
  formBtn.style.backgroundColor = '#333';
  isEditable = false;
}

function filterItems(e) {
  const items = itemList.querySelectorAll('li');
  let text = e.target.value;

  items.forEach((item) => {
    if (item.textContent.toLowerCase().indexOf(text.toLowerCase()) !== -1) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

function addItemToLocalStore(newItem) {
  const storageArray = getItemFromStorage();

  storageArray.push(newItem);
  localStorage.setItem('items', JSON.stringify(storageArray));
}

function getItemFromStorage() {
  let storageArray;
  if (localStorage.getItem('items') == null) {
    storageArray = [];
  } else {
    storageArray = JSON.parse(localStorage.getItem('items'));
  }
  return storageArray;
}

function checkForduplicates(item) {
  return getItemFromStorage().includes(item);
}

function init() {
  // event listeners
  itemForm.addEventListener('submit', addItem);
  itemList.addEventListener('click', onClickRemoveButton);
  clearAllButton.addEventListener('click', clearAll);
  inputFilter.addEventListener('input', filterItems);
  document.addEventListener('DOMContentLoaded', displayItems);

  checkUI();
}

init();
