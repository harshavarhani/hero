
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const portfolioItems = document.querySelectorAll('.portfolio-item');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 1s ${entry.target.dataset.delay} forwards`;
        }
    });
}, {
    threshold: 0.1
});

portfolioItems.forEach((item, index) => {
    item.dataset.delay = `${index * 0.2}s`;
    observer.observe(item);
});

const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(50px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.portfolio-item {
    opacity: 0;
}
`;
document.head.appendChild(style);
