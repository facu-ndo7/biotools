-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3306
-- Tiempo de generación: 17-09-2025 a las 01:19:52
-- Versión del servidor: 10.11.10-MariaDB-log
-- Versión de PHP: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `u316942754_base_de_datos`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `colores`
--

CREATE TABLE `colores` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `color` varchar(255) NOT NULL,
  `cantidad` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `colores`
--

INSERT INTO `colores` (`id`, `producto_id`, `color`, `cantidad`) VALUES
(113, 88, 'Amarillo', 6),
(114, 88, 'Celestes', 2),
(115, 88, 'Rojo ', 4),
(116, 88, 'Blanco ', 3),
(117, 88, 'Verde', 10),
(129, 91, 'Amarillo', 2),
(130, 91, 'Rosado', 2),
(131, 91, 'Verde', 2),
(132, 91, 'Rojo', 1),
(133, 91, 'Violeta', 1),
(136, 93, 'Rojo', 3),
(138, 93, 'Blanco', 1),
(141, 93, 'Verde', 6),
(142, 93, 'Violeta', 4),
(143, 93, 'Rosado', 1),
(180, 100, 'Rojo', 3),
(181, 100, 'Celeste', 1),
(182, 100, 'Blanco', 1),
(183, 100, 'Verde y Rojo', 1),
(184, 100, 'Verde', 9),
(190, 102, 'Celeste', 2),
(191, 102, 'Verde', 8),
(192, 102, 'Amarillo', 2),
(193, 102, 'Rojo', 2),
(194, 102, 'Blanco', 2),
(195, 102, 'Rosado', 1),
(214, 106, 'Rosado', 6),
(215, 106, 'Verde', 4),
(216, 106, 'Rojo', 7),
(217, 106, 'Celeste', 7),
(218, 106, 'Rosa y Celeste', 1),
(219, 106, 'Rojo y Verde', 1),
(220, 107, 'Rosado', 11),
(221, 107, 'Rojo', 2),
(222, 107, 'Celeste', 6),
(223, 107, 'Verde', 10),
(224, 107, 'Amarillo', 2),
(225, 108, 'Celeste', 6),
(226, 108, 'Rosado', 3),
(227, 108, 'Naranja', 2),
(228, 108, 'Violeta', 1),
(229, 109, 'Multicolor', 26),
(230, 110, 'Multicolor', 24),
(233, 113, 'Rojo', 4),
(234, 113, 'Amarillo', 17),
(235, 114, 'Rojo', 4),
(236, 114, 'Verde', 6),
(237, 114, 'Celeste', 3),
(238, 114, 'Rosado', 4),
(239, 114, 'Rojo y Verde', 3),
(240, 114, 'Rosado y Celeste', 1),
(241, 115, 'Multicolor', 24),
(242, 116, 'Violeta', 16),
(243, 116, 'Amarillo', 6),
(244, 116, 'Verde', 5),
(245, 118, 'Violeta', 3),
(246, 118, 'Rosado', 2),
(247, 118, 'Verde', 3),
(248, 118, 'Turquesa', 3),
(249, 118, 'Amarillo', 3),
(250, 119, 'Multicolor', 1),
(252, 121, 'Rojo', 3),
(253, 121, 'Amarillo', 3),
(254, 121, 'Verde', 2),
(255, 121, 'Celeste', 3),
(256, 121, 'Blanco', 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `color` varchar(255) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `estado` varchar(255) NOT NULL DEFAULT 'pendiente',
  `fecha` timestamp NULL DEFAULT current_timestamp(),
  `pais` varchar(255) NOT NULL,
  `provincia` varchar(255) DEFAULT NULL,
  `ciudad` varchar(255) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `cp` varchar(255) DEFAULT NULL,
  `notas` varchar(255) DEFAULT NULL,
  `usuario` varchar(255) NOT NULL,
  `telefono` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `producto_id`, `color`, `cantidad`, `estado`, `fecha`, `pais`, `provincia`, `ciudad`, `direccion`, `cp`, `notas`, `usuario`, `telefono`) VALUES
(18, 88, 'Amarillo', 1, 'cancelado', '2025-09-15 21:27:58', 'Argentina', 'Misiones', 'posadas', 'DIAGONAL 69 1145', '3300', '', 'u316942754_biotools', '0376154380362'),
(19, 91, 'Rosado', 1, 'pendiente', '2025-09-15 21:27:58', 'Argentina', 'Misiones', 'posadas', 'DIAGONAL 69 1145', '3300', '', 'u316942754_biotools', '0376154380362'),
(20, 121, 'Blanco', 1, 'enviado', '2025-09-15 21:27:58', 'Argentina', 'Misiones', 'posadas', 'DIAGONAL 69 1145', '3300', '', 'u316942754_biotools', '0376154380362');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `descripcion` varchar(255) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `profesion` int(11) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `imagen` varchar(255) NOT NULL,
  `clasificacion` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `profesion`, `stock`, `imagen`, `clasificacion`) VALUES
