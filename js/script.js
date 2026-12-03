document.addEventListener('DOMContentLoaded', function() {
    var footer = document.createElement('p');
    footer.textContent = 'Сегодня: ' + new Date().toLocaleDateString('ru-RU');
    document.querySelector('.container').appendChild(footer);
});
