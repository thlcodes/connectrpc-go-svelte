import { createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";

import { GreetService } from "$lib/pb/greet/v1/greet_pb";
import type { GenService } from "@bufbuild/protobuf/codegenv2";
export { GreetService };

export function getClient(S: Gen) {
  const transport = createConnectTransport({
    baseUrl: "http://localhost:8080",
  });

  const client = createClient(S, transport);
  return client;
}
