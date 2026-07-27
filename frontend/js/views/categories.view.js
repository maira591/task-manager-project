import { getCategories, createCategory, updateCategory, deleteCategory } from '../api/categories.api.js';
import { openModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';

export async function loadCategoriesView() {
  try {
    const categories = await getCategories();
    renderCategories(categories);
  } catch (err) {
    showToast('Error al cargar categorías: ' + err.message, 'error');
  }
}

function renderCategories(categories) {
  const container = document.getElementById('categoriesList');
  if (!container) return;

  if (!categories || categories.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#9CA3AF;padding:40px;"><p>No hay categorías creadas</p><p style="font-size:13px;">Crea una categoría para organizar tus tareas</p></div>';
    return;
  }

  container.innerHTML = categories.map(cat => `
    <div class="category-card" data-id="${cat.id}">
      <div class="category-color" style="background:${cat.color || '#4A90D9'}"></div>
      <div class="category-info">
        <div class="category-name">${cat.name}</div>
        <div class="category-meta">${cat.color || '#4A90D9'}</div>
      </div>
      <div class="category-actions">
        <button class="btn btn-sm btn-edit" onclick="editCategory(${cat.id}, '${cat.name}', '${cat.color}')">✏️</button>
        <button class="btn btn-sm btn-danger" onclick="deleteCategoryHandler(${cat.id})">🗑️</button>
      </div>
    </div>
  `).join('');
}

export function initCategoryForm() {
  const form = document.getElementById('categoryForm');
  if (!form) return;

  const colorPicker = document.getElementById('catColor');
  const colorHex = document.getElementById('catColorHex');
  if (colorPicker && colorHex) {
    colorPicker.addEventListener('input', () => { colorHex.value = colorPicker.value; });
    colorHex.addEventListener('input', () => {
      if (/^#[0-9A-Fa-f]{6}$/.test(colorHex.value)) colorPicker.value = colorHex.value;
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('catName').value.trim();
    const color = document.getElementById('catColor').value;
    const msgDiv = document.getElementById('catFormMsg');

    if (!name) {
      msgDiv.textContent = 'El nombre de la categoría es obligatorio.';
      msgDiv.className = 'form-msg error';
      msgDiv.style.display = 'block';
      return;
    }

    try {
      await createCategory({ name, color: color || '#4A90D9' });
      form.reset();
      document.getElementById('catColor').value = '#4A90D9';
      msgDiv.textContent = '✓ Categoría creada exitosamente.';
      msgDiv.className = 'form-msg success';
      msgDiv.style.display = 'block';
      setTimeout(() => msgDiv.style.display = 'none', 3000);
      await loadCategoriesView();
    } catch (err) {
      msgDiv.textContent = err.message;
      msgDiv.className = 'form-msg error';
      msgDiv.style.display = 'block';
    }
  });
}

export function initCategoryEditModal() {
  const modal = document.getElementById('editCatModal');
  if (!modal) return;

  document.getElementById('editCatSaveBtn').addEventListener('click', handleEditCategory);
  document.getElementById('editCatClose').addEventListener('click', () => closeCatModal());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCatModal();
  });
}

window.editCategory = function(id, name, color) {
  document.getElementById('editCatId').value = id;
  document.getElementById('editCatName').value = name;
  document.getElementById('editCatColor').value = color;
  document.getElementById('editCatModal').style.display = 'flex';
};

async function handleEditCategory() {
  const id = Number(document.getElementById('editCatId').value);
  const name = document.getElementById('editCatName').value.trim();
  const color = document.getElementById('editCatColor').value;

  if (!name) {
    showToast('El nombre es obligatorio', 'error');
    return;
  }

  try {
    await updateCategory(id, { name, color });
    closeCatModal();
    showToast('Categoría actualizada', 'success');
    await loadCategoriesView();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

window.deleteCategoryHandler = async function(id) {
  openModal({
    title: 'Eliminar categoría',
    content: '¿Estás seguro de eliminar esta categoría? No se puede eliminar si tiene tareas asociadas.',
    confirmText: 'Eliminar',
    onConfirm: async () => {
      try {
        await deleteCategory(id);
        showToast('Categoría eliminada', 'success');
        await loadCategoriesView();
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
  });
};

function closeCatModal() {
  document.getElementById('editCatModal').style.display = 'none';
}
