# Proposed production roadmap

This is an implementation proposal for IT to assess, not infrastructure included in this package. First agree which needs require custom software and which existing company tools already meet them.

## Proposed service boundaries

| Component                     | Responsibility                                                        | Current package       |
| ----------------------------- | --------------------------------------------------------------------- | --------------------- |
| Corporate identity provider   | Employee identity, MFA and lifecycle                                  | Missing               |
| Application/API service       | Session validation, authorization, validation, workflows              | Missing               |
| Relational database           | Users, memberships, messages, requests, balances, policies and audits | Missing               |
| Object storage / scanning     | Files, quarantine, authorized download and retention                  | Missing               |
| Delivery/notification service | Cross-device events, reconnect and notifications                      | Missing               |
| Web client                    | UI, accessible forms, server API integration                          | Prototype to refactor |
| Operations                    | Monitoring, backups, staged deployments and incident ownership        | Missing               |

Suggested domain entities: Employee, RoleAssignment, Conversation, Membership, Message, Attachment, LeaveRequest, LeaveDecision, AllowancePolicy, BonusGrant, CompanyClosure and AuditEvent. These are design candidates; no SQL schema or API contract has been implemented.

## Delivery gates

1. **Discovery:** confirm sponsor, ownership, scope, Microsoft integration needs, policies, privacy, retention and hosting requirements. Deliver an agreed requirements list.
2. **Design:** select company-approved services, document threats and permissions, define typed API/data contracts and migration/backup plans. Obtain IT/HR review.
3. **Implementation:** replace demo actor/state with corporate identity and server data; implement authorization, file security, transactions, audit, notifications and tests. Remove fabricated staff entitlements and demo-only automation.
4. **Staging:** conduct multi-user, authorization, recovery, performance, timezone and accessibility tests with synthetic data.
5. **Controlled pilot:** after security/HR approval, onboard a limited company group, monitor support and confirm policy/accounting results.
6. **Launch:** designate service ownership, support, costs, rollback and recovery; only then consider replacing any existing operational tool.

No completion dates or development-price estimates are asserted. A shared backend and security review are substantial engineering work, not a hosting checkbox.
