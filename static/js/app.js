document.addEventListener("DOMContentLoaded", () => {
    const dropZone = document.getElementById("dropZone");
    const imageInput = document.getElementById("imageInput");
    const modelSelect = document.getElementById("modelSelect");
    const loadingCard = document.getElementById("loadingCard");
    const resultCard = document.getElementById("resultCard");
    const originalImg = document.getElementById("originalImg");
    const resultImg = document.getElementById("resultImg");
    const resetBtn = document.getElementById("resetBtn");
    const downloadPngBtn = document.getElementById("downloadPngBtn");
    const downloadIcoBtn = document.getElementById("downloadIcoBtn");

    let currentFile = null;
    let resultPngBlob = null;

    // 1. Drag & Drop & Seleccionar Archivo
    dropZone.addEventListener("click", () => imageInput.click());

    dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropZone.classList.add("dragover");
    });

    dropZone.addEventListener("dragleave", () => {
        dropZone.classList.remove("dragover");
    });

    dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropZone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processImage(e.dataTransfer.files[0]);
        }
    });

    imageInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files.length > 0) {
            processImage(e.target.files[0]);
        }
    });

    // 2. Procesamiento con IA Backend (/api/remove-bg)
    async function processImage(file) {
        if (!file || !file.type.startsWith("image/")) {
            alert("Por favor selecciona un archivo de imagen válido (.png, .jpg, .webp).");
            return;
        }

        currentFile = file;

        // Mostrar vista previa original de inmediato
        const originalUrl = URL.createObjectURL(file);
        originalImg.src = originalUrl;

        // UI Loading State
        dropZone.classList.add("hidden");
        resultCard.classList.add("hidden");
        loadingCard.classList.remove("hidden");

        const formData = new FormData();
        formData.append("image", file);
        formData.append("format", "png");
        formData.append("model", modelSelect.value || "u2netp");

        try {
            const response = await fetch("/api/remove-bg", {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || "Error procesando la imagen");
            }

            resultPngBlob = await response.blob();
            const resultUrl = URL.createObjectURL(resultPngBlob);
            resultImg.src = resultUrl;

            // Mostrar resultados
            loadingCard.classList.add("hidden");
            resultCard.classList.remove("hidden");

        } catch (err) {
            alert(`Error: ${err.message}`);
            loadingCard.classList.add("hidden");
            dropZone.classList.remove("hidden");
        }
    }

    // 3. Descargar PNG Transparente HD
    downloadPngBtn.addEventListener("click", () => {
        if (!resultPngBlob) return;
        const url = URL.createObjectURL(resultPngBlob);
        const a = document.createElement("a");
        a.href = url;
        const baseName = currentFile ? currentFile.name.split('.')[0] : "imagen";
        a.download = `${baseName}_sin_fondo.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // 4. Descargar Icono de Windows (.ico)
    downloadIcoBtn.addEventListener("click", async () => {
        if (!currentFile) return;

        downloadIcoBtn.disabled = true;
        downloadIcoBtn.innerText = "Generando Icono...";

        const formData = new FormData();
        formData.append("image", currentFile);
        formData.append("format", "ico");
        formData.append("model", modelSelect.value || "u2netp");

        try {
            const response = await fetch("/api/remove-bg", {
                method: "POST",
                body: formData
            });

            if (!response.ok) throw new Error("Error generando el icono .ico");

            const icoBlob = await response.blob();
            const url = URL.createObjectURL(icoBlob);
            const a = document.createElement("a");
            a.href = url;
            const baseName = currentFile ? currentFile.name.split('.')[0] : "icono";
            a.download = `${baseName}.ico`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

        } catch (err) {
            alert(`Error: ${err.message}`);
        } finally {
            downloadIcoBtn.disabled = false;
            downloadIcoBtn.innerHTML = `<i class="fa-solid fa-shapes"></i> Descargar Icono de Windows (.ico)`;
        }
    });

    // 5. Reiniciar para procesar otra imagen
    resetBtn.addEventListener("click", () => {
        imageInput.value = "";
        currentFile = null;
        resultPngBlob = null;
        resultCard.classList.add("hidden");
        dropZone.classList.remove("hidden");
    });
});
