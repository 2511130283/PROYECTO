import { db } from "./supabase.js";

// ======================================
// ELEMENTOS DE PANTALLAS Y CONTENEDORES
// ======================================
const pantallaLogin = document.getElementById("pantallaLogin");
const sistema = document.getElementById("sistema");

const seleccionRol = document.getElementById("seleccionRol");
const formularioLoginContenedor = document.getElementById("formularioLoginContenedor");
const formularioRegistroContenedor = document.getElementById("formularioRegistroContenedor");

const etiquetaAcceso = document.getElementById("etiquetaAcceso");
const opcionRegistro = document.getElementById("opcionRegistro");

// Formularios e inputs
const formLogin = document.getElementById("formLogin");
const correoLogin = document.getElementById("correoLogin");
const passwordLogin = document.getElementById("passwordLogin");

const formRegistro = document.getElementById("formRegistro");
const nombreRegistro = document.getElementById("nombreRegistro");
const correoRegistro = document.getElementById("correoRegistro");
const passwordRegistro = document.getElementById("passwordRegistro");

const formIncidencia = document.getElementById("formIncidencia");
const toast = document.getElementById("mensajeToast");

let usuarioActual = null;
let perfilActual = null;

// ======================================
// NOTIFICACIONES TOAST
// ======================================
function mostrarToast(mensaje, esError = false) {
    if (!toast) return;
    toast.textContent = mensaje;
    toast.className = esError ? "toast error mostrar" : "toast mostrar";

    setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 4000);
}

// ======================================
// NAVEGACIÓN ENTRE VISTAS DE LOGIN/REGISTRO
// ======================================
function abrirFormularioLogin(rol) {
    seleccionRol.classList.add("oculto");
    formularioRegistroContenedor.classList.add("oculto");
    formularioLoginContenedor.classList.remove("oculto");

    if (rol === "administrador") {
        etiquetaAcceso.textContent = "ACCESO ADMINISTRADOR";
        opcionRegistro.classList.add("oculto");
    } else {
        etiquetaAcceso.textContent = "ACCESO ESTUDIANTE";
        opcionRegistro.classList.remove("oculto");
    }
}

function volverASeleccionRol() {
    formularioLoginContenedor.classList.add("oculto");
    formularioRegistroContenedor.classList.add("oculto");
    seleccionRol.classList.remove("oculto");
}

function abrirFormularioRegistro() {
    seleccionRol.classList.add("oculto");
    formularioLoginContenedor.classList.add("oculto");
    formularioRegistroContenedor.classList.remove("oculto");
}

document.getElementById("btnAccesoEstudiante")?.addEventListener("click", () => abrirFormularioLogin("estudiante"));
document.getElementById("btnAccesoAdministrador")?.addEventListener("click", () => abrirFormularioLogin("administrador"));
document.getElementById("btnMostrarRegistro")?.addEventListener("click", abrirFormularioRegistro);
document.getElementById("btnMostrarLogin")?.addEventListener("click", () => abrirFormularioLogin("estudiante"));
document.getElementById("btnVolverRoles")?.addEventListener("click", volverASeleccionRol);
document.getElementById("btnVolverRolesRegistro")?.addEventListener("click", volverASeleccionRol);

// ======================================
// REGISTRAR CUENTA (ESTUDIANTE)
// ======================================
formRegistro?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = nombreRegistro.value.trim();
    const correo = correoRegistro.value.trim();
    const password = passwordRegistro.value;
    const boton = formRegistro.querySelector('button[type="submit"]');

    if (!nombre || !correo || !password) {
        mostrarToast("Por favor completa todos los campos.", true);
        return;
    }

    boton.disabled = true;
    boton.textContent = "Creando cuenta...";

    try {
        const { data, error } = await db.auth.signUp({
            email: correo,
            password: password,
            options: {
                data: { nombre: nombre, rol: "estudiante" }
            }
        });

        if (error) throw error;

        if (data.user) {
            // Si aún no hay sesión (correo por confirmar), el perfil se
            // creará automáticamente al iniciar sesión en cargarSistema()
            const { error: errorPerfil } = await db.from("perfiles").upsert({
                id: data.user.id,
                nombre: nombre,
                correo: correo,
                rol: "estudiante"
            });
            if (errorPerfil) {
                console.warn("Perfil se creará al iniciar sesión:", errorPerfil);
            }
        }

        if (data.session) {
            mostrarToast("¡Cuenta creada con éxito!");
            await cargarSistema(data.user);
        } else {
            mostrarToast("Cuenta creada. Revisa tu correo para confirmarla antes de ingresar.");
            formRegistro.reset();
            abrirFormularioLogin("estudiante");
        }
    } catch (error) {
        console.error("Error en registro:", error);
        mostrarToast("Error al registrar: " + error.message, true);
    } finally {
        boton.disabled = false;
        boton.textContent = "Crear cuenta";
    }
});

