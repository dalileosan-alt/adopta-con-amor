```javascript
document.addEventListener("DOMContentLoaded", function () {

    // BOTÓN VOLVER AL INICIO
    const btnInicio = document.getElementById("btnInicio");

    if (btnInicio) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                btnInicio.style.display = "block";
            } else {
                btnInicio.style.display = "none";
            }
        });

        btnInicio.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // BRILLITOS EN LA GALERÍA
    const imagenes = document.querySelectorAll(".imagen-magica");

    imagenes.forEach(function (imagen) {
        imagen.addEventListener("click", function () {

            const contenedor = imagen.parentElement;

            for (let i = 0; i < 10; i++) {

                const brillo = document.createElement("span");

                brillo.textContent = "✨";
                brillo.style.position = "absolute";
                brillo.style.left = Math.random() * imagen.offsetWidth + "px";
                brillo.style.top = Math.random() * imagen.offsetHeight + "px";
                brillo.style.fontSize = "20px";
                brillo.style.pointerEvents = "none";

                contenedor.appendChild(brillo);

                brillo.animate(
                    [
                        {
                            transform: "translate(0, 0)",
                            opacity: 1
                        },
                        {
                            transform:
                                "translate(" +
                                ((Math.random() - 0.5) * 100) +
                                "px, " +
                                ((Math.random() - 0.5) * 100) +
                                "px)",
                            opacity: 0
                        }
                    ],
                    {
                        duration: 1000,
                        easing: "ease-out"
                    }
                );

                setTimeout(function () {
                    brillo.remove();
                }, 1000);
            }
        });
    });

    // CONTADOR DE GATOS
    const tituloGatos = document.querySelector("#gatos h2");

    if (tituloGatos) {
        const totalGatos =
            document.querySelectorAll(".gato-card").length;

        tituloGatos.textContent =
            "Algunos gatos en adopción (" +
            totalGatos +
            ")";
    }

    console.log(
        "🐱 Gracias por apoyar la adopción responsable."
    );

});
```