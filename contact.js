const form = document.createElement('form');
form.style.cssText = 'display:flex; flex-direction:column; gap:12px; width:90%; max-width:400px; margin:40px auto; padding:20px; background:rgba(0,0,0,0.7); border:1px solid white; font-family:Cinzel, serif;';

function addField(tag, type, placeholder) {
  const field = document.createElement(tag);
  if (type) field.type = type;
  field.placeholder = placeholder;
  field.required = true;
  field.style.cssText = 'padding:10px; font-size:16px; font-family:inherit;';
  form.appendChild(field);
  return field;
}

const nameInput = addField('input', 'text', 'Name');
const emailInput = addField('input', 'email', 'name@gmail.com');
const messageInput = addField('textarea', null, 'Type your message here...');
messageInput.rows = 6;

const button = document.createElement('button');
button.type = 'submit';
button.textContent = 'SEND';
button.style.cssText = 'padding:10px; font-family:inherit; cursor:pointer;';
form.appendChild(button);

const status = document.createElement('p');
status.style.cssText = 'color:white; text-align:center; margin:0;';
form.appendChild(status);

// Email address thing 
function checkEmail() {
  const valid = /^[^\s@]+@gmail\.com$/i.test(emailInput.value);
  emailInput.setCustomValidity(valid ? '' : 'Please enter a @gmail.com address.');
}
emailInput.addEventListener('input', checkEmail);

form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent = 'The form is filled in correctly, but sending is not set up yet.';
});

document.body.appendChild(form);