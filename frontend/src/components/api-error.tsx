export function ApiError({ message }: { message: string }) {
  return (
    <main className="api-error" id="top">
      <p className="eyebrow">Portfolio service</p>
      <h1>Content is temporarily unavailable.</h1>
      <p>{message}</p>
      <p className="api-error-hint">
        Check that the FastAPI service is running at{" "}
        <code>PORTFOLIO_API_URL</code>.
      </p>
    </main>
  );
}
