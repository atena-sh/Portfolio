// ===== script.js =====
const theme = document.querySelector(".theme");

theme.addEventListener("click", () => {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")) {
        theme.innerHTML = "☾";
        theme.style.transform = "rotate(360deg)";
    } else {
        theme.innerHTML = "☀";
        theme.style.transform = "rotate(0deg)";
    }
});

const sections = document.querySelectorAll('section');
let isScrolling = false;
let currentSectionIndex = 0;

document.addEventListener('wheel', (e) => {
    if (isScrolling) return;
    
    const delta = e.deltaY;
    const sectionsArray = Array.from(sections);
    let currentIndex = 0;
    
    sectionsArray.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= -50 && rect.top < 50) {
            currentIndex = index;
        }
    });
    
    let targetIndex = currentIndex;
    if (delta > 0 && currentIndex < sectionsArray.length - 1) {
        targetIndex = currentIndex + 1;
    } else if (delta < 0 && currentIndex > 0) {
        targetIndex = currentIndex - 1;
    }
    
    if (targetIndex !== currentIndex) {
        isScrolling = true;
        currentSectionIndex = targetIndex;
        sectionsArray[targetIndex].scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        sectionsArray[targetIndex].style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        sectionsArray[targetIndex].style.transform = 'scale(0.98)';
        setTimeout(() => {
            sectionsArray[targetIndex].style.transform = 'scale(1)';
        }, 100);
        
        setTimeout(() => {
            isScrolling = false;
        }, 800);
    }
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = index * 100;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            
            if (entry.target.classList.contains('skills-section')) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach((bar, idx) => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 200 + idx * 80);
                });
            }
        }
    });
}, {
    threshold: 0.25,
    rootMargin: '0px 0px -50px 0px'
});

sections.forEach(section => {
    observer.observe(section);
});

const workCards = document.querySelectorAll('.work-card');
const dots = document.querySelectorAll('.work-dots .dot');
let workIndex = 0;
let autoPlayInterval;

function updateWorkCarousel(index) {
    const total = workCards.length;
    
    workCards.forEach((card, i) => {
        card.className = 'work-card';
        
        let diff = i - index;
        if (diff < -2) diff += total;
        if (diff > 2) diff -= total;
        
        if (diff === 0) {
            card.classList.add('active');
        } else if (diff === -1 || diff === total - 1) {
            card.classList.add('prev');
        } else if (diff === 1 || diff === -(total - 1)) {
            card.classList.add('next');
        } else if (diff === -2 || diff === total - 2) {
            card.classList.add('far-left');
        } else if (diff === 2 || diff === -(total - 2)) {
            card.classList.add('far-right');
        }
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function startAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(() => {
        workIndex = (workIndex + 1) % workCards.length;
        updateWorkCarousel(workIndex);
    }, 4000);
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

workCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        if (index === workIndex) return;
        workIndex = index;
        updateWorkCarousel(workIndex);
        stopAutoPlay();
        setTimeout(startAutoPlay, 5000);
    });
    
    card.addEventListener('mouseenter', stopAutoPlay);
    card.addEventListener('mouseleave', startAutoPlay);
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        workIndex = index;
        updateWorkCarousel(workIndex);
        stopAutoPlay();
        setTimeout(startAutoPlay, 5000);
    });
});

const graphicCards = document.querySelectorAll('.graphic-card');
let graphicIndex = 1;

function updateGraphicCarousel(index) {
    const total = graphicCards.length;
    
    graphicCards.forEach((card, i) => {
        card.className = 'graphic-card';
        
        let diff = i - index;
        if (diff < -2) diff += total;
        if (diff > 2) diff -= total;
        
        if (diff === 0) {
            card.classList.add('active');
        } else if (diff === -1 || diff === total - 1) {
            card.classList.add('prev');
        } else if (diff === 1 || diff === -(total - 1)) {
            card.classList.add('next');
        } else if (diff === -2 || diff === total - 2) {
            card.classList.add('far-left');
        } else if (diff === 2 || diff === -(total - 2)) {
            card.classList.add('far-right');
        } else if (diff < -2 || diff > 2) {
            if (diff < 0) {
                card.classList.add('hidden-left');
            } else {
                card.classList.add('hidden-right');
            }
        }
    });
}

graphicCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        if (index === graphicIndex) return;
        graphicIndex = index;
        updateGraphicCarousel(graphicIndex);
    });
});

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            if (entry.target.classList.contains('work-section')) {
                setTimeout(() => {
                    updateWorkCarousel(workIndex);
                    startAutoPlay();
                }, 300);
            }
            
            if (entry.target.classList.contains('graphic-section')) {
                setTimeout(() => {
                    updateGraphicCarousel(graphicIndex);
                }, 300);
            }
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});

graphicCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('active')) {
            this.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }
    });
});

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroImage = hero.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.05}px)`;
        }
    }
});

const workPrevBtn = document.querySelector('.work-nav-btn.prev-btn');
const workNextBtn = document.querySelector('.work-nav-btn.next-btn');

workPrevBtn.addEventListener('click', () => {
    const total = workCards.length;
    workIndex = (workIndex - 1 + total) % total;
    updateWorkCarousel(workIndex);
    stopAutoPlay();
    setTimeout(startAutoPlay, 5000);
});

workNextBtn.addEventListener('click', () => {
    const total = workCards.length;
    workIndex = (workIndex + 1) % total;
    updateWorkCarousel(workIndex);
    stopAutoPlay();
    setTimeout(startAutoPlay, 5000);
});

const graphicPrevBtn = document.querySelector('.graphic-nav-btn.prev-btn');
const graphicNextBtn = document.querySelector('.graphic-nav-btn.next-btn');

graphicPrevBtn.addEventListener('click', () => {
    const total = graphicCards.length;
    graphicIndex = (graphicIndex - 1 + total) % total;
    updateGraphicCarousel(graphicIndex);
});

graphicNextBtn.addEventListener('click', () => {
    const total = graphicCards.length;
    graphicIndex = (graphicIndex + 1) % total;
    updateGraphicCarousel(graphicIndex);
});