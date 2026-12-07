const tabButtons = document.querySelectorAll(".tab-button")
const tabPanels  = document.querySelectorAll(".tabs-content")
const mainElement = document.querySelector("main")

function updateTabLayout() {
  const activeTab = document.querySelector(".tab-button.active")
  mainElement?.classList.toggle("tab-closed", !activeTab)
  document.querySelector(".container-tabs")?.classList.toggle("tab-closed", !activeTab)
}

// ── 2. fungsi mobile visibility ──
function updateMobileVisibility(activeButton) {
  const isMobile = window.innerWidth < 600
  tabButtons.forEach(b => {
    b.style.display = (!isMobile || b === activeButton) ? '' : 'none'
  })
}

// ── 4. event listener ──
tabButtons.forEach(button => {
  button.addEventListener("click", function () {

    if (button.classList.contains("active")) {
      // ── hapus active dulu, baru tampilkan semua tombol ──
      button.classList.remove("active")
      document.getElementById(button.dataset.tab)?.classList.remove("active")
      tabButtons.forEach(b => b.style.display = '')
      updateTabLayout()
      return
    }

    tabButtons.forEach(b => b.classList.remove("active"))
    tabPanels.forEach(p => p.classList.remove("active"))

    button.classList.add("active")
    document.getElementById(button.dataset.tab)?.classList.add("active")

    updateMobileVisibility(button)
    updateTabLayout()
  })
})
updateTabLayout()
// ── 5. resize handler ──
window.addEventListener('resize', () => {
  const activeBtn = document.querySelector('.tab-button.active')
  if (activeBtn) updateMobileVisibility(activeBtn)
})

// const headers = document.querySelectorAll(".card-header")
// const bodies = document.querySelectorAll(".card-body")


const cardItems = [...document.querySelectorAll('.card-item')]
const prevButtons = document.querySelectorAll('.prev-arrow')
const nextButtons = document.querySelectorAll('.next-arrow')
let expandedIndex = -1

function showCard(index) {
  cardItems.forEach((item, i) => {
    const exp = item.querySelector('.card-exp')
    const isActive = i === index
    item.style.display = isActive ? 'block' : 'none'
    exp.classList.toggle('active', isActive)
    exp.classList.toggle('frosted-glass', !isActive)

    exp.classList.remove('is-first', 'is-last')
    // Tambah ini
    if (isActive) {
      if (index === 0) exp.classList.add('is-first')
      if (index === cardItems.length - 1) exp.classList.add('is-last')
    }
  })
  expandedIndex = index
}

function showAllCards() {
  cardItems.forEach(item => {
    const exp = item.querySelector('.card-exp')
    item.style.display = 'block'
    exp.classList.remove('active', 'frosted-glass', 'is-first', 'is-last') 
    exp.classList.add('frosted-glass')
  })
  expandedIndex = -1
}

const headers = [...document.querySelectorAll('.card-header')]
headers.forEach(header => {
  header.addEventListener('click', function () {
    const cardItem = header.closest('.card-item')
    const index = cardItems.indexOf(cardItem)
    // const isActive = cardItem.querySelector('.card-exp').classList.contains('active')
    showCard(index)
  })
})

const footers = [...document.querySelectorAll('.card-footer')]
footers.forEach(footer => {
  footer.addEventListener('click', function () {
    showAllCards()
  })
})

prevButtons.forEach(button => {
  button.addEventListener('click', function (event) {
    event.stopPropagation()
    if (expandedIndex > 0) showCard(expandedIndex - 1)
  })
})

nextButtons.forEach(button => {
  button.addEventListener('click', function (event) {
    event.stopPropagation()
    if (expandedIndex < cardItems.length - 1) showCard(expandedIndex + 1)
  })
})

const playCardOrder = new WeakMap();

function restorePlayCards(container) {
  const strip = container.querySelector('.play-compact-strip');
  if (!strip) return;

  playCardOrder.get(container).forEach(projectCard => {
    container.insertBefore(projectCard, strip);
  });
  strip.remove();
  playCardOrder.delete(container);
}

