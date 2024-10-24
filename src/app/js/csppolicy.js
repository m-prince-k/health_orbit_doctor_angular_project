(() => {
    // Function to apply nonce to existing and new style and script tags
    const applyNonce = () => {
        const styleTagArray = Array.from(document.querySelectorAll('style:not([nonce])'));
        const scriptTagArray = Array.from(document.querySelectorAll('script:not([nonce])'));
        const link = Array.from(document.querySelectorAll('link:not([nonce]'))
        styleTagArray.forEach((styleTag) => styleTag.setAttribute('nonce', 'hoscript'));
        scriptTagArray.forEach((scriptTag) => scriptTag.setAttribute('nonce', 'hoscript'));
        link.forEach((scriptTag) => scriptTag.setAttribute('nonce', 'hoscript'));
        
    };

    // Initial nonce application
    applyNonce();

    // Function to observe DOM changes for a limited time
    const observeForLimitedTime = (duration) => {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeName === 'STYLE' || node.nodeName === 'SCRIPT' || node.nodeName === 'LINK') {
                        if (!node.hasAttribute('nonce')) {
                            node.setAttribute('nonce','hoscript');
                        }
                    }
                });
            });
        });

        // Start observing for changes in the document
        observer.observe(document.documentElement, { childList: true, subtree: true });

        // Stop observing after the specified duration
        setTimeout(() => observer.disconnect(), duration);
    };

    // Start observing for a limited time, e.g., 5 seconds
    observeForLimitedTime(5000); // 5000 milliseconds = 5 seconds
})();
