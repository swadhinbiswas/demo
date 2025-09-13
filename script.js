document.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.querySelector('.hamburger-button');
    const mobileMenu = document.querySelector('.mobile-menu');

    hamburgerButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    const themeToggleButton = document.createElement('button');
    themeToggleButton.innerHTML = '🌙';
    themeToggleButton.classList.add('fixed', 'bottom-4', 'right-4', 'bg-gray-800', 'dark:bg-white', 'text-white', 'dark:text-gray-800', 'p-2', 'rounded-full', 'shadow-lg');
    document.body.appendChild(themeToggleButton);

    themeToggleButton.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            themeToggleButton.innerHTML = '🌙';
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            themeToggleButton.innerHTML = '☀️';
        }
    });

    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        themeToggleButton.innerHTML = '☀️';
    } else {
        document.documentElement.classList.remove('dark');
        themeToggleButton.innerHTML = '🌙';
    }
});