// ======================================
// INICIAR SESIÓN
// ======================================
formLogin?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const correo = correoLogin.value.trim();
    const password = passwordLogin.value;
    const boton = formLogin.querySelector('button[type="submit"]');

    boton.disabled = true;
    boton.textContent = "Ingresando...";

    try {
        const { data, error } = await db.auth.signInWithPassword({
            email: correo,
            password: password
        });

        if (error) throw error;

        await cargarSistema(data.user);
    } catch (error) {
        console.error("Error en login:", error);
        mostrarToast("Correo o contraseña incorrectos.", true);
    } finally {
        boton.disabled = false;
        boton.textContent = "Ingresar a UniFix";
    }
});

// ======================================
// CARGAR INTERFAZ DEL SISTEMA
// ======================================
async function cargarSistema(usuario) {
    try {
        usuarioActual = usuario;

        let { data: perfil } = await db
            .from("perfiles")
            .select("nombre, rol")
            .eq("id", usuario.id)
            .maybeSingle();

        if (!perfil) {
            // Crear el perfil al iniciar sesión (ya autenticado)
            const nombreFallback = usuario.user_metadata?.nombre || usuario.email.split("@")[0];
            const rolFallback = usuario.user_metadata?.rol || "estudiante";

            const { data: nuevoPerfil } = await db
                .from("perfiles")
                .upsert({
                    id: usuario.id,
                    nombre: nombreFallback,
                    correo: usuario.email,
                    rol: rolFallback
                })
                .select("nombre, rol")
                .maybeSingle();

            perfil = nuevoPerfil || { nombre: nombreFallback, rol: rolFallback };
        }

        perfilActual = perfil;

        const inicial = perfil.nombre.charAt(0).toUpperCase();
        document.getElementById("nombreUsuarioSuperior").textContent = perfil.nombre;
        document.getElementById("rolUsuarioSuperior").textContent = perfil.rol;
        document.getElementById("avatarUsuario").textContent = inicial;

        document.getElementById("nombreUsuario").textContent = perfil.nombre;
        document.getElementById("rolUsuario").textContent = perfil.rol;
        document.getElementById("correoUsuario").textContent = usuario.email;
        document.getElementById("rolPerfil").textContent = perfil.rol;
        document.getElementById("avatarPerfil").textContent = inicial;

        document.querySelectorAll(".solo-admin").forEach((el) => {
            if (perfil.rol === "administrador") {
                el.classList.remove("oculto");
            } else {
                el.classList.add("oculto");
            }
        });

        pantallaLogin.classList.add("oculto");
        sistema.classList.remove("oculto");

        // Cargar datos desde Supabase
        await cargarIncidencias();
        if (perfil.rol === "administrador") {
            await cargarUsuarios();
        }

    } catch (error) {
        console.error(error);
        mostrarToast("Error al cargar el perfil de usuario.", true);
    }
}

// ======================================
// REGISTRAR Y CARGAR INCIDENCIAS
// ======================================
formIncidencia?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const categoria = document.getElementById("categoria").value;
    const ubicacion = document.getElementById("ubicacion").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();
    const btnGuardar = document.getElementById("btnGuardar");

    if (!titulo || !categoria || !ubicacion || !descripcion) {
        mostrarToast("Completa todos los campos obligatorios.", true);
        return;
    }

    btnGuardar.disabled = true;
    btnGuardar.textContent = "Enviando...";

    try {
        const { error } = await db.from("incidencias").insert({
            titulo,
            categoria,
            ubicacion,
            descripcion,
            estado: "pendiente",
            usuario_id: usuarioActual?.id
        });

        if (error) throw error;

        mostrarToast("¡Incidencia registrada correctamente!");
        formIncidencia.reset();
        await cargarIncidencias();
        cambiarSeccion("seccionListaIncidencias", "Incidencias");
    } catch (error) {
        console.error("Error al guardar incidencia:", error);
        const esPermiso = error.message?.includes("row-level security") || error.code === "42501";
        mostrarToast(
            esPermiso
                ? "No se pudo guardar: falta aplicar los permisos (arreglar-permisos.sql) en Supabase."
                : "Error al registrar incidencia: " + error.message,
            true
        );
    } finally {
        btnGuardar.disabled = false;
        btnGuardar.textContent = "Enviar incidencia";
    }
});

