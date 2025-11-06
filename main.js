document.addEventListener('DOMContentLoaded'), () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const onScroll = () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };

    window.addEventListener('scroll', onScroll);
    onScroll();
}