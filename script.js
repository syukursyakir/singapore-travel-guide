const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const siteHeader = document.querySelector('.site-header');

function updateScrollProgress() {
  if (!siteHeader) return;

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0
    ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
    : 0;

  siteHeader.style.setProperty('--scroll-progress', `${progress}%`);
}

updateScrollProgress();
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  });
}

const bookingForm = document.querySelector('#booking-form');
const confirmation = document.querySelector('#confirmation');

if (bookingForm && confirmation) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const interests = bookingForm.querySelectorAll('input[name="interests[]"]:checked');
    const interestError = document.querySelector('#interest-error');
    const interestsAreValid = interests.length > 0;

    if (interestError) interestError.hidden = interestsAreValid;
    bookingForm.classList.add('was-validated');

    if (!bookingForm.checkValidity() || !interestsAreValid) {
      bookingForm.querySelector(':invalid')?.focus();
      return;
    }

    const name = document.querySelector('#name').value.trim();
    confirmation.textContent = `Thanks${name ? `, ${name}` : ''}! Your enquiry has been received. We will be in touch shortly with ideas for your Singapore trip.`;
    confirmation.classList.add('show');
    confirmation.focus();
    bookingForm.reset();
    bookingForm.classList.remove('was-validated');
  });
}

/* Reusable popup for destination and food cards. */
const popupCards = document.querySelectorAll('article.card');
const itemFacts = {
  'National Orchid Garden': ['Opened in 1995.', 'Located inside the 82-hectare Singapore Botanic Gardens.', 'Daily hours: 8:30 AM to 7:00 PM; last entry at 6:00 PM.'],
  'Jacob Ballas Children\'s Garden': ['Designed for children aged 14 and below.', 'Children must be accompanied by an adult.', 'Closed on Mondays unless the Monday is a public holiday.'],
  'Swan Lake': ['One of the Gardens\' oldest surviving features.', 'The landscape at the present site dates from 1859.', 'General admission to the Gardens is free.'],
  'Walking & jogging trails': ['The Gardens covers 82 hectares.', 'Its Rain Forest includes 6.2 hectares of lowland rainforest.', 'The main Gardens are open from 5:00 AM to midnight.'],
  'Marina Bay Sands': ['The integrated resort opened in 2010.', 'Its three hotel towers are linked by the rooftop Sands SkyPark.', 'Bayfront MRT station is the nearest rail stop.'],
  'Gardens by the Bay': ['There are 18 Supertrees across the Gardens.', 'Twelve are located in Supertree Grove.', 'They range from 25 to 50 metres tall.'],
  'ArtScience Museum': ['Opened in 2011.', 'Contains 21 gallery spaces.', 'The lotus-inspired building sits beside Marina Bay Sands.'],
  'Merlion Park': ['The main statue is 8.6 metres tall.', 'It weighs 70 tonnes.', 'It was unveiled in 1972 and later moved to its current park.'],
  'The Shoppes': ['Located at Marina Bay Sands.', 'Connected to Bayfront MRT station.', 'The nearby Helix Bridge is a pedestrian link across Marina Bay.'],
  'Rooftop views': ['Marina Bay is most colourful after sunset.', 'Spectra is a free nightly 15-minute show.', 'Show times can change, so check the official listing.'],
  'Water sports': ['Siloso supports activities such as kayaking and skimboarding.', 'Swim only between the red-and-yellow flags.', 'Strong tidal currents can occur around Sentosa.'],
  'Beach clubs': ['Siloso is Sentosa\'s liveliest beach area.', 'Food, pools and music vary by venue.', 'Minimum spending or age rules may apply at individual clubs.'],
  'Luge & Mega Adventure': ['The Luge uses a gravity-powered steering cart.', 'Advance booking is recommended on weekends and school holidays.', 'Beach Station serves the Siloso-side ticket counter.'],
  'Sunset by the shore': ['Siloso becomes livelier after dark.', 'The Sentosa Beach Shuttle connects the beach areas.', 'Check the weather before planning sunset activities.'],
  'Three scenic routes': ['Sentosa Express runs from VivoCity.', 'The cable car connects from HarbourFront or Mount Faber.', 'The Sentosa Boardwalk provides a walking route.'],
  'Maxwell Food Centre': ['Located near Chinatown.', 'Known for a wide range of local hawker dishes.', 'Stall opening days and cashless options vary.'],
  'Lau Pa Sat': ['The present cast-iron market structure dates to the 19th century.', 'Its distinctive plan is octagonal.', 'The surrounding street becomes a popular satay area in the evening.'],
  'Chilli crab': ['Created in Singapore in the mid-20th century.', 'The sauce is typically sweet, savoury and mildly spicy.', 'Mantou buns are often ordered to soak up the sauce.'],
  'Chicken rice': ['Inspired by Hainanese culinary traditions.', 'The rice is cooked with chicken stock and aromatics.', 'Usually served with chilli, dark soy and ginger.'],
  'Laksa': ['A noodle dish shaped by Peranakan food culture.', 'The Singapore style commonly uses a coconut-based broth.', 'Katong is especially associated with its local variation.'],
  'Satay': ['Skewers are grilled over charcoal.', 'Usually served with peanut sauce, cucumber and rice cake.', 'Lau Pa Sat is a popular evening location for satay.'],
  'Ya Kun Kaya Toast': ['Kaya is a coconut-and-egg jam.', 'A typical set includes toast, soft-boiled eggs and kopi or tea.', 'It is a classic Singapore breakfast combination.'],
  'Tiong Bahru cafe': ['Tiong Bahru mixes pre-war architecture with modern cafes.', 'The neighbourhood is also home to Tiong Bahru Market.', 'It is reachable from Tiong Bahru MRT station.']
};

