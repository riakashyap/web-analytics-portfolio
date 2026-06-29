// Contact form submission tracking
document.querySelector('#contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // GA4 event (will activate once we add GA4 snippet)
  if (typeof gtag !== 'undefined') {
    gtag('event', 'generate_lead', {
      event_category: 'contact',
      event_label: 'contact_form_submission',
    });
  }

  alert('Message sent! Thank you for reaching out.');
  this.reset();
});

// Resume download tracking
document.querySelectorAll('a[href$=".pdf"]').forEach(link => {
  link.addEventListener('click', function() {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'file_download', {
        event_category: 'engagement',
        event_label: this.href,
        file_name: 'resume.pdf',
      });
    }
  });
});