# UniFix – Sistema de Gestión de Incidencias Universitarias

**UniFix** es una aplicación web desarrollada para facilitar el registro, seguimiento y administración de incidencias dentro de una institución universitaria, permitiendo mejorar la comunicación entre los estudiantes y el personal administrativo mediante una plataforma digital.

---

## 1. Descripción del proyecto

UniFix es una solución tecnológica orientada a optimizar la gestión de problemas e incidencias que se presentan dentro de los espacios universitarios. La plataforma permite que los estudiantes puedan reportar situaciones relacionadas con la infraestructura, los equipos, el mobiliario y otros servicios de la institución.

Asimismo, proporciona herramientas para que los administradores puedan visualizar los reportes recibidos, gestionar las solicitudes y actualizar el estado de cada incidencia, facilitando su seguimiento desde el registro hasta su solución.

El sistema cuenta con una interfaz web intuitiva y organizada, diseñada para que los usuarios puedan acceder a sus funcionalidades de manera sencilla.

## 2. Problemática

En las instituciones universitarias pueden presentarse diferentes problemas relacionados con el mantenimiento de instalaciones, equipos tecnológicos, mobiliario y servicios generales.

Sin embargo, cuando no existe un sistema centralizado para comunicar estas situaciones, los reportes pueden quedar desorganizados, dificultando su seguimiento y atención.

Entre las principales dificultades identificadas se encuentran:

- Falta de un medio digital centralizado para registrar incidencias.
- Dificultad para conocer el estado de los problemas reportados.
- Escasa organización de las solicitudes recibidas.
- Falta de seguimiento de las incidencias.
- Dificultad para mantener un registro de los problemas solucionados y pendientes.

Frente a esta situación, se propone UniFix como una plataforma que permite organizar los reportes y facilitar su administración.

## 3. Objetivos del proyecto

### Objetivo general

Desarrollar una aplicación web para gestionar las incidencias universitarias mediante el registro, seguimiento y administración de reportes, facilitando la comunicación entre estudiantes y administradores.

### Objetivos específicos

- Implementar un sistema de autenticación para controlar el acceso de los usuarios.
- Facilitar el registro de incidencias mediante formularios digitales.
- Permitir adjuntar fotografías como evidencia de los problemas reportados.
- Organizar las incidencias según categorías y áreas.
- Implementar un sistema de seguimiento para conocer el estado de cada reporte.
- Proporcionar herramientas administrativas para gestionar las incidencias.
- Presentar estadísticas que permitan visualizar la situación general de los reportes.

## 4. Tecnologías utilizadas

Para el desarrollo de UniFix se utilizaron diferentes tecnologías que permiten construir la interfaz, implementar las funcionalidades y gestionar la información.

### HTML5
Se utiliza para desarrollar la estructura y organización de los elementos de la aplicación web, incluyendo formularios, secciones, menús y paneles de información.

### CSS3
Se encarga del diseño visual de la plataforma, permitiendo establecer colores, tipografías, distribuciones, espacios y estilos para conseguir una interfaz moderna y agradable.

### JavaScript
Se utiliza para implementar la lógica del sistema, gestionar las interacciones de los usuarios, validar formularios y conectar las funcionalidades de la aplicación con Supabase.

### Supabase
Es el servicio backend utilizado para gestionar la información del sistema, proporcionando una base de datos, autenticación de usuarios y almacenamiento de archivos.

### Supabase Auth
Permite implementar el registro, inicio de sesión y confirmación de correo electrónico de los usuarios.

### Supabase Storage
Se utiliza para almacenar las fotografías que los estudiantes adjuntan al momento de registrar una incidencia.

### Git y GitHub
Se utilizan para el control de versiones, almacenamiento del código fuente y organización del desarrollo del proyecto.

### Visual Studio Code
Es el entorno de desarrollo utilizado para escribir, editar y organizar los archivos de la aplicación.

## 5. Funcionalidades principales

### 5.1. Módulo de autenticación

Este módulo permite controlar el acceso de los usuarios a la plataforma.

Sus funcionalidades incluyen:

- Registro de nuevos usuarios.
- Inicio de sesión mediante correo electrónico y contraseña.
- Confirmación de correo electrónico.
- Cierre de sesión.
- Identificación del rol correspondiente a cada usuario.
- Acceso diferenciado para estudiantes y administradores.

### 5.2. Módulo de estudiantes

Permite que los estudiantes registren y consulten las incidencias que identifican dentro de la institución universitaria.

Entre sus funcionalidades se encuentran:

- Registrar nuevas incidencias.
- Seleccionar la categoría correspondiente.
- Indicar el área o ubicación donde ocurre el problema.
- Ingresar una descripción detallada.
- Adjuntar fotografías como evidencia.
- Consultar las incidencias registradas.
- Revisar el estado de sus reportes.

### 5.3. Módulo de administración

Este módulo está orientado a la gestión y supervisión de las incidencias registradas en la plataforma.

Permite:

- Visualizar las incidencias recibidas.
- Revisar los detalles de cada reporte.
- Actualizar el estado de las incidencias.
- Gestionar las categorías disponibles.
- Administrar las áreas de la institución.
- Consultar información de los usuarios.
- Supervisar los reportes registrados.

### 5.4. Módulo de seguimiento

Permite conocer el progreso de las incidencias mediante diferentes estados que representan su situación actual.

- **Pendiente:** La incidencia ha sido registrada y se encuentra a la espera de atención.
- **En proceso:** La incidencia está siendo revisada o atendida por el personal correspondiente.
- **Solucionada:** La incidencia ha recibido atención y se ha registrado como resuelta.

Esta funcionalidad permite mantener organizada la información y facilita la consulta del progreso de cada reporte.

### 5.5. Módulo de notificaciones

Esta sección está destinada a presentar información sobre las actualizaciones y novedades relacionadas con las incidencias, facilitando que los usuarios puedan mantenerse informados sobre los reportes.

### 5.6. Módulo de reportes y estadísticas

El sistema incorpora un panel de indicadores que permite visualizar información general sobre las incidencias registradas.

Entre los indicadores considerados se encuentran:

- Total de incidencias registradas.
- Cantidad de incidencias pendientes.
- Cantidad de incidencias en proceso.
- Cantidad de incidencias solucionadas.

Estos indicadores permiten tener una visión general de la situación de los reportes dentro de la institución.

## 6. Base de datos

UniFix utiliza Supabase como servicio de backend para almacenar y administrar la información necesaria para el funcionamiento de la aplicación.

La estructura de datos contempla las siguientes tablas principales:

### Perfiles
Almacena la información de los usuarios registrados en la plataforma, incluyendo sus datos y el rol asignado.

### Categorías
Contiene las diferentes categorías utilizadas para clasificar las incidencias, facilitando su organización.

### Áreas
Almacena información sobre las diferentes áreas o ubicaciones de la institución universitaria donde pueden presentarse problemas.

### Incidencias
Registra los reportes realizados por los estudiantes, incluyendo información como la descripción, categoría, ubicación, estado y evidencia fotográfica.

### Seguimiento
Permite registrar información relacionada con las actualizaciones y el progreso de las incidencias.

### Almacenamiento de archivos

Mediante Supabase Storage se almacenan las fotografías adjuntadas por los estudiantes durante el registro de sus reportes.

### Seguridad de la información

El sistema utiliza Supabase Auth para la autenticación y contempla políticas de seguridad RLS (Row Level Security), que permiten establecer permisos de acceso a la información según las reglas configuradas para cada tipo de usuario.

## 7. Roles del sistema

UniFix contempla dos tipos principales de usuarios:

### Estudiante

El estudiante puede utilizar la plataforma para:

- Acceder mediante su cuenta.
- Registrar incidencias universitarias.
- Adjuntar evidencias fotográficas.
- Consultar sus reportes.
- Realizar seguimiento de las incidencias registradas.

### Administrador

El administrador cuenta con funcionalidades orientadas a la supervisión y gestión del sistema.

Puede:

- Visualizar las incidencias registradas.
- Revisar los reportes de los estudiantes.
- Actualizar los estados de las incidencias.
- Gestionar categorías y áreas.
- Consultar información de los usuarios.
- Revisar los indicadores y estadísticas del sistema.

## 8. Interfaz de usuario

La aplicación cuenta con una interfaz web organizada mediante diferentes secciones que facilitan la navegación y el acceso a las funcionalidades.

Entre las principales pantallas se encuentran:

- **Inicio de sesión:** Permite ingresar a la plataforma.
- **Registro de usuarios:** Facilita la creación de nuevas cuentas.
- **Dashboard:** Presenta un resumen general de las incidencias mediante indicadores.
- **Incidencias:** Permite registrar y consultar los reportes.
- **Seguimiento:** Facilita la consulta del estado de las incidencias.
- **Notificaciones:** Presenta novedades relacionadas con el sistema.
- **Usuarios:** Permite consultar la información de los usuarios.
- **Reportes:** Muestra información estadística de las incidencias.
- **Categorías y áreas:** Permite organizar la clasificación y ubicación de los reportes.
- **Mi perfil:** Presenta la información de la cuenta del usuario.

## 9. Instalación y ejecución

Para ejecutar el proyecto de manera local, es necesario contar con los siguientes requisitos:

- Visual Studio Code.
- Un navegador web actualizado.
- Una cuenta en Supabase.
- Extensión Live Server para Visual Studio Code.

### Pasos para la instalación

**Paso 1. Clonar el repositorio**

Abrir una terminal y ejecutar:

```bash
git clone URL_DE_TU_REPOSITORIO
```

**Paso 2. Ingresar a la carpeta del proyecto**

```bash
cd UniFix
```

**Paso 3. Abrir el proyecto**

Abrir la carpeta del proyecto desde Visual Studio Code.

**Paso 4. Configurar Supabase**

Configurar la URL del proyecto y la clave pública correspondiente en el archivo de conexión
