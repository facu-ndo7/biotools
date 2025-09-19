<?php
$rutas = [
    '/API/index.php/usuarios-registrar'      => 'controladores/usuarios/entradas/registrar_usuario.php',
    '/API/index.php/usuarios-verificar'      => 'controladores/usuarios/salidas/verificar_usuario.php',
    '/API/index.php/usuario-autenticar'      => 'controladores/usuarios/salidas/autenticar_usuario.php',
    '/API/index.php/usuarios-solicitar'      => 'controladores/usuarios/salidas/enviar_usuarios.php',
    '/API/index.php/productos-agregar'       => 'controladores/productos/entradas/agregar_producto.php',
    '/API/index.php/productos-editar'        => 'controladores/productos/actualizaciones/actualizar_productos.php',
    '/API/index.php/productos-solicitar'     => 'controladores/productos/salidas/enviar_productos.php',
    '/API/index.php/productos-solicitarAdministrador'   => 'controladores/productos/salidas/enviar_productosAdministrador.php',
    '/API/index.php/productos-relacionados'  => 'controladores/productos/salidas/enviar_productos-relacionados.php',
    '/API/index.php/productos-eliminar' => 'controladores/productos/actualizaciones/eliminar_producto.php',
    '/API/index.php/pedidos-solicitar'       => 'controladores/pedidos/salidas/enviar_pedidos.php',
    '/API/index.php/pago-realizar'           => 'controladores/pagos/entradas/realizar_pago.php',
    '/API/index.php/selector'                => 'controladores/productos/selector.php',
    '/API/index.php/colores'                 => 'controladores/productos/colores.php',
    '/API/index.php/profesiones-agregar'     => 'controladores/profesiones/entradas/agregar_profesion.php',
    '/API/index.php/profesiones-solicitar'   => 'controladores/profesiones/salidas/enviar_profesiones.php',
    '/API/index.php/profesiones-eliminar'    => 'controladores/profesiones/actualizaciones/eliminar_profesiones.php',
    '/API/index.php/reclamos-ingresar'       => 'controladores/reclamos/entradas/registrar_reclamo.php',
    '/API/index.php/reclamos-solicitar'      => 'controladores/reclamos/salidas/enviar_reclamos.php',
    '/API/index.php/actualizar-reclamo'      => 'controladores/reclamos/actualizaciones/actualizar_estado.php',
];
?>