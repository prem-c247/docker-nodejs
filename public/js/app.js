document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const userForm = document.getElementById('userForm');
  const submitBtn = document.getElementById('submitBtn');
  const refreshBtn = document.getElementById('refreshBtn');
  const userList = document.getElementById('userList');
  const loadingState = document.getElementById('loadingState');
  const emptyState = document.getElementById('emptyState');
  const toastContainer = document.getElementById('toastContainer');

  // Load users initially
  fetchUsers();

  // Form submit handler
  userForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Perform client-side validation
    if (!validateForm()) {
      showToast('Please correct validation errors.', 'error');
      return;
    }

    // Set loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Collect form data
    const formData = new FormData(userForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/v1/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();
      
      if (response.ok) {
        showToast('User created successfully!', 'success');
        userForm.reset();
        clearValidationState();
        fetchUsers();
      } else {
        showToast(result.message || 'Failed to create user', 'error');
      }
    } catch (error) {
      showToast('Network error, please try again.', 'error');
      console.error('Error creating user:', error);
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });

  // Refresh button click handler
  refreshBtn.addEventListener('click', () => {
    // Add brief animation to refresh button
    refreshBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      refreshBtn.style.transform = 'none';
    }, 500);
    fetchUsers();
  });

  // Fetch all users from server
  async function fetchUsers() {
    showLoading(true);
    
    try {
      const response = await fetch('/api/v1/users');
      const body = await response.json();

      // API now returns { source: "cache"|"database", data: [...] }
      // Fall back to body itself if it's a plain array (backward compat)
      const users = Array.isArray(body) ? body : body.data;
      const source = body.source || 'database';

      console.log(`[${source.toUpperCase()}]`, users);

      if (response.ok) {
        renderUsers(users);
      } else {
        showToast('Error loading users list.', 'error');
      }
    } catch (error) {
      showToast('Could not reach the server.', 'error');
      console.error('Error fetching users:', error);
      // Ensure we display empty state if request failed
      renderUsers([]);
    } finally {
      showLoading(false);
    }
  }

  // Render users list
  function renderUsers(users) {
    userList.innerHTML = '';
    if (users.length === 0) {
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    users.forEach(user => {
      // Get Initials for Avatar
      const initials = ((user?.firstName?.[0] || '') + (user?.lastName?.[0] || '')).toUpperCase();
      
      const userCard = document.createElement('div');
      userCard.className = 'user-card';
      
      userCard.innerHTML = `
        <div class="avatar">${initials}</div>
        <div class="user-info">
          <div class="user-name">${escapeHTML(user.firstName)} ${escapeHTML(user.lastName)}</div>
          <div class="user-username">@${escapeHTML(user.username)}</div>
          <div class="user-email">${escapeHTML(user.email)}</div>
        </div>
      `;
      
      userList.appendChild(userCard);
    });
  }

  // Control Loading Visibility
  function showLoading(isLoading) {
    if (isLoading) {
      loadingState.classList.remove('hidden');
      userList.classList.add('hidden');
      emptyState.classList.add('hidden');
    } else {
      loadingState.classList.add('hidden');
      userList.classList.remove('hidden');
    }
  }

  // Basic client side validation
  function validateForm() {
    let isValid = true;
    const inputs = userForm.querySelectorAll('input[required]');

    inputs.forEach(input => {
      const formGroup = input.closest('.form-group');
      
      if (!input.value.trim()) {
        setError(formGroup, true);
        isValid = false;
      } else if (input.type === 'email' && !validateEmail(input.value)) {
        setError(formGroup, true);
        isValid = false;
      } else if (input.id === 'password' && input.value.length < 6) {
        setError(formGroup, true);
        isValid = false;
      } else if (input.id === 'username' && input.value.length < 3) {
        setError(formGroup, true);
        isValid = false;
      } else {
        setError(formGroup, false);
      }

      // Live validation on typing
      input.addEventListener('input', () => {
        setError(formGroup, false);
      });
    });

    return isValid;
  }

  function setError(formGroup, isInvalid) {
    if (isInvalid) {
      formGroup.classList.add('invalid');
    } else {
      formGroup.classList.remove('invalid');
    }
  }

  function clearValidationState() {
    const formGroups = userForm.querySelectorAll('.form-group');
    formGroups.forEach(group => group.classList.remove('invalid'));
  }

  function validateEmail(email) {
    const re = /^\S+@\S+\.\S+$/;
    return re.test(email.toLowerCase());
  }

  // Toast System
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? '✅' : '❌';
    
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-message">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
    
    // Auto dismiss
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  }

  // Utility to prevent XSS
  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
});
