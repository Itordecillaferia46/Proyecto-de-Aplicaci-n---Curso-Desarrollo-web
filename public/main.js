const form         = document.getElementById('commentForm');
const commentsList = document.getElementById('commentsList');
const toast        = document.getElementById('toast');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTime(date) {
  const hora  = date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  const fecha = date.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
  return hora + ' · ' + fecha;
}

function showToast(msg) {
  toast.textContent = msg || '✓ Mensaje enviado';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
/**
 * Inserta una tarjeta de comentario en el listado.
 * @param {{ name: string, role: string, comment: string }} data
 */
function renderComment(data) {
  const noMsg = commentsList.querySelector('.no-comments');
  if (noMsg) noMsg.remove();

  const card = document.createElement('div');
  card.className = 'comment-card';
  card.innerHTML = `
    <div class="comment-card-header">
      <span class="comment-author">${escapeHtml(data.name)}</span>
      <span class="comment-role">${escapeHtml(data.role)}</span>
    </div>
    <p class="comment-text">${escapeHtml(data.comment)}</p>
    <p class="comment-time">${formatTime(new Date())}</p>
  `;

  commentsList.prepend(card);
}

async function loadComments() {
  try {
    const res = await fetch('/api/comments');
    if (!res.ok) return;
    const comments = await res.json();
    // Mostrar del más reciente al más antiguo
    comments.reverse().forEach(c => renderComment(c));
  } catch (err) {
    console.warn('Backend no disponible al cargar comentarios:', err);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    name:    document.getElementById('name').value.trim(),
    role:    document.getElementById('role').value,
    comment: document.getElementById('comment').value.trim()
  };

  try {
    const res = await fetch('/api/comments', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(data)
    });

    if (res.ok) {
      renderComment(data);
      form.reset();
      showToast('✓ Mensaje enviado');
    } else {
      showToast('⚠ Error al enviar');
    }
  } catch (err) {
    // Sin backend disponible: mostrar igual en pantalla
    console.warn('Backend no disponible, mostrando localmente:', err);
    renderComment(data);
    form.reset();
    showToast('✓ Mensaje guardado');
  }
});

loadComments();
