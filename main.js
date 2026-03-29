// Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    console.log('Clinic Hub Initialized');

    // Navigation Toggle
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const title = link.textContent.trim();
            document.querySelector('header h1').textContent = title;
        });
    });

    // Dynamic Bar Hover Effects (already handled by CSS, but we can add more logic here)
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.addEventListener('mouseenter', () => {
            console.log(`Value: ${bar.style.height}`);
        });
    });

    // Button Actions
    const newAppointmentBtn = document.getElementById('btn-new-appointment');
    newAppointmentBtn.addEventListener('click', () => {
        alert('Opening New Appointment Dialog...');
    });
});
