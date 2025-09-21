import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import solicitarReclamos from "../../servicios/solicitarReclamos";

function SeccionReclamos() {
    const [reclamos, setReclamos] = useState([]);

    useEffect(() => {
        async function cargarReclamos() {
            const datos = await solicitarReclamos();
            if (datos) setReclamos(datos);
        }
        cargarReclamos();
    }, []);

    const mostrarDetalle = (reclamo) => {
        Swal.fire({
            title: `<p class="reclamoInfo_titulo">${reclamo.asunto}</p>`,
            html: `
                <p><strong>Cliente:</strong> ${reclamo.usuario}</p>
                <p><strong>Fecha:</strong> ${reclamo.fecha}</p>
                <p><strong>Motivo:</strong></p>
                <div>
                    <p>${reclamo.descripcion}</p>
                </div>

                <select id="opciones" class="form-select mt-2">
                    <option value="pendiente" ${reclamo.estado === 'pendiente' ? 'selected' : ''}>Pendiente</option>
                    <option value="respondido" ${reclamo.estado === 'respondido' ? 'selected' : ''}>Respondido</option>
                    <option value="resuelto" ${reclamo.estado === 'resuelto' ? 'selected' : ''}>Resuelto</option>
                </select>

                <div style="margin-top: 10px;">
                    <button id="btnActualizar" class="reclamoInfo_btn">Actualizar estado</button>
                    <button id="btnResponder" class="reclamoInfo_btn">RESPONDER</button>
                </div>
            `,
            background: '#F1F1F1',
            confirmButtonText: 'Cerrar',
            width: '650px',
            didOpen: () => {
                const btnResponder = Swal.getPopup().querySelector('#btnResponder');
                if (btnResponder) {
                    btnResponder.addEventListener('click', () => {
                        const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${reclamo.correo}&su=${encodeURIComponent(reclamo.asunto)}`;
                        window.open(mailtoLink, '_blank');
                    });
                }

                // Botón ACTUALIZAR estado
                const btnActualizar = Swal.getPopup().querySelector('#btnActualizar');
                if (btnActualizar) {
                    btnActualizar.addEventListener('click', async () => {
                        const estado = Swal.getPopup().querySelector('#opciones').value;

                        try {
                            const res = await fetch('http://192.168.1.15/biotools/API/index.php/actualizar-reclamo', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ id: reclamo.id, estado })
                            });

                            const data = await res.json();

                            if (data.success) {
                                setReclamos((prev) =>
                                    prev.map((r) =>
                                        r.id === reclamo.id ? { ...r, estado } : r
                                    )
                                );

                                Swal.fire({
                                    icon: 'success',
                                    title: 'Estado actualizado',
                                    text: `El estado del reclamo ahora es: ${estado}`
                                });
                            } else {
                                Swal.fire({
                                    icon: 'error',
                                    title: 'Error',
                                    text: data.error
                                });
                            }
                        } catch (err) {
                            Swal.fire({
                                icon: 'error',
                                title: 'Error',
                                text: 'No se pudo conectar con el servidor'
                            });
                        }
                    });
                }
            }
        });
    }

    return (
        <>
            <h1 className="seccionTitulo" id="RYC">RECLAMOS Y CONSULTAS</h1>

            <div className="tablaReclamos">
                <div className="fila encabezado">
                    <p>Asuntos</p>
                    <p>Fecha</p>
                    <p>Estado</p>
                </div>

                {reclamos.length === 0 ? (
                    <p>No hay reclamos pendientes</p>
                ) : (
                    reclamos.map((r) => (
                        <div
                            className="fila"
                            key={r.id}
                            onClick={() => mostrarDetalle(r)}
                            style={{ cursor: 'pointer' }}
                        >
                            <p className="asunto">{r.asunto}</p>
                            <p>{r.fecha}</p>
                            <p>{r.estado}</p>
                        </div>
                    ))
                )}
            </div>
        </>
    );
}

export default SeccionReclamos;
