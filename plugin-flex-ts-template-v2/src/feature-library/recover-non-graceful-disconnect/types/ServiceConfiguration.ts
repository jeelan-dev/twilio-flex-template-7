export default interface RecoverNonGracefulDisconnectConfig {
  enabled: boolean;
  // serverless domain hosting the recovery functions (recover-non-graceful-disconnects service)
  serverless_domain: string;
  // set to false only if you have your own auto-answer logic for reconnect tasks
  auto_answer_reconnect_tasks: boolean;
}
