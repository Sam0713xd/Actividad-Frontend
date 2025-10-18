// Sistema de Base de Datos usando localStorage
// Autor: Sistema Quipux
// Este archivo maneja toda la persistencia de datos

const DB = {
    // Claves para localStorage
    keys: {
        estudiantes: 'quipux_estudiantes',
        grupos: 'quipux_grupos',
        materias: 'quipux_materias',
        evaluaciones: 'quipux_evaluaciones',
        cursos: 'quipux_cursos',
        config: 'quipux_config'
    },

    // Inicializar base de datos con datos de ejemplo
    init() {
        if (!this.get(this.keys.config)) {
            this.cargarDatosEjemplo();
            this.set(this.keys.config, { initialized: true, version: '1.0' });
        }
    },

    // Guardar datos en localStorage
    set(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error al guardar en localStorage:', e);
            return false;
        }
    },

    // Obtener datos de localStorage
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error al leer localStorage:', e);
            return null;
        }
    },

    // Eliminar datos
    remove(key) {
        localStorage.removeItem(key);
    },

    // Limpiar toda la base de datos
    clear() {
        Object.values(this.keys).forEach(key => this.remove(key));
    },

    // CRUD para Estudiantes
    estudiantes: {
        getAll() {
            return DB.get(DB.keys.estudiantes) || [];
        },

        getById(id) {
            const estudiantes = this.getAll();
            return estudiantes.find(e => e.id === id);
        },

        add(estudiante) {
            const estudiantes = this.getAll();
            estudiante.id = Date.now();
            estudiante.createdAt = new Date().toISOString();
            estudiantes.push(estudiante);
            DB.set(DB.keys.estudiantes, estudiantes);
            return estudiante;
        },

        update(id, datos) {
            const estudiantes = this.getAll();
            const index = estudiantes.findIndex(e => e.id === id);
            if (index !== -1) {
                estudiantes[index] = { ...estudiantes[index], ...datos, updatedAt: new Date().toISOString() };
                DB.set(DB.keys.estudiantes, estudiantes);
                return estudiantes[index];
            }
            return null;
        },

        delete(id) {
            let estudiantes = this.getAll();
            estudiantes = estudiantes.filter(e => e.id !== id);
            DB.set(DB.keys.estudiantes, estudiantes);
            return true;
        },

        getProximoCodigo() {
            const estudiantes = this.getAll();
            if (estudiantes.length === 0) return '2022001';
            const codigos = estudiantes.map(e => parseInt(e.codigo)).filter(c => !isNaN(c));
            const maxCodigo = Math.max(...codigos);
            return String(maxCodigo + 1);
        }
    },

    // CRUD para Grupos
    grupos: {
        getAll() {
            return DB.get(DB.keys.grupos) || [];
        },

        getById(id) {
            const grupos = this.getAll();
            return grupos.find(g => g.id === id);
        },

        add(grupo) {
            const grupos = this.getAll();
            grupo.id = Date.now();
            grupos.push(grupo);
            DB.set(DB.keys.grupos, grupos);
            return grupo;
        },

        update(id, datos) {
            const grupos = this.getAll();
            const index = grupos.findIndex(g => g.id === id);
            if (index !== -1) {
                grupos[index] = { ...grupos[index], ...datos };
                DB.set(DB.keys.grupos, grupos);
                return grupos[index];
            }
            return null;
        },

        delete(id) {
            let grupos = this.getAll();
            grupos = grupos.filter(g => g.id !== id);
            DB.set(DB.keys.grupos, grupos);
            return true;
        }
    },

    // CRUD para Materias
    materias: {
        getAll() {
            return DB.get(DB.keys.materias) || [];
        },

        getById(id) {
            const materias = this.getAll();
            return materias.find(m => m.id === id);
        },

        add(materia) {
            const materias = this.getAll();
            materia.id = Date.now();
            materias.push(materia);
            DB.set(DB.keys.materias, materias);
            return materia;
        },

        update(id, datos) {
            const materias = this.getAll();
            const index = materias.findIndex(m => m.id === id);
            if (index !== -1) {
                materias[index] = { ...materias[index], ...datos };
                DB.set(DB.keys.materias, materias);
                return materias[index];
            }
            return null;
        },

        delete(id) {
            let materias = this.getAll();
            materias = materias.filter(m => m.id !== id);
            DB.set(DB.keys.materias, materias);
            return true;
        }
    },

    // CRUD para Evaluaciones
    evaluaciones: {
        getAll() {
            return DB.get(DB.keys.evaluaciones) || [];
        },

        getByEstudiante(estudianteId) {
            const evaluaciones = this.getAll();
            return evaluaciones.filter(e => e.estudianteId === estudianteId);
        },

        add(evaluacion) {
            const evaluaciones = this.getAll();
            evaluacion.id = Date.now();
            evaluaciones.push(evaluacion);
            DB.set(DB.keys.evaluaciones, evaluaciones);
            return evaluacion;
        },

        update(id, datos) {
            const evaluaciones = this.getAll();
            const index = evaluaciones.findIndex(e => e.id === id);
            if (index !== -1) {
                evaluaciones[index] = { ...evaluaciones[index], ...datos };
                DB.set(DB.keys.evaluaciones, evaluaciones);
                return evaluaciones[index];
            }
            return null;
        }
    },

    // Cargar datos de ejemplo
    cargarDatosEjemplo() {
        // Estudiantes de ejemplo
        const estudiantesEjemplo = [
            {
                id: 1,
                codigo: '2022001',
                tipoId: 'TI',
                numId: '1088234566',
                primerNombre: 'Camila',
                segundoNombre: 'Andrea',
                primerApellido: 'Fernández',
                segundoApellido: 'Rojas',
                genero: 'F',
                fechaNac: '2007-03-15',
                telResidencia: '6043216547',
                celular: '3201234567',
                email: 'camila.fernandez@colegio.edu.co',
                ciudad: 'Medellín',
                direccion: 'Calle 50 #23-45',
                grado: '10',
                grupo: 'A',
                estado: 'En curso',
                createdAt: '2024-01-15T10:00:00Z'
            },
            {
                id: 2,
                codigo: '2022002',
                tipoId: 'TI',
                numId: '1087654321',
                primerNombre: 'Juan',
                segundoNombre: 'Felipe',
                primerApellido: 'Martínez',
                segundoApellido: 'Ríos',
                genero: 'M',
                fechaNac: '2007-08-22',
                celular: '3156789012',
                email: 'juan.martinez@colegio.edu.co',
                ciudad: 'Bogotá',
                direccion: 'Carrera 15 #78-90',
                grado: '10',
                grupo: 'A',
                estado: 'En curso',
                createdAt: '2024-01-20T10:00:00Z'
            },
            {
                id: 3,
                codigo: '2021102',
                tipoId: 'TI',
                numId: '1088405678',
                primerNombre: 'Luisa',
                segundoNombre: 'María',
                primerApellido: 'Cruz',
                segundoApellido: 'Hernández',
                genero: 'F',
                fechaNac: '2007-05-10',
                celular: '3112345678',
                email: 'luisa.cruz@colegio.edu.co',
                ciudad: 'Medellín',
                direccion: 'Carrera 80 #45-23',
                grado: '10',
                grupo: 'B',
                estado: 'En curso',
                createdAt: '2024-01-25T10:00:00Z'
            },
            {
                id: 4,
                codigo: '2020103',
                tipoId: 'CC',
                numId: '1098520099',
                primerNombre: 'Ana',
                segundoNombre: 'María',
                primerApellido: 'Bedoya',
                segundoApellido: 'López',
                genero: 'F',
                fechaNac: '2006-11-30',
                celular: '3009876543',
                email: 'ana.bedoya@colegio.edu.co',
                ciudad: 'Cali',
                direccion: 'Calle 5 #32-11',
                grado: '10',
                grupo: 'B',
                estado: 'En curso',
                createdAt: '2024-02-01T10:00:00Z'
            },
            {
                id: 5,
                codigo: '2019104',
                tipoId: 'TI',
                numId: '1097013499',
                primerNombre: 'Santiago',
                primerApellido: 'Sánchez',
                segundoApellido: 'Rivera',
                genero: 'M',
                fechaNac: '2007-07-18',
                celular: '3145678901',
                email: 'santiago.sanchez@colegio.edu.co',
                ciudad: 'Barranquilla',
                direccion: 'Avenida 20 #50-30',
                grado: '10',
                grupo: 'A',
                estado: 'En curso',
                createdAt: '2024-02-10T10:00:00Z'
            }
        ];

        // Grupos de ejemplo
        const gruposEjemplo = [
            { id: 1, grado: '10', grupo: 'A', totalEstudiantes: 35, anioPeriodo: '2024' },
            { id: 2, grado: '10', grupo: 'B', totalEstudiantes: 33, anioPeriodo: '2024' },
            { id: 3, grado: '10', grupo: 'C', totalEstudiantes: 32, anioPeriodo: '2024' },
            { id: 4, grado: '9', grupo: 'A', totalEstudiantes: 30, anioPeriodo: '2024' },
            { id: 5, grado: '9', grupo: 'B', totalEstudiantes: 31, anioPeriodo: '2024' },
            { id: 6, grado: '11', grupo: 'A', totalEstudiantes: 28, anioPeriodo: '2024' }
        ];

        // Materias de ejemplo
        const materiasEjemplo = [
            { id: 1, codigo: 'MAT-101', nombre: 'Matemáticas', area: 'Ciencias exactas', intensidad: '5 horas/semana', docente: 'María González' },
            { id: 2, codigo: 'ESP-102', nombre: 'Español', area: 'Humanidades', intensidad: '4 horas/semana', docente: 'Carlos Ramírez' },
            { id: 3, codigo: 'ING-103', nombre: 'Inglés', area: 'Idiomas', intensidad: '3 horas/semana', docente: 'Ana López' },
            { id: 4, codigo: 'FIS-104', nombre: 'Física', area: 'Ciencias naturales', intensidad: '4 horas/semana', docente: 'Pedro Martínez' },
            { id: 5, codigo: 'QUI-105', nombre: 'Química', area: 'Ciencias naturales', intensidad: '4 horas/semana', docente: 'Laura Gómez' },
            { id: 6, codigo: 'SOC-106', nombre: 'Ciencias Sociales', area: 'Humanidades', intensidad: '3 horas/semana', docente: 'Jorge Herrera' }
        ];

        // Evaluaciones de ejemplo
        const evaluacionesEjemplo = [
            { id: 1, estudianteId: 1, materiaId: 1, periodo: 'Primer periodo', nota1: 4.5, nota2: 4.2, nota3: 4.8, promedio: 4.5 },
            { id: 2, estudianteId: 2, materiaId: 1, periodo: 'Primer periodo', nota1: 3.8, nota2: 4.0, nota3: 3.5, promedio: 3.8 },
            { id: 3, estudianteId: 1, materiaId: 2, periodo: 'Primer periodo', nota1: 4.0, nota2: 4.3, nota3: 4.1, promedio: 4.1 },
            { id: 4, estudianteId: 3, materiaId: 1, periodo: 'Primer periodo', nota1: 3.5, nota2: 3.8, nota3: 4.0, promedio: 3.8 }
        ];

        // Guardar en localStorage
        this.set(this.keys.estudiantes, estudiantesEjemplo);
        this.set(this.keys.grupos, gruposEjemplo);
        this.set(this.keys.materias, materiasEjemplo);
        this.set(this.keys.evaluaciones, evaluacionesEjemplo);

        console.log('✅ Base de datos inicializada con datos de ejemplo');
    },

    // Exportar datos a JSON
    exportar() {
        const data = {
            estudiantes: this.get(this.keys.estudiantes),
            grupos: this.get(this.keys.grupos),
            materias: this.get(this.keys.materias),
            evaluaciones: this.get(this.keys.evaluaciones),
            exportado: new Date().toISOString()
        };
        return JSON.stringify(data, null, 2);
    },

    // Importar datos desde JSON
    importar(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data.estudiantes) this.set(this.keys.estudiantes, data.estudiantes);
            if (data.grupos) this.set(this.keys.grupos, data.grupos);
            if (data.materias) this.set(this.keys.materias, data.materias);
            if (data.evaluaciones) this.set(this.keys.evaluaciones, data.evaluaciones);
            return true;
        } catch (e) {
            console.error('Error al importar datos:', e);
            return false;
        }
    }
};

// Inicializar la base de datos al cargar
DB.init();

console.log('📊 Sistema de base de datos Quipux cargado');