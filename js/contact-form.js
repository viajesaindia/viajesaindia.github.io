$(function() {
  var $form = $('#contact-form');
  if (!$form.length) {
    return;
  }

  var $response = $('#form-response');

  function showMessage(message, type) {
    $response
      .removeClass('is-success is-error')
      .addClass('is-visible ' + type)
      .text(message);
  }

  function valueOf(selector) {
    return ($form.find(selector).val() || '').toString().trim();
  }

  $form.on('submit', function(event) {
    event.preventDefault();

    var firstName = valueOf('#fname');
    var lastName = valueOf('#lname');
    var email = valueOf('#email');
    var message = valueOf('#message');

    if (!firstName || !lastName || !email || !message) {
      showMessage('Please complete your name, email, and message before preparing the email.', 'is-error');
      return;
    }

    var lines = [
      'New inquiry from Samrat Tour Asia',
      '',
      'Name: ' + firstName + ' ' + lastName,
      'Email: ' + email,
      'WhatsApp or phone: ' + valueOf('#phone'),
      'Estimated travel month: ' + valueOf('#travel_month'),
      'Number of travellers: ' + valueOf('#travelers'),
      'Journey routes of interest: ' + valueOf('#tour_interest'),
      'Budget range: ' + valueOf('#budget'),
      'Contact preference: ' + valueOf('#contact_preference'),
      '',
      'Message:',
      message
    ];

    var mailto = 'mailto:Contacto@viajesaindia.in'
      + '?subject=' + encodeURIComponent('New inquiry from Samrat Tour Asia')
      + '&body=' + encodeURIComponent(lines.join('\n'));

    var link = document.createElement('a');
    link.href = mailto;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showMessage('Your email app should open with the inquiry prepared. You can also contact us directly on WhatsApp or at Contacto@viajesaindia.in.', 'is-success');
  });
});
