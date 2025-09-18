import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import logo_whatsApp from '../../iconos/ICONOS_BIOTOOLS_wpp_original_color.png';
import logo_gmail from '../../iconos/ICONOS BIOTOOLS gmail.png';

function RecetarioFinal() {
  const navegar = useNavigate();

  return (
    <>
      <div className="contenedor_final">
        <h1 className="contenedor_final-saludo"><b>¡Listo!</b></h1>
        <p className="contenedor_final-mensaje"><i>Ya podés compartir el recetario con {paciente}</i></p>
      </div>

      <img 
        src={logo_whatsApp} 
        className="logo_whatsapp" 
        alt="WhatsApp"
        onClick={() => window.open(
          "https://api.whatsapp.com/send?text=Hola%20👋,%20te%20envío%20unas%20indicaciones%20con%20ejercicios%20recomendados%20para%20que%20puedas%20realizarlos%20en%20casa%20✨.%0A%0ASi%20te%20falta%20algún%20elemento,%20puedes%20conseguirlo%20fácilmente%20en%20la%20tienda%20online%20de%20Biotools%20🛒%20👉%20www.biotools.store",
          "_blank"
        )}
      />

      <img 
        src={logo_gmail} 
        className="logo_gmail" 
        alt="Gmail"
        onClick={() => window.open(
          "https://mail.google.com/mail/?view=cm&fs=1&su=Recetario%20de%20ejercicios&body=Hola%20👋,%20te%20envío%20unas%20indicaciones%20con%20ejercicios%20recomendados%20para%20que%20puedas%20realizarlos%20en%20casa%20✨.%0A%0ASi%20te%20falta%20algún%20elemento,%20puedes%20conseguirlo%20fácilmente%20en%20la%20tienda%20online%20de%20Biotools%20🛒%20👉%20www.biotools.store",
          "_blank"
        )}
      />

      <button className="contenedor_final-btn" onClick={() => navegar("/recetario")}>Volver</button>
    </>
  );
}

export default RecetarioFinal;
