// Lógica de Materias
// Gestión de la interfaz y funcionalidad de materias

function renderizarMaterias() {
    const tbody = document.getElementById('tablaMaterias');
    const materias = DB.materias.getAll();

    if (materias.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hay materias registradas</td></tr>';
        return;
    }

    tbody.innerHTML = materias.map(mat => `
        <tr>
            <td>${mat.codigo}</td>
            <td>${mat.nombre}</td>
            <td>${mat.area}</td>
            <td>${mat.intensidad}</td>
            <td>${mat.docente}</td>
            <td>
                <div class="acciones">
                    <button class="btnAccion" onclick="editarMateria(${mat.id})" title="Editar">✏️</button>
                    <button class="btnAccion" onclick="eliminarMateria(${mat.id})" title="Eliminar">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function nuevaMateria() {
    const codigo = prompt('Código de la materia (ej: MAT-101):');
    if (!codigo) return;

    const nombre = prompt('Nombre de la materia:');
    if (!nombre) return;

    const area = prompt('Área (ej: Ciencias exactas):');
    if (!area) return;

    const intensidad = prompt('Intensidad horaria (ej: 5 horas/semana):');
    if (!intensidad) return;

    const docente = prompt('Docente responsable:');
    if (!docente) return;

    DB.materias.add({
        codigo: codigo,
        nombre: nombre,
        area: area,
        intensidad: intensidad,
        docente: docente
    });

    alert('✅ Materia creada exitosamente');
    renderizarMaterias();
}

function editarMateria(id) {
    const materia = DB.materias.getById(id);
    if (!materia) return;

    const nombre = prompt('Nombre de la materia:', materia.nombre);
    if (!nombre) return;

    const area = prompt('Área:', materia.area);
    if (!area) return;

    const intensidad = prompt('Intensidad horaria:', materia.intensidad);
    if (!intensidad) return;

    const docente = prompt('Docente responsable:', materia.docente);
    if (!docente) return;

    DB.materias.update(id, {
        nombre: nombre,
        area: area,
        intensidad: intensidad,
        docente: docente
    });

    alert('✅ Materia actualizada exitosamente');
    renderizarMaterias();
}

function eliminarMateria(id) {
    if (confirm('⚠️ ¿Está seguro de eliminar esta materia?')) {
        DB.materias.delete(id);
        alert('✅ Materia eliminada exitosamente');
        renderizarMaterias();
    }
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    renderizarMaterias();
    console.log('📖 Módulo de materias cargado');
});