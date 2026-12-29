(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const mobilePanel = document.querySelector('.mobile-panel');
  const desktopDropdowns = [...document.querySelectorAll('.nav-dropdown')];
  const mobileDropdowns = [...document.querySelectorAll('.mobile-dropdown')];

  const closeDesktopDropdowns = () => desktopDropdowns.forEach(item => {
    item.classList.remove('open');
    item.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
  });

  const closeMobileDropdowns = () => mobileDropdowns.forEach(item => {
    item.querySelector('.mobile-dropdown-toggle').setAttribute('aria-expanded', 'false');
    item.querySelector('.mobile-products').hidden = true;
  });

  const closeMobile = () => {
    if (!menuButton || !mobilePanel) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mobilePanel.classList.remove('open');
    document.body.classList.remove('nav-open');
    closeMobileDropdowns();
  };

  desktopDropdowns.forEach(item => {
    const button = item.querySelector('.dropdown-toggle');
    button.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      closeDesktopDropdowns();
      item.classList.toggle('open', !wasOpen);
      button.setAttribute('aria-expanded', String(!wasOpen));
    });
  });

  document.addEventListener('click', event => {
    if (!desktopDropdowns.some(item => item.contains(event.target))) closeDesktopDropdowns();
  });

  mobileDropdowns.forEach(item => {
    const button = item.querySelector('.mobile-dropdown-toggle');
    const menu = item.querySelector('.mobile-products');
    button.addEventListener('click', () => {
      const wasOpen = button.getAttribute('aria-expanded') === 'true';
      closeMobileDropdowns();
      button.setAttribute('aria-expanded', String(!wasOpen));
      menu.hidden = wasOpen;
    });
  });

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    if (isOpen) return closeMobile();
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    mobilePanel.classList.add('open');
    document.body.classList.add('nav-open');
  });
  mobilePanel?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobile));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeDesktopDropdowns();
      closeMobile();
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: .1 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  const furnitureTrack = document.querySelector('.furniture-track');
  document.querySelector('.gallery-prev')?.addEventListener('click', () => {
    furnitureTrack.scrollBy({ left: -furnitureTrack.clientWidth * .8, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
  document.querySelector('.gallery-next')?.addEventListener('click', () => {
    furnitureTrack.scrollBy({ left: furnitureTrack.clientWidth * .8, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  const serviceTabs = [...document.querySelectorAll('.service-tab')];
  const serviceDescription = document.getElementById('serviceDescription');
  const serviceFormTitle = document.getElementById('serviceFormTitle');
  const servicePurpose = document.getElementById('servicePurpose');
  const serviceContent = {
    contractor: {
      description: 'Plan furniture and interior work with clearer material conversations. Share your project basics so the right questions can be prepared before you speak with a contractor.',
      title: 'Need a Contractor?',
      purpose: 'Contractor Support'
    },
    expert: {
      description: 'Discuss intended use, moisture exposure, fabrication needs, and product availability before choosing plywood for your project.',
      title: 'Talk to a Product Expert',
      purpose: 'Product Expert Consultation'
    },
    digital: {
      description: 'Start with a convenient phone or video conversation. This form prepares your enquiry; appointment scheduling requires confirmation from the RG CLUB team.',
      title: 'Request a Digital Consultation',
      purpose: 'Digital Consultation'
    }
  };

  const selectService = tab => {
    const key = tab.dataset.service;
    const content = serviceContent[key];
    serviceTabs.forEach(item => item.setAttribute('aria-selected', String(item === tab)));
    if (content && serviceDescription && serviceFormTitle && servicePurpose) {
      serviceDescription.textContent = content.description;
      serviceFormTitle.textContent = content.title;
      servicePurpose.value = content.purpose;
    }
  };

  serviceTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectService(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + serviceTabs.length) % serviceTabs.length;
      serviceTabs[next].focus();
      selectService(serviceTabs[next]);
    });
  });

  const form = document.getElementById('serviceForm');
  const formStatus = document.getElementById('serviceFormStatus');
  const validationMessage = field => {
    if (field.validity.valueMissing) return field.type === 'checkbox' ? 'Please provide consent to continue.' : 'This field is required.';
    if (field.validity.typeMismatch) return 'Enter a valid email address.';
    if (field.validity.patternMismatch) return 'Enter a valid 10-digit mobile number.';
    return '';
  };
  const validate = field => {
    const message = validationMessage(field);
    const error = field.closest('.form-field')?.querySelector('.error-message');
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) error.textContent = message;
    return !message;
  };

  if (form) {
    const fields = [...form.querySelectorAll('input, select, textarea')];
    fields.forEach(field => {
      const error = field.closest('.form-field')?.querySelector('.error-message');
      if (error) {
        error.id = `${field.id}Error`;
        field.setAttribute('aria-describedby', error.id);
      }
      field.addEventListener('blur', () => validate(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validate(field);
        formStatus.textContent = '';
      });
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const valid = fields.map(validate).every(Boolean);
      if (!valid) {
        formStatus.textContent = 'Please correct the highlighted fields.';
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      formStatus.textContent = 'Thank you! Your inquiry details have been received.';
    });
  }

  document.querySelectorAll('.footer-newsletter').forEach(footerForm => {
    const emailInput = footerForm.querySelector('input');
    const statusEl = footerForm.nextElementSibling;
    footerForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!emailInput.checkValidity()) {
        statusEl.textContent = 'Please enter a valid email address.';
        emailInput.focus();
        return;
      }
      statusEl.textContent = 'Newsletter signup is currently unavailable — please use Contact Us for updates.';
    });
    emailInput.addEventListener('input', () => {
      statusEl.textContent = '';
    });
  });
})();
