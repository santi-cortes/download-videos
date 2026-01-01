package main

import (
	"log"
	"net/http"
	"os"

	"streamdownload/internal/handlers"
	"streamdownload/middleware"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	mux := http.NewServeMux()

	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte("ok"))
	})

	mux.HandleFunc("/info", handlers.VideoInfo)
	mux.HandleFunc("/download", handlers.Download)

	handler := middleware.CORS(mux)

	log.Println("🚀 Backend escuchando en :" + port)
	log.Fatal(http.ListenAndServe(":"+port, handler))
}
