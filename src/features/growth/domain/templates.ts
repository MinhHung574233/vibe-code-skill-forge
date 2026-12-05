export type TemplateGroup = 'Architecture' | 'Management' | 'Delivery';

export interface Template {
  id: string;
  title: string;
  group: TemplateGroup;
  /** One line shown in the list. */
  summary: string;
  whenToUse: string;
  /** Ready-to-copy plain text (markdown allowed). Fill in the [placeholders]. */
  body: string;
}

/** Group labels are rendered through `t()`, so they are also the English dictionary keys. */
export const TEMPLATE_GROUPS: readonly TemplateGroup[] = ['Architecture', 'Management', 'Delivery'];

export function templateById(id: string): Template | undefined {
  return TEMPLATES.find((x) => x.id === id);
}

/** Practical templates and checklists. Bodies are shown (and copied) in the active language. */
export const TEMPLATES: readonly Template[] = [
  {
    id: 'design-doc',
    title: 'Design doc / RFC',
    group: 'Architecture',
    summary:
      'A structure for proposing a technical change so reviewers can challenge it before you build it.',
    whenToUse:
      'Use it for any change that takes more than a week, touches several teams, or is hard to reverse.',
    body: `# [Title of the proposal]
Author: [name] | Reviewers: [names] | Status: [Draft | In review | Approved | Rejected] | Date: [yyyy-mm-dd]

## 1. Summary
[Two or three sentences: what you propose and why it matters.]

## 2. Context and problem
[What is the situation today? Which problem or opportunity? Add facts and numbers.]

## 3. Goals and non-goals
Goals:
- [Goal 1, measurable]
- [Goal 2]
Non-goals:
- [What this proposal deliberately does not do]

## 4. Proposed design
[Overview with a diagram: components, data flow, APIs, data model.]
[Key decisions and the reason for each.]

## 5. Alternatives considered
- [Option A]: [advantages, disadvantages, why not chosen]
- [Option B]: [advantages, disadvantages, why not chosen]

## 6. Cross-cutting concerns
- Security and privacy: [risks and controls]
- Performance and scale: [expected load, limits]
- Reliability and operations: [monitoring, rollback]
- Cost: [estimate per month]

## 7. Rollout plan
[Phases, feature flags, migration steps, how to roll back.]

## 8. Risks and open questions
- [Risk or question] - owner: [name] - due: [date]

## 9. Decision
[Decision, date and who decided. Link to the ADR.]`,
  },
  {
    id: 'adr',
    title: 'Architecture decision record (ADR)',
    group: 'Architecture',
    summary: 'A one-page record of one decision, the options considered and the consequences.',
    whenToUse:
      'Write one whenever you pick a technology, pattern or approach that others will have to live with. Keep it in the repository.',
    body: `# ADR-[number]: [Short title of the decision]
Status: [Proposed | Accepted | Deprecated | Superseded by ADR-number]
Date: [yyyy-mm-dd]
Deciders: [names]

## Context
[The forces at play: requirements, constraints, facts and numbers.]
[Describe the problem, not the solution.]

## Decision
We will [the decision, in one active sentence].

## Options considered
1. [Option A] - [advantages and disadvantages]
2. [Option B] - [advantages and disadvantages]
3. [Do nothing] - [what happens if we do not decide]

## Consequences
Positive:
- [What gets better]
Negative:
- [What gets worse, or what we give up]
Follow-up:
- [What we must do next: migrate, train people, monitor]

## Review
[Date or trigger to revisit this decision, for example when traffic passes a number.]

Notes
- One decision per ADR. Keep it to one page.
- Store it next to the code, for example docs/adr.
- Never edit an accepted ADR. Write a new one that supersedes it.`,
  },
  {
    id: 'c4-checklist',
    title: 'C4 context checklist',
    group: 'Architecture',
    summary: 'Check that your context and container diagrams are complete and readable.',
    whenToUse:
      'Use it before you share an architecture diagram in a review, a design doc or an onboarding page.',
    body: `C4 diagram checklist - [system name]
Date: [yyyy-mm-dd] | Owner: [name]

Level 1: System context
- [ ] The system is one box with a one-line description: [what it does, for whom]
- [ ] Every person or role who uses it is shown: [users, admins, support]
- [ ] Every external system it talks to is shown: [payment provider, email service, other teams]
- [ ] Every arrow has a label with intent and direction: [sends invoices by REST]
- [ ] No technology details at this level

Level 2: Containers
- [ ] Every separately runnable or deployable unit is a box: [web app, API, database, queue]
- [ ] Each box names its technology: [Java 21 and Spring Boot, PostgreSQL 16]
- [ ] Each arrow shows protocol and purpose: [HTTPS and JSON, AMQP]
- [ ] It is clear which container owns which data store: [service - database]
- [ ] Trust boundaries and network zones are marked: [internet, DMZ, internal]

Level 3: Components (only for the container that needs it)
- [ ] Main components and their responsibilities: [controller, service, repository]
- [ ] Dependencies point in one direction: [no cycles]

Diagram hygiene
- [ ] Title, date and a legend for shapes and colours
- [ ] Every box has a name, a type and a short description
- [ ] At most about [10] boxes per diagram; split if there are more
- [ ] A new teammate can explain the diagram back in five minutes`,
  },
  {
    id: 'nfr-checklist',
    title: 'Non-functional requirements checklist',
    group: 'Architecture',
    summary: 'Turn quality words like fast and secure into numbers you can test.',
    whenToUse:
      'Use it at the start of a project or feature, before design, and again before go-live.',
    body: `Non-functional requirements - [system or feature name]
Owner: [name] | Date: [yyyy-mm-dd]
Rule: each line gets a number, a unit and a way to measure it, or N/A with a reason.

Performance
- [ ] Response time: p95 under [300] ms and p99 under [800] ms at [expected load]
- [ ] Throughput: [number] requests per second at peak
Scalability
- [ ] Growth: [number] users or [volume] of data in [12] months; scale by [adding instances | bigger machines]
Availability and reliability
- [ ] Availability target: [99.9]% per month (about 43 minutes of downtime)
- [ ] RPO (data we can lose): [minutes]; RTO (time to recover): [minutes]
- [ ] Behaviour when a dependency fails: [degrade | fail over | reject]
Security
- [ ] Authentication and authorization: [OIDC, roles]
- [ ] Encryption in transit [TLS 1.2 or higher] and at rest [AES-256]
- [ ] Personal data and retention: [what, how long, legal basis]
- [ ] Audit log: [which events, kept for how long]
Operability
- [ ] Logs, metrics, traces and alerts: [tools, SLOs]
- [ ] Deployment: [CI/CD, zero downtime, rollback within 15 minutes]
Maintainability and compatibility
- [ ] Quality gate: [coverage target, static analysis]
- [ ] Supported browsers, devices and API versions: [list]
Cost and compliance
- [ ] Monthly cost limit: [amount]
- [ ] Standards and laws: [PCI DSS, GDPR, local data law]`,
  },
  {
    id: 'prr-checklist',
    title: 'Production readiness review checklist',
    group: 'Architecture',
    summary:
      'A go or no-go checklist covering reliability, monitoring, operations, security and rollout.',
    whenToUse: 'Use it one to two weeks before a new service or a risky change goes live.',
    body: `Production readiness review - [service name]
Date: [yyyy-mm-dd] | Owner: [name] | Reviewers: [names] | Go-live target: [date]
Mark each item Yes, No (with owner and date) or N/A (with reason).

Reliability
- [ ] SLOs agreed: [availability, latency]
- [ ] Load tested to [2x] expected peak; results: [link]
- [ ] Timeouts, retries with backoff and circuit breakers on every dependency
- [ ] Failure of each dependency tested: [list of dependencies]
Observability
- [ ] Dashboards for latency, traffic, errors and saturation: [link]
- [ ] Alerts are actionable and each links to a runbook: [link]
- [ ] Structured logs with a request id; no secrets or personal data
Operations
- [ ] Runbook covers deploy, rollback, restart and common failures: [link]
- [ ] On-call rota and escalation path: [team, tool]
- [ ] Rollback tested and takes under [15] minutes
- [ ] Backups run and a restore was tested on [date]
Security
- [ ] Threat model or security review done: [link]
- [ ] Secrets in a vault, not in code or config files
- [ ] Dependencies scanned for known vulnerabilities
- [ ] Least-privilege access for service accounts
Capacity and cost
- [ ] Capacity plan for [6] months; autoscaling limits set
- [ ] Cost estimate approved: [amount] per month
Launch
- [ ] Gradual rollout behind a feature flag: [1%, 10%, 50%, 100%]
- [ ] Support and stakeholders informed on [date]

Decision: [Go | Go with conditions | No go]
Conditions: [item - owner - date]`,
  },
  {
    id: 'system-design-interview',
    title: 'System design interview framework',
    group: 'Architecture',
    summary: 'Seven steps and a time plan for a 45-minute system design interview.',
    whenToUse:
      'Use it to practise before an interview, or as the agenda when you interview others.',
    body: `System design interview framework - about [45] minutes
Problem: [for example: design a URL shortener]

1. Clarify requirements (5 min)
- Functional: [3 to 5 things the system must do]
- Out of scope: [what we skip]
- Ask: [who uses it, how many users, read heavy or write heavy, what matters most]
2. Estimate scale (5 min)
- Traffic: [users x actions per day / 86,400 = requests per second]
- Storage: [bytes per record x records x years]
- Targets: latency [ms], availability [%], consistency [strong | eventual]
3. API and data model (5 min)
- Endpoints: [POST /urls, GET /code]
- Entities, keys and indexes: [tables or collections, main fields]
4. High-level design (10 min)
- Draw client, load balancer, services, database, cache and queue
- Walk through the main flows: [write path, read path]
5. Deep dive (10 min)
- Pick the one or two hardest parts: [hot keys, ID generation, ranking, fan-out]
- Compare options and say the trade-off aloud: [A versus B because]
6. Bottlenecks and failures (5 min)
- Single points of failure: [component]
- Scaling: [sharding key, replication, caching, CDN]
- Monitoring: [what to alert on]
7. Wrap up (2 min)
- Summarize your decisions and what you would improve with more time: [list]

Habits
- Think aloud and state your assumptions
- Ask before you assume
- Start simple; add complexity only when your numbers need it
- Watch the clock`,
  },
  {
    id: 'one-on-one',
    title: '1:1 agenda',
    group: 'Management',
    summary:
      'A simple structure that gives the report most of the time and ends with clear actions.',
    whenToUse: 'Use it for each weekly or fortnightly 1:1 with a direct report.',
    body: `1:1 with [name] - [date]
Cadence: [weekly, 30 minutes]
This is their meeting: I listen more than I talk.

Check-in (3 min)
- How are you, really? [energy from 1 to 5, anything on your mind]
Their agenda (15 min) - they go first
- [Topic they bring]
- [Blockers or things slowing them down]
- [Question for me]
Work and growth (7 min)
- Progress on goals: [goal and status]
- Career and learning: [skill they want to build, next stretch task]
- Recognition: [what went well since last time]
My agenda (3 min)
- Feedback: [one specific item in SBI form]
- Context from above: [news they should know]
- A request: [one ask]
Wrap-up (2 min)
- Actions with owners and dates: [me: action] [them: action]
- Change to how we meet: [anything to adjust]

Questions to rotate
- What would make this week a good one?
- What is frustrating you right now?
- What do you want to learn next?
- How can I help you more?
- What feedback do you have for me?

Notes (private to us): [key points]
Follow up next time: [open items]`,
  },
  {
    id: 'sbi-feedback',
    title: 'Feedback using SBI',
    group: 'Management',
    summary:
      'Prepare specific feedback with Situation, Behaviour and Impact, for praise and for improvement.',
    whenToUse:
      'Use it before a feedback conversation, and soon after the event while both of you remember it.',
    body: `SBI feedback for [name]

Prepare before you speak
- Situation: [when and where, for example in yesterday's design review at 14:00]
- Behaviour: [what you saw or heard, facts only: you interrupted Linh twice]
- Impact: [the effect on you, the team or the customer: she stopped sharing ideas]
- Their view: [what you will ask to learn their intent]
- Request: [the specific change you would like to see]

Say it like this
"[Name], can I give you some feedback about [topic]?"
"In [situation], I saw [behaviour]. The impact was [impact]."
"How did you see it?" Then listen.
"Next time, could you [request]?"

Positive example
- Situation: [during the incident on Friday night]
- Behaviour: [you wrote a clear status update every 30 minutes]
- Impact: [the customer team stayed calm and did not escalate]
- Keep doing: [continue, and share your template with the team]

Rules
- Give it soon: corrective feedback in private, praise in public if the person likes that
- Describe behaviour, not personality: you interrupted, not you are rude
- One topic at a time; listen more than you talk
- Agree the next step, and follow up after [two weeks]: [what improved]`,
  },
  {
    id: 'performance-review',
    title: 'Performance review notes',
    group: 'Management',
    summary:
      'Collect evidence for a fair review of results, behaviours and growth against the level.',
    whenToUse: 'Use it a few weeks before a review cycle, and keep adding to it during the year.',
    body: `Performance review notes - [name], [role and level], period [dates]
Reviewer: [name] | Date: [yyyy-mm-dd]

Expectations for the level
- [Expectation 1 from the career ladder]
- [Expectation 2 from the career ladder]

Results (what was delivered, with evidence)
- [Project or goal]: [outcome with numbers] - evidence: [link]
- [Project or goal]: [outcome with numbers] - evidence: [link]

How (behaviours and values)
- Strengths: [specific example 1], [specific example 2]
- Growth areas: [specific example and its impact]

Feedback from others
- [Peer, partner or customer]: [short quote and date]

Impact beyond own work
- [Mentoring, hiring, documentation, help for other teams]

Overall: [Exceeds | Meets | Partly meets | Does not meet] expectations for [level]
Reason in two sentences: [summary of the evidence]

Goals for the next period
1. [Goal] - measure: [metric] - date: [date]
2. [Goal] - measure: [metric] - date: [date]
Development plan
- [Skill] - [course, project or mentor] - [date]

Conversation plan
- Start with: [something positive and specific]
- Ask for their self-assessment first: [questions]
- No surprises: [points already discussed in 1:1s]
Check yourself: do my notes cover the whole period, not only the last month?`,
  },
  {
    id: 'onboarding-30-60-90',
    title: '30-60-90 onboarding plan',
    group: 'Management',
    summary: 'A plan to take a new team member from learning to contributing to owning in 90 days.',
    whenToUse: 'Use it before a new hire starts, and review it with them at each milestone.',
    body: `30-60-90 day plan - [new hire], [role], start date [date]
Manager: [name] | Buddy: [name]

Before day 1
- [ ] Laptop, accounts and access ready: [list]
- [ ] Welcome message and first-week schedule sent
- [ ] Buddy assigned and 1:1s booked: [dates]

Days 1 to 30: Learn
Goal: [understand the product, the team and the codebase]
- [ ] Meet [10] people across [teams]
- [ ] Set up the environment and ship a first small change by [day 5]
- [ ] Read: [architecture docs, ADRs, runbooks]
- [ ] Shadow on-call or support: [dates]
Success at day 30: [can explain the system in 10 minutes and has merged 3 changes]

Days 31 to 60: Contribute
Goal: [own a small feature or area]
- [ ] Deliver [feature or task] with little help
- [ ] Join on-call as secondary
- [ ] Suggest one improvement to the team: [topic]
Success at day 60: [owns an area and reviews other people's code]

Days 61 to 90: Own
Goal: [work independently and start to influence]
- [ ] Lead [project or design] from start to finish
- [ ] Share what they learned: [talk or document]
- [ ] Agree goals for the next [6] months together
Success at day 90: [meets expectations for the level]

Check-ins
- Weekly 1:1 for the first [90] days; formal review at day [30], [60] and [90]
- Ask both ways: what could we do better for you?`,
  },
  {
    id: 'interview-scorecard',
    title: 'Interview scorecard',
    group: 'Management',
    summary:
      'Record evidence per competency and a clear recommendation, free from first impressions.',
    whenToUse:
      'Use it in every interview round, and fill it in before you talk to the other interviewers.',
    body: `Interview scorecard - [role and level]
Candidate: [name] | Interviewer: [name] | Date: [yyyy-mm-dd] | Round: [round name]
Rules: write your notes and score before you read other feedback. Judge evidence, not feelings.

Scale: 1 = no evidence, 2 = partial, 3 = clear and solid, 4 = outstanding

1. [Competency, for example technical depth] - score: [1 to 4]
   Question asked: [question]
   Evidence (what they said or did): [specific examples]
2. [Competency, for example problem solving] - score: [1 to 4]
   Question asked: [question]
   Evidence: [specific examples]
3. [Competency, for example communication] - score: [1 to 4]
   Question asked: [question]
   Evidence: [specific examples]
4. [Competency, for example ownership and teamwork] - score: [1 to 4]
   Question asked: [question]
   Evidence: [specific examples]

Concerns: [specific, with evidence]
Questions for the next round: [list]

Recommendation: [Strong hire | Hire | No hire | Strong no hire]
Reason in two sentences: [summary of the evidence]

Bias check
- [ ] I compared the answers with the criteria, not with myself
- [ ] I did not decide in the first five minutes
- [ ] Nothing in my notes depends on accent, school, age or appearance`,
  },
  {
    id: 'promotion-case',
    title: 'Promotion case / brag document',
    group: 'Management',
    summary: 'A running log of impact and a structure that turns it into a promotion case.',
    whenToUse:
      'Use it for yourself, or help a team member write theirs. Update the log every week or two.',
    body: `Promotion case - [name], from [current level] to [target level]
Manager: [name] | Period: [dates] | Date: [yyyy-mm-dd]

Summary (3 sentences)
[What I ask for, why now, and the strongest evidence in one line.]

Expectations of the target level and my evidence
1. Scope: [expectation] -> [what I did, at what scale] -> [link]
2. Handling ambiguity: [expectation] -> [example] -> [link]
3. Influence beyond my team: [expectation] -> [example] -> [link]
4. Technical or leadership quality: [expectation] -> [example] -> [link]

Key projects (3 to 5)
Project: [name]
- Problem: [what was wrong, for whom]
- My role: [led | designed | decided | contributed]
- Actions: [three bullets]
- Impact: [numbers: latency, cost, incidents, revenue, time saved]
- Evidence: [design doc, dashboard, PR, thank-you message]

Growing others
- [Mentoring, interviews, onboarding, talks, documentation]

Feedback from others
- [Name, role, date]: [short quote]

Gaps I am working on
- [Gap] - [action] - [date]

Running log (update every week or two)
[date] - [what I did] - [result with a number] - [who benefited]`,
  },
  {
    id: 'postmortem',
    title: 'Blameless post-mortem',
    group: 'Delivery',
    summary:
      'Learn from an incident with a timeline, causes and action items, without blaming people.',
    whenToUse:
      'Use it within a week of any incident with customer impact, and share the result widely.',
    body: `Post-mortem: [incident title]
Incident date: [yyyy-mm-dd] | Duration: [hh:mm] | Severity: [SEV1 to SEV4] | Author: [name]
Status: [Draft | Reviewed | Actions complete]
Blameless: we look at how the system allowed this, not at who made a mistake.

Summary
[Two sentences: what happened and the customer impact.]

Impact
- Users affected: [number or percent] | Duration: [minutes]
- Revenue or SLA impact: [amount]

Timeline (all times in [timezone])
- [hh:mm] - [event, for example deploy of version X]
- [hh:mm] - [alert fired or first customer report]
- [hh:mm] - [action taken]
- [hh:mm] - [service restored]

Detection
[How did we find out, and how long after the start?]

Root cause and contributing factors
- Trigger: [what started it]
- Root cause: [the condition that allowed it, from 5 Whys]
- Contributing factors: [what made it worse or longer]

What went well: [list]
What went badly: [list]
Where we got lucky: [list]

Action items (prevent, detect, mitigate)
| Action | Type | Owner | Due | Ticket |
| [action] | [prevent] | [name] | [date] | [link] |

Lessons learned: [list]`,
  },
  {
    id: 'incident-update',
    title: 'Incident status update',
    group: 'Delivery',
    summary:
      'A short, regular message that tells people what is wrong, what you know and when you will update.',
    whenToUse:
      'Use it during an incident, in the incident channel, to stakeholders and on the status page.',
    body: `[SEV level] [Service] incident - update [number] - [hh:mm timezone]

Status: [Investigating | Identified | Mitigating | Monitoring | Resolved]

What is happening (customer view)
[One or two plain sentences: what users cannot do.]

Impact
[Who is affected, which regions or features, since when.]

What we know
- [Cause or leading theory, marked as confirmed or suspected]

What we are doing
- [Action 1] - owner: [name]
- [Action 2] - owner: [name]

Workaround for users
[Steps, or: none at the moment]

Next update: [hh:mm] or earlier if something changes
Incident lead: [name] | Channel: [link] | Status page: [link]

Rules of thumb
- Update on a fixed schedule, for example every [30] minutes, even with no news: no change, still investigating
- Say what you know, what you do not know and when you will update
- No blame, no guesses presented as facts, no internal jargon
- Resolved message: [what was fixed, final impact, date of the post-mortem]`,
  },
  {
    id: 'stakeholder-update',
    title: 'Stakeholder update',
    group: 'Delivery',
    summary: 'A one-page project update with a status colour, risks and the decisions you need.',
    whenToUse:
      'Send it on a fixed schedule, for example every two weeks, in the same format every time.',
    body: `Project update - [project] - [date]
Overall status: [Green | Yellow | Red] (trend: [improving | stable | worsening])

Summary (bottom line first)
[One to three sentences: where we are and what you need from the reader.]

Progress since the last update
- [Done item and its result]
- [Done item and its result]

Next [two weeks]
- [Planned item]
- [Planned item]

Milestones
| Milestone | Date | Status |
| [name] | [date] | [On track | At risk | Late] |

Risks and issues
- [Risk]: [impact] - mitigation: [plan] - owner: [name]
- [Issue]: [impact] - what we are doing: [plan]

Decisions or help needed
- [Decision] - needed from [name] by [date]; options: [A and B]; recommendation: [A]

Metrics
- [Metric]: [current] against [target]
Budget: [spent] of [total]

Tips
- Keep it to one page
- The colour shows the real risk to date, scope or budget
- Bring bad news early, with options
- Use the same format every time`,
  },
  {
    id: 'retrospective',
    title: 'Sprint retrospective formats',
    group: 'Delivery',
    summary:
      'A 60-minute agenda with four formats to choose from, ending in a few concrete actions.',
    whenToUse:
      'Use it at the end of each sprint. Change the format every few sprints to keep it fresh.',
    body: `Sprint retrospective - [team] - [sprint or date] - [60] minutes
Facilitator: [name] | Note taker: [name]
Rules: blameless; what is said here stays here; we improve the system, we do not judge people.

1. Set the stage (5 min)
- Check-in question: [one word for this sprint]
- Review last time's actions: [done or not, and why]

2. Gather data (15 min) - pick one format
- Start, Stop, Continue: what should we begin, end and keep?
- 4Ls: Liked, Learned, Lacked, Longed for
- Mad, Sad, Glad: how did the sprint feel?
- Sailboat: wind (what helps us), anchors (what slows us), rocks (risks), island (our goal)
Write silently on notes for five minutes, then read them aloud.

3. Generate insights (15 min)
- Group similar notes and vote with [3] dots each
- Take the top [2] topics and ask why, looking for causes, not people

4. Decide what to do (15 min)
- One action per topic, small enough for the next sprint
- Action: [what] - owner: [name] - due: [date] - how we will know it worked: [measure]

5. Close (5 min)
- Appreciations: [one thank-you each]
- Rate this retro from 1 to 5: [score] - what would improve it?

Tips
- Limit yourself to one to three actions
- Check last sprint's actions first
- Keep outside observers away`,
  },
  {
    id: 'code-review-checklist',
    title: 'Code review checklist',
    group: 'Delivery',
    summary:
      'A checklist for reviewing a pull request on design, correctness, tests, security and readability.',
    whenToUse: 'Use it as a reviewer, or as a self-review before you ask for a review.',
    body: `Code review checklist - [PR title or link]
Reviewer: [name] | Author: [name] | Date: [yyyy-mm-dd]

Before reading the code
- [ ] The description explains what, why and how it was tested
- [ ] The change is small enough to review well (aim for under [400] lines)
- [ ] CI is green: build, tests, lint and security scan

Design
- [ ] It solves the right problem in the simplest way
- [ ] It fits the existing architecture and boundaries: [module, layer]
- [ ] No unnecessary new dependency or duplicated logic

Correctness
- [ ] Edge cases: null or empty values, boundaries, time zones, large input
- [ ] Errors are handled, not swallowed, with clear messages
- [ ] Concurrency and transactions: [thread safety, idempotency, retries]
- [ ] Backward compatibility: API, database migrations, configuration

Tests
- [ ] New behaviour has tests that would fail without the change
- [ ] Tests are readable and not flaky

Security and data
- [ ] Input is validated; no SQL, command or path injection
- [ ] No secrets, tokens or personal data in code or logs
- [ ] Access checks on every new endpoint

Operations
- [ ] Logs and metrics for the new behaviour, without noise
- [ ] No N+1 queries, no unbounded loops or memory growth
- [ ] Rollout and rollback plan if risky: [feature flag]

Readability
- [ ] Names say what things are; comments explain why, not what
- [ ] Dead code and debug leftovers are removed

How to write comments
- Label them: blocking (must fix), suggestion, question, nit (style only), praise
- Ask, do not order: what do you think about extracting this into a method?
- Decision: [Approve | Approve with comments | Request changes]`,
  },
  {
    id: 'meeting-agenda',
    title: 'Meeting agenda with decisions and actions',
    group: 'Delivery',
    summary:
      'An agenda with a purpose and desired outcome, and a place to record decisions and actions.',
    whenToUse:
      'Use it for any meeting with more than two people. Send it 24 hours ahead, and send the notes within a day.',
    body: `Meeting: [title] - [date, time and length]
Purpose (one sentence): [what we need to decide or achieve]
Desired outcome: [a decision | shared understanding | a plan]
Facilitator: [name] | Note taker: [name]
Required: [names] | Optional: [names]
Read before the meeting: [links], sent [24 hours] ahead

Agenda
| Time | Topic | Owner | Goal |
| [5 min] | [Context and goal] | [name] | [align] |
| [20 min] | [Topic 1] | [name] | [decide] |
| [15 min] | [Topic 2] | [name] | [discuss] |
| [5 min] | [Recap of decisions and actions] | [name] | [confirm] |

Notes
- [Key points, short]

Decisions
1. [Decision] - decided by: [name] - date: [date] - reason: [short]

Actions
| Action | Owner | Due | Status |
| [action] | [name] | [date] | [Open] |

Parking lot (off-topic, for later)
- [Item] - follow up with: [name]

Open questions
- [Question] - who will find out: [name]

After the meeting
- Send the notes within [24 hours] to attendees and absent stakeholders
- Cancel the meeting if the purpose can be handled in writing`,
  },
];
