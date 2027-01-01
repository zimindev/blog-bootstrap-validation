# Bootstrap Form Validation: Clear Mistakes, Happy People ✅

![Bootstrap Form Validation: Clear Mistakes, Happy People](cover.png)

> Form validation in Bootstrap 5: required fields, your own messages, comparing passwords, mistakes from the server and accessibility.

📖 Read on the blog: [blog.zimin.dev/bootstrap-form-validation-javascript-server](https://blog.zimin.dev/bootstrap-form-validation-javascript-server/)

▶️ Live demo: [zimindev.github.io/blog-bootstrap-validation](https://zimindev.github.io/blog-bootstrap-validation/)

Hi, friends! "Error". Which one? Where? Good validation shows the place, explains the reason and does not shout before a person has finished typing. The browser checks, Bootstrap paints, and we write kind words. Press the button with empty fields.

```html
<div class="container py-3">
  <form class="needs-validation" novalidate>
    <div class="mb-3">
      <label for="email" class="form-label">Email</label>
      <input type="email" class="form-control" id="email" name="email" required aria-describedby="email-error">
      <div class="invalid-feedback" id="email-error">Write an email like name@example.com</div>
    </div>
    <div class="mb-3">
      <label for="password" class="form-label">Password</label>
      <input type="password" class="form-control" id="password" name="password" minlength="8" required
             aria-describedby="password-error">
      <div class="invalid-feedback" id="password-error">At least 8 characters</div>
    </div>
    <div class="mb-3">
      <label for="repeat" class="form-label">Repeat the password</label>
      <input type="password" class="form-control" id="repeat" required aria-describedby="repeat-error">
      <div class="invalid-feedback" id="repeat-error">The passwords are different</div>
    </div>
    <button type="submit" class="btn btn-success">Create an account</button>
    <p class="text-success mt-3 mb-0" id="result" role="status"></p>
  </form>
</div>

<script>
  const form = document.querySelector('form');
  const { password, repeat } = form.elements;

  function compare() {
    repeat.setCustomValidity(repeat.value === password.value ? '' : 'different');
  }
  password.addEventListener('input', compare);
  repeat.addEventListener('input', compare);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    compare();
    form.classList.add('was-validated');          // now Bootstrap shows the colours
    document.querySelector('#result').textContent = '';

    if (!form.checkValidity()) {
      form.querySelector(':invalid').focus();     // go to the first mistake
      return;
    }
    document.querySelector('#result').textContent = 'Everything is right 🌿';
  });
</script>
```

## How it works

- `required`, `type="email"`, `minlength`, `min`, `max`, `pattern`: the rules. This is ordinary HTML.
- `novalidate` on the form turns off the grey messages of the browser. The rules still work, and we show our own texts.
- `was-validated` on the form turns on the colours. We add it only after the button is pressed, so an empty form is not red from the start.
- `invalid-feedback` is hidden until the field before it is wrong. It must stand **after** the field and have the same parent.

## Different reasons, different words

```javascript
const email = document.querySelector('#email');

email.addEventListener('invalid', () => {
  const { validity } = email;
  document.querySelector('#email-error').textContent =
    validity.valueMissing ? 'We need an email to send the receipt' :
    validity.typeMismatch ? 'There is a mistake, for example no @' :
    'Check this field';
});
```

The event `invalid` comes for every wrong field when `checkValidity()` is called.

## setCustomValidity: do not forget to clean it

If you gave a field your own error, it stays there until you write an empty string. So always write both cases, as `compare()` does in the demo. Otherwise the form will never be sent.

## Mistakes from the server

Only the server knows that this email is taken. Then we paint the field with `is-invalid`:

```html
<input type="email" class="form-control is-invalid" id="email" value="anna@example.com"
       aria-invalid="true" aria-describedby="email-error">
<div class="invalid-feedback" id="email-error">This email already has an account. <a href="/login">Log in</a></div>
```

The same with `fetch`:

```javascript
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
```

With `is-invalid` you do not need `was-validated`. If both are used, the browser's opinion mixes with the server's one: the field is green and red in turn.

## A field in a group

```html
<div class="input-group has-validation">
  <span class="input-group-text">@</span>
  <input type="text" class="form-control is-invalid" aria-label="Login">
  <div class="invalid-feedback">This name is taken</div>
</div>
```

`has-validation` keeps the corners round.

## Two rules

- **Always check on the server.** Anybody can send a request without your page. Validation in the browser is comfort, not protection.
- **Do not paint correct fields green for no reason.** A person wants to know what is wrong. If you do not like green, use `is-invalid` only.

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. Bootstrap 5.3.9 is loaded from jsDelivr. All snippets from the article as separate files:

- [01-intro.html](examples/01-intro.html)
- [02-different-reasons-different-words.js](examples/02-different-reasons-different-words.js)
- [03-mistakes-from-the-server.html](examples/03-mistakes-from-the-server.html)
- [04-mistakes-from-the-server.js](examples/04-mistakes-from-the-server.js)
- [05-a-field-in-a-group.html](examples/05-a-field-in-a-group.html)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