(88, 'Guías Linguales', '   Consta de 7 piezas (2 aros, 2 medios aros, 2 curvos y 1 velo palatino. \nUn Set imprescindible para la práctica clínica y terapéutica.   ', 5000.00, 3, 24, 'imagenes/producto_68c03ba93e96d.png', 'Set'),
(91, 'Ejercitador Lingual Extraoral Texturado', 'Su esfera con textura permite trabajar la discriminación táctil, el fortalecimiento muscular y la precisión de los movimientos de la lengua.', 4000.00, 8, 7, 'imagenes/producto_68c0435f08364.png', 'Producto'),
(93, 'Ejercitador Lingual Extraoral Grande', 'Su aro con esfera móvil favorece la discriminación táctil, la coordinación y la precisión de los movimientos linguales.', 4000.00, 8, 15, 'imagenes/producto_68c0459c1ef28.png', 'Producto'),
(100, 'Kit de Ejercitadores Linguales Extraorales', 'Incluye 3 productos: en forma de O, U y C. Recomendado para adolescentes y adultos en terapias de lenguaje y estimulación oro-facial.', 15000.00, 8, 15, 'imagenes/producto_68c0527147d24.png', 'Kit'),
(102, 'Kit de Ejercitadores Linguales Extraorales Pediatrico', 'Consta de 4 piezas en forma de O/ T / I / C.\nIdeales para mejorar pronunciación, deglución y respiración. Diseñados especialmente para niños, hacen que la terapia sea más fácil y motivadora.', 15000.00, 8, 17, 'imagenes/producto_68c05ad4bc97c.png', 'Kit'),
(106, 'Cuchara Plana Texturada', 'Diseñada para estimular la sensibilidad oral. Sus diferentes texturas ayudan a trabajar la percepción, el movimiento y la coordinación de la lengua y labios, favoreciendo la deglución y la articulación.', 3000.00, 8, 26, 'imagenes/producto_68c05f73cbcc0.png', 'Producto'),
(107, 'Placa de Resistencia Labial', 'Diseñado con una forma curva y un aro para sujetar, que se coloca en la boca para ejercitar la musculatura de los labios.\nSu objetivo principal es fortalecer y mejorar el tono labial.', 4000.00, 8, 31, 'imagenes/producto_68c07cb9c6399.png', 'Producto'),
(108, 'Set de Estimuladores Miofuncionales', 'Herramientas con diferentes puntas para estimular y ejercitar labios, lengua y mejillas. Ayuda a mejorar fuerza, movilidad y coordinación orofacial, favoreciendo el habla, la deglución y la masticación.', 6000.00, 8, 12, 'imagenes/producto_68c07e61491f9.png', 'Set'),
(109, 'Juego de Soplo', 'Estimula el control respiratorio y la fuerza del soplo. Favorece la coordinación buco-respiratoria y es ideal para terapias de motricidad orofacial en niños.', 2500.00, 8, 26, 'imagenes/producto_68c080e14f465.png', 'Producto'),
(110, 'Conos Linguales', 'Consta de 2 tamaños (pequeño y grande) sirve para ejercitar la movilidad, fuerza y precisión de la lengua. Favorece la coordinación orofacial y es útil en terapias de habla y deglución.', 4000.00, 8, 24, 'imagenes/producto_68c0824bc329c.png', 'Set'),
(113, 'Ejercitador Labial', 'Fortalece la musculatura orofacial, en especial los músculos peribucales. Fabricado en plástico liviano y resistente, y su diseño ergonómico permite un agarre cómodo y seguro.', 5000.00, 8, 21, 'imagenes/producto_68c0847047e8a.png', 'Producto'),
(114, 'Kit de Ejercitadores Linguales Intraorales', 'Consta de 3 productos en forma de I / T / C. \nEste kit permite trabajar fuerza, movilidad y precisión de la lengua de manera divertida y efectiva. Ideal para estimular la deglución, mejorar la articulación y fortalecer la coordinación orofacial en niños y', 15000.00, 8, 21, 'imagenes/producto_68c1c9dd8cd6b.png', 'Kit'),
(115, 'Conos Linguales', 'En dos tamaños pequeño y grande. \nSorven para ejercitar fuerza, movilidad y precisión de la lengua. Favorecen la coordinación orofacial, mejorando funciones como la deglución, el habla y la masticación.', 4000.00, 8, 24, 'imagenes/producto_68c1cc31396c3.png', 'Set'),
(116, 'Ejercitador Lingual Lateral', 'Herramienta utilizada en para trabajar la movilidad y fuerza lateral de la lengua. Favorece la precisión, coordinación y funciones como el habla y la deglución.', 3000.00, 8, 27, 'imagenes/producto_68c2a65c79384.png', 'Producto'),
(118, 'Teléfono de Lectura acompañado de una Regla', 'Herramienta fonoaudiológica que amplifica la propia voz y favorece la atención auditiva durante la lectura. Incluye regla lectora para guiar el seguimiento visual y mejorar la concentración y comprensión lectora.', 10000.00, 8, 14, 'imagenes/producto_68c2a8bb3a0ea.png', 'Producto'),
(119, 'Set de texturas para estimulacion sensorial', 'Juguetes sensoriales para la relajación del stress y ansiedad. \nFavorece la percepción táctil y el desarrollo de la motricidad orofacial.', 20000.00, 8, 1, 'imagenes/producto_68c2a9dac9d01.png', 'Set'),
(121, 'Válvula One Way', 'Accesorio utilizado en fonoaudiología que permite el paso del aire en una sola dirección. Favorece el entrenamiento respiratorio y la coordinación en pacientes que requieren apoyo en terapia de habla y deglución.', 4000.00, 8, 13, 'imagenes/producto_68c2ab85b3343.png', 'Producto');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `profesiones`
--

