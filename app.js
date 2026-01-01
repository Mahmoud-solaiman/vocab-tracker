const trackedWordsContainer = document.querySelector('.tracked-words');
const addField = document.querySelector('.add-field');

export function intialize(language) {
  const wordList = JSON.parse(localStorage.getItem(language)) || [];
  wordList ? updateWords(language) : undefined;
}

export function addNewWord(language) {
  const wordList = JSON.parse(localStorage.getItem(language)) || [];
  const newWord = addField.value.trim().toLowerCase();
  const isWord = wordList.find(item => item.word === newWord);
  if (newWord && !isWord) {
    wordList.push({
      word: newWord,
      definiton: null
    });

    localStorage.setItem(language, JSON.stringify(wordList));
    updateWords(language, wordList);
    addField.value = '';
  }
}

export function updateWords( language ) {
  const wordList = JSON.parse(localStorage.getItem(language)) || [];
  trackedWordsContainer.innerHTML = '';
  wordList.map((parentItem, index) => {
    const savedWord = document.createElement('div');
    savedWord.classList = 'saved-word-container';
    savedWord.innerHTML = `
    <span class="word">${index + 1}-${parentItem.word.charAt(0).toUpperCase() + parentItem.word.slice(1).toLowerCase()}</span>
    <button class="delete-btn">
      <img src="./icon-cross.svg" alt="delete button" />
    </button>
  `;
    trackedWordsContainer.appendChild(savedWord);
  });

  const deleteBtns = document.querySelectorAll('.delete-btn');

  deleteBtns.forEach(deleteBtn => {
    deleteBtn.addEventListener('pointerup', () => {
      const newWordList = wordList.filter(item => item.word !== deleteBtn.previousElementSibling.innerText.slice(2).toLowerCase());
      localStorage.setItem(language, JSON.stringify(newWordList));
      updateWords(language, newWordList);
    });
  });
}