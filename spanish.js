import { intialize, addNewWord } from './app.js';

const addBtn = document.querySelector('.add-btn');
const addField = document.querySelector('.add-field');

intialize('spanishWords');

addBtn.addEventListener('pointerup', () => addNewWord('spanishWords'));

addField.addEventListener('keydown', e => {
  e.key === 'Enter' ? addNewWord('spanishWords') : undefined;
}); 