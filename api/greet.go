package api

import (
	greetv1 "connectrpc-go-svelte/api/pb/greet/v1"
	"context"
	"fmt"
)

type GreetServer struct{}

func (s *GreetServer) Greet(
	_ context.Context,
	req *greetv1.GreetRequest,
) (*greetv1.GreetResponse, error) {
	res := &greetv1.GreetResponse{
		Message: fmt.Sprintf("%s, %s!", req.Greeting, req.Name),
	}
	return res, nil
}