CREATE TABLE `profesiones` (
  `id` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `profesiones`
--

INSERT INTO `profesiones` (`id`, `nombre`) VALUES
(3, 'odontologia'),
(4, 'pedagogia'),
(7, 'Terapia Ocupacional'),
(8, 'Fonoaudiología');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reclamos`
--

CREATE TABLE `reclamos` (
  `id` int(11) NOT NULL,
  `correo` varchar(250) NOT NULL,
  `asunto` varchar(250) NOT NULL,
  `descripcion` varchar(250) NOT NULL,
  `fecha` date DEFAULT curdate(),
  `estado` varchar(250) DEFAULT 'pendiente',
  `usuario` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `contrasena` varchar(257) NOT NULL,
  `correo` varchar(255) NOT NULL,
  `telefono` varchar(40) DEFAULT NULL COMMENT 'Número telefonico del usuario',
  `rol` varchar(255) NOT NULL DEFAULT 'usuario',
  `token` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `contrasena`, `correo`, `telefono`, `rol`, `token`) VALUES
(37, 'biomimetica', '$2y$10$NBVh7xd47pKJIbJ.MH5PgeSR7ijext8mDFdtpQv0vtRzw44ijOL2y', 'bio.tools.misiones@gmail.com', '', 'administrador', '49847ec231b03e846f0e92f67b723bd4'),
(38, 'Marcelo mander ', '$2y$10$g6yEAA6B2lVebT.017JIPO9mnXRO5wAb6P1visIXsC0GWlQkiZpAa', 'marcelomander@gmail.com', '', 'usuario', 'b3cc69e4ec4f92888fd150beff18c1b7'),
(39, 'Acosta griselda', '$2y$10$Q2J5S.YENUv5D8m9lK1qL.Pi1nVAnl/zWV3a8xPj5iSC2yj3rA97C', 'acostagrisi31@gmail.com', '', 'usuario', '936bea2063d0e136ef093a49efe95009'),
(40, 'lucia gonzalez', '$2y$10$zJgg/9nxWeZpogzz73KEuOJPFxlUkgV8PIzRTyj6XW0/BS6ANiKOW', 'Luchigonza62@gmail.com', '', 'usuario', 'd87adf907a1be89d4ccabfa42d0c8469');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `colores`
--
ALTER TABLE `colores`
  ADD PRIMARY KEY (`id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `profesion` (`profesion`);

--
-- Indices de la tabla `profesiones`
--
ALTER TABLE `profesiones`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `reclamos`
--
ALTER TABLE `reclamos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `colores`
--
ALTER TABLE `colores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=257;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=122;

--
-- AUTO_INCREMENT de la tabla `profesiones`
--
ALTER TABLE `profesiones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `reclamos`
--
ALTER TABLE `reclamos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `colores`
--
ALTER TABLE `colores`
  ADD CONSTRAINT `colores_ibfk_1` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `productos_ibfk_1` FOREIGN KEY (`profesion`) REFERENCES `profesiones` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