function createScrollArrow(stack, direction) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'play-compact-arrow';
  button.setAttribute('aria-controls', stack.id);
  button.setAttribute('aria-label', direction < 0 ? 'Scroll cards left' : 'Scroll cards right');
  button.textContent = direction < 0 ? '‹' : '›';

  let holdTimer = 0;
  let animationFrame = 0;
  let isHolding = false;
  let heldLongEnough = false;
  let lastFrameTime = 0;

  const stopScrolling = () => {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = 0;
    }
    isHolding = false;
    lastFrameTime = 0;
    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  };

  button.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    button.setPointerCapture(event.pointerId);
    heldLongEnough = false;
    holdTimer = window.setTimeout(() => {
      heldLongEnough = true;
      isHolding = true;

      const scrollWhileHeld = timestamp => {
        if (!isHolding) return;
        if (lastFrameTime) {
          stack.scrollLeft += direction * Math.min(timestamp - lastFrameTime, 32) * 0.35;
        }
        lastFrameTime = timestamp;
        animationFrame = window.requestAnimationFrame(scrollWhileHeld);
      };

      animationFrame = window.requestAnimationFrame(scrollWhileHeld);
    }, 170);
  });

  button.addEventListener('pointerup', stopScrolling);
  button.addEventListener('lostpointercapture', stopScrolling);
  button.addEventListener('pointercancel', () => {
    stopScrolling();
    heldLongEnough = false;
  });
  button.addEventListener('click', () => {
    if (heldLongEnough) {
      heldLongEnough = false;
      return;
    }
    stack.scrollBy({ left: direction * 120, behavior: 'smooth' });
  });

  return button;
}

function toggleCard(card) {
  const container = document.getElementById('play-content');
  const isExpanded = card.classList.contains('expanded');
  const expandedCard = container.querySelector('.proj-card.expanded');

  if (expandedCard && expandedCard !== card) {
    const expandedParent = expandedCard.parentNode;
    const selectedParent = card.parentNode;
    const placeholder = document.createComment('');

    expandedParent.replaceChild(placeholder, expandedCard);
    selectedParent.replaceChild(expandedCard, card);
    expandedParent.replaceChild(card, placeholder);

    expandedCard.classList.remove('expanded', 'is-switching');
    expandedCard.classList.add('is-switching-out');
    card.classList.add('expanded', 'is-switching');

    const collapsedInner = expandedCard.querySelector('.expanded-inner');
    if (collapsedInner) collapsedInner.style.height = '0px';
    const inner = card.querySelector('.expanded-inner');
    inner.style.height = 'auto';

    card.getBoundingClientRect();
    requestAnimationFrame(() => {
      card.classList.remove('is-switching');
      expandedCard.classList.remove('is-switching-out');
    });
    return;
  }

  restorePlayCards(container);
  container.querySelectorAll('.proj-card').forEach(c => {
    c.classList.remove('expanded');
    c.style.gridColumn = '';
    c.style.gridRow = '';

    const inner = c.querySelector('.expanded-inner');
    if (inner) inner.style.height = '0px';
  });
  container.classList.toggle('has-expanded', !isExpanded);

  if (!isExpanded) {
    card.classList.add('expanded');

    const projectCards = Array.from(container.children)
      .filter(child => child.classList.contains('proj-card'));
    playCardOrder.set(container, projectCards);

    const strip = document.createElement('div');
    strip.className = 'play-compact-strip';
    const stack = document.createElement('div');
    stack.className = 'play-compact-stack frosted-glass';
    stack.id = 'play-compact-stack';
    strip.append(createScrollArrow(stack, -1), stack, createScrollArrow(stack, 1));

    projectCards
      .filter(projectCard => projectCard !== card)
      .forEach(projectCard => stack.appendChild(projectCard));
    card.after(strip);

    requestAnimationFrame(() => {
      const inner = card.querySelector('.expanded-inner');
      inner.style.height = inner.scrollHeight + 'px';
      if (window.innerHeight <= 700) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
      }
    });
  }
}

 function filterCards(cat, pill) {
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  let visibleCardCount = 0;
  document.querySelectorAll('.proj-card').forEach(card => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.style.display = show ? '' : 'none';
    if (show) visibleCardCount += 1;
    if (card.classList.contains('expanded')) {
      card.classList.remove('expanded');
      card.style.gridColumn = '';
      card.style.gridRow = '';
      
      const inner = card.querySelector('.expanded-inner');
      if (inner) inner.style.height = '0px';
    }
  });
  const container = document.getElementById('play-content');
  restorePlayCards(container);
  container.classList.remove('has-expanded');
  container.querySelector('.play-empty-state').hidden = visibleCardCount > 0;
}

// Menangkap elemen tombol email
const emailBtn = document.getElementById('email-btn');
const emailTitle = document.getElementById('email-title');
const emailAddress = 'mdzuanadev@gmail.com'; 

emailBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(emailAddress).then(() => {
    
    const originalText = emailTitle.innerText;
    emailTitle.innerText = 'Tersalin!';
    setTimeout(() => {
      emailTitle.innerText = originalText;
      emailTitle.style.color = ''; 
    }, 2000);
    
  }).catch(err => {
    console.error('Gagal menyalin teks: ', err);
    alert('Gagal menyalin email. Silakan copy manual: ' + emailAddress);
  });
});