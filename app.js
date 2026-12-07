(() => {
  'use strict';

  const WHATSAPP_NUMBER = '919381371799';

  // 1. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // 2. Interactive Product Category Filtering
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selectedFilter = tab.getAttribute('data-filter');

      filterTabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      productCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;
        card.hidden = !shouldShow;
      });
    });
  });

  // 3. Active Navigation Highlight on Scroll
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const observedSections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && navLinks.length && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // 4. WhatsApp Fast Order / Price Enquiry Form
  const enquiryForm = document.getElementById('whatsappEnquiryForm');
  const formError = document.getElementById('formError');
  const formSuccessBox = document.getElementById('formSuccessBox');
  const formSuccessPreview = document.getElementById('formSuccessPreview');
  const formWhatsAppFallback = document.getElementById('formWhatsAppFallback');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const feed = document.getElementById('feedBrand').value.trim();
      const details = document.getElementById('bagsAndVillage').value.trim();

      const showError = (msg) => {
        formError.textContent = msg;
        formError.hidden = false;
        formSuccessBox.hidden = true;
      };

      if (!name) {
        showError('Please enter your name.');
        document.getElementById('customerName').focus();
        return;
      }

      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        showError('Please enter a valid 10-digit mobile or WhatsApp number.');
        document.getElementById('customerPhone').focus();
        return;
      }

      if (!feed) {
        showError('Please select a cattle feed or enquiry option.');
        document.getElementById('feedBrand').focus();
        return;
      }

      if (!details) {
        showError('Please enter the number of bags and your village name.');
        document.getElementById('bagsAndVillage').focus();
        return;
      }

      formError.hidden = true;

      const messageText = [
        'Hello Feed Bazar (Kothavalasa),',
        'I would like to enquire / order cattle feed:',
        '',
        `Name: ${name}`,
        `Mobile: ${phone}`,
        `Feed / Brand: ${feed}`,
        `Quantity & Village: ${details}`
      ].join('\n');

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;

      if (formSuccessPreview && formWhatsAppFallback && formSuccessBox) {
        formSuccessPreview.textContent = messageText;
        formWhatsAppFallback.href = whatsappUrl;
        formSuccessBox.hidden = false;
      }

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
