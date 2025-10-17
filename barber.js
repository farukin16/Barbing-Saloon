document.querySelectorAll('.navlink a').forEach(link => {
                link.addEventListener('click', e => {e.preventDefault();
                    const targetId = link.getAttribute('href').substring(1);
                    const section = document.getElementById(targetId);
                    section.scrollIntoView({behavior:'smooth'});
                });
            });

            // Booking alert
            // const bookBtn = document.querySelector('.btn');
            // bookBtn.addEventListener('click', () => {
            //     alert("Thanks for choosing BarberHub we'll reach out to you to confirm your appointment");
            // });

            const contactForm = document.getElementById('contactForm');
            const popup = document.getElementById('popup')
            const closePopup = document.getElementById('closepopup')
console.log(contactForm)
            if (contactForm) {
                contactForm.addEventListener('submit',function(e) {
                    e.preventDefault();
                alert("Thanks for choosing BarberHub we'll reach out to you to confirm your appointment");

                    //  popup.classList.add('active')
                     contactForm.reset();
                });
            }
            
            
            // if(closePopup) {
            //     closePopup.addEventListener('click', () => {
            //         popup.classList.remove('active');
            //     });
            // }
            // else{
            //     console.error("contact form not found");
            // }
