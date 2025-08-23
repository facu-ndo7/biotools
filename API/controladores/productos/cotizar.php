<?php

function cotizar($cp) {
    require '../../configuracion/cotizaciones_andreani.php';

    if (isset($envios[$cp])) {
        return $envios[$cp];
    } else {
        return null;
    }
}
?>