(() => {
    const styleTagArray = Array.from(document.querySelectorAll('style'));
    const scriptTagArray = Array.from(document.querySelectorAll('script'));
    if (styleTagArray.length && scriptTagArray.length) {
        styleTagArray.forEach((styleTag) => styleTag.setAttribute('nonce', 'hostyle'));
        scriptTagArray.forEach((scriptTag) => scriptTag.setAttribute('nonce', 'hoscript'))
    }
})();