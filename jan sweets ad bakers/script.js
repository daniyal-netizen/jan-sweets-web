const scriptURL = 'YAHA_APNA_URL_DALO'; // Google Apps Script URL yahan dalo
const form = document.getElementById('google-sheet');
const msg = document.getElementById('status-msg');

form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('submit-btn').innerHTML = "Sending...";
    
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
    .then(response => {
        msg.innerHTML = "Success! Your order is placed.";
        msg.style.color = "#d4af37";
        form.reset();
        document.getElementById('submit-btn').innerHTML = "SEND ORDER";
    })
    .catch(error => {
        msg.innerHTML = "Error! Try again.";
        msg.style.color = "red";
    });
});