document.getElementById('question-form').addEventListener('submit', function(e) {
    e.preventDefault();
    let question = document.getElementById('question').value;
    if (question) {
        alert('Votre question a été envoyée : ' + question);
        document.getElementById('question').value = ''; // Reset input
    }
});
