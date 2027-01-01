const email = document.querySelector('#email');

email.addEventListener('invalid', () => {
  const { validity } = email;
  document.querySelector('#email-error').textContent =
    validity.valueMissing ? 'We need an email to send the receipt' :
    validity.typeMismatch ? 'There is a mistake, for example no @' :
    'Check this field';
});
