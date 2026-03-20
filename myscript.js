<script>
(function() {
    function enableSecretLetterCode(secretSequence, callback) {
        let pressedKeys = [];

        document.addEventListener('keydown', (event) => {
            const key = event.key.toUpperCase();
            pressedKeys.push(key);

            if (pressedKeys.length > secretSequence.length) {
                pressedKeys.shift();
            }

            if (pressedKeys.join('') === secretSequence.join('')) {
                callback();
                pressedKeys = [];
            }
        });
    }

    // When the user types "GOAT", open the URL in a new about:blank window
    enableSecretLetterCode(['G','O','A','T'], function() {
        window.open('https://sites.google.com/view/pkgcar', '_blank');
    });
})();
</script>
