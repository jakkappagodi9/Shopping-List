const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');

function addItem(event) {
  event.preventDefault();

  const newItem = itemInput.value;
  if (newItem === '') {
    alert('Please Enter the Item');
    return;
  }

  //creating the new list item from user input

  const newListItem = document.createElement('li');
  newListItem.textContent = newItem;

  const newButton = document.createElement('button');
  newButton.className = 'remove-item btn-link text-red';

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-xmark';

  newButton.appendChild(icon);
  newListItem.appendChild(newButton);
  itemList.appendChild(newListItem);
  itemInput.value = '';
}

itemForm.addEventListener('submit', addItem);
