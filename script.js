setTimeout(()=>{
  const card = document.getElementById('card');
  card.classList.remove('skeleton');
  card.innerHTML = `
    <h3>Loaded Content</h3>
    <p>This content loaded after delay.</p>
  `;
}, 2000);
