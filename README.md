# Guía de Despliegue - Vita Life Clinic

Este repositorio contiene la página web de la Clínica Sexológica Vita Life.

## Requisitos
- Node.js instalado.
- Cuenta en GitHub.

## Cómo subir a GitHub

Sigue estos pasos en tu terminal dentro de la carpeta del proyecto:

1. **Inicializar Git:**
   ```bash
   git init
   ```

2. **Agregar los archivos:**
   ```bash
   git add .
   ```

3. **Primer commit:**
   ```bash
   git commit -m "Initial commit: Web Vita Life con Supabase"
   ```

4. **Conectar con tu repositorio:**
   ```bash
   git remote add origin https://github.com/bopsoluciones-netizen/csvitalifa.git
   ```

5. **Subir los cambios:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

## Integración con Supabase
La web ya está configurada con las credenciales proporcionadas. Asegúrate de tener una tabla llamada `leads` en tu base de datos de Supabase con las siguientes columnas:
- `id`: int8 (Primary Key, Auto-increment)
- `full_name`: text
- `email`: text
- `phone`: text
- `city`: text
- `created_at`: timestamptz (default: now())

## Ejecución Local
Para ver la web en tu navegador localmente:
1. Instala las dependencias: `npm install`
2. Inicia el servidor de desarrollo: `npm run dev`
3. Abre la URL que aparezca en la terminal.
