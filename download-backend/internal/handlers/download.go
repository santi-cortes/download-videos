package handlers

import (
	"bytes"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"time"
)

func Download(w http.ResponseWriter, r *http.Request) {
	url := r.URL.Query().Get("url")
	format := r.URL.Query().Get("format")

	if url == "" {
		http.Error(w, "URL requerida", http.StatusBadRequest)
		return
	}

	// 🔍 verificar dependencias
	if !commandExists("yt-dlp") {
		http.Error(w, "yt-dlp no está instalado", http.StatusInternalServerError)
		return
	}
	if !commandExists("ffmpeg") {
		http.Error(w, "ffmpeg no está instalado", http.StatusInternalServerError)
		return
	}

	tmpDir := os.TempDir()
	filename := "download_" + time.Now().Format("20060102150405")

	ext := "mp4"
	contentType := "video/mp4"

	outputPath := filepath.Join(tmpDir, filename+".%(ext)s")

	args := []string{
		"--no-playlist",
		"-o", outputPath,
	}

	if format == "mp3" {
		ext = "mp3"
		contentType = "audio/mpeg"

		args = append(args,
			"-f", "bestaudio",
			"-x",
			"--audio-format", "mp3",
			"--audio-quality", "0", // 🔥 máxima calidad (~320kbps)
		)
	} else {
		// 🔥 máxima calidad video + audio
		args = append(args,
			"-f", "bestvideo+bestaudio/best",
			"--merge-output-format", "mp4",
		)
	}

	args = append(args, url)

	cmd := exec.Command("yt-dlp", args...)

	var stderr bytes.Buffer
	cmd.Stderr = &stderr

	if err := cmd.Run(); err != nil {
		http.Error(
			w,
			"Error al descargar: "+stderr.String(),
			http.StatusInternalServerError,
		)
		return
	}

	// 📦 archivo exacto generado
	filePath := filepath.Join(tmpDir, filename+"."+ext)

	file, err := os.Open(filePath)
	if err != nil {
		http.Error(w, "No se pudo abrir archivo", http.StatusInternalServerError)
		return
	}
	defer file.Close()
	defer os.Remove(filePath) // 🧹 limpieza automática

	w.Header().Set("Content-Type", contentType)
	w.Header().Set(
		"Content-Disposition",
		`attachment; filename="`+filename+`.`+ext+`"`,
	)

	http.ServeContent(w, r, filePath, getModTime(filePath), file)
}

// 🔧 helpers

func commandExists(cmd string) bool {
	_, err := exec.LookPath(cmd)
	return err == nil
}

func getModTime(path string) (t time.Time) {
	info, err := os.Stat(path)
	if err == nil {
		t = info.ModTime()
	}
	return
}
