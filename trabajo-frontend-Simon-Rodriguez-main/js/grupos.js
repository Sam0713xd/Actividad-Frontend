// Lógica de Grupos
// Gestión de la interfaz y funcionalidad de grupos

function renderizarGrupos() {
    const container = document.getElementById('listaGrupos');
    const grupos = DB.grupos.getAll();
    const estudiantes = DB.estudiantes.getAll();

    if (grupos.length === 0) {
        container.innerHTML = '<p class="empty-state">No hay grupos registrados</p>';
        return;
    }

    container.innerHTML = grupos.map(grupo => {
        // Contar estudiantes en este grupo
        const estudiantesGrupo = estudiantes.filter(e => 
            e.grado === grupo.grado && e.grupo === grupo.grupo
        );
        const totalEstudiantes = estudiantesGrupo.length;

        return `
            <div class="tarjeta">
                <h4>Grado ${grupo.grado} - Grupo ${grupo.grupo}</h4>
                <p style="font-size: 14px; color: #666; margin: 10px 0;">
                    <strong>${totalEstudiantes}</strong> estudiantes
                </p>
                <p style="font-size: 13px; color: #999;">
                    Año: ${grupo.anioPeriodo}
                </p>
                <div style="margin-top: 15px; display: flex; gap: 10px;">
                    <button class="btnNuevo" style="flex: 1;" onclick="verDetallesGrupo(${grupo.id})">
                        Ver detalles
                    </button>
                    <button class="btnAccion" onclick="eliminarGrupo(${grupo.id})" title="Eliminar">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function verDetallesGrupo(id) {
    const grupo = DB.grupos.getById(id);
    if (!grupo) return;

    const estudiantes = DB.estudiantes.getAll();
    const estudiantesGrupo = estudiantes.filter(e => 
        e.grado === grupo.grado && e.grupo === grupo.grupo
    );

    let html = `
        <h3>Estudiantes del Grado ${grupo.grado} - Grupo ${grupo.grupo}</h3>
        <p style="margin: 10px 0; color: #666;">Total: ${estudiantesGrupo.length} estudiantes</p>
    `;

    if (estudiantesGrupo.length > 0) {
        html += `
            <table class="tablaEstudiantes" style="margin-top: 15px;">
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Nombre completo</th>
                        <th>Identificación</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    ${estudiantesGrupo.map(est => `
                        <tr>
                            <td>${est.codigo}</td>
                            <td>${est.primerNombre} ${est.segundoNombre || ''} ${est.primerApellido} ${est.segundoApellido || ''}</td>
                            <td>${est.tipoId} ${est.numId}</td>
                            <td>${est.email}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } else {
        html += '<p style="text-align: center; padding: 40px; color: #999;">No hay estudiantes en este grupo</p>';
    }

    html += `
        <div style="margin-top: 20px; text-align: center;">
            <button class="btnCancelar" onclick="renderizarGrupos()">Volver</button>
        </div>
    `;

    document.getElementById('listaGrupos').innerHTML = html;
}

function nuevoGrupo() {
    const grado = prompt('Ingrese el grado (6-11):');
    const grupo = prompt('Ingrese el grupo (A, B, C):');
    const anio = prompt('Ingrese el año:', new Date().getFullYear());

    if (grado && grupo && anio) {
        // Verificar si ya existe
        const grupos = DB.grupos.getAll();
        const existe = grupos.find(g => g.grado === grado && g.grupo === grupo && g.anioPeriodo === anio);
        
        if (existe) {
            alert('⚠️ Este grupo ya existe');
            return;
        }

        DB.grupos.add({
            grado: grado,
            grupo: grupo,
            anioPeriodo: anio,
            totalEstudiantes: 0
        });

        alert('✅ Grupo creado exitosamente');
        renderizarGrupos();
    }
}

function eliminarGrupo(id) {
    if (confirm('⚠️ ¿Está seguro de eliminar este grupo?\n\nLos estudiantes no se eliminarán, solo el grupo.')) {
        DB.grupos.delete(id);
        alert('✅ Grupo eliminado exitosamente');
        renderizarGrupos();
    }
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    renderizarGrupos();
    console.log('👥 Módulo de grupos cargado');
});