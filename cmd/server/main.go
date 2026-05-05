package main

import (
	"encoding/json"
	"log/slog"
	"net/http"
	"os"
)

var count int = 0
var port string = ":8080"

const frontendDir = "./frontend/dist"

func hello(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Content-Type", "application/json")
	type message struct {
		Message string
		Count   int
	}
	count++
	msg, _ := json.Marshal(message{
		Message: "hello from go!",
		Count:   count,
	})
	w.Write(msg)
}

func setup() {
	if _, err := os.Stat(frontendDir); err != nil {
		slog.Error("error", "error", err)
		os.Exit(1)
	}
	if portval := os.Getenv("PORT"); portval != "" {
		port = ":" + portval
	}
	slog.Info("port", "port", port)
}

func serve() {
	http.Handle("/", http.FileServer(http.Dir(frontendDir)))
	http.HandleFunc("/api/hello", hello)
	http.ListenAndServe(port, nil)
}

func main() { serve() }
