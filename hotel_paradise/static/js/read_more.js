document.querySelectorAll('.toggle-description').forEach(function(button) {
    button.addEventListener('click', function() {
        var shortDescription = this.parentNode.querySelector('.short-description');
        var longDescription = this.parentNode.querySelector('.long-description');
        var isExpanded = longDescription.style.display !== 'none';
        if (isExpanded) {
            shortDescription.style.display = 'inline';
            longDescription.style.display = 'none';
            this.innerText = 'Read more';
        } else {
            shortDescription.style.display = 'none';
            longDescription.style.display = 'inline';
            this.innerText = 'Read less';
        }
    });
});
