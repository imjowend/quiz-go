# Quiz de Golang

Una aplicación web interactiva para poner a prueba tus conocimientos sobre el lenguaje de programación Go.

## 📁 Estructura del Proyecto

```
quiz-go/
├── frontend/          # Aplicación frontend
│   ├── index.html    # Página principal
│   ├── styles.css    # Estilos CSS
│   └── script.js     # Lógica JavaScript
└── backend/          # API backend en Go
    ├── main.go       # Servidor HTTP y endpoints
    └── go.mod        # Módulo de Go
```

## 🚀 Cómo Ejecutar

### Backend (Go)

1. Navega a la carpeta backend:
   ```bash
   cd backend
   ```

2. Ejecuta el servidor:
   ```bash
   go run main.go
   ```

   El servidor se iniciará en `http://localhost:8080`

### Frontend (HTML/CSS/JS)

1. Abre el archivo `frontend/index.html` en tu navegador web

   O puedes usar un servidor local como:
   ```bash
   cd frontend
   python3 -m http.server 3000
   ```

   Luego abre `http://localhost:3000` en tu navegador

## 🎮 Cómo Usar

1. Asegúrate de que el backend esté ejecutándose
2. Abre el frontend en tu navegador
3. Responde las preguntas del quiz
4. Obtén tu puntuación final y reinicia cuando quieras

## 🔌 API Endpoints

### GET `/api/questions`
Obtiene todas las preguntas del quiz (sin las respuestas correctas)

**Respuesta:**
```json
[
  {
    "id": 1,
    "question": "¿Cuál es la palabra clave para declarar una variable en Go?",
    "options": ["var", "let", "const", "dim"]
  }
]
```

### POST `/api/submit`
Verifica si una respuesta es correcta

**Petición:**
```json
{
  "questionId": 1,
  "answer": 0
}
```

**Respuesta:**
```json
{
  "correct": true,
  "correctAnswer": 0
}
```

## ✨ Características

- 10 preguntas sobre conceptos fundamentales de Go
- Interfaz moderna y responsive
- Feedback inmediato después de cada respuesta
- Puntuación en tiempo real
- Sistema de progreso visual
- Soporte para CORS (desarrollo)

## 🛠️ Tecnologías

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Go (Golang)
- **API:** REST con JSON
