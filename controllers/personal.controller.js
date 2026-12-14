// CONTROLADOR: recibe la petición, valida los 9 campos de entrada, llama al modelo y dibuja la vista
const Personal = require("../models/personal.model");

const valoresIniciales = {
  nombre: "",
  edad: "",
  ciudad: "",
  telefono: "",
  sexo: "",
  email: "",
  fechanac: "",
  salario: "",
  profesion: ""
};

async function renderizar(res, { status = 200, datos = valoresIniciales, error = null, guardado = false }) {
  let personas = [];
  try {
    personas = await Personal.listar();
  } catch (err) {
    console.error("Error de conexión a MariaDB:", err.message);
    status = 500;
    error = error || "No se pudo conectar con MariaDB. Verifica que el servicio esté encendido y revisa tu .env.";
  }
  res.status(status).render("index", { datos, personas, error, guardado });
}

// GET /
exports.mostrarFormulario = (req, res) => {
  renderizar(res, { guardado: req.query.guardado === "1" });
};

// POST /guardar
exports.guardar = async (req, res) => {
  const datos = {
    nombre: (req.body.nombre || "").trim(),
    edad: (req.body.edad || "").trim(),
    ciudad: (req.body.ciudad || "").trim(),
    telefono: (req.body.telefono || "").trim(),
    sexo: (req.body.sexo || "").trim(),
    email: (req.body.email || "").trim(),
    fechanac: (req.body.fechanac || "").trim(),
    salario: (req.body.salario || "").trim(),
    profesion: (req.body.profesion || "").trim()
  };

  const edadNum = Number(datos.edad);
  const salarioNum = Number(datos.salario);

  if (!datos.nombre || datos.nombre.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe un nombre válido (máximo 100 caracteres)." });
  }
  if (!datos.edad || !Number.isInteger(edadNum) || edadNum < 0 || edadNum > 120) {
    return renderizar(res, { status: 400, datos, error: "La edad debe ser un número entero entre 0 y 120." });
  }
  if (!datos.ciudad || datos.ciudad.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe una ciudad válida." });
  }
  if (!datos.telefono || datos.telefono.length > 20) {
    return renderizar(res, { status: 400, datos, error: "Escribe un número de teléfono válido." });
  }
  if (!datos.sexo) {
    return renderizar(res, { status: 400, datos, error: "Selecciona el sexo." });
  }
  if (!datos.email || !datos.email.includes("@")) {
    return renderizar(res, { status: 400, datos, error: "Escribe un correo electrónico válido." });
  }
  if (!datos.fechanac) {
    return renderizar(res, { status: 400, datos, error: "Selecciona la fecha de nacimiento." });
  }
  if (datos.salario === "" || isNaN(salarioNum) || salarioNum < 0) {
    return renderizar(res, { status: 400, datos, error: "El salario debe ser un número válido mayor o igual a 0." });
  }
  if (!datos.profesion || datos.profesion.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe una profesión válida." });
  }

  try {
    await Personal.crear({
      ...datos,
      edad: edadNum,
      salario: salarioNum
    });
    res.redirect("/?guardado=1");
  } catch (err) {
    console.error("Error al guardar:", err.message);
    renderizar(res, {
      status: 500,
      datos,
      error: "No se pudo guardar en MariaDB. Verifica que la tabla 'personal' tenga todas las columnas."
    });
  }
};
