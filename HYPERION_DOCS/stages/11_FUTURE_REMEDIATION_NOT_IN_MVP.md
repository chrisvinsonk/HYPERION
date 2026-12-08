# Future Stage — Human-approved Remediation (Not MVP)

Do not implement this until read-only investigation is reliable and the product owner explicitly authorizes this stage.

## Future requirements
- Separate action tools from observation tools.
- Explicit action risk classification.
- Server-side policy engine.
- Approval records bound to exact action, target, parameters and expiry.
- Authenticated approver identity and role.
- Revalidate policy and target immediately before execution.
- Idempotency keys and duplicate action prevention.
- Precondition checks and maintenance window checks.
- Audit trail with immutable/append-only storage strategy.
- Post-action verification and rollback guidance.
- Deny-by-default behavior.
- No model can approve its own action.
- Production actions require stronger approval than test/sandbox actions.

## Acceptance tests
- Model cannot invoke action without approval.
- Approval cannot be replayed for different parameters/target.
- Expired approval rejected.
- Unauthorized approver rejected.
- Duplicate request does not execute twice.
- Policy change between approval and execution is re-evaluated.
- Execution outcome is recorded even on partial failure.
- Recovery is verified independently.
