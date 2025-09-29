/* Mostrar y esconder los carteles */

function toggleCartel() {
    var cartel = document.getElementById("cartel-oculto");

    if (cartel.style.display === "none") {
        cartel.style.display = "block";
    } else {
        cartel.style.display = "none";
    }
}

/* Contador de profundidad */

const oceanContainer = document.querySelector('body'); 
const mostrarProf = document.getElementById('profundidad');
if (oceanContainer && mostrarProf) { 

    const maxDepth = 2025; // Máxima profundidad
    let seMuestraTextoProf = false; // Se ve? O no se ve?
    let maxScrollHeight = oceanContainer.scrollHeight - window.innerHeight;

function actualizarProf() { 

        maxScrollHeight = oceanContainer.scrollHeight - window.innerHeight;

        const currentScroll = window.scrollY;
        let scrollPercentage = 0; 

        if (maxScrollHeight > 0) {
            scrollPercentage = currentScroll / maxScrollHeight;
        }

        const actualProf = Math.round(scrollPercentage * maxDepth);
        mostrarProf.textContent = `${actualProf} metros de profundidad`;
        
    }

    window.addEventListener('scroll', actualizarProf);

    actualizarProf();
}