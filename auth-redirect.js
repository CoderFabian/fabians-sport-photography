(() => {
  const callbackTypes = ['invite_token', 'recovery_token', 'confirmation_token', 'email_change_token'];
  const fragment = window.location.hash.slice(1);
  const callbackPending = callbackTypes.some((type) => new URLSearchParams(fragment).has(type));

  if (callbackPending && window.location.pathname !== '/admin') {
    window.location.replace(`/admin${window.location.search}${window.location.hash}`);
  }
})();
