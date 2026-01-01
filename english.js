import { intialize, addNewWord } from './app.js';

const addBtn = document.querySelector('.add-btn');
const addField = document.querySelector('.add-field');

intialize('englishWords');

addBtn.addEventListener('pointerup', () => addNewWord('englishWords'));

addField.addEventListener('keydown', e => {
  e.key === 'Enter' ? addNewWord('englishWords') : undefined;
}); 