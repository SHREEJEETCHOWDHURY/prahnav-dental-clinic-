/**
 * PRAHNAV Dental Clinic
 * Main Javascript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Basic Constants
    const CLINIC_WHATSAPP_NUMBER = '916299794852'; // Format: CountryCode + Number

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled');
        }
    });
    // Trigger scroll check on load
    window.dispatchEvent(new Event('scroll'));

    // Smart WhatsApp Integration
    const waButtons = document.querySelectorAll('.wa-book-btn');
    
    waButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Generate basic prefilled message
            const serviceRequested = btn.getAttribute('data-service') || 'General Inquiry';
            
            const message = `Hello PRAHNAV Dental Clinic, I would like to book an appointment.
Name: 
Preferred Date: 
Service: ${serviceRequested}`;
            
            // Encode for URL
            const encodedMessage = encodeURIComponent(message);
            
            // Build Deep Link
            const waUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodedMessage}`;
            
            // Open WhatsApp
            window.open(waUrl, '_blank');
        });
    });

    // Sub-menu toggling for mobile (Basic functionality)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            alert('Mobile menu toggled - To be fully implemented in Layout phase.');
        });
    }

    // Appointment Form WhatsApp Redirect Logic
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const service = document.getElementById('service').value;
            
            // Construct Message
            const message = `Hello PRAHNAV Dental Clinic, I would like to book an appointment.
Name: ${name}
Phone: ${phone}
Preferred Date: ${date}
Service: ${service}`;

            // Encode and Open
            const encodedMessage = encodeURIComponent(message);
            const waUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodedMessage}`;
            window.open(waUrl, '_blank');
        });
    }
});
