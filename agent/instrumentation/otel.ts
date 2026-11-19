import { otel } from "eve/instrumentation/otel";

/**
 * Trace capture policy.
 *
 * @remarks
 * POC debugging only: records model and tool inputs/outputs in traces in every
 * environment, so Vercel Observability → Agent Runs → Conversation shows what
 * each tool call (for example `connection_search` or the Jira tools) received
 * and returned. Traces then contain ticket text and Jira tool results, which is
 * acceptable for this personal sandbox with toy data only. Remove this file, or
 * restrict it to `environment === "development"`, before using real data.
 */
export default otel({
  tracePolicy: () => ({
    emit: true,
    recordInputs: true,
    recordOutputs: true,
  }),
});
