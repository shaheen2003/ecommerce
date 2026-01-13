
    var searchInput = document.getElementById('search');
    var productBoxes = document.querySelectorAll('.products-box');

    searchInput.addEventListener('keyup', function () {
        var searchTerm = searchInput.value.toLowerCase();

        productBoxes.forEach(function (box) {
            var productText = box.querySelector('p').textContent.toLowerCase();
            if (productText.includes(searchTerm)) {
                box.style.display = 'block';
            } else {
                box.style.display = 'none';
            }
        });
    });

