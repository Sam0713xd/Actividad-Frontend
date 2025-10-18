// ============================================
// Lógica de Informes
// Generación y exportación de informes
// ============================================

function generarInforme(tipo) {
    switch (tipo) {
        case 'boletin':
            generarBoletin();
            break;
        case 'rendimiento':
            generarRendimiento();
            break;
        case 'lista':
            generarLista();
            break;
        case 'riesgo':
            generarRiesgo();
            break;
        default:
            alert('Tipo de informe no válido');
    }
}

// --------------------------------------------
// BOLETÍN DE CALIFICACIONES
// --------------------------------------------
function generarBoletin() {
    const codigo = prompt('Ingrese el código del estudiante:');
    if (!codigo) return;

    const estudiantes = DB.estudiantes.getAll();
    const estudiante = estudiantes.find(e => e.codigo === codigo);

    if (!estudiante) {
        alert('❌ Estudiante no encontrado');
        return;
    }

    const evaluaciones = DB.evaluaciones.getByEstudiante(estudiante.id);
    const materias = DB.materias.getAll();
    const nombreCompleto = `${estudiante.primerNombre} ${estudiante.segundoNombre || ''} ${estudiante.primerApellido} ${estudiante.segundoApellido || ''}`.trim();

    let informe = `
===========================================
       BOLETÍN DE CALIFICACIONES
===========================================

Estudiante: ${nombreCompleto}
Código: ${estudiante.codigo}
Identificación: ${estudiante.tipoId} ${estudiante.numId}
Grado: ${estudiante.grado} - Grupo: ${estudiante.grupo}

-------------------------------------------
CALIFICACIONES
-------------------------------------------
`;

    if (evaluaciones.length === 0) {
        informe += '\nNo hay evaluaciones registradas\n';
    } else {
        const UMBRAL_APROBACION = 3.0;
        evaluaciones.forEach(eval => {
            const materia = materias.find(m => m.id === eval.materiaId) || { nombre: 'Desconocida' };
            informe += `
${eval.periodo} - ${materia.nombre}
  Nota 1: ${eval.nota1}
  Nota 2: ${eval.nota2}
  Nota 3: ${eval.nota3}
  Promedio: ${eval.promedio}
  Estado: ${eval.promedio >= UMBRAL_APROBACION ? 'APROBADO' : 'REPROBADO'}
`;
        });
    }

    informe += `
===========================================
Fecha de generación: ${new Date().toLocaleString()}
===========================================
`;

    console.log(informe);
    alert('📄 Boletín generado\n\nRevisa la consola del navegador para ver el informe completo.\n\nPuedes copiar el texto desde allí.');
}

// --------------------------------------------
// REPORTE DE RENDIMIENTO ACADÉMICO
// --------------------------------------------
function generarRendimiento() {
    const estudiantes = DB.estudiantes.getAll();
    const evaluaciones = DB.evaluaciones.getAll();

    const grado = prompt('Ingrese el grado (6-11) o deje en blanco para todos:');
    const grupo = prompt('Ingrese el grupo (A, B, C) o deje en blanco para todos:');

    let estudiantesFiltrados = estudiantes;
    if (grado) estudiantesFiltrados = estudiantesFiltrados.filter(e => e.grado === grado);
    if (grupo) estudiantesFiltrados = estudiantesFiltrados.filter(e => e.grupo === grupo);

    let informe = `
===========================================
   REPORTE DE RENDIMIENTO ACADÉMICO
===========================================

Filtros aplicados:
  Grado: ${grado || 'Todos'}
  Grupo: ${grupo || 'Todos'}
  
Total de estudiantes: ${estudiantesFiltrados.length}

-------------------------------------------
ESTADÍSTICAS GENERALES
-------------------------------------------
`;

    let totalPromedios = 0;
    let countPromedios = 0;
    let aprobados = 0;
    let reprobados = 0;

    const UMBRAL_APROBACION = 3.0;
    estudiantesFiltrados.forEach(est => {
        const evals = evaluaciones.filter(ev => ev.estudianteId === est.id);
        if (evals.length > 0) {
            evals.forEach(ev => {
                totalPromedios += ev.promedio;
                countPromedios++;
                if (ev.promedio >= UMBRAL_APROBACION) aprobados++;
                else reprobados++;
            });
        }
    });

    const promedioGeneral = countPromedios > 0 ? (totalPromedios / countPromedios).toFixed(2) : 'N/A';

    informe += `
Promedio general: ${promedioGeneral}
Total evaluaciones: ${countPromedios}
Evaluaciones aprobadas: ${aprobados}
Evaluaciones reprobadas: ${reprobados}
Tasa de aprobación: ${countPromedios > 0 ? ((aprobados / countPromedios) * 100).toFixed(1) : 0}%

===========================================
Fecha de generación: ${new Date().toLocaleString()}
===========================================
`;

    console.log(informe);
    alert('📈 Reporte generado\n\nRevisa la consola del navegador para ver el informe completo.');
}

