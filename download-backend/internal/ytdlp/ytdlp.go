package ytdlp

import (
	"bytes"
	"encoding/json"
	"errors"
	"os/exec"
)

type Info struct {
	Title     string `json:"title"`
	Duration  int    `json:"duration"`
	Uploader  string `json:"uploader"`
	Thumbnail string `json:"thumbnail"`
}

func GetInfo(url string) (*Info, error) {
	cmd := exec.Command(
		"yt-dlp",
		"-j",
		"--no-playlist",
		url,
	)

	var out bytes.Buffer
	cmd.Stdout = &out

	if err := cmd.Run(); err != nil {
		return nil, err
	}

	var info Info
	if err := json.Unmarshal(out.Bytes(), &info); err != nil {
		return nil, err
	}

	if info.Title == "" {
		return nil, errors.New("no se pudo obtener info")
	}

	return &info, nil
}
