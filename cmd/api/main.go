package main

import (
	"connectrpc-go-svelte/api"
	"connectrpc-go-svelte/api/pb/greet/v1/greetv1connect"
	"log/slog"
	"net/http"

	"connectrpc.com/connect"
	"connectrpc.com/validate"
	"github.com/rs/cors"
)

func main() {
	greeter := &api.GreetServer{}

	mux := http.NewServeMux()
	path, handler := greetv1connect.NewGreetServiceHandler(
		greeter,
		// Validation via Protovalidate is almost always recommended
		connect.WithInterceptors(validate.NewInterceptor()),
	)
	slog.Info("handling greeter", "path", path)
	mux.Handle(path, handler)
	p := new(http.Protocols)
	p.SetHTTP1(true)
	// Use h2c so we can serve HTTP/2 without TLS.
	p.SetUnencryptedHTTP2(true)
	s := http.Server{
		Addr:      "localhost:8080",
		Handler:   cors.New(cors.Options{AllowedOrigins: []string{"*"}, AllowedHeaders: []string{"*"}}).Handler(mux),
		Protocols: p,
	}
	_ = s.ListenAndServe()
}
