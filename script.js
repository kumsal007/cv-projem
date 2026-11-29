function submitMessage() {
  const name = document.getElementById('visitorName').value.trim();
  const msg = document.getElementById('visitorMsg').value.trim();
  const feedback = document.getElementById('feedback');

  if (!name || !msg) {
    feedback.style.color = '#f85149';
    feedback.innerText = 'Lütfen adınızı ve mesajınızı giriniz.';
    feedback.style.display = 'block';
    return;
  }

  feedback.style.color = '#3fb950';
  feedback.innerText = `Teşekkürler ${name}, mesajınız simüle edilerek kaydedildi!`;
  feedback.style.display = 'block';

  document.getElementById('visitorName').value = '';
  document.getElementById('visitorMsg').value = '';

  setTimeout(() => {
    feedback.style.display = 'none';
  }, 4000);
}