// Lógica de Estudiantes
// Gestión de la interfaz y funcionalidad de estudiantes

let estudianteActual = null;
let estudiantesFiltrados = [];

// Renderizar tabla de estudiantes
function renderizarTabla(datos = null) {
    const tbody = document.getElementById('tablaBody');
    const estudiantes = datos || DB.estudiantes.getAll();
    estudiantesFiltrados = estudiantes;
    
    const totalRegistros = document.getElementById('totalRegistros');
    const totalRegistrosTotal = document.getElementById('totalRegistrosTotal');
    
    totalRegistros.textContent = estudiantes.length;
    totalRegistrosTotal.textContent = DB.estudiantes.getAll().length;

    if (estudiantes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No se encontraron estudiantes</td></tr>';
        return;
    }

    tbody.innerHTML = estudiantes.map(est => `
        <tr>
            <td>${est.codigo}</td>
            <td>${est.tipoId} ${est.numId}</td>
            <td>${est.primerNombre} ${est.segundoNombre || ''} ${est.primerApellido} ${est.segundoApellido || ''}</td>
            <td>${est.grado}</td>
            <td>${est.grupo}</td>
            <td>${est.estado}</td>
            <td>
                <div class="acciones">
                    <button class="btnAccion" onclick="editarEstudiante(${est.id})" title="Ver/Editar">👁️</button>
                    <button class="btnAccion" onclick="eliminarEstudiante(${est.id})" title="Eliminar">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Mostrar formulario
function mostrarFormulario(estudiante = null) {
    document.getElementById('vistaLista').classList.remove('active');
    document.getElementById('vistaFormulario').classList.add('active');
    
    estudianteActual = estudiante;
    
    if (estudiante) {
        document.getElementById('tituloFormulario').textContent = 'Editar estudiante';
        document.getElementById('codigo').value = estudiante.codigo;
        document.getElementById('tipoId').value = estudiante.tipoId;
        document.getElementById('numId').value = estudiante.numId;
        document.getElementById('primerNombre').value = estudiante.primerNombre;
        document.getElementById('segundoNombre').value = estudiante.segundoNombre || '';
        document.getElementById('primerApellido').value = estudiante.primerApellido;
        document.getElementById('segundoApellido').value = estudiante.segundoApellido || '';
        document.getElementById('genero').value = estudiante.genero || '';
        document.getElementById('fechaNac').value = estudiante.fechaNac;
        document.getElementById('telResidencia').value = estudiante.telResidencia || '';
        document.getElementById('celular').value = estudiante.celular;
        document.getElementById('email').value = estudiante.email;
        document.getElementById('ciudad').value = estudiante.ciudad;
        document.getElementById('direccion').value = estudiante.direccion;
        document.getElementById('grado').value = estudiante.grado;
        document.getElementById('grupo').value = estudiante.grupo;
        
        // Cargar cursos realizados (si existen)
        cargarCursosRealizados(estudiante.id);
    } else {
        document.getElementById('tituloFormulario').textContent = 'Nuevo estudiante';
        document.getElementById('formEstudiante').reset();
        document.getElementById('codigo').value = DB.estudiantes.getProximoCodigo();
        document.getElementById('tablaCursos').innerHTML = '<tr><td colspan="6" style="text-align: center; color: #666;">Sin cursos registrados</td></tr>';
    }
}

// Cargar cursos realizados del estudiante
function cargarCursosRealizados(estudianteId) {
    // Esta función se puede expandir cuando se implemente el historial de cursos
    const tbody = document.getElementById('tablaCursos');
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #666;">Sin cursos registrados</td></tr>';
}

// Guardar estudiante
function guardarEstudiante() {
    const form = document.getElementById('formEstudiante');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const datos = {
        codigo: document.getElementById('codigo').value,
        tipoId: document.getElementById('tipoId').value,
        numId: document.getElementById('numId').value,
        primerNombre: document.getElementById('primerNombre').value,
        segundoNombre: document.getElementById('segundoNombre').value,
        primerApellido: document.getElementById('primerApellido').value,
        segundoApellido: document.getElementById('segundoApellido').value,
        genero: document.getElementById('genero').value,
        fechaNac: document.getElementById('fechaNac').value,
        telResidencia: document.getElementById('telResidencia').value,
        celular: document.getElementById('celular').value,
        email: document.getElementById('email').value,
        ciudad: document.getElementById('ciudad').value,
        direccion: document.getElementById('direccion').value,
        grado: document.getElementById('grado').value,
        grupo: document.getElementById('grupo').value,
        estado: 'En curso'
    };

    if (estudianteActual) {
        DB.estudiantes.update(estudianteActual.id, datos);
        alert('✅ Estudiante actualizado exitosamente');
    } else {
        DB.estudiantes.add(datos);
        alert('✅ Estudiante creado exitosamente');
    }

    cancelarFormulario();
    renderizarTabla();
}

// Cancelar formulario
function cancelarFormulario() {
    document.getElementById('vistaFormulario').classList.remove('active');
    document.getElementById('vistaLista').classList.add('active');
    estudianteActual = null;
}

// Editar estudiante
function editarEstudiante(id) {
    const estudiante = DB.estudiantes.getById(id);
    if (estudiante) {
        mostrarFormulario(estudiante);
    }
}

// Eliminar estudiante
function eliminarEstudiante(id) {
    if (confirm('⚠️ ¿Está seguro de eliminar este estudiante?\n\nEsta acción no se puede deshacer.')) {
        DB.estudiantes.delete(id);
        renderizarTabla();
        alert('✅ Estudiante eliminado exitosamente');
    }
}

// Aplicar filtros
function aplicarFiltros() {
    const grado = document.getElementById('filtroGrado').value;
    const grupo = document.getElementById('filtroGrupo').value;
    const tipoId = document.getElementById('filtroTipoId').value;
    const doc = document.getElementById('filtroDoc').value.toLowerCase();
    const nombre = document.getElementById('filtroNombre').value.toLowerCase();

    const estudiantes = DB.estudiantes.getAll();
    const filtrados = estudiantes.filter(est => {
        const nombreCompleto = `${est.primerNombre} ${est.segundoNombre || ''} ${est.primerApellido} ${est.segundoApellido || ''}`.toLowerCase();
        
        return (!grado || est.grado === grado) &&
               (!grupo || est.grupo === grupo) &&
               (!tipoId || est.tipoId === tipoId) &&
               (!doc || est.numId.toLowerCase().includes(doc)) &&
               (!nombre || nombreCompleto.includes(nombre));
    });

    renderizarTabla(filtrados);
}

// Limpiar filtros
function limpiarFiltros() {
    document.getElementById('filtroGrado').value = '';
    document.getElementById('filtroGrupo').value = '';
    document.getElementById('filtroTipoId').value = 'TI';
    document.getElementById('filtroDoc').value = '';
    document.getElementById('filtroNombre').value = '';
    renderizarTabla();
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    renderizarTabla();
    console.log('📚 Módulo de estudiantes cargado');
});

// Tecla Enter para buscar
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('vistaLista').classList.contains('active')) {
        aplicarFiltros();
    }
});