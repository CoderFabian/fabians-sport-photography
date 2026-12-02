import { acceptInvite, handleAuthCallback, updateUser } from '@netlify/identity';

const $ = (selector) => document.querySelector(selector);
const loginPanel = $('#login-panel');
const deniedPanel = $('#denied-panel');
const dashboard = $('#dashboard');
const invitePanel = $('#invite-panel');
const loginMessage = $('#login-message');
const uploadMessage = $('#upload-message');
const inviteMessage = $('#invite-message');
let pendingPasswordSetup = null;

function showMessage(node, message, kind = '') {
  node.textContent = message;
  node.dataset.error = kind === 'error' ? 'true' : 'false';
  node.dataset.success = kind === 'success' ? 'true' : 'false';
}

async function request(url, options = {}) {
  const response = await fetch(url, { credentials: 'same-origin', ...options });
  let body = {};
  try { body = await response.json(); } catch {}
  if (!response.ok) throw new Error(body.error || 'Er ging iets mis. Probeer het opnieuw.');
  return body;
}

async function refreshSession() {
  loginPanel.hidden = deniedPanel.hidden = dashboard.hidden = true;
  try {
    const session = await request('/.netlify/functions/session');
    if (!session.authenticated) loginPanel.hidden = false;
    else if (!session.isAdmin) deniedPanel.hidden = false;
    else {
      dashboard.hidden = false;
      $('#signed-in-as').textContent = `Ingelogd als ${session.email}`;
      await loadPhotos();
    }
  } catch {
    loginPanel.hidden = false;
    showMessage(loginMessage, 'De admin werkt pas nadat de site op Netlify is gepubliceerd.', 'error');
  }
}

$('#login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formElement = event.currentTarget;
  const button = formElement.querySelector('button');
  button.disabled = true;
  showMessage(loginMessage, 'Bezig met inloggen…');
  try {
    const form = new FormData(formElement);
    await request('/.netlify/functions/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.get('email'), password: form.get('password') }) });
    formElement.reset();
    await refreshSession();
  } catch (error) { showMessage(loginMessage, error.message, 'error'); }
  finally { button.disabled = false; }
});

async function logout() {
  try { await request('/.netlify/functions/logout', { method: 'POST' }); } finally { await refreshSession(); }
}
$('#logout').addEventListener('click', logout);
$('#logout-denied').addEventListener('click', logout);

$('#invite-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const password = form.elements.password.value;
  const confirmation = form.elements['password-confirm'].value;
  const button = form.querySelector('button');
  if (!pendingPasswordSetup) {
    showMessage(inviteMessage, 'Deze uitnodigingslink is verlopen of al gebruikt. Vraag een nieuwe uitnodiging aan.', 'error');
    return;
  }
  if (password.length < 8) {
    showMessage(inviteMessage, 'Kies een wachtwoord van minimaal 8 tekens.', 'error');
    return;
  }
  if (password !== confirmation) {
    showMessage(inviteMessage, 'De wachtwoorden zijn niet hetzelfde.', 'error');
    return;
  }
  button.disabled = true;
  showMessage(inviteMessage, 'Je beheeraccount wordt aangemaakt…');
  try {
    if (pendingPasswordSetup.type === 'invite') {
      await acceptInvite(pendingPasswordSetup.token, password);
    } else {
      await updateUser({ password });
    }
    pendingPasswordSetup = null;
    history.replaceState(null, '', `${location.pathname}${location.search}`);
    form.reset();
    invitePanel.hidden = true;
    await refreshSession();
  } catch (error) {
    showMessage(inviteMessage, error.message || 'Account aanmaken is niet gelukt. Vraag zo nodig een nieuwe uitnodiging aan.', 'error');
  } finally { button.disabled = false; }
});

async function initializeAdmin() {
  try {
    const callback = await handleAuthCallback();
    if (callback?.type === 'invite' && callback.token) {
      pendingPasswordSetup = { type: 'invite', token: callback.token };
    } else if (callback?.type === 'recovery') {
      pendingPasswordSetup = { type: 'recovery' };
      $('#password-setup-instructions').textContent = 'Kies een nieuw wachtwoord voor je beheeraccount.';
    }
    if (pendingPasswordSetup) {
      loginPanel.hidden = deniedPanel.hidden = dashboard.hidden = true;
      invitePanel.hidden = false;
      return;
    }
  } catch {
    loginPanel.hidden = false;
    showMessage(loginMessage, 'De uitnodigingslink is verlopen of ongeldig. Vraag een nieuwe uitnodiging aan.', 'error');
    return;
  }
  await refreshSession();
}

const fileInput = $('#photo-file');
fileInput.addEventListener('change', () => {
  const count = fileInput.files.length;
  $('#selected-files').textContent = count ? `${count} foto${count === 1 ? '' : '’s'} geselecteerd.` : 'Maximaal 5 MB per geoptimaliseerde foto.';
});

async function toJpeg(file) {
  const bitmap = await createImageBitmap(file);
  const maxEdge = 2400;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d', { alpha: false }).drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86));
  if (!blob) throw new Error(`Kon ${file.name} niet verwerken.`);
  return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
}

$('#upload-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const files = [...fileInput.files];
  if (!files.length) return;
  const button = event.currentTarget.querySelector('button');
  button.disabled = true;
  let completed = 0;
  try {
    for (const original of files) {
      showMessage(uploadMessage, `Foto ${completed + 1} van ${files.length} wordt geoptimaliseerd en geüpload…`);
      const photo = await toJpeg(original);
      if (photo.size > 5 * 1024 * 1024) throw new Error(`${original.name} blijft groter dan 5 MB na optimaliseren.`);
      const form = new FormData();
      form.append('photo', photo, photo.name);
      await request('/.netlify/functions/upload', { method: 'POST', body: form });
      completed++;
    }
    fileInput.value = '';
    $('#selected-files').textContent = 'Maximaal 5 MB per geoptimaliseerde foto.';
    showMessage(uploadMessage, `${completed} foto${completed === 1 ? '' : '’s'} toegevoegd aan het portfolio.`, 'success');
    await loadPhotos();
  } catch (error) {
    showMessage(uploadMessage, `${error.message}${completed ? ` ${completed} foto’s zijn al toegevoegd.` : ''}`, 'error');
    await loadPhotos();
  } finally { button.disabled = false; }
});

async function loadPhotos() {
  const data = await request('/.netlify/functions/gallery');
  const gallery = $('#admin-gallery');
  gallery.replaceChildren();
  $('#photo-count').textContent = `${data.images.length} geüpload`;
  for (const photo of data.images) {
    const card = document.createElement('article');
    card.className = 'admin-photo';
    const image = document.createElement('img');
    image.src = photo.url;
    image.alt = photo.name;
    image.loading = 'lazy';
    const meta = document.createElement('div');
    meta.className = 'admin-photo-meta';
    const name = document.createElement('span');
    name.className = 'admin-photo-name';
    name.textContent = photo.name;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'admin-button admin-button-secondary';
    remove.textContent = 'Verwijderen';
    remove.addEventListener('click', async () => {
      if (!confirm(`Deze foto verwijderen?\n${photo.name}`)) return;
      remove.disabled = true;
      try {
        await request(`/.netlify/functions/delete-photo?id=${encodeURIComponent(photo.id)}`, { method: 'DELETE' });
        await loadPhotos();
      } catch (error) { alert(error.message); remove.disabled = false; }
    });
    meta.append(name, remove);
    card.append(image, meta);
    gallery.append(card);
  }
}

initializeAdmin();
