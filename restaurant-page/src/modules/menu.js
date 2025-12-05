export function loadMenu() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const menuDiv = document.createElement('div');
  menuDiv.classList.add('menu');

  const headline = document.createElement('h1');
  headline.textContent = 'Our Menu';

  const menuItems = [
    { name: 'Kung Pao Chicken', price: '$12.99', desc: 'Spicy stir-fried chicken with peanuts and vegetables' },
    { name: 'Sweet and Sour Pork', price: '$14.99', desc: 'Crispy pork with bell peppers in tangy sauce' },
    { name: 'Beef Chow Mein', price: '$15.99', desc: 'Stir-fried noodles with tender beef and vegetables' },
    { name: 'Mango Pudding', price: '$7.99', desc: 'Classic Chinese dessert with fresh mango' }
  ];

  menuDiv.appendChild(headline);

  menuItems.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('menu-item');

    const itemName = document.createElement('h3');
    itemName.textContent = item.name;

    const itemPrice = document.createElement('p');
    itemPrice.textContent = item.price;
    itemPrice.style.fontWeight = 'bold';

    const itemDesc = document.createElement('p');
    itemDesc.textContent = item.desc;

    itemDiv.appendChild(itemName);
    itemDiv.appendChild(itemPrice);
    itemDiv.appendChild(itemDesc);

    menuDiv.appendChild(itemDiv);
  });

  content.appendChild(menuDiv);
}