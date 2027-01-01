async function send(form) {
  const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
  if (response.status !== 422) return response.ok;

  const { errors } = await response.json();       // { "email": "This email is taken" }
  for (const [name, text] of Object.entries(errors)) {
    const field = form.elements[name];
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
    field.parentElement.querySelector('.invalid-feedback').textContent = text;
    field.addEventListener('input', () => field.classList.remove('is-invalid'), { once: true });
  }
  return false;
}
