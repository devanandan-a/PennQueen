// =========================
// Page Navigation
// =========================
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));

  const selectedPage = document.getElementById(pageId);
  if (selectedPage) {
    selectedPage.classList.add('active');
    window.scrollTo(0, 0);
  }
}

  // =========================
  // Page Navigation
  // =========================
  window.showPage = function(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
      selectedPage.classList.add('active');
      window.scrollTo(0, 0);
    }
  }

  // =========================
  // Initialize on page load
  // =========================
  document.addEventListener('DOMContentLoaded', function() {
    generateTip();
    animateCounters();

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') showPage('home');
    else showPage('login');

    if (localStorage.getItem('darkMode') === 'false') {
      document.body.classList.add('light-mode');
    }
  });

  // =========================
  // LOGIN HANDLER
  // =========================
  window.handleLogin = function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) return alert("❌ Enter email & password");

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    alert('✅ Login successful! Welcome back!');
    document.querySelector('#login form').reset();
    showPage('home');
  }

  // =========================
  // SIGNUP HANDLER
  // =========================
  window.handleSignup = function(event) {
    event.preventDefault();
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if(password !== confirmPassword) return alert('❌ Passwords do not match!');
    if(!fullname || !email || !password) return alert('❌ Fill all fields!');

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', fullname);
    alert(`✅ Account created! Welcome, ${fullname}`);
    document.querySelector('#signup form').reset();
    showPage('home');
  }

  // =========================
  // SAVE PROFILE
  // =========================
  window.saveProfile = function(event) {
    event.preventDefault();
    const inputs = event.target.querySelectorAll('input, textarea');
    const profileData = {};
    inputs.forEach((input, index) => {
      profileData[`field_${index}`] = input.value;
    });

    const userEmail = localStorage.getItem('userEmail');
    if(userEmail){
      localStorage.setItem('userProfile', JSON.stringify(profileData));
      alert('✅ Profile saved successfully!');
    } else {
      alert('❌ User not logged in');
    }
  }

  // =========================
  // LOGOUT HANDLER
  // =========================
  window.handleLogout = function() {
    if(!confirm('Are you sure you want to logout?')) return;

    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userProfile');
    alert('👋 You have been logged out. See you soon!');
    showPage('login');
  }

  // =========================
  // Dark Mode Toggle
  // =========================
  window.toggleDarkMode = function() {
    document.body.classList.toggle('light-mode');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    localStorage.setItem('darkMode', !isDarkMode ? 'true' : 'false');
  }

  // =========================
  // Travel Tips
  // =========================
  const travelTips = [
    "💡 Always share your itinerary with trusted family members before traveling.",
    "💼 Keep copies of important documents in a separate location from originals.",
    "🔌 Invest in a universal power adapter compatible with multiple countries.",
    "📍 Download offline maps of your destination before departure.",
    "🧳 Pack a portable first aid kit for minor emergencies.",
    "👥 Meet companions in public places for the first time.",
    "💳 Notify your bank about travel dates to avoid card blocks.",
    "🌍 Learn basic survival phrases in the local language.",
    "📸 Take photos of your hotel address and keep it handy.",
    "⏰ Set phone reminders for important bookings and reservations.",
    "🎒 Keep your most valuable items in your personal carry bag.",
    "🚗 Use registered taxis or ride-sharing apps for transportation.",
    "🧴 Carry hand sanitizer and wet wipes for hygiene on the go.",
    "🏨 Research neighborhoods before booking accommodation.",
    "⭐ Read recent reviews from other travelers before visiting attractions."
  ];

  window.generateTip = function() {
    const randomIndex = Math.floor(Math.random() * travelTips.length);
    const tip = travelTips[randomIndex];
    const tipElement = document.getElementById('tipText');
    if(tipElement){
      tipElement.textContent = tip;
      tipElement.style.animation = 'none';
      setTimeout(() => {
        tipElement.style.animation = 'slideDown 0.5s ease';
      }, 10);
    }
  }

  // =========================
  // Animate Counters
  // =========================
  window.animateCounters = function() {
    const travelerElement = document.getElementById('travelers');
    const localElement = document.getElementById('locals');

    if (!travelerElement || !localElement) return;

    let travelerCount = 0, localCount = 0;

    const travelerInterval = setInterval(() => {
      travelerCount += Math.random() * 20;
      if (travelerCount >= 500) { travelerCount = 500; clearInterval(travelerInterval);}
      travelerElement.textContent = Math.floor(travelerCount).toLocaleString();
    }, 50);

    const localInterval = setInterval(() => {
      localCount += Math.random() * 10;
      if (localCount >= 200) { localCount = 200; clearInterval(localInterval);}
      localElement.textContent = Math.floor(localCount).toLocaleString();
    }, 50);
  }

  // =========================
  // Filter Companions
  // =========================
  window.filterCompanions = function() {
    const filterValue = document.getElementById('filter').value;
    const companionCards = document.querySelectorAll('.companion-card');

    companionCards.forEach(card => {
      if (filterValue === 'all' || card.dataset.type === filterValue) {
        card.style.display = 'block';
        card.classList.remove('hidden');
      } else {
        card.style.display = 'none';
        card.classList.add('hidden');
      }
    });
  }

  // =========================
  // Connect Companion
  // =========================
  window.connectCompanion = function(name) {
    showModal('success');
    const successMessage = document.getElementById('successMessage');
    if(successMessage){
      successMessage.textContent = `Great! You've sent a connection request to ${name}. They'll review your profile and get back to you soon! 🎉`;
    }
  }

  // =========================
  // Modals
  // =========================
  window.showModal = function(modalId) {
    let modal;
    if(modalId==='report') modal=document.getElementById('reportModal');
    else if(modalId==='success') modal=document.getElementById('successModal');
    if(modal) modal.classList.add('active');
  }

  window.closeModal = function(modalId) {
    let modal;
    if(modalId==='report') modal=document.getElementById('reportModal');
    else if(modalId==='success') modal=document.getElementById('successModal');
    if(modal) modal.classList.remove('active');
  }

  window.submitReport = function(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;

    closeModal('report');
    showModal('success');

    const successMessage = document.getElementById('successMessage');
    if(successMessage){
      successMessage.textContent = `Thank you for your report, ${name}! Our support team has received your submission and will investigate it within 24 hours. We appreciate your help in keeping our community safe! 🙏`;
    }

    form.reset();
  }

  // Close modals on clicking outside
  window.onclick = function(event){
    const reportModal = document.getElementById('reportModal');
    const successModal = document.getElementById('successModal');

    if(event.target===reportModal) closeModal('report');
    if(event.target===successModal) closeModal('success');
  }
