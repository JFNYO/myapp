function sayHello() {
    alert('Hello! 这是一个原生APP体验');
    // 这里可以添加更多功能
    if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker 注册成功'))
        .catch(err => console.log('注册失败', err));
}
}