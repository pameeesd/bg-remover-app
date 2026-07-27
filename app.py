import os
import io
import tempfile
from flask import Flask, render_template, request, send_file, jsonify
from flask_cors import CORS
from PIL import Image
import rembg

app = Flask(__name__)
CORS(app)

# Precargar y cachear las sesiones de los modelos ONNX al inicio para eliminar latencia
print("[BG Studio] Precargando modelo de IA ultrarrápido (u2netp)...")
SESSIONS = {
    "u2netp": rembg.new_session("u2netp"),     # Modelo ultrarrápido optimizado para CPU (1-2s)
    "u2net": rembg.new_session("u2net")         # Modelo estándar de alta precisión
}
print("[BG Studio] Modelos precargados y listos en memoria.")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/remove-bg", methods=["POST"])
def remove_background():
    """
    Recibe una imagen, elimina su fondo usando IA (rembg) con sesión cacheada,
    y devuelve la imagen procesada como PNG transparente o archivo Icono (.ico).
    """
    try:
        if 'image' not in request.files:
            return jsonify({"error": "No se envió ninguna imagen."}), 400

        file = request.files['image']
        output_format = request.form.get("format", "png").lower()  # 'png' o 'ico'
        model_type = request.form.get("model", "u2netp").lower()    # 'u2netp' (rápido) o 'u2net'

        if not file or file.filename == "":
            return jsonify({"error": "Archivo de imagen inválido."}), 400

        input_bytes = file.read()
        
        # Obtener sesión precargada
        session = SESSIONS.get(model_type, SESSIONS["u2netp"])
        
        # Eliminar fondo usando la sesión en memoria (procesamiento rápido)
        output_bytes = rembg.remove(input_bytes, session=session)

        output_img = Image.open(io.BytesIO(output_bytes)).convert("RGBA")

        # Preparar archivo de salida
        temp_dir = tempfile.gettempdir()
        
        if output_format == "ico":
            output_filepath = os.path.join(temp_dir, f"icon_{os.urandom(4).hex()}.ico")
            icon_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
            output_img.save(output_filepath, format="ICO", sizes=icon_sizes)
            mime_type = "image/x-icon"
            download_filename = "icono_sin_fondo.ico"
        else:
            output_filepath = os.path.join(temp_dir, f"no_bg_{os.urandom(4).hex()}.png")
            output_img.save(output_filepath, format="PNG")
            mime_type = "image/png"
            download_filename = "imagen_sin_fondo.png"

        return send_file(
            output_filepath,
            mimetype=mime_type,
            as_attachment=True,
            download_name=download_filename
        )

    except Exception as e:
        print(f"[BG Remover Error] {e}")
        return jsonify({"error": f"Error procesando la imagen: {str(e)}"}), 500

if __name__ == "__main__":
    print("======================================================")
    print("      BG STUDIO HD - REMOVEDOR DE FONDOS LOCAL        ")
    print("======================================================")
    print(" -> Servidor iniciado en: http://127.0.0.1:5001")
    print("======================================================\n")
    app.run(host="127.0.0.1", port=5001, debug=False)
