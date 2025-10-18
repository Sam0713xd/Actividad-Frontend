// Lógica de Evaluaciones
// Gestión de la interfaz y funcionalidad de evaluaciones

function cargarEvaluaciones() {
    const grado = document.getElementById('filtroGrado').value;
    const grupo = document.getElementById('filtroGrupo').value;
    const periodo = document.getElementById('filtroPeriodo').value;
    const materia = document.getElementById('filtroMateria').value;

    const estudiantes = DB.estudiantes.getAll();
    const estudiantesFiltrados = estudiantes.filter(e => 
        e.grado === grado && e.grupo === grupo
    );

    const tbody = document.getElementById('bodyEvaluaciones');

    if (estudiantesFiltrados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No hay estudiantes en este grupo</td></tr>';
        return;
    }

    tbody.innerHTML = estudiantesFiltrados.map(est => {
        const nombreCompleto = `${est.primerNombre} ${est.segundoNombre || ''} ${est.primerApellido}`.trim();
        
        // Buscar evaluaciones existentes
        const evaluaciones = DB.evaluaciones.getAll();
        const evalExistente = evaluaciones.find(ev => 
            ev.estudianteId === est.id && 
            ev.periodo === periodo
        );

        const nota1 = evalExistente ? evalExistente.nota1 : '';
        const nota2 = evalExistente ? evalExistente.nota2 : '';
        const nota3 = evalExistente ? evalExistente.nota3 : '';
        const promedio = evalExistente ? evalExistente.promedio : '';
        const estado = promedio >= 3.0 ? 'Aprobado' : (promedio ? 'Reprobado' : '-');
        const estadoColor = promedio >= 3.0 ? 'green' : (promedio ? 'red' : '#666');

        return `
            <tr data-estudiante-id="${est.id}">
                <td>${est.codigo}</td>
                <td>${nombreCompleto}</td>
                <td>
                    <input type="number" 
                           class="nota-input" 
                           data-tipo="nota1"
                           step="0.1" 
                           min="0" 
                           max="5" 
                           value="${nota1}"
                           style="width: 60px; padding: 5px; border: 1px solid #e0e0e0; border-radius: 3px;"
                           onchange="calcularPromedio(this)">
                </td>
                <td>
                    <input type="number" 
                           class="nota-input"
                           data-tipo="nota2"
                           step="0.1" 
                           min="0" 
                           max="5" 
                           value="${nota2}"
                           style="width: 60px; padding: 5px; border: 1px solid #e0e0e0; border-radius: 3px;"
                           onchange="calcularPromedio(this)">
                </td>
                <td>
                    <input type="number" 
                           class="nota-input"
                           data-tipo="nota3"
                           step="0.1" 
                           min="0" 
                           max="5" 
                           value="${nota3}"
                           style="width: 60px; padding: 5px; border: 1px solid #e0e0e0; border-radius: 3px;"
                           onchange="calcularPromedio(this)">
                </td>
                <td class="promedio" style="font-weight: bold; color: #27aae1;">${promedio || '-'}</td>
                <td class="estado" style="color: ${estadoColor};">${estado}</td>
            </tr>
        `;
    }).join('');
}

function calcularPromedio(input) {
    const fila = input.closest('tr');
    const inputs = fila.querySelectorAll('.nota-input');
    
    let suma = 0;
    let count = 0;

    inputs.forEach(inp => {
        const valor = parseFloat(inp.value);
        if (!isNaN(valor) && valor >= 0) {
            suma += valor;
            count++;
        }
    });

    const promedio = count > 0 ? (suma / count).toFixed(1) : '';
    const celdaPromedio = fila.querySelector('.promedio');
    const celdaEstado = fila.querySelector('.estado');

    celdaPromedio.textContent = promedio || '-';

    if (promedio) {
        const promedioNum = parseFloat(promedio);
        if (promedioNum >= 3.0) {
            celdaEstado.textContent = 'Aprobado';
            celdaEstado.style.color = 'green';
        } else {
            celdaEstado.textContent = 'Reprobado';
            celdaEstado.style.color = 'red';
        }
    } else {
        celdaEstado.textContent = '-';
        celdaEstado.style.color = '#666';
    }
}

function guardarCalificaciones() {
    const tbody = document.getElementById('bodyEvaluaciones');
    const filas = tbody.querySelectorAll('tr[data-estudiante-id]');
    
    const materias = DB.materias.getAll();
    const periodo = document.getElementById('filtroPeriodo').value;
    const materiaNombre = document.getElementById('filtroMateria').value;
    const materiaSeleccionada = materias.find(m => m.nombre === materiaNombre);

    let guardadas = 0;

    if (!materiaSeleccionada) {
        alert('Error: La materia seleccionada no es válida.');
        return;
    }

    filas.forEach(fila => {
        const estudianteId = parseInt(fila.dataset.estudianteId);
        const inputs = fila.querySelectorAll('.nota-input');
        
        const nota1 = parseFloat(inputs[0].value) || 0;
        const nota2 = parseFloat(inputs[1].value) || 0;
        const nota3 = parseFloat(inputs[2].value) || 0;
        
        if (nota1 > 0 || nota2 > 0 || nota3 > 0) {
            const promedio = ((nota1 + nota2 + nota3) / 3).toFixed(1);
            
            // Buscar si ya existe
            const evaluaciones = DB.evaluaciones.getAll();
            const evalExistente = evaluaciones.find(ev => 
                ev.estudianteId === estudianteId && 
                ev.periodo === periodo &&
                ev.materiaId === materiaSeleccionada.id
            );

            const datos = {
                estudianteId: estudianteId,
                materiaId: materiaSeleccionada.id,
                periodo: periodo,
                nota1: nota1,
                nota2: nota2,
                nota3: nota3,
                promedio: parseFloat(promedio)
            };

            if (evalExistente) {
                DB.evaluaciones.update(evalExistente.id, datos);
            } else {
                DB.evaluaciones.add(datos);
            }
            guardadas++;
        }
    });

    if (guardadas > 0) {
        alert(`✅ Se guardaron ${guardadas} evaluaciones exitosamente`);
    } else {
        alert('⚠️ No hay calificaciones para guardar');
    }
}

function cargarFiltroMaterias() {
    const selectMateria = document.getElementById('filtroMateria');
    const materias = DB.materias.getAll();

    if (selectMateria) {
        selectMateria.innerHTML = materias.map(materia => 
            `<option value="${materia.nombre}">${materia.nombre}</option>`
        ).join('');
    }
}

// Event listeners para filtros
document.addEventListener('DOMContentLoaded', function() {
    // Cargar materias en el filtro primero
    cargarFiltroMaterias();

    // Luego cargar las evaluaciones con los filtros por defecto
    cargarEvaluaciones();
    
    ['filtroGrado', 'filtroGrupo', 'filtroPeriodo', 'filtroMateria'].forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.addEventListener('change', cargarEvaluaciones);
        }
    });

    console.log('✍️ Módulo de evaluaciones cargado');
});