// --------------------------------------------
// LISTA DE ESTUDIANTES
// --------------------------------------------
function generarLista() {
    const estudiantes = DB.estudiantes.getAll();
    
    const grado = prompt('Ingrese el grado (6-11) o deje en blanco para todos:');
    const grupo = prompt('Ingrese el grupo (A, B, C) o deje en blanco para todos:');

    let estudiantesFiltrados = estudiantes;
    if (grado) estudiantesFiltrados = estudiantesFiltrados.filter(e => e.grado === grado);
    if (grupo) estudiantesFiltrados = estudiantesFiltrados.filter(e => e.grupo === grupo);

    let informe = `
===========================================
        LISTA DE ESTUDIANTES
===========================================

Filtros aplicados:
  Grado: ${grado || 'Todos'}
  Grupo: ${grupo || 'Todos'}
  
Total de estudiantes: ${estudiantesFiltrados.length}

-------------------------------------------
`;

    estudiantesFiltrados.forEach((est, index) => {
        const nombreCompleto = `${est.primerNombre} ${est.segundoNombre || ''} ${est.primerApellido} ${est.segundoApellido || ''}`.trim();
        informe += `
${index + 1}. ${nombreCompleto}
   Código: ${est.codigo}
   Identificación: ${est.tipoId} ${est.numId}
   Grado: ${est.grado} - Grupo: ${est.grupo}
   Email: ${est.email}
   Celular: ${est.celular}
   Estado: ${est.estado}
`;
    });

    informe += `
===========================================
Fecha de generación: ${new Date().toLocaleString()}
===========================================
`;

    console.log(informe);
    
    // Opción de exportar a CSV
    if (confirm('📄 Lista generada\n\n¿Deseas exportar a formato CSV?')) {
        exportarCSV(estudiantesFiltrados);
    } else {
        alert('Revisa la consola del navegador para ver el informe completo.');
    }
}

// --------------------------------------------
// ESTUDIANTES EN RIESGO ACADÉMICO
// --------------------------------------------
function generarRiesgo() {
    const estudiantes = DB.estudiantes.getAll();
    const evaluaciones = DB.evaluaciones.getAll();

    const umbral = parseFloat(prompt('Ingrese el promedio para considerar una materia reprobada (ej: 3.0):', '3.0'));

    let estudiantesRiesgo = [];

    estudiantes.forEach(est => {
        const evals = evaluaciones.filter(ev => ev.estudianteId === est.id);
        if (evals.length > 0) {
            let sumaPromedios = 0;
            let materiasReprobadas = 0;
            
            evals.forEach(ev => {
                sumaPromedios += ev.promedio;
                if (ev.promedio < umbral) materiasReprobadas++;
            });

            const promedioGeneral = sumaPromedios / evals.length;
            
            if (materiasReprobadas > 0) {
                estudiantesRiesgo.push({
                    estudiante: est,
                    promedioGeneral: promedioGeneral.toFixed(2),
                    materiasReprobadas: materiasReprobadas,
                    totalMaterias: evals.length
                });
            }
        }
    });

    let informe = `
===========================================
      ESTUDIANTES EN RIESGO ACADÉMICO
===========================================

Criterio: Estudiantes con una o más materias con promedio inferior a ${umbral}
Total estudiantes en riesgo: ${estudiantesRiesgo.length}

-------------------------------------------
`;

    if (estudiantesRiesgo.length === 0) {
        informe += '\n✅ No hay estudiantes en riesgo académico\n';
    } else {
        estudiantesRiesgo.forEach((item, index) => {
            const nombreCompleto = `${item.estudiante.primerNombre} ${item.estudiante.segundoNombre || ''} ${item.estudiante.primerApellido} ${item.estudiante.segundoApellido || ''}`.trim();
            informe += `
${index + 1}. ${nombreCompleto}
   Código: ${item.estudiante.codigo}
   Grado: ${item.estudiante.grado} - Grupo: ${item.estudiante.grupo}
   Promedio general: ${item.promedioGeneral}
   Materias reprobadas: ${item.materiasReprobadas} de ${item.totalMaterias}
   ⚠️ REQUIERE SEGUIMIENTO
`;
        });
    }

    informe += `
===========================================
Fecha de generación: ${new Date().toLocaleString()}
===========================================
`;

    console.log(informe);
    alert(`⚠️ Informe generado\n\nEstudiantes en riesgo: ${estudiantesRiesgo.length}\n\nRevisa la consola del navegador para ver los detalles completos.`);
}

// --------------------------------------------
// EXPORTAR LISTA A CSV
// --------------------------------------------
function exportarCSV(estudiantes) {
    let csv = 'Código,Nombre Completo,Identificación,Grado,Grupo,Email,Celular,Estado\n';
    
    estudiantes.forEach(est => {
        let nombreCompleto = `${est.primerNombre} ${est.segundoNombre || ''} ${est.primerApellido} ${est.segundoApellido || ''}`.trim();
        nombreCompleto = nombreCompleto.replace(/"/g, '""'); // Escapar comillas dobles
        csv += `${est.codigo},"${nombreCompleto}","${est.tipoId} ${est.numId}",${est.grado},${est.grupo},${est.email},${est.celular},${est.estado}\n`;
    });

    // Crear blob y descargar
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `estudiantes_${new Date().getTime()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    alert('✅ Archivo CSV descargado exitosamente');
}

// --------------------------------------------
// Inicializar módulo
// --------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    console.log('📊 Módulo de informes cargado');
});
