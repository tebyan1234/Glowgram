const form = document.getElementById('achievement-form');
const input = document.getElementById('achievement-input');
const list = document.getElementById('achievement-list');

// تحميل الإنجازات من localStorage
window.addEventListener('load', () => {
  const saved = JSON.parse(localStorage.getItem('achievements')) || [];
  saved.forEach(addAchievementToList);
});

// حفظ الإنجاز
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const achievement = input.value.trim();
  if (achievement !== '') {
    addAchievementToList(achievement);
    saveAchievement(achievement);
    input.value = '';
  }
});

function addAchievementToList(text) {
  const li = document.createElement('li');
  li.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '❌';
  deleteBtn.style.marginLeft = '10px';
  deleteBtn.onclick = () => {
    li.remove();
    removeAchievement(text);
  };

  li.appendChild(deleteBtn);
  list.appendChild(li);
}

function saveAchievement(text) {
  const saved = JSON.parse(localStorage.getItem('achievements')) || [];
  saved.push(text);
  localStorage.setItem('achievements', JSON.stringify(saved));
}

function removeAchievement(text) {
  const saved = JSON.parse(localStorage.getItem('achievements')) || [];
  const updated = saved.filter(item => item !== text);
  localStorage.setItem('achievements', JSON.stringify(updated));
}