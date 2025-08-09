document.getElementById('passSubmit').addEventListener('click', () => {
  const input = document.getElementById('passInput').value;
  if (input === 'tothemoon') {
    document.getElementById('passkeyScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    localStorage.setItem('solememe2_pass', 'tothemoon');
  } else {
    alert('Wrong passkey!');
  }
});

window.onload = () => {
  if (localStorage.getItem('solememe2_pass') === 'tothemoon') {
    document.getElementById('passkeyScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
  }
};
