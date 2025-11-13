package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
)

// Question representa una pregunta del quiz
type Question struct {
	ID       int      `json:"id"`
	Question string   `json:"question"`
	Options  []string `json:"options"`
	Answer   int      `json:"answer,omitempty"` // Solo se envía al verificar respuesta
}

// SubmitAnswer representa la respuesta enviada por el usuario
type SubmitAnswer struct {
	QuestionID int `json:"questionId"`
	Answer     int `json:"answer"`
}

// Result representa el resultado de una respuesta
type Result struct {
	Correct       bool   `json:"correct"`
	CorrectAnswer int    `json:"correctAnswer"`
	Explanation   string `json:"explanation,omitempty"`
}

var questions = []Question{
	{
		ID:       1,
		Question: "¿Cuál es la palabra clave para declarar una variable en Go?",
		Options:  []string{"var", "let", "const", "dim"},
		Answer:   0,
	},
	{
		ID:       2,
		Question: "¿Qué símbolo se usa para la declaración corta de variables en Go?",
		Options:  []string{"=", ":=", "==", "::"},
		Answer:   1,
	},
	{
		ID:       3,
		Question: "¿Cuál es el tipo de dato por defecto para números enteros en Go?",
		Options:  []string{"int32", "int64", "int", "integer"},
		Answer:   2,
	},
	{
		ID:       4,
		Question: "¿Qué palabra clave se usa para manejar errores en Go?",
		Options:  []string{"try", "catch", "if err != nil", "except"},
		Answer:   2,
	},
	{
		ID:       5,
		Question: "¿Cuál es la forma correcta de declarar un slice en Go?",
		Options:  []string{"var s []int", "var s [int]", "slice s int", "var s slice<int>"},
		Answer:   0,
	},
	{
		ID:       6,
		Question: "¿Qué hace la palabra clave 'defer' en Go?",
		Options:  []string{"Elimina una función", "Ejecuta una función al final del scope actual", "Retrasa la ejecución por 1 segundo", "Declara una función asíncrona"},
		Answer:   1,
	},
	{
		ID:       7,
		Question: "¿Cuál es el valor zero de un puntero en Go?",
		Options:  []string{"0", "null", "nil", "undefined"},
		Answer:   2,
	},
	{
		ID:       8,
		Question: "¿Cómo se inicia una goroutine en Go?",
		Options:  []string{"async function()", "go function()", "thread function()", "spawn function()"},
		Answer:   1,
	},
	{
		ID:       9,
		Question: "¿Qué estructura se usa para la comunicación entre goroutines?",
		Options:  []string{"pipes", "channels", "queues", "streams"},
		Answer:   1,
	},
	{
		ID:       10,
		Question: "¿Cuál es la convención para nombres de paquetes en Go?",
		Options:  []string{"CamelCase", "snake_case", "lowercase", "UPPERCASE"},
		Answer:   2,
	},
}

// enableCORS permite peticiones desde cualquier origen (para desarrollo)
func enableCORS(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

// getQuestions devuelve todas las preguntas sin las respuestas
func getQuestions(w http.ResponseWriter, r *http.Request) {
	enableCORS(w)

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	if r.Method != "GET" {
		http.Error(w, "Método no permitido", http.StatusMethodNotAllowed)
		return
	}

	// Crear copia sin las respuestas
	questionsWithoutAnswers := make([]Question, len(questions))
	for i, q := range questions {
		questionsWithoutAnswers[i] = Question{
			ID:       q.ID,
			Question: q.Question,
			Options:  q.Options,
		}
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(questionsWithoutAnswers)
}

// submitAnswer verifica si la respuesta es correcta
func submitAnswer(w http.ResponseWriter, r *http.Request) {
	enableCORS(w)

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	if r.Method != "POST" {
		http.Error(w, "Método no permitido", http.StatusMethodNotAllowed)
		return
	}

	var submission SubmitAnswer
	if err := json.NewDecoder(r.Body).Decode(&submission); err != nil {
		http.Error(w, "Error al decodificar JSON", http.StatusBadRequest)
		return
	}

	// Buscar la pregunta
	var question *Question
	for i := range questions {
		if questions[i].ID == submission.QuestionID {
			question = &questions[i]
			break
		}
	}

	if question == nil {
		http.Error(w, "Pregunta no encontrada", http.StatusNotFound)
		return
	}

	// Verificar respuesta
	result := Result{
		Correct:       submission.Answer == question.Answer,
		CorrectAnswer: question.Answer,
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}

func main() {
	http.HandleFunc("/api/questions", getQuestions)
	http.HandleFunc("/api/submit", submitAnswer)

	port := "8080"
	fmt.Printf("Servidor iniciado en http://localhost:%s\n", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
