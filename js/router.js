let pageUrls = {
  about: '/index.html?about',
  contact: '/index.html?contact'
};

function OnStartUp() {
  popStateHandler();
}
OnStartUp();

document.querySelector('#about-link').addEventListener('click', () => {
  history.pushState({ page: 'about' }, "about", "?about");
  document.title = 'About';
  RenderAboutPage();
});

document.querySelector('#contact-link').addEventListener('click', () => {
  history.pushState({ page: 'contact' }, "contact", "?contact");
  document.title = 'Contact';
  RenderContactPage();
});

function RenderAboutPage() {
  document.querySelector('main').innerHTML = `
    <h1 class="title">About Me</h1>
    <p>This is a simple SPA application.</p>
  `;
}

function RenderContactPage() {
  document.querySelector('main').innerHTML = `
    <h1 class="title">Contact</h1>
    <form id="contact-form">
      <input type="text" placeholder="Name" required><br><br>
      <input type="email" placeholder="Email" required><br><br>
      <textarea placeholder="Message" required></textarea><br><br>
      <button type="submit">Send</button>
    </form>
  `;

  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Form submitted!');
  });
}

function popStateHandler() {
  let loc = window.location.search;
  if (loc === '?about') RenderAboutPage();
  if (loc === '?contact') RenderContactPage();
}

window.onpopstate = popStateHandler;

// THEME TOGGLE
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
