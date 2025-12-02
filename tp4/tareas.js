
const deepFreeze = (obj) => {
  Object.freeze(obj);
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      deepFreeze(value);
    }
  }
  return obj;
};


const crearTarea = (
  id,
  titulo,
  descripcion = "",
  completada = false,
  fechaCreacion = new Date().toISOString(),
  prioridad = "media"
) => {
  return deepFreeze({
    id,
    titulo,
    descripcion,
    completada,
    fechaCreacion,
    prioridad,
  });
};


// Agregar una nueva tarea a una lista
const agregarTarea = (lista, tarea) => [...lista, tarea];

// Filtros reutilizables
const filtrarPor = (criterio) => (lista) => lista.filter(criterio);
const porEstado = (estado) => (t) => t.completada === estado;
const porTitulo = (texto) =>
  (t) => t.titulo.toLowerCase().includes(texto.toLowerCase());
const porPrioridad = (p) => (t) => t.prioridad === p;

// Ordenamientos puros
const ordenarPor = (fnComparador) => (lista) => [...lista].sort(fnComparador);

const ordenarPorFecha = (a, b) =>
  new Date(a.fechaCreacion) - new Date(b.fechaCreacion);

const ordenarPorTituloAsc = (a, b) => a.titulo.localeCompare(b.titulo);

const ordenarPorPrioridad = (a, b) => a.prioridad.localeCompare(b.prioridad);

// Actualizar una tarea sin modificar la original
const actualizarTarea = (lista, id, cambios) =>
  lista.map((t) =>
    t.id === id ? deepFreeze({ ...t, ...cambios }) : t
  );

// Composición simple de funciones
const componer = (...fns) => (valor) =>
  fns.reduce((resultado, fn) => fn(resultado), valor);


const guardarJSON = (fs) => (ruta, lista) => {
  fs.writeFileSync(ruta, JSON.stringify(lista, null, 2));
};

const cargarJSON = (fs) => (ruta) => {
  const contenido = fs.readFileSync(ruta, "utf8");
  const datos = JSON.parse(contenido);

  return datos.map(
    (t) =>
      crearTarea(
        t.id,
        t.titulo,
        t.descripcion,
        t.completada,
        t.fechaCreacion,
        t.prioridad
      )
  );
};


let lista = [];

const t1 = crearTarea(1, "Estudiar PF", "Repasar composición", false, undefined, "alta");
const t2 = crearTarea(2, "Comprar comida", "Verduras y frutas");
const t3 = crearTarea(3, "Lavar ropa", "Toda la ropa sucia", false, undefined, "baja");

lista = agregarTarea(lista, t1);
lista = agregarTarea(lista, t2);
lista = agregarTarea(lista, t3);

const pendientes = filtrarPor(porEstado(false))(lista);
const ordenadasPorPrioridad = ordenarPor(ordenarPorPrioridad)(lista);


export {
  crearTarea,
  agregarTarea,
  filtrarPor,
  porEstado,
  porTitulo,
  porPrioridad,
  ordenarPor,
  ordenarPorFecha,
  ordenarPorTituloAsc,
  ordenarPorPrioridad,
  actualizarTarea,
  componer,
  guardarJSON,
  cargarJSON,
};

