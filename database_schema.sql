-- Crear y usar la base de datos
IF DB_ID('KaderSaatiDB') IS NULL
BEGIN
    CREATE DATABASE KaderSaatiDB;
    PRINT 'Base de datos KaderSaatiDB creada correctamente.';
END
ELSE
BEGIN
    PRINT 'La base de datos KaderSaatiDB ya existe.';
END
GO

USE KaderSaatiDB;
GO

-- Caster Table
CREATE TABLE Caster (
    C_id INT PRIMARY KEY IDENTITY(1,1),
    C_imagen_de_usuario VARCHAR(255),
    C_nombre_o_usuario VARCHAR(100) NOT NULL,
    C_email VARCHAR(100) UNIQUE NOT NULL,
    C_telefono VARCHAR(20),
    C_descripcion TEXT,
    C_pais VARCHAR(50),
    C_fecha_Ingreso DATETIME DEFAULT GETDATE(),
    C_activo BIT DEFAULT 1,
    C_idioma VARCHAR(20),
    C_Plataforma_de_la_empresa VARCHAR(100),
    C_linkTree VARCHAR(255),
    C_likes INT DEFAULT 0
);

-- Jugador Table
CREATE TABLE Jugador (
    J_id INT PRIMARY KEY IDENTITY(1,1),
    J_imagen_de_perfil VARCHAR(255),
    J_nombre_o_usuario VARCHAR(100) NOT NULL,
    J_Faccion VARCHAR(50),
    J_Numero_de_jugador_en_la_faccion INT,
    J_Activo BIT DEFAULT 1,
    J_Rol_principal_en_el_juego VARCHAR(50),
    J_Heroe_principal VARCHAR(50),
    J_Apariencia_de_heroe VARCHAR(255),
    J_Descripcion TEXT,
    J_Imagenes_de_heroe VARCHAR(MAX), -- Store as JSON or comma-separated URLs
    J_Perfil_de_juego VARCHAR(50),
    J_Likes INT DEFAULT 0,
    J_LinkTree VARCHAR(255)
);

-- Patrocinadores Table
CREATE TABLE Patrocinadores (
    P_id INT PRIMARY KEY IDENTITY(1,1),
    P_Nombre VARCHAR(100) NOT NULL
);

-- Usuario Table
CREATE TABLE Usuario (
    U_id INT PRIMARY KEY IDENTITY(1,1),
    U_Nombre_de_usuario VARCHAR(100) NOT NULL,
    U_Email VARCHAR(100) UNIQUE NOT NULL,
    U_Activo BIT DEFAULT 1,
    U_ContraseñaHash VARCHAR(255) NOT NULL,
    U_Telefono VARCHAR(20),
    U_imagen_de_perfil VARCHAR(255),
    U_Fecha_de_creacion DATETIME DEFAULT GETDATE(),
    U_id_de_publicaciones_anotadas NVARCHAR(MAX) NULL, -- Store as comma-separated values
    U_id_de_productos_comprados NVARCHAR(MAX) NULL, -- Store as comma-separated values
    CONSTRAINT UQ_Usuario_Email UNIQUE (U_Email),
    CONSTRAINT UQ_Usuario_Nombre UNIQUE (U_Nombre_de_usuario)
);

-- Noticias Table
CREATE TABLE Noticias (
    N_id INT IDENTITY(1,1) NOT NULL,
    N_Titulo NVARCHAR(200) NOT NULL,
    N_Contenido NVARCHAR(MAX) NOT NULL,
    N_Imagen_Portada NVARCHAR(255) NULL,
    N_Fecha_Publicacion DATETIME2(0) CONSTRAINT DF_Noticias_FechaPub DEFAULT (GETDATE()),
    N_Es_Sorteo BIT CONSTRAINT DF_Noticias_EsSorteo DEFAULT (0) NOT NULL,
    N_Fecha_Sorteo DATETIME2(0) NULL,
    N_Estado_Sorteo NVARCHAR(20) CONSTRAINT DF_Noticias_EstadoSorteo DEFAULT (N'Pendiente') NULL, -- Pendiente, EnCurso, Finalizado
    N_Activo BIT CONSTRAINT DF_Noticias_Activo DEFAULT (1) NOT NULL,
    N_Visitas INT CONSTRAINT DF_Noticias_Visitas DEFAULT (0) NOT NULL,
    N_MeGustas INT CONSTRAINT DF_Noticias_MeGustas DEFAULT (0) NOT NULL,
    N_Compartidos INT CONSTRAINT DF_Noticias_Compartidos DEFAULT (0) NOT NULL,
    N_Patrocinador_ID INT NULL,
    N_Tipo_Patrocinio NVARCHAR(50) NULL, -- e.g., "Principal", "Secundario", "En asociación con"
    N_Orden_Visualizacion INT NULL,
    N_Imagen_Patrocinador_Personalizada NVARCHAR(255) NULL,
    N_Enlace_Patrocinador_Personalizado NVARCHAR(255) NULL,
    CONSTRAINT PK_Noticias PRIMARY KEY CLUSTERED (N_id ASC),
    CONSTRAINT FK_Noticias_Patrocinadores FOREIGN KEY (N_Patrocinador_ID) REFERENCES dbo.Patrocinadores (P_id) ON DELETE SET NULL
);

-- Índices para mejorar el rendimiento
CREATE NONCLUSTERED INDEX IX_Noticias_FechaPub ON dbo.Noticias (N_Fecha_Publicacion DESC);
CREATE NONCLUSTERED INDEX IX_Noticias_SorteosActivos ON dbo.Noticias (N_Es_Sorteo, N_Estado_Sorteo) WHERE N_Es_Sorteo = 1;
CREATE NONCLUSTERED INDEX IX_Noticias_Patrocinador ON dbo.Noticias (N_Patrocinador_ID) WHERE N_Patrocinador_ID IS NOT NULL;

