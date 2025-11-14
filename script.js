     // Navigation functionality
        const navLinks = document.querySelectorAll('header nav a')
        const logolink = document.querySelector('.logo')
        const sections = document.querySelectorAll('section')
        const menuIcon = document.querySelector('#menu-icon')
        const navbar = document.querySelector('header nav')

        menuIcon.addEventListener('click', () => {
            menuIcon.classList.toggle('bx-x');
            navbar.classList.toggle('active');
        });

        const activepage = () => {
            const header = document.querySelector('.bars-box');
            const barsBox = document.querySelector('.bars-box');

           barsBox.classList.remove('active');
            setTimeout(() => {
                barsBox.classList.add('active')
            }, 1100);

            navLinks.forEach(link => {
                link.classList.remove('active')
            }); 

            barsBox.classList.remove('active');
            setTimeout(() => {
                barsBox.classList.add('active')
            }, 1100);

            sections.forEach(section => {
                section.classList.remove('active')
            });

            menuIcon.classList.remove('bx-x');
            navbar.classList.remove('active');
        }

        navLinks.forEach((link, idx) => {
            link.addEventListener('click', () => {
                if(!link.classList.contains('active')) {
                    activepage();

                    link.classList.add('active');

                    setTimeout(() => {
                        sections[idx].classList.add('active');
                    },1100);
                }
            }); 
        });

        logolink.addEventListener('click', () => {
            if (!navLinks[0].classList.contains('active')) {
                activepage();

                navLinks[0].classList.add('active');

                setTimeout(() => {
                    sections[0].classList.add('active');
                },1100);
            }
        })

        // Resume buttons functionality
        const resumeBtns = document.querySelectorAll('.resume-btn');

        resumeBtns.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                const resumeDetails = document.querySelectorAll('.resume-detail');

                resumeBtns.forEach(btn => {
                    btn.classList.remove('active');
                })
                btn.classList.add('active');

                resumeDetails.forEach(detail => {
                    detail.classList.remove('active');
                });
                resumeDetails[idx].classList.add('active');
            });
        });

        // Portfolio carousel functionality
        const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
        const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');

        let index = 0;

        const activeportfolio = () => {
            const imgSlides = document.querySelectorAll('.portfolio-carousel .img-slide');
            const portfoliolioDetails = document.querySelectorAll('.portfolio-detail');
            
            // Loop through each slide and apply transform
            imgSlides.forEach((slide) => {
                slide.style.transform = `translateX(calc(${-index * 100}% - ${index * 2}rem))`;

                portfoliolioDetails.forEach(detail => {
                    detail.classList.remove('active');
                });
                portfoliolioDetails[index].classList.add('active');
            });
        }

        arrowRight.addEventListener('click', () => {
            if(index < 5){
                index++;
                arrowLeft.classList.remove('disabled');
            } else {
                index = 5;
                arrowRight.classList.add('disabled');
            }
            activeportfolio();
        });

        arrowLeft.addEventListener('click', () => {
            if(index > 0){
                index--;
                arrowRight.classList.remove('disabled');
            } else {
                index = 0;
                arrowLeft.classList.add('disabled');
            }
            activeportfolio();
        });