if (popupCards.length > 0) {
  const dialog = document.createElement('dialog');
  dialog.className = 'details-dialog';
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close details">×</button>
    <img class="dialog-image" alt="">
    <div class="dialog-content">
      <span class="tag dialog-tag"></span>
      <h2 id="dialog-title"></h2>
      <p class="dialog-description"></p>
      <ul class="dialog-facts"></ul>
      <div class="dialog-actions">
        <button class="btn btn--dark dialog-action" type="button"></button>
        <button class="btn dialog-dismiss" type="button">Keep exploring</button>
      </div>
      <p class="dialog-feedback" role="status" aria-live="polite"></p>
    </div>`;
  document.body.appendChild(dialog);

  const closeButton = dialog.querySelector('.dialog-close');
  const dismissButton = dialog.querySelector('.dialog-dismiss');
  const actionButton = dialog.querySelector('.dialog-action');
  const feedback = dialog.querySelector('.dialog-feedback');
  const dialogImage = dialog.querySelector('.dialog-image');
  const dialogTag = dialog.querySelector('.dialog-tag');
  const dialogTitle = dialog.querySelector('#dialog-title');
  const dialogDescription = dialog.querySelector('.dialog-description');
  const dialogFacts = dialog.querySelector('.dialog-facts');
  const isFoodPage = document.body.querySelector('a[aria-current="page"][href="food.html"]');

  function openCardDetails(card) {
    const image = card.querySelector('.card-image');
    const tag = card.querySelector('.tag');
    const title = card.querySelector('h3');
    const description = card.querySelector('.card-body p');

    dialogImage.src = image?.src || '';
    dialogImage.alt = image?.alt || '';
    dialogTag.textContent = tag?.textContent || (isFoodPage ? 'Food pick' : 'Trip idea');
    dialogTitle.textContent = title?.textContent || 'More details';
    dialogDescription.textContent = description?.textContent || 'Discover more about this Singapore highlight.';
    const facts = itemFacts[dialogTitle.textContent] || ['Open the destination page for planning details.', 'Check official websites for current hours, prices and closures.'];
    dialogFacts.replaceChildren(...facts.map((fact) => {
      const item = document.createElement('li');
      item.textContent = fact;
      return item;
    }));
    actionButton.textContent = isFoodPage ? 'Order now' : 'Add to itinerary';
    feedback.classList.remove('show');
    feedback.textContent = '';
    dialog.showModal();
  }

  popupCards.forEach((card) => {
    card.dataset.popupReady = 'true';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View more details about ${card.querySelector('h3')?.textContent || 'this item'}`);
    card.addEventListener('click', () => openCardDetails(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCardDetails(card);
      }
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dismissButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  actionButton.addEventListener('click', () => {
    feedback.textContent = isFoodPage
      ? `${dialogTitle.textContent} selected. This student demo does not process real food orders.`
      : `${dialogTitle.textContent} has been added to your trip ideas.`;
    feedback.classList.add('show');
  });
}
