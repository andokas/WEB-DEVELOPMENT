export function loadHome() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const homeDiv = document.createElement('div');
  homeDiv.classList.add('home');

  const headline = document.createElement('h1');
  headline.textContent = 'Welcome to Golden Dragon';

  const description = document.createElement('p');
  description.textContent = 'Experience the finest Chinese cuisine in town. Our chefs prepare authentic dishes using traditional recipes passed down through generations.';

  const tagline = document.createElement('p');
  tagline.textContent = 'Fresh ingredients, warm atmosphere, unforgettable taste.';
  tagline.style.fontStyle = 'italic';

  homeDiv.appendChild(headline);
  homeDiv.appendChild(description);
  homeDiv.appendChild(tagline);

  content.appendChild(homeDiv);
}