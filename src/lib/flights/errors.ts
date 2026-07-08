export class FlightSearchError extends Error {
  kind: "rate_limit" | "server_error";

  constructor(kind: "rate_limit" | "server_error", message: string) {
    super(message);
    this.name = "FlightSearchError";
    this.kind = kind;
  }
}
