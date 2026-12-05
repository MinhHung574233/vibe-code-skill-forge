import { question as q, type Path } from '@/features/learning/domain/learning';

/**
 * Solution Architect learning content for Career Growth: four paths of five lessons each, from the
 * architect mindset through design building blocks and platform concerns to communication.
 * Vietnamese strings live in src/i18n/vi/growthSA.ts (key = the exact English string).
 */
export const SA_PATHS: readonly Path[] = [
  {
    id: 'sa-mindset',
    title: 'The architect mindset',
    summary:
      'What a solution architect does, how to weigh trade-offs, and how to record decisions.',
    level: 'beginner',
    lessons: [
      {
        id: 'sa-role',
        title: 'What a solution architect does',
        minutes: 7,
        summary:
          'The role between business problems and code, and how it differs from nearby roles.',
        blocks: [
          {
            kind: 'p',
            text: 'A solution architect (SA) turns a business problem into a technical design that several teams can build, and stays involved until it works in production. The key word is solution: the answer to one business need, which often crosses many systems.',
          },
          {
            kind: 'p',
            text: 'A developer asks: how do I build this component well? An architect asks: which components do we need, how do they fit together, and why this shape and not another? The scope moves from "does it work" to "does it keep working under load, failure, cost limits and change".',
          },
          {
            kind: 'p',
            text: 'Job titles overlap, and companies use them differently. These are the most common meanings:',
          },
          {
            kind: 'list',
            items: [
              'Solution architect: designs one solution or project across systems and teams, and talks to both business and engineers.',
              'Technical (software) architect: goes deep inside one system or platform, and sets its structure, patterns and standards.',
              'Enterprise architect: looks at the whole company, such as capabilities, shared platforms, standards and the long-term technology portfolio.',
            ],
          },
          {
            kind: 'p',
            text: 'What an SA actually produces is mostly not code. Typical outputs are a set of options with trade-offs, a target design with diagrams, written decisions, a list of risks, and reviews of what the teams build. The real product is shared understanding: when many people decide small things every day, they all decide in the same direction.',
          },
          {
            kind: 'p',
            text: 'For a Java developer the first step is usually natural: you already know Spring Boot, databases and deployment. What is new is breadth (messaging, cloud, security, cost) and influence (you must convince people, because you often have no authority over them).',
          },
          {
            kind: 'list',
            items: [
              'Ivory tower: designing without reading or writing code. Good architects stay close to the code and to production incidents.',
              'Resume-driven design: choosing a technology because it is fashionable or good for your CV, not because the problem needs it.',
              'Hand-off and disappear: drawing the diagram and leaving before the teams hit the hard parts.',
            ],
          },
          {
            kind: 'tip',
            text: 'Tomorrow, take a feature you are building and write five lines: the problem, two possible designs, your choice, the main risk, and who else is affected. That is a small architect exercise.',
          },
        ],
        quiz: [
          q(
            'Which question best describes the focus of a solution architect compared with a developer?',
            'How do the parts fit together, and why this shape?',
            [
              'How do I make this one method faster?',
              'How do I avoid ever writing documentation?',
              'How do I use the newest framework version?',
            ],
            'A developer focuses on building a component well. An architect looks at the whole solution and its structure, and can explain why it is shaped that way.',
          ),
          q(
            'What is the usual difference between a solution architect and an enterprise architect?',
            'An SA designs one solution across systems; an EA looks at the whole company',
            [
              'An SA only writes code; an EA only writes documents',
              'An SA works on hardware; an EA works on software',
              'There is no difference; the titles are exact synonyms',
            ],
            'Titles vary between companies, but the common split is scope: a solution for one business need versus company-wide capabilities, standards and portfolio.',
          ),
          q(
            'What is "resume-driven design"?',
            'Choosing a technology because it is fashionable or good for your CV',
            [
              'Writing the design in the order of the project timeline',
              'Using only technologies that the team already knows',
              'Copying the design of a previous project exactly',
            ],
            'The technology should follow the problem. Picking it for the architect career creates cost and risk for the team without helping the business.',
          ),
        ],
      },
      {
        id: 'sa-tradeoffs',
        title: 'Thinking in trade-offs',
        minutes: 7,
        summary: 'There is no best design, only the best fit for this context.',
        blocks: [
          {
            kind: 'p',
            text: 'Every design choice gives you something and takes something away. A cache makes reads fast but can show old data. Microservices let teams deploy alone but add network calls and operations work. A queue makes the system more resilient but makes the result asynchronous. A trade-off is this exchange: what you gain and what you pay.',
          },
          {
            kind: 'p',
            text: 'So "which is better, A or B?" is the wrong question. The right question is "better for what, for whom, and at what cost?". The answer "it depends" is fine only if you continue: it depends on the data size, the team skills, the deadline, the budget.',
          },
          {
            kind: 'p',
            text: 'A simple method keeps discussions honest. List at least three options, and always include "do nothing" or "the simplest thing". Pick three to five criteria that matter here. Score each option, then look at the biggest risks of the winner.',
          },
          {
            kind: 'code',
            code: `Decision: how should the order service tell the invoice service about new orders?

Criteria        Sync REST call   Message queue    Shared database
Coupling        high             low              very high
Latency         immediate        seconds          immediate
If invoice down order fails      order succeeds   order succeeds
Team skills     known            learn broker     known
Ops cost        low              medium (broker)  low

Choice: message queue. We accept eventual consistency and a new broker to run.`,
            caption: 'A small decision table. The last line states what we gave up.',
          },
          {
            kind: 'p',
            text: 'Notice the last line of the table: the choice and what we accept. If a proposal does not say what it costs, the author has not finished thinking.',
          },
          {
            kind: 'list',
            items: [
              'Presenting only one option, so the decision is already made and the discussion is theatre.',
              'Choosing by fashion or by what a large company uses, without checking that your problem looks like theirs.',
              'Ignoring people: a perfect design that the team cannot operate or maintain is a bad design.',
              'Treating a trade-off as a one-time event instead of rechecking it when the context changes.',
            ],
          },
          {
            kind: 'p',
            text: 'Context changes the answer. A modular monolith can be the right choice for a team of six with one product, while the same company with thirty teams may need separate services. Neither answer is wrong in its own context.',
          },
          {
            kind: 'tip',
            text: 'In your next design discussion, ask one question out loud: "What do we give up with this option?" Write the answer next to the decision.',
          },
        ],
        quiz: [
          q(
            'What is a trade-off in architecture?',
            'What you gain from a choice and what you pay for it',
            [
              'A compromise that makes everyone equally unhappy',
              'A temporary workaround that will be removed later',
              'A rule that forbids one technology',
            ],
            'Every option buys something and costs something. Naming both sides is what turns an opinion into a design decision.',
          ),
          q(
            'Why should the list of options include "do nothing" or "the simplest thing"?',
            'It gives a baseline, and sometimes the simple option is enough',
            [
              'It makes the list look longer and more professional',
              'It guarantees that the new technology is rejected',
              'It lets the architect skip the decision',
            ],
            'A baseline shows whether the extra complexity of the other options earns its cost. Often the simplest solution is good enough for now.',
          ),
          q(
            'A colleague says "it depends". What makes that answer useful?',
            'They say what it depends on, such as data size, skills or deadline',
            [
              'They repeat it with more confidence',
              'They name the framework used by the biggest company',
              'They promise to decide later without a date',
            ],
            '"It depends" is the start of an analysis. It becomes useful when the factors that change the answer are named, so the team can check them.',
          ),
        ],
      },
      {
        id: 'sa-quality-attributes',
        title: 'Functional requirements and quality attributes',
        minutes: 9,
        summary:
          'What the system does versus how well it must do it, and how to make "fast" and "reliable" measurable.',
        blocks: [
          {
            kind: 'p',
            text: 'Functional requirements say what the system does: "a customer can place an order", "the system sends an invoice". Non-functional requirements say how well it does it: how fast, how available, how secure, how easy to change. They are also called quality attributes.',
          },
          {
            kind: 'p',
            text: 'Architecture is mostly decided by quality attributes, not by features. Two systems with the same features can have completely different designs if one must serve ten users and the other ten million. Features can usually be added later; a wrong foundation is expensive to fix.',
          },
          {
            kind: 'list',
            items: [
              'Performance: latency (time for one request) and throughput (requests per second).',
              'Availability: the share of time the system is usable. Reliability: it gives correct results over time.',
              'Scalability: how well it handles growth by adding resources.',
              'Security and privacy: who can do what, and how data is protected.',
              'Maintainability and evolvability: how easily the code can be understood, tested and changed.',
              'Observability, cost and usability also matter: can we see what is happening, can we afford it, and can people use it.',
            ],
          },
          {
            kind: 'p',
            text: 'The danger is vague wishes: "the system must be fast, secure and highly available". Nobody can design for that or test it. Write each important attribute as a scenario with a number: who or what triggers it, in which condition, what the system does, and how we measure success.',
          },
          {
            kind: 'code',
            code: `quality-attributes:
  - name: Order lookup latency
    scenario: A signed-in customer opens "My orders" during the evening peak
    measure: p95 under 300 ms at 500 requests per second
  - name: Availability of checkout
    scenario: One availability zone fails during business hours
    measure: checkout keeps working; at most 1 minute of errors
  - name: Auditability
    scenario: An auditor asks who changed a price last quarter
    measure: answer within 1 day from immutable audit records`,
            caption:
              'Three measurable quality attribute scenarios (p95 means 95 percent of requests are faster).',
          },
          {
            kind: 'p',
            text: 'Attributes pull against each other. Strong security can reduce usability. Very low latency can cost a lot of money. High availability often requires accepting weaker consistency. The architect must ask the business to rank them: if we can only have three, which three?',
          },
          {
            kind: 'p',
            text: 'A common mistake is to promise everything: "five nines" (99.999 percent availability) allows only about five minutes of downtime a year and costs far more than "three nines". Always connect a number to a cost and ask if the business is willing to pay it.',
          },
          {
            kind: 'tip',
            text: 'Pick one service you own and write one quality attribute scenario with a number, for example the p95 latency of your slowest endpoint. Check whether you can measure it today.',
          },
        ],
        quiz: [
          q(
            'Which of these is a non-functional requirement?',
            'The order list must load in under 300 ms for 95 percent of requests',
            [
              'A customer can add an item to the cart',
              'The system sends a confirmation email after payment',
              'An administrator can disable a user account',
            ],
            'The other three describe what the system does. A response-time target describes how well it does it, so it is a quality attribute.',
          ),
          q(
            'Why is "the system must be fast and highly available" a weak requirement?',
            'It has no measurable scenario, so nobody can design for it or test it',
            [
              'Speed and availability are never important',
              'It should be written in the code, not in a document',
              'Only the security team may write requirements',
            ],
            'A good quality attribute states the trigger, the condition and a measure, such as p95 latency at a given load. Then it can be designed for and tested.',
          ),
          q(
            'Why should the architect ask stakeholders to rank quality attributes?',
            'Attributes conflict, so the design must favour the most important ones',
            [
              'Ranking lets the architect avoid talking to the business',
              'Only one attribute can ever be implemented per project',
              'Ranking replaces the need for measurement',
            ],
            'Security, speed, cost and flexibility pull against each other. Ranking tells the architect which trade-offs the business prefers.',
          ),
        ],
      },
      {
        id: 'sa-requirements',
        title: 'Eliciting requirements and constraints',
        minutes: 9,
        summary:
          'The questions to ask before designing, and how to size a system on the back of an envelope.',
        blocks: [
          {
            kind: 'p',
            text: 'Elicitation means drawing out what is really needed. People rarely give a clean requirement list. They bring solutions ("we need Kafka", "we need an app like X") or symptoms ("the report is slow"). Your job is to find the problem behind the request.',
          },
          {
            kind: 'p',
            text: 'A simple technique is to ask "why?" several times. "We need a cache." Why? "The dashboard is slow." Why? "It runs a report over 40 million rows." Now the real problem is a query, and the best fix may be an index or a pre-computed table, not a new cache.',
          },
          {
            kind: 'p',
            text: 'Keep two lists apart. Requirements describe what the solution must achieve. Constraints are limits you cannot change: a fixed deadline, a budget, a mandatory vendor, the existing mainframe, compliance rules, or the skills of the team. Assumptions are things you believe but have not verified; write them down and check the risky ones early.',
          },
          {
            kind: 'list',
            items: [
              'Who are the users, and how many? What do they do most often?',
              'What happens to the business if this fails for one hour? For one day?',
              'How much data and traffic now, and in two years? What are the peaks, such as a sale day or the start of the month?',
              'What data is sensitive? Which rules apply, such as personal data protection law, payment standards or data residency in Vietnam?',
              'Which existing systems must we integrate with, and who owns them?',
              'What is the deadline, the budget and the skill level of the team?',
            ],
          },
          {
            kind: 'p',
            text: 'Back-of-envelope estimation turns answers into numbers so you can choose between a single database and a distributed design. The goal is the right order of magnitude (10, 100, 1000), not exact values. State the assumptions so others can correct them.',
          },
          {
            kind: 'code',
            code: `Assumptions: 2,000,000 registered users, 10% active per day, 20 requests per active user per day.
Requests per day  = 2,000,000 x 0.10 x 20 = 4,000,000
Average per second = 4,000,000 / 86,400  = about 46 requests/second
Peak (assume 10x)  = about 460 requests/second
Conclusion: one well-sized Spring Boot service and one database can handle this.
Storage: 1 KB per request logged x 4,000,000 = about 4 GB per day.`,
            caption: 'A quick sizing calculation. The conclusion matters more than the digits.',
          },
          {
            kind: 'p',
            text: 'The numbers often surprise people: many internal systems need far less than the "web scale" design that someone proposed. Equally, a burst of 500 writes per second from one big customer can break a design that looked fine on paper. Do the arithmetic before the architecture meeting.',
          },
          {
            kind: 'tip',
            text: 'Before your next design, write three lists on one page: requirements, constraints and assumptions. Send the page to the product owner and ask: "What is wrong here?"',
          },
        ],
        quiz: [
          q(
            'A stakeholder says "we need a cache". What should the architect do first?',
            'Ask why, to find the real problem behind the request',
            [
              'Install a cache in every service',
              'Tell the stakeholder that caches are not allowed',
              'Wait until the system is in production',
            ],
            'A requested solution often hides a different problem, such as a slow query. Asking "why" several times finds the problem so the best fix can be chosen.',
          ),
          q(
            'What is the difference between a constraint and an assumption?',
            'A constraint is a fixed limit; an assumption is a belief you have not verified',
            [
              'A constraint is a risk; an assumption is a requirement',
              'A constraint is technical; an assumption is always financial',
              'They are the same thing with different names',
            ],
            'A deadline or a legal rule is a constraint you must design within. An assumption can be wrong, so you write it down and test the risky ones early.',
          ),
          q(
            'A system has 4,000,000 requests a day. About how many requests per second is that on average?',
            'About 46 requests per second',
            [
              'About 4,600 requests per second',
              'About 460,000 requests per second',
              'About 4 requests per second',
            ],
            'There are 86,400 seconds in a day, and 4,000,000 divided by 86,400 is about 46. Peaks are higher, so you multiply by a peak factor.',
          ),
        ],
      },
      {
        id: 'sa-adr-change',
        title: 'Architecture decision records and the cost of change',
        minutes: 8,
        summary:
          'Write decisions down in a short ADR, and spend your care on the decisions that are hard to undo.',
        blocks: [
          {
            kind: 'p',
            text: 'In six months nobody will remember why the team chose PostgreSQL over MongoDB, or why two services share a queue. New people will either repeat the old debate or undo a good decision by accident. An architecture decision record (ADR) is a short note that keeps the reason.',
          },
          {
            kind: 'p',
            text: 'An ADR is one page. It has a title, a status, the context (the forces and constraints), the decision, and the consequences, both good and bad. Store it as Markdown in the same Git repository as the code, so it goes through review and stays near the code it describes.',
          },
          {
            kind: 'code',
            code: `# ADR 0007: Use PostgreSQL for the order service

Status: Accepted (2026-03-12)

## Context
Orders need transactions across order and payment tables. The team knows SQL.
Expected load is under 100 writes per second for the next two years.

## Decision
Use PostgreSQL (managed service). Use Flyway for schema migrations.

## Consequences
+ Strong consistency and familiar tooling.
+ Cheap to run at this size.
- Scaling writes beyond one primary needs a new design later.
- We must run backups and test restores.`,
            caption: 'A short ADR in Markdown, kept in docs/adr/0007-use-postgresql.md.',
          },
          {
            kind: 'p',
            text: 'Two rules make ADRs work. First, write them when you decide, not months later. Second, never edit an old ADR to change history: if the decision changes, write a new ADR and mark the old one "Superseded by ADR 0019". The trail of decisions is the memory of the system.',
          },
          {
            kind: 'p',
            text: 'Not every decision deserves an ADR. Write one when the choice is expensive to reverse, affects several teams, or will make a future person ask "why on earth did they do this?". Choosing a variable name does not need one.',
          },
          {
            kind: 'p',
            text: 'This leads to the cost of change. Changing a decision becomes more expensive the longer it lives, because more code, data and other systems depend on it. Jeff Bezos described the two kinds as two-way doors and one-way doors: you can walk back through the first, not the second.',
          },
          {
            kind: 'list',
            items: [
              'Hard to reverse: a public API contract, the primary key and ID format, the message format between teams, the main database engine, deep use of one cloud provider service.',
              'Easy to reverse: a library behind an interface, an internal class structure, a feature flag, a cache layer, a log format.',
            ],
          },
          {
            kind: 'p',
            text: 'Spend your thinking budget on the one-way doors, and decide the two-way doors quickly. For a hard decision, use the last responsible moment: wait as long as you reasonably can to learn more, but not so long that the delay itself blocks the team. Common mistakes are to over-analyse small decisions and to rush the irreversible ones.',
          },
          {
            kind: 'tip',
            text: 'Create docs/adr in one of your repositories and write ADR 0001 about a decision the team already made but never wrote down. Keep it under one page.',
          },
        ],
        quiz: [
          q(
            'What should you do when an accepted ADR no longer holds?',
            'Write a new ADR and mark the old one as superseded',
            [
              'Edit the old ADR so it shows the new decision',
              'Delete the old ADR from the repository',
              'Keep the old ADR and ignore the change',
            ],
            'Old ADRs are history. Superseding keeps the reasons for both decisions, so people can see how and why the thinking changed.',
          ),
          q(
            'Which decision is usually the hardest to reverse?',
            'The format of a public API or of messages other teams consume',
            [
              'The name of a private helper method',
              'The log message wording',
              'A library that is hidden behind your own interface',
            ],
            'Other systems depend on a published contract, so changing it forces every consumer to change too. The other items stay inside your own code.',
          ),
          q(
            'Which section of an ADR is most often forgotten, and why does it matter?',
            'Consequences, because every decision has costs that people must accept',
            [
              'The title, because titles are searched by auditors',
              'The author name, because blame must be assigned',
              'The date, because ADRs expire after one year',
            ],
            'Listing the downsides shows that the trade-off was understood. It also warns the future reader about what to watch when conditions change.',
          ),
        ],
      },
    ],
  },
  {
    id: 'sa-design',
    title: 'System design building blocks',
    summary:
      'Scaling, caching, databases, messaging and APIs: the parts almost every architecture is made of.',
    level: 'intermediate',
    lessons: [
      {
        id: 'sa-scaling',
        title: 'Scaling and stateless services',
        minutes: 8,
        summary:
          'Vertical versus horizontal scaling, and why stateless services make growth simple.',
        blocks: [
          {
            kind: 'p',
            text: 'Scaling means handling more load. There are two ways. Vertical scaling (scale up) gives one machine more CPU, memory or disk. Horizontal scaling (scale out) runs more machines and shares the work between them.',
          },
          {
            kind: 'list',
            items: [
              'Vertical: simple, no code change, but there is a ceiling, the price rises fast, and one machine is still a single point of failure.',
              'Horizontal: almost no ceiling and it adds redundancy, but the application must be designed for it and operations become more complex.',
            ],
          },
          {
            kind: 'p',
            text: 'Horizontal scaling works best when instances are stateless: an instance keeps nothing between requests that another instance would need. Then a load balancer can send any request to any instance, you can add or remove instances at any time, and a crashed instance loses nothing important.',
          },
          {
            kind: 'p',
            text: 'State does not disappear; it moves. Put it in a shared place: the database, a distributed cache such as Redis, or a token the client carries, such as a JWT. In Spring Boot, Spring Session can store the HTTP session in Redis so any instance can read it.',
          },
          {
            kind: 'code',
            code: `spring:
  session:
    timeout: 30m
    redis:
      namespace: shop:session
  data:
    redis:
      host: redis.internal
      port: 6379
server:
  shutdown: graceful   # finish in-flight requests when an instance is stopped`,
            caption:
              'Spring Boot: sessions in Redis and graceful shutdown, so instances can come and go.',
          },
          {
            kind: 'p',
            text: 'Hidden state is the usual trap. Look for files saved on the local disk, caches kept in memory that must match across instances, WebSocket connections, and scheduled jobs that run on every instance and so run five times. Sticky sessions (always send a user to the same instance) hide the problem, but they unbalance load and lose the session when that instance dies.',
          },
          {
            kind: 'p',
            text: 'Also remember where the bottleneck is. Application servers scale out easily; the relational database usually does not. If you add ten application instances and all of them hit one database, you have moved the problem, not solved it. Measure before you scale, and fix the slowest part first.',
          },
          {
            kind: 'tip',
            text: 'Run two instances of one of your services locally behind a simple proxy. Find out what breaks: sessions, local files or scheduled jobs. That list is your stateless to-do list.',
          },
        ],
        quiz: [
          q(
            'What does it mean that a service is stateless?',
            'An instance keeps nothing between requests that another instance would need',
            [
              'The service never reads or writes any data',
              'The service has no database',
              'The service runs on a single powerful machine',
            ],
            'State lives in shared storage or in a token, so any instance can serve any request. That is what makes adding and removing instances safe.',
          ),
          q(
            'Which is a typical hidden-state problem when you run several instances of a Spring Boot app?',
            'A scheduled job that now runs on every instance',
            [
              'Each instance uses a different Java version automatically',
              'The load balancer rewrites all SQL queries',
              'The garbage collector stops working',
            ],
            'A @Scheduled method runs in each instance. With five instances it runs five times unless you use a distributed lock or run it in one place only.',
          ),
          q(
            'You doubled the number of application instances but latency did not improve. What is the most likely reason?',
            'The shared database is the bottleneck',
            [
              'Horizontal scaling never improves latency',
              'Stateless services cannot use a database',
              'The load balancer should be removed',
            ],
            'Scaling the stateless tier only helps if that tier is the limit. When all instances wait for one database, you must fix or scale the database path.',
          ),
        ],
      },
      {
        id: 'sa-caching',
        title: 'Caching strategies and invalidation',
        minutes: 8,
        summary: 'Where to cache, which pattern to use, and why invalidation is the hard part.',
        blocks: [
          {
            kind: 'p',
            text: 'A cache keeps a copy of data close to where it is used, so the next read is fast and the original source does less work. Caching is the cheapest way to improve read performance, and one of the easiest ways to create bugs.',
          },
          {
            kind: 'p',
            text: 'Caches exist at many layers: the browser, a CDN (content delivery network) near the user, an API gateway, the application (in memory or in a shared cache such as Redis), and the database itself. Cache as close to the user as the data allows. A CDN can serve images and public pages without touching your servers at all.',
          },
          {
            kind: 'list',
            items: [
              'Cache-aside: the application checks the cache, on a miss reads the database and fills the cache. This is the most common pattern.',
              'Read-through: the cache itself loads missing data from the source.',
              'Write-through: every write goes to the cache and the database together, so reads are never stale, but writes are slower.',
              'Write-behind: write to the cache first and save to the database later. It is fast but you can lose data if the cache fails.',
            ],
          },
          {
            kind: 'code',
            code: `@Service
public class ProductService {
    @Cacheable(cacheNames = "products", key = "#id", sync = true)
    public Product find(long id) {
        return repository.findById(id).orElseThrow();
    }

    @CacheEvict(cacheNames = "products", key = "#product.id")
    public Product update(Product product) {
        return repository.save(product);
    }
}
// Needs @EnableCaching and a cache manager with a time to live (TTL), for example Redis.`,
            caption:
              'Cache-aside with Spring: read through @Cacheable, remove the entry on update.',
          },
          {
            kind: 'p',
            text: 'The famous joke says there are two hard problems in computer science: cache invalidation and naming things. Invalidation is hard because the cache must learn that the source changed. The practical tools are a time to live (TTL: the entry expires after a fixed time), explicit eviction on writes, and versioned keys. Choose by asking how stale the business can tolerate: a product description can be 10 minutes old, an account balance cannot.',
          },
          {
            kind: 'p',
            text: 'Watch for the cache stampede (thundering herd): a popular entry expires and hundreds of requests all hit the database at once. Remedies are letting only one request reload the value (sync = true above), adding random jitter to TTLs, or refreshing popular entries before they expire.',
          },
          {
            kind: 'list',
            items: [
              'Caching data that differs per user under one shared key, so one user sees another user’s data.',
              'No size limit or TTL, so the cache grows until the application runs out of memory.',
              'Adding a cache before measuring, so you add complexity without knowing the hit ratio.',
            ],
          },
          {
            kind: 'tip',
            text: 'Find one cache in your system and look up its hit ratio, TTL and maximum size. If you cannot find these numbers, add them to your dashboard.',
          },
        ],
        quiz: [
          q(
            'In the cache-aside pattern, what happens on a cache miss?',
            'The application reads the database and then stores the result in the cache',
            [
              'The request fails with an error',
              'The database updates the cache by itself',
              'The application waits until someone fills the cache',
            ],
            'In cache-aside the application owns the logic: check the cache, on a miss load from the source and put the value in the cache for later reads.',
          ),
          q(
            'What is a cache stampede?',
            'A popular entry expires and many requests hit the database at once',
            [
              'The cache is filled with too many different keys',
              'Two caches contain different values for one key',
              'The cache server restarts after an update',
            ],
            'When a hot key expires, all waiting requests find a miss together. Locking the reload, jittered TTLs or early refresh reduce the spike.',
          ),
          q(
            'Which data is the safest to cache with a long time to live?',
            'A product description that changes rarely',
            [
              'An account balance during a transfer',
              'The remaining stock of a flash-sale item',
              'A user’s one-time password',
            ],
            'Rarely changing data tolerates staleness. Balances, stock during a sale and one-time codes must be fresh, so long caching would cause wrong results.',
          ),
        ],
      },
      {
        id: 'sa-databases',
        title: 'Choosing and scaling databases',
        minutes: 10,
        summary: 'SQL versus NoSQL, indexing, replication, sharding and what CAP really says.',
        blocks: [
          {
            kind: 'p',
            text: 'Start with a relational database (SQL) such as PostgreSQL or MySQL unless you have a reason not to. It gives transactions, constraints, joins and a flexible query language, and it handles far more load than most teams expect. Move to something else for a specific, measured need.',
          },
          {
            kind: 'list',
            items: [
              'Key-value stores (for example Redis): very fast lookup by key; good for sessions and caches.',
              'Document stores (for example MongoDB): flexible JSON-like documents; good when data is read and written as a whole object.',
              'Wide-column stores (for example Cassandra): huge write volume spread over many nodes, with queries designed in advance.',
              'Search engines (for example Elasticsearch or OpenSearch): full-text search and filters. Graph databases: relationships such as "friends of friends".',
            ],
          },
          {
            kind: 'p',
            text: 'Choose by access pattern, not by fashion: what are the main queries, how big is the data, how strict must consistency be, and how often does the shape change? It is normal, and healthy, to use several stores in one system, each for what it does best, as long as one of them is the source of truth.',
          },
          {
            kind: 'p',
            text: 'An index is a sorted structure (usually a B-tree) that lets the database find rows without reading the whole table. Indexes make reads fast and writes slower, and they use disk space, so add them for real queries. In a composite index the column order matters: it helps queries that filter on the leading column.',
          },
          {
            kind: 'code',
            code: `CREATE INDEX idx_orders_customer_created ON orders (customer_id, created_at DESC);

EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 20;
-- Look for "Index Scan", not "Seq Scan", and compare the real time.`,
            caption: 'An index for "latest orders of a customer", and how to check the query plan.',
          },
          {
            kind: 'p',
            text: 'Replication copies data from a primary to one or more replicas. Replicas add read capacity and a backup that can take over, but they lag a little behind. A user who saves a change and reloads may read an old value from a replica (the read-your-writes problem), so some reads must still go to the primary.',
          },
          {
            kind: 'p',
            text: 'Sharding splits the data across several databases by a key, such as customer ID, so writes and storage scale out. It is powerful and costly: queries across shards are hard, a bad key creates a hot shard, and changing the key later is painful. Use it late, after indexes, caching, replicas and bigger machines are exhausted.',
          },
          {
            kind: 'p',
            text: 'The CAP theorem says that when a network partition happens (nodes cannot talk to each other), a distributed data store must choose between consistency (all readers see the latest write) and availability (every request gets an answer). Without a partition you can have both, but you still trade latency for consistency. Eventual consistency means replicas agree after a short time, which is fine for a like counter and not for a bank balance.',
          },
          {
            kind: 'tip',
            text: 'Take the slowest query in your service and run EXPLAIN on it. Write down whether it uses an index, and what one index would cost on writes.',
          },
        ],
        quiz: [
          q(
            'What is a sensible default when you start designing a business system with transactions?',
            'A relational database, changed only for a measured need',
            [
              'A graph database, because it is the most flexible',
              'A different NoSQL store for every table',
              'A file on the application server',
            ],
            'Relational databases give transactions, constraints and flexible queries, and scale further than many teams need. Specialised stores are added for specific needs.',
          ),
          q(
            'What is the main cost of sharding?',
            'Cross-shard queries become hard, and a bad shard key is painful to change',
            [
              'It removes the possibility of using indexes',
              'It forces all data into one machine',
              'It makes reads always slower than writes',
            ],
            'Sharding spreads data by a key. Queries that need data from several shards are complex, and the choice of key is difficult to undo later.',
          ),
          q(
            'What does the CAP theorem say about a network partition?',
            'A distributed store must then choose between consistency and availability',
            [
              'The store must always choose consistency',
              'The store can keep both with enough replicas',
              'Partitions never happen inside a single data centre',
            ],
            'When nodes cannot communicate, either some requests are refused (consistency) or nodes may answer with different data (availability). Replicas do not remove this choice.',
          ),
        ],
      },
      {
        id: 'sa-messaging',
        title: 'Messaging and event-driven design',
        minutes: 10,
        summary:
          'Queues, pub/sub, idempotency, the outbox pattern and sagas for work that spans services.',
        blocks: [
          {
            kind: 'p',
            text: 'Instead of one service calling another and waiting, a service can put a message on a broker (a system that stores and delivers messages) and carry on. The receiver handles it when it can. This decouples the two in time: the sender does not need the receiver to be online right now.',
          },
          {
            kind: 'list',
            items: [
              'Queue (point to point): each message is handled by one consumer; competing consumers share the load. Good for tasks such as sending an email.',
              'Publish and subscribe (pub/sub): an event is delivered to every interested subscriber. Good for announcing that "OrderPlaced" happened.',
              'Log or stream (for example Kafka): events are kept in order for a period, and consumers can replay them. Good for high volume and analytics.',
            ],
          },
          {
            kind: 'p',
            text: 'Most brokers promise at-least-once delivery: a message arrives at least once, and maybe twice after a retry or a crash. So consumers must be idempotent: handling the same message twice has the same effect as handling it once. A common way is to store the message ID in a table with a unique constraint, and skip it if it is already there.',
          },
          {
            kind: 'p',
            text: 'Another trap is the dual write. If a service saves an order in the database and then publishes an event, a crash between the two leaves the database updated and the event lost. The outbox pattern fixes it: save the event in an outbox table in the same database transaction, and let a separate process publish unsent rows.',
          },
          {
            kind: 'code',
            code: `@Transactional
public void placeOrder(Order order) {
    orderRepository.save(order);
    outboxRepository.save(new OutboxEvent("OrderPlaced", order.getId(), toJson(order)));
    // one transaction: both rows are saved, or neither
}
// A poller, or a change data capture tool such as Debezium,
// publishes unsent outbox rows and marks them as sent.`,
            caption: 'Outbox pattern: the business row and the event row commit together.',
          },
          {
            kind: 'p',
            text: 'When a business process spans several services, you cannot use one database transaction. A saga is a sequence of local transactions where each step publishes an event for the next, and a failed step triggers compensating actions that undo the earlier ones, for example "refund payment" if "reserve stock" fails. In choreography the services react to each other’s events. In orchestration one coordinator tells each service what to do, which is easier to follow for long flows.',
          },
          {
            kind: 'list',
            items: [
              'Always add a dead-letter queue for messages that fail repeatedly, and alert on it.',
              'Do not assume global ordering; order is usually guaranteed only inside one partition or queue.',
              'Keep messages small, versioned and self-describing. Do not turn a message into a hidden database.',
            ],
          },
          {
            kind: 'tip',
            text: 'Pick one consumer in your system and ask: "What happens if this message arrives twice?" If the answer is "a duplicate charge" or "two emails", write the idempotency check.',
          },
        ],
        quiz: [
          q(
            'Why must message consumers usually be idempotent?',
            'Delivery is often at-least-once, so a message may arrive twice',
            [
              'Brokers always delete messages before delivery',
              'Idempotent code runs faster than other code',
              'Consumers are not allowed to change data',
            ],
            'Retries and crashes cause duplicates. If handling twice has the same effect as once, duplicates do no harm.',
          ),
          q(
            'What problem does the outbox pattern solve?',
            'Losing an event when the database is updated but the publish fails',
            [
              'Messages arriving in the wrong language',
              'Brokers running out of disk space',
              'Slow SQL queries on large tables',
            ],
            'Saving the event in the same transaction as the data makes them atomic. A separate publisher then sends it, so a crash cannot lose the event.',
          ),
          q(
            'In a saga, what happens when a later step fails?',
            'Compensating actions undo the earlier steps, for example by refunding a payment',
            [
              'The database rolls back all services automatically',
              'The earlier steps are left as they are and ignored',
              'The saga restarts from the first step forever',
            ],
            'There is no shared transaction across services, so each step has a compensating action that reverses its business effect when something later fails.',
          ),
        ],
      },
      {
        id: 'sa-apis',
        title: 'API design and integration styles',
        minutes: 9,
        summary:
          'REST, gRPC, GraphQL and webhooks: when to use each, and how to change an API without breaking people.',
        blocks: [
          {
            kind: 'p',
            text: 'An API is a contract between teams. It is often the hardest part of the system to change, because the other side may be a mobile app that people never update, or a partner you cannot call. Design APIs for the consumer, and treat them as a product.',
          },
          {
            kind: 'list',
            items: [
              'REST over HTTP and JSON: resources and standard verbs. Simple, easy to debug, cacheable and understood by everyone. The default for public and most internal APIs.',
              'gRPC: a binary protocol on HTTP/2 with a strict contract in a .proto file and generated clients. Fast and supports streaming; good between internal services, less friendly for browsers.',
              'GraphQL: the client asks for exactly the fields it needs in one request. Good for varied front ends, but it needs query cost limits, makes HTTP caching harder and can cause N+1 queries on the server.',
              'Webhooks: the provider calls your URL when something happens, so you do not poll. Verify the signature, answer quickly, and expect retries.',
            ],
          },
          {
            kind: 'p',
            text: 'Good REST design is mostly discipline. Use nouns for resources (/orders/42), the right verbs (GET reads, POST creates, PUT replaces, PATCH changes part, DELETE removes), and correct status codes (201 Created, 400 for bad input, 404, 409 for a conflict, 429 for too many requests). Support pagination from day one, and return one consistent error format.',
          },
          {
            kind: 'p',
            text: 'Networks fail, so clients retry. A retried POST could create two payments. The usual defence is an idempotency key: the client sends a unique key, and the server stores the result for that key and returns it again if the key is repeated.',
          },
          {
            kind: 'code',
            code: `POST /v1/payments HTTP/1.1
Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7
Content-Type: application/json

{ "orderId": "o-123", "amount": 250000, "currency": "VND" }`,
            caption: 'A retried request with the same Idempotency-Key must not charge twice.',
          },
          {
            kind: 'p',
            text: 'Versioning protects consumers. The best strategy is to avoid breaking changes: add new optional fields, never remove or rename existing ones, and make clients tolerant readers that ignore unknown fields. When a break is unavoidable, publish a new version (/v2 or a header), run both versions side by side, announce a deprecation date and watch the traffic of the old version until it reaches zero.',
          },
          {
            kind: 'p',
            text: 'Pick the style by the need. Public API for many unknown clients: REST. Fast internal calls with strong typing: gRPC. Many different screens with different data needs: GraphQL, often as a backend for frontend. Telling others about events: webhooks or events on a broker. Contract tests, for example with Spring Cloud Contract or Pact, catch breaking changes before release.',
          },
          {
            kind: 'tip',
            text: 'Open the OpenAPI file of one of your services and look for risky endpoints: a POST that is not idempotent, a list without pagination, or an inconsistent error shape. Fix one.',
          },
        ],
        quiz: [
          q(
            'Which change to a published REST API is normally safe for existing clients?',
            'Adding a new optional field to a response',
            [
              'Renaming an existing field',
              'Removing a field that nobody seems to use',
              'Changing a number field into a string',
            ],
            'Tolerant clients ignore unknown fields, so additions are safe. Renames, removals and type changes break clients that rely on the old shape.',
          ),
          q(
            'What is the purpose of an idempotency key on a POST request?',
            'A retried request does not repeat the action, such as charging twice',
            [
              'It encrypts the request body',
              'It lets the client choose the HTTP status code',
              'It makes the server respond faster',
            ],
            'The server remembers the result for each key. When a client retries after a timeout, it receives the stored result instead of creating a second payment.',
          ),
          q(
            'Which style fits fast internal service-to-service calls with a strict typed contract?',
            'gRPC with a .proto contract',
            [
              'Webhooks sent to a public URL',
              'GraphQL exposed to browsers',
              'CSV files copied by hand',
            ],
            'gRPC uses a binary format on HTTP/2 and generates typed clients from the .proto contract, which suits internal calls.',
          ),
        ],
      },
    ],
  },
  {
    id: 'sa-platform',
    title: 'Cloud, resilience and security',
    summary:
      'Keep systems running and safe: resilience, observability, cloud choices, security and migration.',
    level: 'advanced',
    lessons: [
      {
        id: 'sa-resilience',
        title: 'Resilience patterns',
        minutes: 9,
        summary: 'Timeouts, retries, circuit breakers, bulkheads and graceful degradation.',
        blocks: [
          {
            kind: 'p',
            text: 'In a distributed system something is always failing: a slow database, a network glitch, a dependency that is being deployed. Resilience means the system keeps giving useful service when parts fail, and recovers by itself. You cannot prevent failure, so you design for it.',
          },
          {
            kind: 'p',
            text: 'The most important pattern is the simplest: a timeout on every remote call. Without one, a slow dependency makes your threads wait forever, the thread pool fills, and your service looks dead too. This is how one slow service causes a cascading failure across many. Set connect and read timeouts explicitly, because defaults are often infinite or very long.',
          },
          {
            kind: 'list',
            items: [
              'Retry: try again for transient errors, with exponential backoff (growing waits) and jitter (random variation). Retry only safe, idempotent operations, and limit the attempts.',
              'Circuit breaker: after too many failures, stop calling the dependency for a while and fail fast. States are closed (normal), open (rejecting calls) and half-open (testing if it recovered).',
              'Bulkhead: separate resources, such as thread pools or connection pools, per dependency, so one failing dependency cannot use up everything.',
              'Rate limiting and load shedding: refuse some work early to protect the rest.',
            ],
          },
          {
            kind: 'p',
            text: 'Retries can make things worse. If a struggling service gets three times the traffic because every client retries three times, it dies. That is a retry storm. Backoff with jitter, a retry budget, and a circuit breaker together prevent it. Never retry at several layers at once, because 3 attempts in each of 3 layers become 27 calls.',
          },
          {
            kind: 'code',
            code: `@CircuitBreaker(name = "inventory", fallbackMethod = "stockUnknown")
@Retry(name = "inventory")
public Stock check(String sku) {
    return inventoryClient.stock(sku);
}

private Stock stockUnknown(String sku, Throwable cause) {
    return Stock.unknown(sku);   // degrade: show "check availability later"
}

// application.yml
// resilience4j.circuitbreaker.instances.inventory:
//   slidingWindowSize: 20
//   failureRateThreshold: 50
//   waitDurationInOpenState: 30s
// resilience4j.retry.instances.inventory:
//   maxAttempts: 3
//   waitDuration: 200ms
//   enableExponentialBackoff: true`,
            caption: 'Resilience4j with Spring Boot: retry, circuit breaker and a fallback.',
          },
          {
            kind: 'p',
            text: 'Graceful degradation means a feature fails in a small, kind way instead of failing the whole page. If the recommendation service is down, the product page still opens without recommendations. Decide in advance, with the business, which features are essential and which are nice to have, and what the fallback shows.',
          },
          {
            kind: 'p',
            text: 'Resilience must be tested, not assumed. Practise failure with game days, kill an instance in a test environment, and add latency to a dependency. Many teams discover during a real incident that their fallback was never exercised and does not work.',
          },
          {
            kind: 'tip',
            text: 'List every remote call in one request path of your service and write its timeout next to it. Any call with no timeout, or an infinite one, is your first fix.',
          },
        ],
        quiz: [
          q(
            'Why is a timeout on every remote call so important?',
            'Without it, slow calls hold threads and one slow dependency can bring down the service',
            [
              'It makes remote calls return more accurate data',
              'It encrypts the connection to the dependency',
              'It reduces the size of the response',
            ],
            'Threads waiting forever exhaust the pool, so the service stops responding even if it is healthy. A timeout limits the damage and allows a fallback.',
          ),
          q(
            'What does an open circuit breaker do?',
            'It rejects calls quickly for a while instead of calling the failing dependency',
            [
              'It retries every call ten times',
              'It restarts the failing dependency',
              'It sends all traffic to the database',
            ],
            'Failing fast protects your resources and gives the dependency room to recover. After a wait, a half-open state tests whether it is healthy again.',
          ),
          q(
            'Three layers each make up to three attempts when a call fails. What can happen when the last service is down?',
            'A retry storm: up to 27 calls reach the failing service for one user request',
            [
              'Only 3 calls are made because retries are shared',
              'The request succeeds on the second layer automatically',
              'The failing service gets less traffic than before',
            ],
            'Attempts multiply across layers (3 x 3 x 3). Retry at one layer, with backoff, jitter and a limit, and use a circuit breaker.',
          ),
        ],
      },
      {
        id: 'sa-observability',
        title: 'Observability, SLIs, SLOs and error budgets',
        minutes: 9,
        summary:
          'Logs, metrics and traces, and how to turn reliability into a number the business can agree to.',
        blocks: [
          {
            kind: 'p',
            text: 'Monitoring tells you that something is wrong. Observability lets you ask new questions about why, using the data the system emits, without deploying new code first. You need it before an incident, because during one it is too late to add it.',
          },
          {
            kind: 'list',
            items: [
              'Logs: records of events. Use structured logs (JSON) with a correlation ID so you can follow one request across services. Never log secrets or personal data.',
              'Metrics: numbers over time, cheap to store and good for dashboards and alerts. Start with rate, errors and duration for every service (the RED method), and utilisation, saturation and errors for resources (the USE method).',
              'Traces: the path of one request through many services, as spans with timing. They show which hop is slow. OpenTelemetry is the common standard for producing them.',
            ],
          },
          {
            kind: 'p',
            text: 'In Spring Boot this is mostly configuration. Actuator exposes health and metrics, Micrometer records metrics, and Micrometer Tracing with an OpenTelemetry bridge produces traces. Trace IDs can be added to every log line, so you jump from a slow trace to the exact logs.',
          },
          {
            kind: 'code',
            code: `management:
  endpoints:
    web:
      exposure:
        include: health,info,prometheus
  tracing:
    sampling:
      probability: 0.1   # keep 10% of traces; raise it while debugging
logging:
  pattern:
    correlation: "[\${spring.application.name:},%X{traceId:-},%X{spanId:-}] "`,
            caption:
              'Spring Boot: expose metrics, sample traces and put the trace ID into every log line.',
          },
          {
            kind: 'p',
            text: 'Now the reliability numbers. An SLI (service level indicator) is a measurement of user experience, such as "the share of requests that succeed in under 300 ms". An SLO (service level objective) is the target for it, such as "99.9 percent over 30 days". An SLA (service level agreement) is a contract with penalties, and should be looser than the internal SLO.',
          },
          {
            kind: 'p',
            text: 'The error budget is what is left: with a 99.9 percent SLO, 0.1 percent of requests may fail, about 43 minutes of full outage in 30 days. While budget remains, the team can ship features and take risks. When it is spent, the team slows down and invests in reliability. This turns the argument between speed and stability into a shared, numeric rule.',
          },
          {
            kind: 'list',
            items: [
              'Alert on symptoms users feel (errors, slow responses, burning error budget), not on every CPU spike.',
              'Averages hide pain. Look at percentiles such as p95 and p99.',
              'An alert nobody acts on is noise. Every alert needs an owner and a runbook.',
            ],
          },
          {
            kind: 'tip',
            text: 'Choose one important user journey, such as checkout. Write one SLI and one SLO for it, then check whether your current dashboard can show it. If not, that is your next task.',
          },
        ],
        quiz: [
          q(
            'What does a correlation or trace ID in every log line allow you to do?',
            'Follow one request across several services',
            [
              'Reduce the size of the log files',
              'Remove the need for metrics',
              'Hide personal data automatically',
            ],
            'With the same ID in each service’s logs and traces, you can reconstruct the full path of one request and find where it failed or slowed down.',
          ),
          q(
            'An SLO is 99.9 percent over 30 days. What is the error budget?',
            'The 0.1 percent of requests (about 43 minutes) that may fail',
            [
              'The money the team may spend on servers',
              'The 99.9 percent of requests that must succeed',
              'The number of alerts allowed per week',
            ],
            'The budget is the allowed unreliability, 100 percent minus the SLO. It lets the team balance feature work against reliability work with a number.',
          ),
          q(
            'Why do architects look at p95 or p99 latency instead of only the average?',
            'Averages hide the slow requests that real users experience',
            [
              'Percentiles are cheaper to compute',
              'The average is always wrong by definition',
              'Percentiles only apply to databases',
            ],
            'A few very slow requests barely move the average but spoil the experience of many users. High percentiles show the tail.',
          ),
        ],
      },
      {
        id: 'sa-cloud',
        title: 'Cloud fundamentals and cost awareness',
        minutes: 11,
        summary:
          'Regions and zones, managed services, infrastructure as code, containers, serverless and FinOps.',
        blocks: [
          {
            kind: 'p',
            text: 'A cloud provider runs data centres around the world and rents you capacity by the hour. A region is a geographic area such as Singapore. Inside it are several availability zones (AZs): separate data centres with their own power and network. Running across two or more AZs protects you from the loss of one data centre, and it is the usual baseline for production.',
          },
          {
            kind: 'p',
            text: 'Multi-region is a bigger step: it helps with a whole-region outage, low latency for far users, or data residency rules, but it adds large cost and complexity (data replication, failover, testing). Ask for the targets first: RTO (recovery time objective: how long can we be down) and RPO (recovery point objective: how much data can we lose). Many systems are fine with multi-AZ plus tested backups.',
          },
          {
            kind: 'p',
            text: 'Managed or self-run? A managed service, such as a hosted PostgreSQL or message broker, costs more per unit but removes patching, backups and failover work. Running it yourself on virtual machines gives control but costs engineer time and on-call pain. Unless the database or broker is your core business, prefer managed, and keep the price of people in the calculation.',
          },
          {
            kind: 'p',
            text: 'Infrastructure as code (IaC) describes servers, networks and permissions in files, using tools such as Terraform or OpenTofu, Pulumi or the provider’s own templates. The files are reviewed, versioned and repeatable, so a test environment can be rebuilt in minutes and nobody has to click through a console from memory.',
          },
          {
            kind: 'code',
            code: `containers:
  - name: orders
    image: registry.example.com/orders:1.8.2     # a fixed version, never "latest"
    resources:
      requests: { cpu: 250m, memory: 512Mi }     # what the scheduler reserves
      limits:   { memory: 512Mi }
    readinessProbe:                              # receive traffic only when ready
      httpGet: { path: /actuator/health/readiness, port: 8080 }
    livenessProbe:                               # restart the container if stuck
      httpGet: { path: /actuator/health/liveness, port: 8080 }`,
            caption:
              'A Kubernetes container spec: fixed image, resource requests and health probes.',
          },
          {
            kind: 'p',
            text: 'Containers package an application with its dependencies so it runs the same everywhere. Kubernetes runs many containers: a Deployment keeps the wanted number of Pods (groups of containers) alive, a Service gives them a stable address, and probes tell it when a Pod is ready or stuck. It is powerful, but it is a platform that needs skilled people. A small team with one or two services is often better served by a simpler managed container service.',
          },
          {
            kind: 'p',
            text: 'Serverless, such as functions run on demand, charges per use and scales to zero, which suits spiky or event-driven work. The trade-offs are cold starts (the first call is slow; Java is heavier than most, so teams use faster-start options such as native images or snapshots), time and memory limits, harder local debugging and stronger lock-in to one provider. At steady high load, always-on servers can be cheaper.',
          },
          {
            kind: 'p',
            text: 'FinOps is the habit of making cost visible and owned by the teams who spend it. Tag every resource with a team and a product, set budgets and alerts, remove idle resources, right-size over-provisioned ones, and watch hidden items such as data transfer between zones and regions, logs, and idle load balancers. Treat cost as a quality attribute with a number, reviewed every month.',
          },
          {
            kind: 'tip',
            text: 'Open your cloud cost report and sort by service. Find the top three lines and ask who owns each and whether anything is idle. Share what you find with your team.',
          },
        ],
        quiz: [
          q(
            'What does running a service across two availability zones protect you from?',
            'The failure of one data centre',
            [
              'A bug in your own code',
              'Every possible region-wide outage',
              'Wrong requirements from the business',
            ],
            'AZs are separate data centres in one region. Multi-AZ survives the loss of one, but a whole-region outage needs a multi-region design.',
          ),
          q(
            'What does RPO describe?',
            'How much data the business can afford to lose after a failure',
            [
              'How long the system may be down',
              'How many servers the system needs',
              'How fast the network is between zones',
            ],
            'RPO (recovery point objective) is about data loss, such as 5 minutes of transactions. RTO is about downtime. Both drive backup and replication choices.',
          ),
          q(
            'Why is serverless not always the cheapest choice?',
            'At steady high load, always-on servers can cost less than per-request pricing',
            [
              'Serverless always needs more developers than servers',
              'Serverless cannot scale automatically',
              'Serverless is free only for Java applications',
            ],
            'Per-use pricing is excellent for spiky or low traffic. At constant heavy load the per-request cost can exceed the cost of reserved servers.',
          ),
        ],
      },
      {
        id: 'sa-security',
        title: 'Security architecture',
        minutes: 11,
        summary:
          'Authentication, authorization, OAuth2 and OIDC, secrets, zero trust and threat modelling.',
        blocks: [
          {
            kind: 'p',
            text: 'Security is a quality attribute you design in from the start, because it is very costly to add later. Two words are often mixed up. Authentication (authn) proves who you are. Authorization (authz) decides what you may do. A user can be fully authenticated and still not allowed to read someone else’s order.',
          },
          {
            kind: 'p',
            text: 'OAuth 2.0 is a framework for delegated access: an application gets a limited access token to call an API for a user, without knowing the password. OpenID Connect (OIDC) adds an identity layer on top, so the application also learns who the user is, through an ID token. Do not build your own login: use an identity provider such as Keycloak, Microsoft Entra ID, Okta or the cloud provider’s service.',
          },
          {
            kind: 'list',
            items: [
              'Browser and mobile apps: authorization code flow with PKCE. Avoid the old implicit flow.',
              'Service to service, no user: client credentials flow.',
              'APIs must validate every token: signature, issuer, audience and expiry, and then check scopes or roles for the action.',
            ],
          },
          {
            kind: 'code',
            code: `@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    return http
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/actuator/health/**").permitAll()
            .requestMatchers(HttpMethod.GET, "/orders/**").hasAuthority("SCOPE_orders.read")
            .anyRequest().authenticated())
        .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
        .build();
}
// application.yml: spring.security.oauth2.resourceserver.jwt.issuer-uri
// Object-level check still needed: does THIS user own order 42?`,
            caption: 'Spring Security resource server: validate the JWT and require a scope.',
          },
          {
            kind: 'p',
            text: 'Secrets (passwords, API keys, private keys) must never be in Git, in container images or in logs. Keep them in a secret manager such as HashiCorp Vault or the cloud provider’s service, give each service its own identity, prefer short-lived credentials, rotate them, and grant the minimum permission that works (least privilege).',
          },
          {
            kind: 'p',
            text: 'Zero trust means "never trust, always verify". The old model trusted anything inside the company network, so one stolen laptop or one compromised service could reach everything. In zero trust every request is authenticated and authorized, whatever its network location, using strong identity, encrypted traffic (TLS, and mutual TLS between services) and small network segments.',
          },
          {
            kind: 'p',
            text: 'Threat modelling finds problems while they are cheap to fix. Draw the data flows, then ask four questions: what are we building, what can go wrong, what will we do about it, and did we do a good job. STRIDE is a checklist for the second question: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege.',
          },
          {
            kind: 'list',
            items: [
              'Checking only that the user is logged in, but not that they own the object (broken object-level authorization, a top API risk).',
              'Putting authorization only in the front end, so anyone can call the API directly.',
              'Treating security as a final review instead of a design input.',
            ],
          },
          {
            kind: 'tip',
            text: 'Take one data flow, such as login or payment, and spend 30 minutes with a colleague going through STRIDE on it. Write down three risks and one fix each.',
          },
        ],
        quiz: [
          q(
            'What is the difference between authentication and authorization?',
            'Authentication proves who you are; authorization decides what you may do',
            [
              'Authentication encrypts data; authorization stores passwords',
              'Authentication is for services; authorization is for people',
              'They are two names for the same check',
            ],
            'A user can be known (authenticated) and still lack permission (authorization) for a given action or object.',
          ),
          q(
            'Which OAuth2 flow suits a service that calls another service with no user involved?',
            'Client credentials',
            ['Implicit flow', 'Authorization code with PKCE', 'Password sharing'],
            'Client credentials lets a service identify itself to the authorization server and get a token. Authorization code with PKCE is for apps acting for a user.',
          ),
          q(
            'What does zero trust mean in practice?',
            'Every request is authenticated and authorized, regardless of network location',
            [
              'Nobody may access production systems at all',
              'Anything inside the company network is trusted',
              'Security checks run once a year',
            ],
            'Zero trust removes the idea of a safe internal network. Each call proves identity and is checked, which limits what an attacker gets from one breach.',
          ),
        ],
      },
      {
        id: 'sa-migration',
        title: 'Migration and modernisation',
        minutes: 10,
        summary:
          'The strangler fig, monolith versus microservices, and why a modular monolith is a strong default.',
        blocks: [
          {
            kind: 'p',
            text: 'Most architects work on existing systems, not blank pages. The old system earns the money, so it cannot just be switched off. Modernisation means changing it step by step while it keeps running. The big-bang rewrite, where a new system is built for two years and then replaces the old one, has a poor record: the old system keeps changing, the new one never catches up, and the risk arrives all at once.',
          },
          {
            kind: 'p',
            text: 'The strangler fig pattern, named by Martin Fowler after a vine that grows around a tree, is the safer way. Put a facade (a gateway or reverse proxy) in front of the old system. Build one capability at a time in the new system, route its traffic there, and leave everything else going to the old one. Over time the old system shrinks until it can be retired.',
          },
          {
            kind: 'code',
            code: `# nginx as the strangler facade
location /api/invoices/ {
    proxy_pass http://invoice-service:8080;   # new: migrated capability
}
location / {
    proxy_pass http://legacy-app:8080;        # everything else: still the old system
}`,
            caption:
              'A routing rule moves one capability to the new service; the rest stays on the legacy app.',
          },
          {
            kind: 'list',
            items: [
              'Choose a slice that is valuable and loosely coupled, such as invoices or notifications, not the tangled core.',
              'Run old and new in parallel and compare results (shadow traffic) before switching. Use feature flags to switch back fast.',
              'Protect the new model with an anti-corruption layer, a translator so legacy concepts do not leak in.',
              'Plan the data early. Sharing one database is a trap; copy data with events or change data capture, then move ownership.',
            ],
          },
          {
            kind: 'p',
            text: 'Monolith versus microservices is not good versus bad. A monolith is one deployable unit. Microservices are many small units, each owned by a team, deployed and scaled independently. The benefits (team autonomy, independent releases, targeted scaling) matter when you have many teams. The costs are real: network failures, distributed data, harder testing, many pipelines, and much more operations work.',
          },
          {
            kind: 'p',
            text: 'A modular monolith is a strong default for most teams. It is one deployable application, but its code is divided into modules with clear boundaries and public interfaces, each aligned to a business capability. In Spring, the Spring Modulith project can verify these boundaries in a test. You get simple operations now, and if a module later needs to be a service, the boundary is already there.',
          },
          {
            kind: 'p',
            text: 'Conway’s law says that a system copies the communication structure of the organisation that builds it. If you want independent services, you need independent teams, and the other way around. Splitting into services without changing the teams usually gives a distributed monolith: all the pain of microservices and none of the benefit.',
          },
          {
            kind: 'tip',
            text: 'Draw your main application as boxes by business capability, then draw the arrows between them. The capability with the fewest arrows is the best first candidate to separate or modularise.',
          },
        ],
        quiz: [
          q(
            'How does the strangler fig pattern migrate a legacy system?',
            'A facade routes one capability at a time to the new system',
            [
              'The whole system is rewritten and switched on one weekend',
              'The new system is built in secret and the old one is deleted',
              'Both systems are merged into one database table',
            ],
            'The facade lets old and new coexist. Each capability moves over when it is ready, so risk is spread out and the old system shrinks gradually.',
          ),
          q(
            'Why is a modular monolith often a good starting point?',
            'It keeps operations simple and still gives clear module boundaries',
            [
              'It cannot ever be split into services',
              'It removes the need for tests',
              'It always uses less memory than any other design',
            ],
            'One deployable unit avoids distributed-system costs, while the module boundaries keep the code organised and make a later split easier.',
          ),
          q(
            'What is a "distributed monolith"?',
            'Services that are split but still tightly coupled, with all the costs of both',
            [
              'A monolith deployed on two servers behind a load balancer',
              'A system with exactly one microservice',
              'A monolith with a very large database',
            ],
            'If services must be changed and released together, you pay for network calls and operations without gaining independence.',
          ),
        ],
      },
    ],
  },
  {
    id: 'sa-communication',
    title: 'Documenting and selling your design',
    summary:
      'Diagrams, design docs, estimates, stakeholders and a worked example, so your design gets understood and approved.',
    level: 'intermediate',
    lessons: [
      {
        id: 'sa-c4-diagrams',
        title: 'Diagrams that people understand: the C4 model',
        minutes: 8,
        summary:
          'Four zoom levels for architecture diagrams, and the rules that make a box-and-arrow picture useful.',
        blocks: [
          {
            kind: 'p',
            text: 'A diagram is how most people will first meet your design. Many architecture diagrams fail because they mix everything: users, servers, classes and cloud icons in one picture with unlabelled arrows. The C4 model, created by Simon Brown, fixes this by giving you four levels, like zooming in on a map.',
          },
          {
            kind: 'list',
            items: [
              'Level 1, System Context: your system as one box, with the people and other systems around it. Anyone can read it, including non-technical people.',
              'Level 2, Container: the separately running parts inside your system, such as the web app, the API, the database and the message broker. It is the most useful level for developers and operations.',
              'Level 3, Component: the main building blocks inside one container, such as controllers, services and repositories. Draw it only when it helps.',
              'Level 4, Code: classes and methods. Usually generated by tools, and rarely drawn by hand.',
            ],
          },
          {
            kind: 'p',
            text: 'Be careful with the word container. In C4 it means any separately running or deployable unit, such as a Spring Boot application, a single-page app or a database. It does not mean a Docker container, though one may be used to run it.',
          },
          {
            kind: 'code',
            code: `workspace {
  model {
    customer = person "Customer"
    gateway = softwareSystem "Payment gateway" "External provider"
    shop = softwareSystem "Shop platform" {
      api = container "Order API" "Takes and tracks orders" "Spring Boot"
      db = container "Order database" "Stores orders" "PostgreSQL"
    }
    customer -> api "Places orders" "HTTPS"
    api -> db "Reads and writes" "JDBC"
    api -> gateway "Takes payment" "HTTPS"
  }
  views {
    container shop { include * autolayout lr }
  }
}`,
            caption:
              'A container diagram as code in the Structurizr DSL; the picture is generated from it.',
          },
          {
            kind: 'p',
            text: 'Simple rules make any diagram better. Give it a title and a level. Every box has a name, a type (such as "Spring Boot service") and one line about its responsibility. Every arrow has a label that says what flows or why (a verb), and the protocol if it matters. Add a legend if you use colours or shapes. Keep to about ten boxes: if you need more, zoom into a lower level.',
          },
          {
            kind: 'list',
            items: [
              'Mixing levels, for example a database next to a Java class in one picture.',
              'Unlabelled arrows, so nobody knows if a line means a call, data flow or dependency.',
              'Vague boxes such as "Backend" or "Services" that hide the real structure.',
              'Drawing once and never updating, so the picture lies.',
            ],
          },
          {
            kind: 'p',
            text: 'Prefer diagrams as code (Structurizr DSL, PlantUML or Mermaid) stored in Git next to the application. They can be reviewed in a pull request, they have history, and a wrong arrow is fixed with a one-line change. For time-based flows, such as a login or a payment, add a sequence diagram.',
          },
          {
            kind: 'tip',
            text: 'Spend 30 minutes drawing the system context and container diagrams of your own system. Show them to a new colleague and ask them to explain it back to you. Fix whatever they misread.',
          },
        ],
        quiz: [
          q(
            'Which C4 level shows the web app, the API, the database and the message broker of one system?',
            'Level 2, Container',
            ['Level 1, System Context', 'Level 3, Component', 'Level 4, Code'],
            'Containers are the separately running or deployable parts inside the system. Level 1 shows the system as one box, and level 3 goes inside one container.',
          ),
          q(
            'In the C4 model, what does the word "container" mean?',
            'A separately running or deployable unit, such as an application or a database',
            [
              'Only a Docker container',
              'Only a Kubernetes Pod',
              'A Java class that contains other classes',
            ],
            'C4 uses container for any runnable unit. A Docker container may run it, but the term is not about Docker.',
          ),
          q(
            'What is the most useful improvement to a diagram full of unlabelled arrows?',
            'Label each arrow with what flows or why, and the protocol if relevant',
            [
              'Make all arrows thicker and use more colours',
              'Add more boxes for every class',
              'Remove the box names to save space',
            ],
            'An unlabelled line could mean a call, data flow or dependency. A short verb label removes the guesswork for the reader.',
          ),
        ],
      },
      {
        id: 'sa-design-docs',
        title: 'Design docs, RFCs and design reviews',
        minutes: 10,
        summary:
          'Write a short design doc that gets useful feedback, and review other teams’ designs well.',
        blocks: [
          {
            kind: 'p',
            text: 'A design doc is a short document, written before you build, that explains what you plan to do and why. Its main value is not the document but the thinking it forces, and the feedback you get while changes are still cheap. An RFC (request for comments) is the same idea for bigger or cross-team changes, such as a new company-wide standard.',
          },
          {
            kind: 'p',
            text: 'Keep it short, often two to six pages. Nobody reads fifty pages carefully. Write so that a smart engineer from another team understands it without a meeting: explain the problem first, define jargon, and link to detail instead of copying it.',
          },
          {
            kind: 'code',
            code: `# Design: Order export to the data warehouse
Status: Draft   Author: Linh   Reviewers: Platform, Data, Security   Decision by: 2026-03-20

## Context and problem        why now, who is affected
## Goals / Non-goals          Non-goals prevent scope creep ("not real-time")
## Proposal                   diagram (C4 level 2) and the main flows
## Alternatives considered    at least two, with why they lost
## Quality attributes         numbers: volume, latency, availability
## Risks and open questions   what could go wrong, what we do not know yet
## Rollout and rollback       how we release, how we undo
## Cost and effort            rough estimate as a range`,
            caption: 'A design doc skeleton. The headings are the checklist.',
          },
          {
            kind: 'p',
            text: 'A good process is light. Share the draft early with the people affected, give a clear deadline for comments, collect comments in writing, hold a meeting only for the points that stay unresolved, then record the decision (an ADR works well) and update the status. A design doc that is never decided teaches the team that writing is a waste of time.',
          },
          {
            kind: 'p',
            text: 'Now the other side: reviewing someone else’s design. Your goal is to make the design and the team better, not to win. Start by making sure you understand it by restating it in your own words. Ask questions before giving opinions, because many "mistakes" are missing context. Separate blocking issues (this will hurt us) from suggestions (I would do it differently), and say what is good.',
          },
          {
            kind: 'list',
            items: [
              'Is the problem clear, and are the requirements and quality attributes measurable?',
              'Were real alternatives compared, including the simple one?',
              'Failure: what happens when each dependency is slow or down? Are there timeouts and fallbacks?',
              'Data: who owns it, how is it migrated, backed up and protected?',
              'Operations: how will we know it works in production, who is paged, how do we roll back?',
              'Security, privacy and cost: are they addressed or ignored?',
            ],
          },
          {
            kind: 'list',
            items: [
              'Writing the doc after the code is done, so it only justifies the decision.',
              'No alternatives and no non-goals, so the scope keeps growing.',
              'Reviews that attack the person or demand that the design match the reviewer’s taste.',
            ],
          },
          {
            kind: 'tip',
            text: 'At your next design review, ask three questions: "What happens when this dependency fails?", "How will we know it works in production?", and "How do we roll back?"',
          },
        ],
        quiz: [
          q(
            'What is the main purpose of a design doc?',
            'To think clearly and get feedback before the expensive work starts',
            [
              'To prove the author is right after the code is finished',
              'To replace the need for testing',
              'To satisfy an auditor once a year',
            ],
            'Writing exposes gaps in thinking, and early review lets others find problems while changes are still cheap.',
          ),
          q(
            'Why include "non-goals" in a design doc?',
            'They set the boundaries and stop the scope from growing',
            [
              'They list the features the team cannot do',
              'They are required by Git',
              'They show which team members are not involved',
            ],
            'Saying what you will not do, such as "not real-time", prevents misunderstandings and scope creep during review and build.',
          ),
          q(
            'You are reviewing a design and disagree with a choice. What is a good first step?',
            'Ask questions to check what you might be missing, then say if it is blocking',
            [
              'Reject the design and write your own',
              'Stay silent so the team does not feel criticised',
              'Rewrite the design in the review comments',
            ],
            'Questions reveal missing context. Distinguishing a blocking risk from a personal preference keeps the review useful and respectful.',
          ),
        ],
      },
      {
        id: 'sa-estimation-risk',
        title: 'Estimation and managing risk',
        minutes: 9,
        summary:
          'Give estimates as honest ranges, and find the biggest risks while they are still cheap to retire.',
        blocks: [
          {
            kind: 'p',
            text: 'An estimate is a forecast with uncertainty, not a promise. At the start of a project you know least, so the estimate is least reliable exactly when people most want a number. People are also naturally optimistic: this is the planning fallacy. The architect’s job is to give an honest answer that decision makers can use.',
          },
          {
            kind: 'p',
            text: 'Give a range with a confidence, not a single date: "six to ten weeks, most likely seven, if the payment provider API works as documented". Name the assumptions behind it. A three-point estimate helps: an optimistic value (O), a most likely value (M) and a pessimistic value (P). The PERT formula weights the likely case and pulls the result toward the risky tail.',
          },
          {
            kind: 'code',
            code: `Task: integrate with the bank API
O = 4 weeks   M = 6 weeks   P = 14 weeks

Expected = (O + 4*M + P) / 6 = (4 + 24 + 14) / 6 = 7 weeks
Spread   = (P - O) / 6       = (14 - 4) / 6     = about 1.7 weeks
Say: "about 7 weeks, could be 9 or more; the bank sandbox is the unknown".`,
            caption:
              'A three-point (PERT) estimate for one risky task. The spread is a warning sign.',
          },
          {
            kind: 'list',
            items: [
              'Break work into pieces small enough to reason about, then add them up with their uncertainty.',
              'Use history: how long did similar projects take in your company? Past data beats gut feeling.',
              'Include what people forget: integration with other teams, testing, security review, deployment, data migration, documentation and learning a new tool.',
              'Re-estimate when you learn something. An estimate that never changes was not an estimate.',
            ],
          },
          {
            kind: 'p',
            text: 'Risk is something that might go wrong and that you can act on now. For each risk, note the probability and the impact, then choose a response: avoid it (change the plan), reduce it (do something to make it less likely or smaller), transfer it (insurance, a vendor contract) or accept it (knowing the cost). A simple risk register on one page is enough.',
          },
          {
            kind: 'code',
            code: `Risk                                   Prob.  Impact  Response
Bank sandbox differs from production   high   high    Spike in week 1; ask for a test account
p95 latency misses 300 ms at peak      medium high    Load test in week 3; cache design ready
Key engineer leaves in the project     low    high    Pair on the core module; write ADRs
Requirements change after week 6       medium medium  Weekly demo; freeze scope per release`,
            caption:
              'A one-page risk register. Each risk has an owner and a response, not just a name.',
          },
          {
            kind: 'p',
            text: 'The best way to handle a big technical risk is to retire it early with a spike: a short, time-boxed experiment, such as a proof of concept or a load test, whose only goal is to learn. Do the riskiest, least understood part first, not last. If the bank API does not work as expected, you want to know in week one, not week ten.',
          },
          {
            kind: 'tip',
            text: 'Take your current project and write its top three risks with one action each. Plan the action that retires the biggest one in the next sprint.',
          },
        ],
        quiz: [
          q(
            'How should an architect usually answer "how long will it take?" early in a project?',
            'With a range, a most likely value and the assumptions behind it',
            [
              'With one exact date, to look confident',
              'By refusing to estimate anything',
              'By doubling the number the team first suggested',
            ],
            'Early estimates are uncertain. A range with named assumptions is honest and lets decision makers plan around the risk.',
          ),
          q(
            'With O = 4, M = 6 and P = 14 weeks, what is the PERT expected value?',
            '7 weeks',
            ['6 weeks', '8 weeks', '9 weeks'],
            'PERT is (O + 4 x M + P) / 6 = (4 + 24 + 14) / 6 = 7. The long pessimistic tail pulls the result above the most likely 6 weeks.',
          ),
          q(
            'What is the purpose of a spike?',
            'A short time-boxed experiment to learn about a risk or unknown early',
            [
              'A fast release of the whole feature',
              'A permanent shortcut in the code',
              'A meeting where the estimate is negotiated down',
            ],
            'A spike trades a little time for knowledge. It exposes the biggest unknown while the cost of changing the plan is still low.',
          ),
        ],
      },
      {
        id: 'sa-stakeholders',
        title: 'Stakeholders, governance and technical debt',
        minutes: 11,
        summary:
          'Present trade-offs to executives and engineers, guide teams with light governance, and talk about debt.',
        blocks: [
          {
            kind: 'p',
            text: 'The same design needs different stories for different people. Executives decide about money, risk, time and customers. Engineers decide about how to build and run it. If you give an executive a list of frameworks, or give engineers only a business slogan, both leave unconvinced.',
          },
          {
            kind: 'p',
            text: 'For executives, lead with the answer. Say what you recommend and what decision you need, then give two or three options with cost, time and risk in business words. Say what happens if they do nothing. Avoid acronyms. Translate technical facts into effects: not "p95 latency is 3 seconds" but "one in twenty customers waits three seconds at checkout, and some leave".',
          },
          {
            kind: 'code',
            code: `Subject: Decision needed by 20 March: how to handle holiday sale traffic

Recommendation: add caching and queue-based order intake (option B).
Why: it protects checkout during the sale at a much lower cost than option C.

Options    Cost            Time      Risk if it fails
A  Do nothing  none        0         Checkout may fail at peak; revenue loss and brand damage
B  Cache + queue  medium   6 weeks   Low; we can roll back
C  Rebuild checkout  high  5 months  High; misses this year's sale

Decision needed: approve option B and one engineer for 6 weeks.`,
            caption:
              'A one-page executive summary: recommendation first, options with cost and risk, the decision needed.',
          },
          {
            kind: 'p',
            text: 'For engineers, show the detail: the data flow, the alternatives, the failure modes, the numbers. Invite criticism and use what they say. Engineers trust an architect who writes code, admits uncertainty, and changes their mind when shown a better argument.',
          },
          {
            kind: 'p',
            text: 'Know your stakeholders: who decides, who is affected, who can block you, and what each of them wants to be true. Talk to them early and one by one, so nobody is surprised in a meeting. When you must say no, do not only say no: explain the reason and offer an option that meets part of the need. Disagree openly, and once a decision is made, commit to it.',
          },
          {
            kind: 'p',
            text: 'Governance is how an organisation keeps many teams going in a compatible direction. The heavy version, a committee that approves every change, becomes a bottleneck, and teams learn to avoid it. The light version uses guardrails: a few clear principles, a paved road (recommended and supported tools and templates that make the right way the easy way), ADRs for important decisions, and review only for high-impact or hard-to-reverse changes.',
          },
          {
            kind: 'code',
            code: `@AnalyzeClasses(packages = "com.shop")
class ArchitectureTest {
    @ArchTest
    static final ArchRule web_does_not_touch_persistence =
        noClasses().that().resideInAPackage("..web..")
            .should().dependOnClassesThat().resideInAPackage("..persistence..");
}
// ArchUnit runs in the normal test suite: the rule is checked on every build.`,
            caption: 'Governance as an automated test: a layering rule enforced by ArchUnit.',
          },
          {
            kind: 'p',
            text: 'Technical debt is a shortcut that makes work faster now and slower later, like a loan with interest. Some debt is deliberate and wise ("we ship this simple version for the launch and fix it next month"). Some is accidental, because we did not know better. The danger is hidden debt that nobody tracks. Keep a visible list, describe each item as a business cost ("every new payment method takes three weeks instead of one"), and reserve a steady share of capacity to repay it.',
          },
          {
            kind: 'p',
            text: 'Not all debt must be repaid. Pay first where you change code often, because that is where the interest is highest. Code that is ugly but never touched costs almost nothing.',
          },
          {
            kind: 'tip',
            text: 'Take one technical proposal you are working on and rewrite it as a half-page for a non-technical manager: recommendation, options, cost, risk, decision needed. Ask them what is unclear.',
          },
        ],
        quiz: [
          q(
            'How should you start a message to executives about a technical decision?',
            'With the recommendation and the decision you need from them',
            [
              'With a list of the frameworks involved',
              'With the full history of the project',
              'With a request for them to read the design doc first',
            ],
            'Executives have little time. Giving the answer first, with options in business terms, lets them decide quickly or ask the right questions.',
          ),
          q(
            'What does light governance prefer to a committee that approves every change?',
            'Guardrails: principles, a paved road, ADRs and review of high-impact decisions',
            [
              'No standards at all',
              'A longer approval form for every change',
              'One architect who makes all decisions alone',
            ],
            'Heavy approval creates bottlenecks that teams avoid. Guardrails keep teams aligned while letting them move quickly on reversible decisions.',
          ),
          q(
            'Where should a team repay technical debt first?',
            'In code that changes often, because the interest is highest there',
            [
              'In code nobody has touched for years',
              'In the newest code only',
              'In the code with the fewest tests, regardless of use',
            ],
            'Debt costs you each time you work around it. Frequently changed areas pay that cost often, so repaying there gives the most return.',
          ),
        ],
      },
      {
        id: 'sa-worked-example',
        title: 'Worked example: design a URL shortener',
        minutes: 12,
        summary:
          'Follow the whole method on a classic problem: requirements, numbers, key design, trade-offs and failure.',
        blocks: [
          {
            kind: 'p',
            text: 'A URL shortener turns a long address into a short one, such as https://sho.rt/aZ3x9Q, and redirects visitors to the original. It is a classic exercise because it is small enough to finish and still shows the whole method. Always begin with requirements and numbers, not with boxes.',
          },
          {
            kind: 'list',
            items: [
              'Functional: create a short link for a long URL, redirect from the short link, optional custom alias and expiry date.',
              'Quality: redirects must be very fast and highly available, because a broken link is visible to everyone. Creating links can be a little slower. Links must not be easy to guess if they are meant to be private.',
              'Out of scope for now (non-goals): detailed analytics dashboards and user accounts.',
            ],
          },
          {
            kind: 'code',
            code: `Assumptions: 100 million new links per month, 100 reads per write, keep links 5 years.
Writes per second = 100,000,000 / (30 * 86,400) = about 39
Reads per second  = 39 * 100                    = about 3,900 on average
Links in 5 years  = 100,000,000 * 60            = 6 billion
Storage           = 6 billion * 500 bytes       = about 3 TB
Code length: 62^7 = about 3.5 trillion, so 7 characters (a-z, A-Z, 0-9) are enough.`,
            caption:
              'Back-of-envelope numbers. It is read-heavy, and the data fits on a normal database cluster.',
          },
          {
            kind: 'list',
            items: [
              'To make a unique short code, hash the URL and keep a few characters: stateless, but collisions happen and need handling.',
              'Or generate a random code and check the database: simple and hard to guess, but needs a retry on collision.',
              'Or take a unique number (a sequence) and encode it in base 62: never collides, but sequential codes are guessable. Each app instance can take a block of numbers at a time to avoid a bottleneck.',
            ],
          },
          {
            kind: 'code',
            code: `private static final String ALPHABET =
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

static String encode(long id) {
    StringBuilder sb = new StringBuilder();
    do {
        sb.append(ALPHABET.charAt((int) (id % 62)));
        id /= 62;
    } while (id > 0);
    return sb.reverse().toString();   // 125 -> "21"
}`,
            caption: 'Base 62 encoding of a number. For private links, scramble the number first.',
          },
          {
            kind: 'p',
            text: 'Redirect status is a real trade-off. A 301 (permanent) redirect is cached by browsers, so there are fewer hits on your servers, but you cannot count clicks, change the target or expire the link for people who already have it cached. A 302 or 307 (temporary) redirect reaches your service every time, which costs more and gives control. Choose 302 if analytics or expiry matter.',
          },
          {
            kind: 'p',
            text: 'Architecture follows the numbers. A load balancer sends requests to stateless Spring Boot instances. The redirect path is read-only and hot, so it uses a cache (for example Redis) in front of the database, with cache-aside and a high hit ratio because a few links get most of the clicks. The database stores code, long URL, owner and expiry, with the code as the primary key. A relational database with replicas is enough for 3 TB and 4,000 reads per second.',
          },
          {
            kind: 'p',
            text: 'Now think about failure and abuse. If the cache fails, the database must survive the extra load for a while, so size it and add a circuit breaker. If analytics are added later, publish click events to a queue and process them asynchronously, so counting never slows down the redirect. Validate that the target is a safe http or https URL, rate-limit link creation, and check against known malicious domains, because shorteners are often used for phishing.',
          },
          {
            kind: 'p',
            text: 'Practise the method on a notification system (email, SMS and push). Follow the same steps: requirements and numbers first; a queue per channel so a slow email provider does not block push; idempotency so a retry never sends two messages; retries with backoff and a fallback provider; user preferences and rate limits so people are not flooded; and templates and delivery tracking.',
          },
          {
            kind: 'tip',
            text: 'Set a 45-minute timer and design the notification system on paper using this lesson’s order: requirements, numbers, data and flow, failure. Then compare with a colleague and note one trade-off you decided differently.',
          },
        ],
        quiz: [
          q(
            'Why calculate reads and writes before drawing the architecture?',
            'The numbers show whether you need caching, replicas or sharding at all',
            [
              'Calculations are required before any diagram is allowed',
              'Numbers decide the colour of the boxes',
              'Architects never draw anything until the code is written',
            ],
            'Here the load is about 3,900 reads per second and 3 TB, which a cached relational design handles. Without numbers you might build something far too complex.',
          ),
          q(
            'What is the trade-off of using a 301 (permanent) redirect for short links?',
            'Fewer hits on your servers, but you lose click counts and control over cached links',
            [
              'The links stop working after one visit',
              'It makes the database larger',
              'It is blocked by all browsers',
            ],
            'Browsers cache 301 responses and go straight to the target, so you cannot count, change or expire those links. A 302 keeps control at higher cost.',
          ),
          q(
            'Why should click analytics be processed through a queue rather than inside the redirect request?',
            'Counting must not slow down the redirect, which has to be very fast',
            [
              'Queues are required by the HTTP standard for redirects',
              'The redirect cannot read the database',
              'Analytics data is too small for a database',
            ],
            'Publishing an event is quick and asynchronous, so redirect latency stays low even if the analytics system is slow or down.',
          ),
        ],
      },
    ],
  },
];