let listaIncidenciasGlobal = [];

function escaparHTML(texto) {
    return String(texto ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

async function cargarIncidencias() {
    const { data: incidencias, error } = await db
        .from("incidencias")
        .select("*")
        .order("creado_en", { ascending: false });

    if (error) {
        console.error("Error al cargar incidencias:", error);
        mostrarToast("No se pudieron cargar las incidencias. Verifica los permisos en Supabase.", true);
        return;
    }

    listaIncidenciasGlobal = incidencias || [];

    document.getElementById("totalIncidencias").textContent = listaIncidenciasGlobal.length;
    document.getElementById("totalPendientes").textContent = listaIncidenciasGlobal.filter(i => i.estado === "pendiente").length;
    document.getElementById("totalProceso").textContent = listaIncidenciasGlobal.filter(i => i.estado === "en proceso").length;
    document.getElementById("totalSolucionadas").textContent = listaIncidenciasGlobal.filter(i => i.estado === "solucionada").length;

    renderIncidencias();
    cargarSeguimiento();
}

function obtenerIncidenciasFiltradas() {
    const busqueda = (document.getElementById("buscarIncidencia")?.value || "").trim().toLowerCase();
    const estado = document.getElementById("filtroEstado")?.value || "";

    return listaIncidenciasGlobal.filter(inc => {
        const coincideBusqueda = !busqueda
            || (inc.titulo || "").toLowerCase().includes(busqueda)
            || (inc.ubicacion || "").toLowerCase().includes(busqueda);
        const coincideEstado = !estado || inc.estado === estado;
        return coincideBusqueda && coincideEstado;
    });
}

function tablaIncidenciasHTML(lista) {
    if (lista.length === 0) {
        return `<p class="mensaje-vacio">No hay incidencias que coincidan con tu búsqueda.</p>`;
    }

    const filasHTML = lista.map(inc => {
        const claseEstado = inc.estado === "solucionada"
            ? "estado-solucionada"
            : inc.estado === "en proceso"
            ? "estado-en-proceso"
            : "estado-pendiente";

        return `
            <tr>
                <td><strong>${escaparHTML(inc.titulo)}</strong></td>
                <td>${escaparHTML(inc.categoria)}</td>
                <td>${escaparHTML(inc.ubicacion)}</td>
                <td><span class="estado ${claseEstado}">${escaparHTML(inc.estado)}</span></td>
            </tr>
        `;
    }).join("");

    return `
        <table>
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Categoría</th>
                    <th>Ubicación</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>${filasHTML}</tbody>
        </table>
    `;
}

function renderIncidencias() {
    const recientesContenedor = document.getElementById("incidenciasRecientes");
    const tablaContenedor = document.getElementById("listaIncidenciasTabla");

    const recientes = listaIncidenciasGlobal.slice(0, 5);
    const filtradas = obtenerIncidenciasFiltradas();

    if (recientesContenedor) {
        recientesContenedor.innerHTML = recientes.length === 0
            ? `<p class="mensaje-vacio">No hay incidencias registradas aún.</p>`
            : tablaIncidenciasHTML(recientes);
    }

    if (tablaContenedor) {
        tablaContenedor.innerHTML = listaIncidenciasGlobal.length === 0
            ? `<p class="mensaje-vacio">No hay incidencias registradas aún.</p>`
            : tablaIncidenciasHTML(filtradas);
    }
}

function cargarSeguimiento() {
    const contenedor = document.getElementById("listaSeguimiento");
    if (!contenedor) return;

    const mias = listaIncidenciasGlobal.filter(inc => inc.usuario_id === usuarioActual?.id);

    if (mias.length === 0) {
        contenedor.innerHTML = `<p class="mensaje-vacio">Aún no tienes reportes en seguimiento.</p>`;
        return;
    }

    contenedor.innerHTML = mias.map(inc => {
        const claseEstado = inc.estado === "solucionada"
            ? "estado-solucionada"
            : inc.estado === "en proceso"
            ? "estado-en-proceso"
            : "estado-pendiente";

        const fecha = inc.creado_en ? new Date(inc.creado_en).toLocaleDateString("es-ES") : "";

        return `
            <div class="elemento-lista">
                <strong>${escaparHTML(inc.titulo)}</strong>
                <p>${escaparHTML(inc.descripcion)}</p>
                <small>
                    ${escaparHTML(inc.ubicacion)} · ${fecha}
                    · <span class="estado ${claseEstado}">${escaparHTML(inc.estado)}</span>
                </small>
            </div>
        `;
    }).join("");
}

document.getElementById("buscarIncidencia")?.addEventListener("input", renderIncidencias);
document.getElementById("filtroEstado")?.addEventListener("change", renderIncidencias);

// ======================================
// CARGAR USUARIOS (SOLO ADMINISTRADOR)
// ======================================
async function cargarUsuarios() {
    const contenedor = document.getElementById("listaUsuariosTabla");
    if (!contenedor) return;

    const { data: usuarios, error } = await db
        .from("perfiles")
        .select("*");

    if (error) {
        console.error("Error al cargar usuarios:", error);
        contenedor.innerHTML = `<p class="mensaje-vacio">Error al cargar usuarios: ${error.message}</p>`;
        return;
    }

    if (!usuarios || usuarios.length === 0) {
        contenedor.innerHTML = `<p class="mensaje-vacio">No hay usuarios registrados en la tabla perfiles.</p>`;
        return;
    }

    const filas = usuarios.map(u => `
        <tr>
            <td><strong>${escaparHTML(u.nombre || "Sin nombre")}</strong></td>
            <td>${escaparHTML(u.correo || u.id)}</td>
            <td><span class="estado ${u.rol === "administrador" ? "estado-en-proceso" : "estado-solucionada"}">${escaparHTML(u.rol || "estudiante")}</span></td>
        </tr>
    `).join("");

    contenedor.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Correo / ID</th>
                    <th>Rol</th>
                </tr>
            </thead>
            <tbody>${filas}</tbody>
        </table>
    `;
}

// ======================================
// NAVEGACIÓN DEL MENÚ LATERAL (SIDEBAR)
// ======================================
function cambiarSeccion(idSeccion, titulo) {
    document.querySelectorAll(".seccion").forEach((sec) => sec.classList.remove("activa"));
    document.querySelectorAll(".nav-item").forEach((btn) => btn.classList.remove("activo"));

    document.getElementById(idSeccion)?.classList.add("activa");
    document.querySelector(`.nav-item[data-seccion="${idSeccion}"]`)?.classList.add("activo");

    if (titulo) {
        document.getElementById("tituloSeccion").textContent = titulo;
    }
    document.getElementById("sidebar")?.classList.remove("abierto");
}

document.querySelectorAll(".nav-item[data-seccion]").forEach((boton) => {
    boton.addEventListener("click", () => {
        const seccion = boton.dataset.seccion;
        const texto = boton.textContent.replace(/^[^\w]+/, "").trim();
        cambiarSeccion(seccion, texto);
    });
});

document.querySelectorAll("[data-ir]").forEach((boton) => {
    boton.addEventListener("click", () => {
        cambiarSeccion(boton.dataset.ir);
    });
});

document.getElementById("btnMenuMovil")?.addEventListener("click", () => {
    document.getElementById("sidebar")?.classList.toggle("abierto");
});

// ======================================
// CERRAR SESIÓN Y VERIFICACIÓN INICIAL
// ======================================
document.getElementById("btnCerrarSesion")?.addEventListener("click", async () => {
    await db.auth.signOut();
    usuarioActual = null;
    perfilActual = null;
    listaIncidenciasGlobal = [];
    sistema.classList.add("oculto");
    pantallaLogin.classList.remove("oculto");
    volverASeleccionRol();
    formLogin.reset();
});

async function verificarSesion() {
    const { data } = await db.auth.getSession();
    if (data?.session?.user) {
        await cargarSistema(data.session.user);
    }
}

verificarSesion();