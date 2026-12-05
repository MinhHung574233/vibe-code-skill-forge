import { question as q, type Path } from '@/features/learning/domain/learning';

/**
 * Core career skills: communication, thinking and decision making, and learning and career
 * habits. Plain English for a Vietnamese reader; every string has a Vietnamese entry in
 * src/i18n/vi/growthCore.ts. Lesson ids start with core- (progress is keyed by lesson id).
 */
export const CORE_PATHS: readonly Path[] = [
  {
    id: 'core-communication',
    title: 'Communication and influence',
    summary:
      'Write clearly, run good meetings, explain technical ideas to non-technical people, influence without authority and say no well.',
    level: 'beginner',
    lessons: [
      {
        id: 'core-comm-writing',
        title: 'Writing clear technical messages',
        minutes: 7,
        summary:
          'Put the point first with BLUF and the pyramid principle, in chat, email and PR descriptions.',
        blocks: [
          {
            kind: 'p',
            text: 'Most engineering communication is written: chat messages, emails, tickets and pull request descriptions. Readers are busy and switch between tasks all day, so your job is to make the point easy to find.',
          },
          {
            kind: 'p',
            text: "BLUF means 'bottom line up front'. Put the conclusion, the decision you need or the current status in the first sentence, then give the reasons. Compare 'I was looking at the payment service and noticed a few things...' with 'The payment service will time out above 200 users. I need your OK to add a connection pool this week.'",
          },
          {
            kind: 'p',
            text: 'The pyramid principle (Barbara Minto) goes one step further. Lead with the answer, support it with two to four key points, and put the details under each point. Group related ideas, and keep one level of detail per layer, so a reader can stop at any depth and still have the right picture.',
          },
          {
            kind: 'list',
            items: [
              'Subject or first line states the topic and the action, for example: Decision needed by Friday: queue for orders.',
              'One message, one topic. Send a second message for a second topic.',
              'Say exactly what you ask for and by when.',
              'Link to long logs and documents instead of pasting them.',
            ],
          },
          {
            kind: 'p',
            text: "A good PR description answers four questions: what changed, why, how you tested it, and what the reviewer should look at closely. Example: 'Retry failed payment webhooks (3 tries, exponential backoff). Why: about 2% of webhooks were lost during provider outages. Tested: unit tests plus an outage drill in staging. Please check the backoff constants.'",
          },
          {
            kind: 'p',
            text: "Edit before you send. Delete a first paragraph that only warms up, use short sentences, and write numbers instead of words like 'slow' or 'a lot'. Avoid idioms that translate badly: many of your readers also use English as a second language.",
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: rewrite the next message that needs a decision so the first sentence holds the ask and the deadline, and re-read your last PR description to check that it explains the why.',
          },
        ],
        quiz: [
          q(
            'What does BLUF mean in writing?',
            'Put the conclusion or the request in the first sentence',
            [
              'Write the full background first, then the point',
              'Use bullet points for everything',
              'Send the message to as many people as possible',
            ],
            'BLUF means bottom line up front. The reader gets the point immediately and can decide how much of the detail they need.',
          ),
          q(
            'Which structure follows the pyramid principle?',
            'Answer first, then two to four supporting points, then details',
            [
              'Details first so the reader can follow your thinking',
              'A chronological story of everything you tried',
              'Ten equal points with no conclusion',
            ],
            'The pyramid starts from the answer and goes down in layers, so the reader can stop at any depth.',
          ),
          q(
            'Besides what changed, what helps a PR reviewer most?',
            'Why the change is needed and how it was tested',
            [
              'A list of every file you touched',
              'An apology for the size of the change',
              'The names of everyone who helped',
            ],
            'The diff already shows which files changed. The reviewer cannot see your reasons or your testing from the code alone.',
          ),
        ],
      },
      {
        id: 'core-comm-meetings',
        title: 'Running and speaking in meetings',
        minutes: 6,
        summary:
          'Decide whether to meet, run a meeting with a clear outcome, and speak up with a short structure.',
        blocks: [
          {
            kind: 'p',
            text: 'A meeting is expensive: six people for one hour is six hours of work. Meet when you need a decision, a discussion that is faster spoken than written, or a team ritual such as a retrospective. A status update that nobody will discuss is better written.',
          },
          {
            kind: 'p',
            text: "Before the meeting, write the purpose in one sentence ('Decide which queue we use for orders') and the outcome you want. Send the agenda and any reading 24 hours earlier. If you cannot write the purpose, cancel the meeting.",
          },
          {
            kind: 'list',
            items: [
              'Open by stating the purpose and the time you have.',
              'Name a note-taker before you start.',
              "Invite quieter people directly: 'Linh, what risk do you see?'",
              'Write off-topic points in a parking list and move on.',
              'Stop five minutes early and read back the decisions and actions with owner and date.',
            ],
          },
          {
            kind: 'p',
            text: "As a participant, prepare one or two points and use a short structure: point, reason, example. 'I suggest we ship behind a flag, because rollback is instant, as in last month's search release.' If someone interrupts, say calmly: 'Let me finish this point, then I would like to hear yours.'",
          },
          {
            kind: 'p',
            text: 'If English is your second language, it is fine to ask for a moment to think, to write key points in the chat, or to send a written follow-up. In remote meetings, speak in turn, put questions in the chat, and write decisions in the shared notes while everyone watches.',
          },
          {
            kind: 'p',
            text: 'After the meeting, send notes within a day: decisions, actions (who, what, when) and open questions. A meeting without written outcomes tends to be repeated.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: for your next meeting, write the purpose and the wanted outcome in the invitation, and finish by reading back every action with its owner.',
          },
        ],
        quiz: [
          q(
            'Which is a good reason to hold a meeting?',
            'The team must choose between two designs and needs a live discussion',
            [
              'Reading out a status that nobody will discuss',
              'Showing that the team is busy',
              'Avoiding the effort of writing a document',
            ],
            'Meetings pay off for decisions and discussions where speaking is faster than writing. Status updates can usually be written.',
          ),
          q(
            'What must be written down at the end of a meeting?',
            'Decisions and actions, each with an owner and a date',
            [
              'A full transcript of who said what',
              'Only the names of the people present',
              'Every idea that was mentioned, with no priority',
            ],
            'Without an owner and a date, an action is just a wish. The notes let people who missed the meeting follow up.',
          ),
          q(
            'A colleague keeps talking over you. What is the best response?',
            'Say politely that you want to finish your point, then give them the floor',
            [
              'Stay silent and complain in private later',
              'Talk louder until they stop',
              'Leave the meeting',
            ],
            'A calm, direct sentence protects your point and keeps the relationship. It also shows others how you expect to be treated.',
          ),
        ],
      },
      {
        id: 'core-comm-nontech',
        title: 'Explaining technical ideas to non-technical people',
        minutes: 6,
        summary:
          'Translate technical facts into impact, cost, risk and time, and deliver bad news well.',
        blocks: [
          {
            kind: 'p',
            text: 'Business people, customers and managers are not less intelligent. They need different information: impact, cost, risk and time. Your job is to translate technical facts into those four things.',
          },
          {
            kind: 'p',
            text: "Start with the listener. What decision do they need to make, and what do they already know? Then answer in their terms. 'We should migrate to Kubernetes' becomes 'Deployments take two hours and fail one time in five. The change brings that to ten minutes and costs three weeks of one team.'",
          },
          {
            kind: 'list',
            items: [
              'Replace jargon with plain words, and define any term you must keep.',
              'Use numbers and examples instead of adjectives like fast or risky.',
              'Use an analogy: a cache is like keeping your most-used books on your desk instead of in the library.',
              'Draw one picture with at most five boxes.',
              'Offer layers: one sentence first, then a paragraph, then details if asked.',
            ],
          },
          {
            kind: 'p',
            text: 'Every analogy breaks somewhere, so say where. Technical debt is like financial debt because the interest grows if you ignore it, but unlike money you cannot see the exact balance. Naming the limit keeps the listener from drawing the wrong conclusion.',
          },
          {
            kind: 'p',
            text: "Bad news goes early, with impact, options and a recommendation: 'The release will slip two weeks because the vendor API changed. Option A: cut the report feature. Option B: add one engineer, which I do not recommend because onboarding takes a week. I recommend A.' Do not blame anyone, and do not hide behind detail.",
          },
          {
            kind: 'p',
            text: "Check understanding without talking down: 'To make sure I explained it well, how would you describe it to your team?' or 'What questions does this raise for you?'",
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: take one technical topic you explained recently and rewrite it in two sentences with one number, one risk and one request for a decision.',
          },
        ],
        quiz: [
          q(
            'A product manager asks why the search page is slow. Which answer is best?',
            'Search takes 4 seconds because it scans every product. A fix should bring it under 0.5 seconds and takes about three days.',
            [
              'The query does a full table scan because the composite index is missing.',
              'It is complicated, the architecture is legacy.',
              'We need to refactor everything.',
            ],
            'It gives the cause in plain words, the impact in seconds, and the cost in days. The other answers use jargon or give no useful number.',
          ),
          q(
            'What do non-technical stakeholders mostly need from you?',
            'Impact, cost, risk and time',
            [
              'Every implementation detail',
              'The names of the libraries you use',
              'Proof that you are very smart',
            ],
            'They decide about money, people and dates. Facts that do not connect to those four things rarely help them decide.',
          ),
          q(
            'What is the best way to deliver bad news?',
            'Say it early, with the impact, the options and a recommendation',
            [
              'Wait for the fix so you only report good news',
              'Explain the technical cause in detail and offer no options',
              'Tell everyone except the person who decides',
            ],
            'Early news leaves time to react. Options and a recommendation turn a problem into a decision the listener can make.',
          ),
        ],
      },
      {
        id: 'core-comm-influence',
        title: 'Influence, saying no and negotiating',
        minutes: 8,
        summary:
          'Influence without authority, separate interests from positions, and say no with an alternative.',
        blocks: [
          {
            kind: 'p',
            text: 'Architects and tech leads rarely have the authority to give orders. Influence without authority runs on trust, evidence and shared goals.',
          },
          {
            kind: 'list',
            items: [
              'Build credibility by keeping small promises.',
              'Learn what the other person is measured on and connect your idea to it.',
              'Bring evidence: data, a small prototype or a real customer story.',
              'Ask questions before you propose, and let others own part of the idea.',
              'Make the next step small and easy to agree to.',
            ],
          },
          {
            kind: 'p',
            text: "Interests versus positions (Fisher and Ury, 'Getting to Yes'): a position is what someone says they want ('We must release on Friday'). An interest is why ('The customer demo is on Monday'). Positions clash, but interests can often both be met: ship a demo build on Friday and the full release on Tuesday.",
          },
          {
            kind: 'p',
            text: "Ask 'Why is that important?' and 'What would solve that for you?' and listen to the whole answer before you reply. People who feel heard are far more open to change.",
          },
          {
            kind: 'p',
            text: "Saying no. A plain no hurts the relationship, but a yes you cannot deliver hurts more. Acknowledge the goal, say what you cannot do and why, and offer a trade-off or an alternative: 'I cannot add the report this sprint without dropping the payment fix. If the report matters more, tell me which one to drop. Otherwise it can go in the next sprint.'",
          },
          {
            kind: 'p',
            text: 'Negotiating: know what you must have and what is only nice to have, listen first, and look for trades that each side values differently (you value time, they value scope). Keep the tone calm, treat the problem as the shared enemy rather than the person, and confirm the agreement in writing.',
          },
          {
            kind: 'list',
            items: [
              'Restate their view until they say: yes, that is it.',
              'Ask what evidence would change their mind.',
              'Escalate only with both views written down, and tell them first.',
            ],
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: pick one current disagreement, write the other side position and their likely interest, then ask them one Why is that important question.',
          },
        ],
        quiz: [
          q(
            'In a negotiation, what is an interest?',
            'The underlying reason someone wants something',
            [
              'The first offer someone makes',
              'A demand repeated more firmly',
              'The deadline written in the contract',
            ],
            'The position is what is demanded, the interest is why. Looking at interests opens options that positions hide.',
          ),
          q(
            'What is the best way to say no to extra work?',
            'Explain the trade-off and ask which work to drop, or offer an alternative',
            [
              'Say yes and work at night to fit it in',
              'Say nothing and hope it is forgotten',
              'Say no with no reason so it is clear',
            ],
            'The trade-off shows the real cost and gives the other person a choice, so the no becomes a shared decision.',
          ),
          q(
            'Which helps you influence people when you have no authority?',
            'Bring evidence, such as a small prototype, and link it to what the other person is measured on',
            [
              'Go to their manager first',
              'Repeat the request more often',
              'Wait until you have a bigger title',
            ],
            'Evidence and a link to their goals give people a reason to agree. Escalating or repeating usually creates resistance.',
          ),
        ],
      },
    ],
  },
  {
    id: 'core-thinking',
    title: 'Thinking and decision making',
    summary:
      'Reason from first principles, compare options with trade-off tables and matrices, find root causes and avoid common biases.',
    level: 'intermediate',
    lessons: [
      {
        id: 'core-think-first-principles',
        title: 'First principles and trade-off tables',
        minutes: 8,
        summary: 'Start from facts instead of habit, and compare options in a table of trade-offs.',
        blocks: [
          {
            kind: 'p',
            text: "First principles thinking means breaking a problem down to the facts you are sure about, then building a solution from them. The opposite is reasoning by analogy: copying what others do or what the team did last time because 'that is how it is done'.",
          },
          {
            kind: 'p',
            text: "Example: 'We need Kafka because big companies use it.' From first principles: how many messages do we send? Perhaps 50,000 a day with peaks of 200 per second. What must be guaranteed? No lost messages and order per customer. Could a managed queue do that with far less operating work? The answer may still be Kafka, but now it comes from the requirements.",
          },
          {
            kind: 'list',
            items: [
              'State the real goal, not the solution you already like.',
              'List the constraints and mark each as a fact (budget, a 300 ms limit, a team of five) or an assumption (we always use Oracle).',
              'Question each assumption: what if it were not true?',
              'Build the options from the facts, then check them with rough numbers.',
            ],
          },
          {
            kind: 'p',
            text: 'Every design choice gives something and costs something: consistency versus availability, speed versus cost, flexibility versus simplicity. There is no best solution, only the best one for these constraints. If someone says an option has no downsides, they have not looked yet.',
          },
          {
            kind: 'p',
            text: 'A trade-off table puts the options side by side against the criteria that matter. Compare three ways to send order events:',
          },
          {
            kind: 'list',
            items: [
              'Managed queue: low operating effort, about $50 to $200 a month, good throughput, medium vendor lock-in.',
              'Self-hosted Kafka: high operating effort, infrastructure plus people cost, very high throughput, low lock-in.',
              'Database table with polling: almost no operating effort, near-zero cost, limited to a few hundred messages per second, no lock-in.',
            ],
          },
          {
            kind: 'p',
            text: "Agree the criteria before you look at the options, so you do not pick a winner first and shape the criteria afterwards. End with one sentence about what you give up: 'We choose the managed queue and accept vendor lock-in, because nobody on the team can operate Kafka.'",
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: take a technical choice you made this month and write down three assumptions behind it. Mark each as fact or assumption, and check one assumption with a real number.',
          },
        ],
        quiz: [
          q(
            'What does first principles thinking do?',
            'It starts from verified facts and goals and questions the assumptions',
            [
              'It copies the solution that big companies use',
              'It repeats what the team did last time',
              'It picks the newest technology available',
            ],
            'First principles reasoning builds the answer from what you know to be true, instead of from habit or imitation.',
          ),
          q(
            'Which of these is an assumption rather than a fact?',
            'We always use Oracle for new services',
            [
              'The contract requires an answer within 300 ms',
              'The team has five engineers',
              'Peak traffic was measured at 200 requests per second',
            ],
            'A habit or a preference is not a constraint. It may be worth keeping, but only after you have asked what happens if it is dropped.',
          ),
          q(
            'What should you do first when you build a trade-off table?',
            'Agree the criteria before you score the options',
            [
              'Choose the winner and then add criteria that support it',
              'List only the strengths of your favourite option',
              'Hide the downsides so the team agrees faster',
            ],
            'Criteria chosen after the winner are justification, not analysis. Fixing them first keeps the comparison honest.',
          ),
        ],
      },
      {
        id: 'core-think-matrix-reversible',
        title: 'Decision matrices, second-order thinking and reversible decisions',
        minutes: 9,
        summary:
          'Score options with weights, ask and then what, and match decision effort to how reversible it is.',
        blocks: [
          {
            kind: 'p',
            text: 'A decision matrix (weighted scoring) turns a trade-off table into numbers. List the criteria, give each a weight from 1 to 5, score each option from 1 to 5 on each criterion, multiply score by weight and add up.',
          },
          {
            kind: 'list',
            items: [
              'Weights: operability 5, team skill 4, cost 3, throughput 2. Scores below follow this order.',
              'Managed queue scores 5, 4, 3, 4 and totals 25 + 16 + 9 + 8 = 58.',
              'Self-hosted Kafka scores 2, 2, 2, 5 and totals 10 + 8 + 6 + 10 = 34.',
              'Database polling scores 4, 5, 5, 1 and totals 20 + 20 + 15 + 2 = 57.',
            ],
          },
          {
            kind: 'p',
            text: 'Use the matrix to start a conversation, not to end one. When the totals are close (58 against 57) the numbers say both options are fine, so decide on another factor such as growth or risk. Test sensitivity: change one weight and see whether the winner changes. If a small change flips the result, discuss why.',
          },
          {
            kind: 'p',
            text: 'Second-order thinking asks: and then what? The first-order effect is the immediate result. The second-order effect is how people and systems react. A rule that every PR needs two reviewers improves quality at first, but reviews queue up, authors make bigger PRs to avoid reviews, and reviewers start to approve without reading.',
          },
          {
            kind: 'p',
            text: 'Ask three steps ahead: who will change their behaviour because of this? What becomes easier or harder in a year? What will we regret if we are wrong?',
          },
          {
            kind: 'p',
            text: 'Reversible versus irreversible decisions (Jeff Bezos calls them two-way and one-way doors). A two-way door is easy to undo: a feature flag, a library behind an interface, an internal tool. Decide fast with the information you have. A one-way door is costly or impossible to undo: a public API contract, a data model that will hold years of data, a multi-year vendor contract. Slow down, collect data, write the decision down and consult more people.',
          },
          {
            kind: 'list',
            items: [
              'Use feature flags and gradual roll-out.',
              'Keep an interface between your code and a vendor.',
              'Migrate in small steps that can each be rolled back.',
              'Run a time-boxed pilot, and decide in advance which signals mean reverse.',
            ],
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: for the next decision the team delays, ask what it costs if we are wrong and how fast we would notice. If both answers are small, decide today.',
          },
        ],
        quiz: [
          q(
            'In a weighted decision matrix, what do you do after scoring each option on each criterion?',
            'Multiply each score by the weight of its criterion and add up per option',
            [
              'Pick the option with the most scores of 5',
              'Remove the criteria that your favourite option lost',
              'Average the weights and ignore the scores',
            ],
            'Weights express what matters most, so each score must be multiplied by its weight before the totals are compared.',
          ),
          q(
            'What does second-order thinking ask?',
            'And then what happens as people and systems react?',
            [
              'Which option is second cheapest?',
              'What did we do the last time?',
              'Who is the second most senior person to ask?',
            ],
            'It looks past the immediate result to the reactions it causes, such as bigger PRs after a stricter review rule.',
          ),
          q(
            'Which of these is a two-way door, easy to reverse?',
            'Enabling a new feature for 5% of users behind a feature flag',
            [
              'Publishing a public API that customers will build on',
              'Signing a three-year contract with a cloud vendor',
              'Choosing the data model for years of customer records',
            ],
            'A flag can be switched off in seconds, so a mistake is cheap. The other choices are hard to undo once others depend on them.',
          ),
        ],
      },
      {
        id: 'core-think-root-cause',
        title: 'Root cause analysis: 5 Whys and fishbone',
        minutes: 7,
        summary:
          'Find the cause you can fix with 5 Whys and a fishbone diagram, and separate trigger from root cause.',
        blocks: [
          {
            kind: 'p',
            text: 'When something breaks, the first explanation is usually a symptom or a trigger, not the cause. If you fix only that, the problem comes back. Root cause analysis looks for conditions you can change so that it does not.',
          },
          {
            kind: 'p',
            text: '5 Whys: ask why again and again until you reach a cause you can act on. Five is a guide: three to six is typical. Example:',
          },
          {
            kind: 'list',
            items: [
              'The site was down. Why? The database ran out of connections.',
              'Why? A new report job opened one connection per row.',
              'Why? The code was copied from a script and nobody reviewed the pattern.',
              'Why? The job was never load tested before release.',
              'Why? Our release checklist has no performance check.',
            ],
          },
          {
            kind: 'p',
            text: "The actions are now clear: add a performance check to the checklist and a connection limit to the job. Follow the rules: ask about the process and the system, not about who. 'Minh forgot' ends the investigation and teaches nothing. Each answer must be a fact you can verify. If there are several causes, follow more than one branch.",
          },
          {
            kind: 'p',
            text: 'A fishbone (Ishikawa) diagram helps when causes are many and not in a single line. Draw the problem as the head of the fish. The main bones are categories. Useful ones for software are People, Process, Code, Infrastructure, Data and External dependencies. Brainstorm causes under each bone, then pick the most likely and check each with evidence.',
          },
          {
            kind: 'list',
            items: [
              'Define the problem with facts: what, when and how much.',
              'Build a timeline from logs, metrics and deployments.',
              'Brainstorm causes with a fishbone, then narrow them with 5 Whys.',
              'Agree actions with an owner and a date, and check later that the problem has gone.',
            ],
          },
          {
            kind: 'p',
            text: 'Keep three things apart. The trigger is what started it (the deploy at 14:02). The root cause is the condition that allowed it (no limit on connections). Contributing factors made it worse (the alert fired only after 20 minutes). Good actions prevent the problem, detect it faster and reduce its impact.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: take the last bug that came back and run a 5 Whys on it with a colleague. Stop only at a cause that you could change.',
          },
        ],
        quiz: [
          q(
            'Why should you avoid ending a 5 Whys with Minh made a mistake?',
            'It names a person, not a condition you can fix, and ends the investigation',
            [
              'Minh might not be available to confirm it',
              '5 Whys answers must always be technical',
              'Good teams never make mistakes',
            ],
            'People make mistakes in every system. The useful question is what let the mistake reach production, because that you can change.',
          ),
          q(
            'When is a fishbone diagram most useful?',
            'When many possible causes lie in different areas and you need to organise a brainstorm',
            [
              'When the cause is already known',
              'When you want to decide who is to blame',
              'When a single log line failed',
            ],
            'The categories prompt you to look at people, process, code and infrastructure instead of only the area you already suspect.',
          ),
          q(
            'A deploy at 14:02 started an outage, but the real gap was no limit on connections. What is the deploy?',
            'The trigger, not the root cause',
            ['The root cause', 'A contributing factor that can be ignored', 'An irrelevant detail'],
            'The deploy started the failure, but a safer system would have survived it. Fixing only the trigger would leave the real gap open.',
          ),
        ],
      },
      {
        id: 'core-think-biases',
        title: 'Cognitive biases in engineering decisions',
        minutes: 8,
        summary:
          'Spot anchoring, sunk cost, confirmation bias and the planning fallacy, and build habits that catch them.',
        blocks: [
          {
            kind: 'p',
            text: 'The brain uses shortcuts. They work most of the time and fail in predictable ways. You cannot simply try harder not to be biased, but you can build habits that catch the common mistakes.',
          },
          {
            kind: 'p',
            text: "Anchoring: the first number you hear pulls every later estimate towards it. A manager says 'this should take about two weeks' before the team has looked at the code. Counter it: write estimates privately before discussing (as in planning poker), and ask for a range instead of one number.",
          },
          {
            kind: 'p',
            text: "Sunk cost: continuing because of what you have already spent, not because of what you will gain. 'We spent six months on this framework, so we cannot switch now.' Ask instead: if we started today, knowing what we know, would we choose this? Only future costs and benefits matter.",
          },
          {
            kind: 'p',
            text: 'Confirmation bias: looking for evidence that supports what you already believe. You suspect the database, so you check only database metrics and skip the network. Counter it: write down what result would change your mind before you look, search for evidence against your idea, and ask a colleague to argue the other side.',
          },
          {
            kind: 'p',
            text: 'Planning fallacy: we underestimate time, cost and risk, even when we know that similar tasks ran late. Counter it with a reference class: look up how long the last five similar tasks really took. Split work into small pieces, give estimates as best, likely and worst cases, and add a buffer.',
          },
          {
            kind: 'list',
            items: [
              'Survivorship bias: we study the startups that succeeded and copy their stack, and we do not see the ones that failed with the same stack.',
              'Shiny object bias: a new technology looks better than it is, because we mostly see the demo.',
              'Groupthink: everybody agrees, so it must be right. Often nobody wanted to be the first to doubt.',
            ],
          },
          {
            kind: 'p',
            text: 'Process beats willpower. Run a pre-mortem: imagine the project failed in six months and list the reasons. Write decision records with the alternatives you rejected. Estimate independently. Nominate a devil’s advocate. Keep a decision journal and check a few decisions after three months.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: before your next estimate, look up the real duration of the last three similar tasks and use that as your starting point.',
          },
        ],
        quiz: [
          q(
            'A team says: we already spent six months on this framework, so we must keep it. Which bias is this?',
            'Sunk cost',
            ['Anchoring', 'Confirmation bias', 'Planning fallacy'],
            'The six months are gone whatever you decide. A good decision compares only the future cost and benefit of each option.',
          ),
          q(
            'Which habit best counters anchoring in estimates?',
            'Everyone writes an estimate privately before the discussion',
            [
              'The most senior person speaks first',
              'Use the first number mentioned to save time',
              'Round every estimate to the nearest week',
            ],
            'Private estimates stop the first spoken number from pulling everyone towards it. Comparing them afterwards shows the real spread of opinion.',
          ),
          q(
            'What is a pre-mortem?',
            'Imagining that the project has failed and listing the reasons before you start',
            [
              'A meeting after an incident to find who is guilty',
              'A budget review before the last payment',
              'A test run on the production database',
            ],
            'Picturing failure in advance makes it safe to voice doubts, and it surfaces risks that optimism would hide.',
          ),
        ],
      },
    ],
  },
  {
    id: 'core-habits',
    title: 'Learning, focus and career habits',
    summary:
      'Practise deliberately, protect deep work, document your impact, build relationships and a public portfolio, and stay healthy.',
    level: 'beginner',
    lessons: [
      {
        id: 'core-habits-learning',
        title: 'Deliberate practice and spaced learning for engineers',
        minutes: 7,
        summary:
          'Learn faster with focused practice, active recall and reviews at growing intervals.',
        blocks: [
          {
            kind: 'p',
            text: 'Years of experience do not equal skill: ten years can be one year repeated ten times. The difference is deliberate practice (Anders Ericsson): work on a specific skill slightly beyond your current ability, with full focus and fast feedback, and repeat the parts you get wrong.',
          },
          {
            kind: 'list',
            items: [
              "Pick a narrow skill: 'write a SQL window function without looking up the syntax' or 'sketch a rate limiter in 30 minutes'.",
              'Aim slightly beyond what is comfortable.',
              'Get feedback: tests, code review, a mentor, or a reference solution to compare with.',
              'Repeat what you failed, in short sessions of 25 to 60 minutes with full focus.',
            ],
          },
          {
            kind: 'p',
            text: 'Passive learning, such as watching videos or re-reading, feels productive but fades fast. Active recall is stronger: close the book and write what you remember, or implement it from memory. Explaining an idea aloud or in a short note (the Feynman technique) shows you exactly where your understanding has gaps.',
          },
          {
            kind: 'p',
            text: 'Spaced repetition means reviewing at growing intervals, for example after one day, three days, one week and one month, just as you are about to forget. The same total time gives much better memory than cramming. Use flashcards (for example Anki) for facts, commands and vocabulary, and schedule repeat practice for skills.',
          },
          {
            kind: 'p',
            text: 'Plan your learning. Aim to be T-shaped: deep in your main area and broad in the neighbouring ones. For the solution architect path that means databases, messaging, cloud and security. Three sessions of 30 minutes a week beat one four-hour Saturday, and one theme per quarter keeps you from spreading too thin.',
          },
          {
            kind: 'p',
            text: 'Learn from your own work too. After each task write three lines: what was hard, what you would do differently, what you learned. Read code written by stronger engineers, including open source projects, and ask why it is structured the way it is.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: book three 30-minute blocks this week for one narrow skill, and turn something you learned today into five flashcards.',
          },
        ],
        quiz: [
          q(
            'Which best describes deliberate practice?',
            'Focused work on a specific skill just beyond your ability, with quick feedback',
            [
              'Repeating tasks you already do well',
              'Watching tutorial videos at double speed',
              'Working long hours on whatever comes up',
            ],
            'Growth needs a specific target at the edge of your ability and feedback that tells you what to fix.',
          ),
          q(
            'What is spaced repetition?',
            'Reviewing at growing intervals, just before you would forget',
            [
              'Reading everything again the night before an exam',
              'Reviewing the same card ten times in a row',
              'Taking long breaks without any review',
            ],
            'Each review at the edge of forgetting strengthens memory more than the same time spent cramming.',
          ),
          q(
            'Which is an example of active recall?',
            'Closing your notes and writing down what you remember',
            [
              'Highlighting the page in yellow',
              'Re-reading the chapter',
              'Listening to the video again',
            ],
            'Pulling information out of memory is what strengthens it. Highlighting and re-reading only feel familiar.',
          ),
        ],
      },
      {
        id: 'core-habits-focus',
        title: 'Deep work and managing interruptions',
        minutes: 7,
        summary: 'Protect focus blocks, handle interruptions politely and work in sprints.',
        blocks: [
          {
            kind: 'p',
            text: 'Deep work, a term from Cal Newport, is focused work on a hard task without distraction. Design, debugging a difficult problem and learning all need it. An interruption costs more than its own length: studies suggest it can take 15 minutes or more to regain full focus.',
          },
          {
            kind: 'list',
            items: [
              'Block one or two focus periods in your calendar at your best time of day, for example 9:00 to 11:00.',
              'Give each block one clear target: finish the retry logic and its tests.',
              'Close chat, email and phone notifications, and set a status such as Focus until 11:00.',
              'Do shallow work (email, chat, small admin) in fixed windows.',
            ],
          },
          {
            kind: 'p',
            text: 'Agree team norms too: core hours without meetings, meetings grouped on two days, written updates by default, and a clear way to flag something urgent, such as a phone call for production issues only. Chat is not a to-do list: if a request takes more than two minutes, it belongs in a ticket.',
          },
          {
            kind: 'p',
            text: "When someone interrupts you, a fair reply keeps the relationship: 'I am in the middle of something. Can I come to you at 11:15?' Most requests are not urgent. Sort them by urgency and importance (the Eisenhower matrix) instead of reacting to whoever speaks first.",
          },
          {
            kind: 'p',
            text: 'Keep a parking-lot list. When a stray idea or task pops into your head, write one line and go back to work. It frees your mind without breaking focus.',
          },
          {
            kind: 'p',
            text: 'Work in short sprints: 25 minutes of work and 5 minutes of break (Pomodoro), or 50 and 10. Take breaks away from the screen. Stop at a point where the next step is obvious and leave yourself a TODO note, so restarting is easy.',
          },
          {
            kind: 'p',
            text: 'Deep work is limited. Three to four hours a day is realistic for most people. If meetings take the rest of the day, guard your best two hours and do not feel guilty about the shallow work that fills the remainder.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: block a 90-minute focus period in your calendar, write its single goal on a sticky note, and put chat on do-not-disturb.',
          },
        ],
        quiz: [
          q(
            'What is a sensible way to protect deep work?',
            'Block a focus period, silence notifications and set one clear goal',
            [
              'Keep chat open so you can answer within a minute',
              'Start every day with email and meetings',
              'Work only late in the evening',
            ],
            'Deep work needs uninterrupted time and a defined target. Constant availability makes both impossible.',
          ),
          q(
            'A colleague interrupts your debugging with a question that is not urgent. What is the best reply?',
            'Agree on a specific time later when you can help',
            [
              'Drop everything every time',
              'Ignore them completely',
              'Tell them to ask someone else',
            ],
            'A specific time respects both their need and your focus, and it keeps the relationship friendly.',
          ),
          q(
            'What is a parking-lot list for?',
            'Writing down stray ideas and tasks so you can return to focus',
            [
              'Planning where to park your car near the office',
              'Listing every meeting you have declined',
              'Keeping the tasks you want to avoid forever',
            ],
            'Writing a stray thought down lets your mind let go of it, so you do not have to act on it now.',
          ),
        ],
      },
      {
        id: 'core-habits-brag',
        title: 'Brag documents and promotion cases',
        minutes: 8,
        summary:
          'Keep a running record of impact and turn it into a promotion case for the next level.',
        blocks: [
          {
            kind: 'p',
            text: 'Good work does not speak for itself. Your manager sees only part of what you do and forgets much of it, and a promotion committee reads a document. A brag document (an idea from Julia Evans) is a running list of your accomplishments that you update every week or two, so at review time you are not trying to remember a whole year.',
          },
          {
            kind: 'list',
            items: [
              'Projects you delivered and their outcome.',
              'Numbers: latency from 800 ms to 200 ms, 30% fewer incidents, onboarding from two weeks to four days.',
              'Things you led, designed or decided.',
              'Mentoring, interviews, talks and documentation.',
              'Help you gave other teams, and thanks or feedback you received, with the date.',
            ],
          },
          {
            kind: 'p',
            text: "Write impact, not activity. Activity: 'Worked on the payment migration.' Impact: 'Led the migration of three payment services to the new gateway with no downtime. Refunds now take one day instead of five.' The pattern is action, result, number and who benefited.",
          },
          {
            kind: 'p',
            text: 'A promotion case is about the next level. It shows that you already work at that level consistently, not that you will be ready one day. Get your company level guidelines, pick three to five pieces of evidence and match each to an expectation such as scope, ambiguity and influence beyond your team. For an architect, that is decisions with a larger blast radius. For a manager, it is results achieved through others.',
          },
          {
            kind: 'list',
            items: [
              'A summary in three sentences: what you ask for and why now.',
              'Three to five key projects, each with the problem, your role, your actions, the impact and links as evidence.',
              'How you grew others: mentoring, hiring, documentation.',
              'Quotes from peers and partners.',
              'Gaps you are working on, which shows honesty.',
            ],
          },
          {
            kind: 'p',
            text: "Share it with your manager regularly so review week holds no surprises. Ask: 'What would I need to show for the next level, and which of my work matches it best?' Ask them to be a sponsor, someone who speaks for you in rooms you are not in.",
          },
          {
            kind: 'p',
            text: 'It is not bragging if it is true. If humility is valued in your workplace, you can state facts neutrally, for example the team and I did this, but still name your own part.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: create a note called Brag document and write down your three best outcomes from the last three months, each with a number.',
          },
        ],
        quiz: [
          q(
            'How often should you update a brag document?',
            'Every week or two, so nothing is forgotten',
            [
              'Once a year before the review',
              'Only after you are promoted',
              'Never, you just remember it',
            ],
            'Details such as numbers, dates and quotes are lost within weeks. Frequent short updates keep the evidence fresh.',
          ),
          q(
            'Which line is written as impact?',
            'Cut the p95 latency of the checkout API from 800 ms to 200 ms',
            [
              'Worked on checkout API performance',
              'Attended all the performance meetings',
              'Was assigned the checkout latency ticket',
            ],
            'It names the action, the result and a number. The other lines describe activity, which says nothing about what changed.',
          ),
          q(
            'What should a promotion case mainly show?',
            'That you already perform at the next level consistently, with evidence',
            [
              'That you have been at the company a long time',
              'That you work longer hours than your peers',
              'That you plan to take more responsibility next year',
            ],
            'Committees promote people who already operate at the higher level. Tenure, hours and promises are not evidence of that.',
          ),
        ],
      },
      {
        id: 'core-habits-network-health',
        title: 'Networking, mentoring, a public portfolio and staying healthy',
        minutes: 10,
        summary:
          'Grow through people and visible work, and keep your health for a career of thirty years.',
        blocks: [
          {
            kind: 'p',
            text: 'Careers grow through people and visible work. Three habits help: build relationships before you need them, help others learn, and make your work visible beyond your own team.',
          },
          {
            kind: 'p',
            text: "Networking is not collecting contacts. It is staying in touch with people who know your work. Have coffee with someone from another team every month, join a meetup, answer a question online, and thank people who helped you and tell them the result. Give first, and ask specific questions such as 'How did you choose between X and Y?' instead of 'Can you get me a job?'",
          },
          {
            kind: 'p',
            text: 'Mentoring others also teaches you. A good mentor asks questions, shares their own mistakes, gives specific feedback and lets the other person make small mistakes. To find a mentor, choose someone one or two steps ahead, bring a topic and a question to every meeting, and follow up with what you did. For the manager path, mentoring is the first practice of leading.',
          },
          {
            kind: 'list',
            items: [
              'Blog: write up a problem you solved, with the trade-offs. One post a quarter is enough.',
              'Talks: start with a ten-minute internal talk or a meetup lightning talk.',
              "Open source: start with documentation fixes, small bug fixes and issues labelled 'good first issue'.",
              'Profile: pin two or three projects with a README that explains the why.',
            ],
          },
          {
            kind: 'p',
            text: 'Share lessons, not secrets. Check your company rules about confidential code, customer names and metrics, and anonymise your examples. Quality matters more than quantity: your future employers will see what you publish.',
          },
          {
            kind: 'p',
            text: 'Stay healthy: a career lasts thirty years or more. Sleep seven to eight hours, since sleep is the best performance tool for your brain. Stand up and walk every hour. Use the 20-20-20 rule: every 20 minutes, look at something about six metres away for 20 seconds. Aim for about 150 minutes of moderate exercise a week and set a time when work stops.',
          },
          {
            kind: 'p',
            text: 'Watch for burnout: constant exhaustion, cynicism and a feeling that nothing you do matters. Act early: talk to your manager or a friend, reduce your load, take real days off, and seek professional help if a low mood lasts. Saying no to the sixth urgent task is part of being sustainable. This is general advice and not medical care.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: send a short thank-you to someone who helped you this year, and put a five-minute walk in your calendar after lunch.',
          },
        ],
        quiz: [
          q(
            'What is a good way to approach networking?',
            'Stay in touch, help first and ask specific questions',
            [
              'Collect as many contacts as you can at an event',
              'Only contact people when you need a job',
              'Send the same request to everyone you know',
            ],
            'Relationships built over time through helpfulness are strong. Asking only when you need something is weak.',
          ),
          q(
            'What is a sensible first open source contribution?',
            'Fixing a documentation error or a small bug labelled good first issue',
            [
              'Rewriting the architecture of the project',
              'Submitting a huge feature without discussing it first',
              'Copying code from another project without credit',
            ],
            'A small, welcome change teaches you the project workflow and builds trust with the maintainers.',
          ),
          q(
            'What does the 20-20-20 rule mean?',
            'Every 20 minutes, look at something about six metres away for 20 seconds',
            [
              'Exercise for 20 minutes on 20 days a month for 20 weeks',
              'Take a 20-minute break after every 20 tickets',
              'Answer 20 emails in 20 minutes',
            ],
            'Looking far away regularly relaxes the eye muscles that tire during long screen work.',
          ),
        ],
      },
    ],
  },
];
