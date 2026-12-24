/* ==========================================================================
   Sri Eminent Tech Solutions — Central Website Configuration
   --------------------------------------------------------------------------
   This is the single source of truth for editable business information.
   Paths are relative to the website root folder (the folder containing
   index.html). JavaScript helpers automatically add "../" on pages that
   live inside /products/.
   ========================================================================== */

(function (window) {
  'use strict';

  var SITE = {

    /* ---------------- Core company details ---------------- */
    companyName: 'Sri Eminent Tech Solutions',
    tagline: 'Smart Living. Secure Homes. Effortless Control.',
    // TODO: Replace with your live domain (no trailing slash) after upload.
    websiteUrl: 'https://your-domain.com',

    // Logo path relative to the site root (original client logo, uncropped).
    logo: 'assets/images/logo.webp',
    logoFallback: 'assets/images/logo.png',

    address: {
      line1: 'ANU Enclave, 2nd Floor, D.No: 14-194/F2',
      line2: 'Sai Brundawan Layout',
      city: 'Rajahmundry',
      state: 'Andhra Pradesh',
      postalCode: '533107',
      country: 'India',
      get full() {
        return this.line1 + ', ' + this.line2 + ', ' + this.city + ', ' +
               this.state + ' - ' + this.postalCode + ', ' + this.country;
      }
    },

    phone: {
      display: '86392 15918',
      // Used for click-to-call links. Country code +91, no spaces.
      tel: '+918639215918'
    },

    email: 'srieminenttechsolutions2020@gmail.com',

    /* ---------------- WhatsApp ----------------
       The office phone number has NOT been confirmed as a WhatsApp number.
       Leave `number` empty until the WhatsApp number is supplied.
       When ready, enter the number in international format without "+",
       spaces or dashes, e.g. number: '919876543210'.
       All WhatsApp buttons on the site update automatically.
    ------------------------------------------- */
    whatsapp: {
      number: '86392 15918', // <-- e.g. '919876543210' (country code + number, digits only)
      defaultMessage: 'Hello Sri Eminent Tech Solutions, I would like to know more about your home automation and security solutions. Please share more details.'
    },

    /* ---------------- Service areas ---------------- */
    serviceAreas: [
      'Rajahmundry',
      'East Godavari',
      'Andhra Pradesh',
      'India'
    ],

    /* ---------------- Social links (optional) ----------------
       Paste full profile URLs. Empty links are automatically hidden in the
       footer. Example: facebook: 'https://www.facebook.com/your-page'
    ----------------------------------------------------------- */
    social: {
      facebook: '',
      instagram: 'https://www.instagram.com/p/DhM92b7sknO/?fqnt=cWZlY3BudDZ0b293',
      youtube: 'https://www.youtube.com/@srieminenttechsolution',
      linkedin: '',
      twitter: ''
    },

    /* ---------------- Google Maps ----------------
       The map defaults to an address-based Google Maps search, so no API
       key is required. Once the exact office pin is verified, paste the
       coordinates as "latitude,longitude" below (e.g. '17.00050,81.80400')
       and the embed and directions links will use them automatically.
    ---------------------------------------------- */
    map: {
      coordinates: '16.996184469630258, 81.79922038303238', // e.g. '17.00050,81.80400' — leave empty until verified
      zoom: 16,
      embedQuery: 'ANU Enclave, 2nd Floor, D.No: 14-194/F2, Sai Brundawan Layout, Rajahmundry, Andhra Pradesh 533107, India'
    },

    /* ---------------- Enquiry form endpoint ----------------
       Create a form on Formspree (https://formspree.io) or use your own
       HTTPS API endpoint, then paste the URL here. Never place secret API
       keys in this file — only a public form endpoint.
       Example: 'https://formspree.io/f/xxxxxxxx'
       While this is empty, the form will show a clear "not configured"
       message with phone/email alternatives. It will NEVER fake success.
    -------------------------------------------------------- */
    enquiry: {
      // endpoint: 'https://formsubmit.co/occasional.catfish.lqca@hidingpost.net',
      endpoint: 'https://formspree.io/f/xljnwkjb',
      timeoutMs: 15000
    },

    /* ---------------- Enquiry form: product / service options ----------------
       These labels match the options in contact.html. Keep both in sync.
    -------------------------------------------------------------------------- */
    formOptions: [
      'Automatic Gates',
      'Smart Door Locks',
      'Video Doorbells',
      'Indoor Security Cameras',
      'Outdoor Security Cameras',
      'Door and Window Sensors',
      'Smoke and CO Alarms',
      'Complete Home Automation',
      'Other Enquiries'
    ],

    // Alternative values accepted in links such as contact.html?product=...
    productAliases: {
      'automatic-gates': 'Automatic Gates',
      'automatic gate automation': 'Automatic Gates',
      'automatic gates': 'Automatic Gates',
      'gates': 'Automatic Gates',
      'smart-locks': 'Smart Door Locks',
      'smart door locks': 'Smart Door Locks',
      'video-doorbells': 'Video Doorbells',
      'video doorbells': 'Video Doorbells',
      'security-cameras': 'Outdoor Security Cameras',
      'indoor cameras': 'Indoor Security Cameras',
      'indoor security cameras': 'Indoor Security Cameras',
      'outdoor cameras': 'Outdoor Security Cameras',
      'outdoor security cameras': 'Outdoor Security Cameras',
      'door-window-sensors': 'Door and Window Sensors',
      'door and window sensors': 'Door and Window Sensors',
      'door & window sensors': 'Door and Window Sensors',
      'smoke-co-alarms': 'Smoke and CO Alarms',
      'smoke and co alarms': 'Smoke and CO Alarms',
      'complete home automation': 'Complete Home Automation',
      'home automation': 'Complete Home Automation',
      'other enquiries': 'Other Enquiries'
    },

    /* ---------------- Product catalogue ----------------
       Used for WhatsApp message composition and quick reference.
       `formValue` matches the enquiry form option to preselect.
    ------------------------------------------------------ */
    products: {
      'automatic-gates': {
        name: 'Motorized Automatic Main Gates',
        shortName: 'Automatic Gates',
        tag: 'Gate Automation',
        formValue: 'Automatic Gates',
        page: 'products/automatic-gates.html',
        image: 'assets/images/products/automatic-gates.webp',
        icon: 'door-open',
        whatsappMessage: 'Hello Sri Eminent Tech Solutions, I am interested in your Automatic Gate Automation solution. Please share more details.'
      },
      'smart-locks': {
        name: 'Smart Door Locks',
        shortName: 'Smart Door Locks',
        tag: 'Smart Access',
        formValue: 'Smart Door Locks',
        page: 'products/smart-locks.html',
        image: 'assets/images/products/smart-locks.webp',
        icon: 'fingerprint',
        whatsappMessage: 'Hello Sri Eminent Tech Solutions, I am interested in your Smart Door Locks solution. Please share more details.'
      },
      'video-doorbells': {
        name: 'Video Doorbells',
        shortName: 'Video Doorbells',
        tag: 'Entrance Monitoring',
        formValue: 'Video Doorbells',
        page: 'products/video-doorbells.html',
        image: 'assets/images/products/video-doorbells.webp',
        icon: 'bell-ring',
        whatsappMessage: 'Hello Sri Eminent Tech Solutions, I am interested in your Video Doorbells solution. Please share more details.'
      },
      'security-cameras': {
        name: 'Indoor & Outdoor Security Cameras',
        shortName: 'Security Cameras',
        tag: 'Video Surveillance',
        formValue: 'Outdoor Security Cameras',
        page: 'products/security-cameras.html',
        image: 'assets/images/products/security-cameras.webp',
        icon: 'cctv',
        whatsappMessage: 'Hello Sri Eminent Tech Solutions, I am interested in your Indoor and Outdoor Security Cameras solution. Please share more details.'
      },
      'door-window-sensors': {
        name: 'Door & Window Contact Sensors',
        shortName: 'Door & Window Sensors',
        tag: 'Intrusion Detection',
        formValue: 'Door and Window Sensors',
        page: 'products/door-window-sensors.html',
        image: 'assets/images/products/door-window-sensors.webp',
        icon: 'scan-line',
        whatsappMessage: 'Hello Sri Eminent Tech Solutions, I am interested in your Door and Window Contact Sensors solution. Please share more details.'
      },
      'smoke-co-alarms': {
        name: 'Smoke & CO Alarms',
        shortName: 'Smoke & CO Alarms',
        tag: 'Home Safety',
        formValue: 'Smoke and CO Alarms',
        page: 'products/smoke-co-alarms.html',
        image: 'assets/images/products/smoke-co-alarms.webp',
        icon: 'flame',
        whatsappMessage: 'Hello Sri Eminent Tech Solutions, I am interested in your Smoke and CO Alarms solution. Please share more details.'
      }
    }
  };

  window.SITE = SITE;

  /* ---------------- Shared path helper ----------------
     Works out how many folders deep the current page is by reading the
     <script src="...config.js"> tag, so the same config works on
     /index.html and /products/*.html without any changes.
  ---------------------------------------------------- */
  (function () {
    var scripts = document.getElementsByTagName('script');
    var prefix = '';
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].getAttribute('src') || '';
      var match = src.match(/^(.*)assets\/js\/config\.js(?:\?.*)?$/);
      if (match) {
        prefix = match[1] || '';
        break;
      }
    }
    SITE.basePath = prefix;

    // Resolve a site-root-relative path (e.g. "assets/images/logo.webp").
    SITE.resolve = function (path) {
      if (!path) { return ''; }
      if (/^(?:[a-z]+:)?\/\//i.test(path) || path.charAt(0) === '#') { return path; }
      return prefix + path.replace(/^\.?\//, '');
    };
  })();

})(window);
