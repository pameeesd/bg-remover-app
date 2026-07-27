# ✂️ BG Studio HD - Removedor de Fondos Local de Imágenes

![Python Version](https://img.shields.io/badge/python-3.9%2B-blue)
![AI Model](https://img.shields.io/badge/AI--Model-u2netp%20%2F%20rembg-pink)
![License](https://img.shields.io/badge/license-MIT-green)

Una aplicación web local y 100% gratuita para eliminar el fondo de cualquier imagen utilizando Inteligencia Artificial (**`rembg` / U2-Net**). 

A diferencia de las herramientas en línea que cobran suscripciones de pago, añaden marcas de agua o reducen drásticamente la resolución, esta aplicación procesa todo de forma **100% local en tu computadora a calidad y dimensión original (HD/4K)**.

---

## ✨ Características

- ⚡ **Procesamiento Ultrarrápido (1-2s)**: Incorpora sesiones de IA precargadas en memoria y el modelo `u2netp` optimizado para CPU.
- 💎 **Calidad y Resolución 100% Original**: Recorta el sujeto manteniendo el 100% de la resolución HD/4K de la imagen original.
- 🏁 **Visualizador con Fondo de Ajedrez**: Previsualización instantánea del recorte transparente.
- 📥 **Exportación dual en PNG e Iconos de Windows**:
  - **PNG Transparente**: Para proyectos de diseño gráfico.
  - **Icono `.ico`**: Convierte directamente la imagen recortada en un archivo de icono multi-resolución para Windows.
- 🔒 **100% Privado y Offline**: Las imágenes no se suben a ningún servidor externo.

---

## 🛠️ Instalación y Uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/pameeesd/bg-remover-app.git
cd bg-remover-app
```

### 2. Crear entorno virtual e instalar dependencias
```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Ejecutar
Haz doble clic en `launch.bat` o ejecuta:
```bash
python app.py
```
Abre en tu navegador: **http://127.0.0.1:5001**

---

## 📄 Licencia

Este proyecto se distribuye bajo la Licencia [MIT](LICENSE).
