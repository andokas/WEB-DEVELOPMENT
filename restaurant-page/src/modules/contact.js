export function loadContact() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const contactDiv = document.createElement('div');
  contactDiv.classList.add('contact');

  const headline = document.createElement('h1');
  headline.textContent = 'Contact Us';

  const phone = document.createElement('p');
  phone.textContent = 'Phone: (555) 123-4567';

  const email = document.createElement('p');
  email.textContent = 'Email: info@goldendragon.com';

  const address = document.createElement('p');
  address.textContent = 'Address: 888 Dragon Avenue, Food City, FC 12345';

  const hours = document.createElement('div');
  hours.innerHTML = '<h3>Hours</h3><p>Mon-Fri: 11am - 10pm</p><p>Sat-Sun: 10am - 11pm</p>';

  contactDiv.appendChild(headline);
  contactDiv.appendChild(phone);
  contactDiv.appendChild(email);
  contactDiv.appendChild(address);
  contactDiv.appendChild(hours);

  content.appendChild(contactDiv);
}