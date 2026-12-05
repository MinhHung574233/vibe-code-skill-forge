import { question as q, type Path } from '@/features/learning/domain/learning';

/** Engineering management lessons: lead, build a team, deliver, and grow people and yourself. */
export const EM_PATHS: readonly Path[] = [
  {
    id: 'em-lead',
    title: 'From engineer to lead',
    summary:
      'The identity shift, delegation, 1:1s, feedback and time management for a first-time lead.',
    level: 'beginner',
    lessons: [
      {
        id: 'em-lead-shift',
        title: 'The identity shift: from doing to enabling',
        minutes: 9,
        summary: 'Your output is now the output of your team, and the three common lead roles.',
        blocks: [
          {
            kind: 'p',
            text: 'As an engineer, you are rewarded for what you build yourself. You write the code, fix the bug, and ship the feature. When you become a lead, the rules change: your output is the output of the whole team. A good week is when your team ships well, even if you wrote no code.',
          },
          {
            kind: 'p',
            text: 'This shift feels strange. Many new leads keep coding the hardest tasks because it feels productive and safe. The result is a bottleneck: everything waits for you, and nobody else grows. Leverage means doing work that makes many people more effective, such as clear priorities, fast decisions, a good code review culture, and removing blockers.',
          },
          {
            kind: 'p',
            text: 'The word lead covers three different roles. They overlap, so check what your company actually means by each title.',
          },
          {
            kind: 'list',
            items: [
              'Tech lead: still writes code. Owns technical direction, design quality and code review for one team. Usually has no formal authority over people, and leads by trust.',
              'Engineering manager (EM): owns the people and the delivery. Hires, runs 1:1s, handles performance and career growth, protects the team from noise. Codes little or not at all.',
              'Staff engineer: a senior individual contributor who solves hard technical problems across teams. Influences through writing, design and example, with no direct reports.',
            ],
          },
          {
            kind: 'p',
            text: 'In an outsourcing company, a team lead often mixes all three: you review code, you talk to the client, and you are asked for the performance review of your teammates. That is normal, but it makes it more important to be clear about which hat you are wearing in each conversation.',
          },
          {
            kind: 'p',
            text: "Common mistakes: staying the best coder on the team and doing the hard tasks yourself; trying to stay everyone's friend and avoiding hard talks; and measuring yourself only by your own tickets. A lead who is always busy and always needed is often a lead who has not yet delegated.",
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: write down your three biggest tasks. For each, ask who else on the team could do it with some help. Pick one and hand it over this week.',
          },
        ],
        quiz: [
          q(
            'You are a new tech lead. The hardest ticket of the sprint is open. What is the best move?',
            'Give it to a capable teammate, agree on the goal, and offer to pair when they are stuck',
            [
              'Take it yourself so the team does not risk failure',
              'Leave it unassigned until someone volunteers',
              'Split it into tiny tasks and tell people exactly how to code each one',
            ],
            'The shift is from doing to enabling. Handing over with support grows the teammate and frees you for work only a lead can do.',
          ),
          q(
            'Which role usually owns hiring, 1:1s and performance reviews?',
            'The engineering manager',
            [
              'The staff engineer',
              'The tech lead, always and without exception',
              'The product owner',
            ],
            'An EM owns people and delivery. A tech lead owns technical direction, and a staff engineer solves hard cross-team technical problems. Titles vary by company, so confirm yours.',
          ),
          q(
            'Your team is late every sprint, and you are the only person who can review code. What does this suggest?',
            'You have become a bottleneck, so train others to review',
            [
              'The team needs to work longer hours',
              'You should review even faster and skip your own tasks',
              'Code review is not important for the team',
            ],
            'When all work flows through one person, the team cannot go faster than that person. Spreading review skills increases the throughput of the whole team.',
          ),
        ],
      },
      {
        id: 'em-lead-delegation',
        title: 'Delegation and the levels of delegation',
        minutes: 9,
        summary: 'How to hand work over so it gets done and people grow.',
        blocks: [
          {
            kind: 'p',
            text: 'Delegation means giving someone the responsibility for an outcome, not just a list of steps. Good delegation saves your time, builds skill in the team, and shows that you trust people. Bad delegation, such as dumping the boring work or checking every line, does the opposite.',
          },
          {
            kind: 'p',
            text: 'A useful model is the seven levels of delegation (from Management 3.0). The levels describe how much decision power you give away. Telling people exactly what to do is level one. Fully delegating a decision is level seven.',
          },
          {
            kind: 'list',
            items: [
              '1. Tell: you decide and announce it.',
              '2. Sell: you decide and explain why, to get buy-in.',
              '3. Consult: you ask for input first, then you decide.',
              '4. Agree: you decide together, as equals.',
              '5. Advise: the team decides, and you give your advice.',
              '6. Inquire: the team decides, and tells you afterwards.',
              '7. Delegate: the team decides, and you do not need to know.',
            ],
          },
          {
            kind: 'p',
            text: 'The right level depends on the person and the risk. A new joiner on a risky production change may need level two or three. A senior engineer on a low-risk tool choice can have level six. Say the level out loud, for example: I would like you to decide, and just tell me what you chose.',
          },
          {
            kind: 'p',
            text: 'When you delegate, be clear on five things: the outcome you want, why it matters, the limits (time, budget, things not to touch), how and when you will check in, and who they can ask for help. Then step back. Check progress at the agreed points, not every hour.',
          },
          {
            kind: 'code',
            code: `Outcome:   Reduce the checkout page load time to under 2 seconds
Why:       Slow checkout loses orders; the client raised it twice
Limits:    Two weeks; do not change the payment API
Check-in:  Short update every Wednesday; show the plan on day 2
Help:      Ask Linh about the cache, and ask me about priorities`,
            caption: 'A delegation brief (copy and adapt it)',
          },
          {
            kind: 'p',
            text: 'Common mistakes: delegating a task but taking back the decision; delegating only the work nobody likes; giving the outcome but no authority, so the person must ask you for every step; and rescuing the person at the first mistake. If it goes wrong, ask what they learned and what support is missing before you take it back.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: pick one task and write a five-line delegation brief like the example. Tell the person which level of decision power they have.',
          },
        ],
        quiz: [
          q(
            'Your senior engineer must pick a logging library. The choice is low risk. Which delegation level fits best?',
            'Level 6 (Inquire): they decide and tell you afterwards',
            [
              'Level 1 (Tell): you pick it and announce it',
              'Level 2 (Sell): you pick it and explain why',
              'Level 3 (Consult): you ask opinions but always decide',
            ],
            'A skilled person facing a low-risk decision can own it. Keeping the decision yourself wastes your time and signals low trust.',
          ),
          q(
            'You delegated a task and the person chose a design you would not have chosen. It meets the goal. What do you do?',
            'Accept it, and share your concerns only as questions or advice',
            [
              'Redo it your way, because you know better',
              'Tell the person to rewrite it without an explanation',
              'Never delegate to that person again',
            ],
            'Delegating an outcome means accepting a different path to it. Overriding the decision teaches people that delegation is fake.',
          ),
          q(
            'Which of these is a sign of weak delegation?',
            'You give the task but not the authority, so they ask you before every step',
            [
              'You explain the outcome and why it matters',
              'You agree on check-in points in advance',
              'You tell them who can help',
            ],
            'Responsibility without authority makes the person a messenger. Good delegation gives both, within clear limits.',
          ),
        ],
      },
      {
        id: 'em-lead-1on1',
        title: 'Running effective 1:1 meetings',
        minutes: 8,
        summary: 'A weekly private conversation that builds trust and catches problems early.',
        blocks: [
          {
            kind: 'p',
            text: 'A 1:1 (one-to-one) is a regular private meeting between you and one person on your team. It is the most useful tool a lead has. It is not a status report. The status is in your task board. The 1:1 is for the person: their worries, their growth, and what is getting in their way.',
          },
          {
            kind: 'p',
            text: 'Hold it every week or every two weeks, for 30 minutes, at a fixed time. Do not cancel it when you are busy. If you cancel, the message is that the person is not a priority. If you must move it, move it, do not drop it.',
          },
          {
            kind: 'p',
            text: 'The person owns the agenda. You can keep a shared document where both of you add topics. A simple structure helps, especially when people are shy or are not used to speaking openly with a manager.',
          },
          {
            kind: 'code',
            code: `1. How are you? (2 min, real answer, not just "fine")
2. Their topics (15 min)
3. Blockers: what is slowing you down?
4. Growth: one skill, one stretch task, one career question
5. Feedback both ways: one thing I could do better for you
6. Actions: who does what by next time (write them down)`,
            caption: 'A simple 1:1 agenda',
          },
          {
            kind: 'list',
            items: [
              'Ask open questions: What is on your mind? What would make your week easier? What are you proud of lately?',
              'Listen more than you talk. Aim for them to speak about 70 percent of the time.',
              "Take short notes and follow up on actions. Remembering their child's exam or their hard bug shows you care.",
              'Hold it in a private space or a call with the camera on. Do not check your phone.',
            ],
          },
          {
            kind: 'p',
            text: 'In many Vietnamese teams, people are polite and avoid saying bad news to someone senior. Do not expect honesty in the first meeting. Build safety slowly: share your own mistakes, thank them when they raise a problem, and never punish bad news. It can take months, and that is normal.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: turning it into a status meeting, doing all the talking, cancelling often, giving advice before you understand the problem, and forgetting the actions you promised. A 1:1 where you only ask about tickets teaches people to hide problems.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: book a recurring 30-minute slot with each teammate, and ask in the first one: What is one thing I could stop or start doing that would help you?',
          },
        ],
        quiz: [
          q(
            'In your 1:1, your teammate answers every question with: fine, no problem. What is the best response?',
            'Keep the habit, ask more specific questions, and share a small mistake of your own to build safety',
            [
              'Cancel future 1:1s because there is nothing to discuss',
              'Tell them they must be more honest, or you will note it in the review',
              'Switch to a weekly status report',
            ],
            'Trust takes time, especially with a senior person. Specific questions and your own openness make it safer to speak. Pressure or cancelling makes silence worse.',
          ),
          q(
            'Who should own the agenda of a 1:1?',
            'The team member, with the lead adding topics too',
            ['Only the lead', 'The client', 'Nobody, since it should be unplanned'],
            'The 1:1 is for the person, so they decide what matters most. The lead adds items such as feedback or growth, but should not take over the time.',
          ),
          q(
            'You are very busy this week. What should you do with your 1:1s?',
            'Keep them, or move them to another time the same week',
            [
              'Cancel them all and make up for it next month',
              'Replace them with a group chat message',
              'Cancel the ones with senior people because they need less help',
            ],
            'Reliable 1:1s show that people matter. Repeated cancelling teaches people that their concerns come last.',
          ),
        ],
      },
      {
        id: 'em-lead-feedback',
        title: 'Giving and receiving feedback',
        minutes: 9,
        summary: 'The SBI model and caring directly, so feedback is specific and kind.',
        blocks: [
          {
            kind: 'p',
            text: "Feedback is information about the effect of someone's behaviour, given so they can keep doing what works or change what does not. Without feedback, people guess how they are doing. Most of the time they guess too negatively, or they are surprised at review time.",
          },
          {
            kind: 'p',
            text: 'A simple, well-known tool is the SBI model from the Center for Creative Leadership. SBI stands for Situation, Behavior, Impact. You describe when and where it happened, what you saw or heard (facts, not opinions), and what effect it had.',
          },
          {
            kind: 'code',
            code: `Situation: In yesterday's sprint review,
Behavior:  you explained the new caching design with a diagram and answered every question calmly.
Impact:    The client approved the plan on the spot, and the junior engineers understood it.

Situation: In Tuesday's code review,
Behavior:  you wrote "this is wrong" on three comments without saying why.
Impact:    Minh felt discouraged and fixed the code without learning the reason.`,
            caption: 'Two SBI examples: one positive, one corrective',
          },
          {
            kind: 'p',
            text: 'Notice what is missing: no labels such as lazy or careless, no guessing about motives. Describe what a camera would record. Then listen. The person may have context you do not have, and the conversation, not the speech, is where change starts.',
          },
          {
            kind: 'p',
            text: "Kim Scott's idea of radical candor, in plain terms, is to care personally and challenge directly at the same time. If you challenge without caring, you are harsh. If you care but never challenge, you are being nice but not helpful: people stay stuck because you did not tell them the truth. The goal is to be kind and clear.",
          },
          {
            kind: 'list',
            items: [
              'Give feedback soon, ideally within a few days, while both of you remember.',
              'Give corrective feedback in private and praise in a way the person prefers. Some people dislike public praise.',
              'Focus on one or two things, not a long list of everything wrong.',
              'Ask for their view first: How do you think it went?',
              'Agree on one next step, and check back later.',
            ],
          },
          {
            kind: 'p',
            text: 'Receiving feedback is a skill too, and as a lead you must model it. When someone gives you feedback, say thank you, ask for an example, and do not defend yourself at once. Later, tell them what you will change. People give honest feedback again only to people who respond well. In Vietnamese workplaces, juniors rarely correct a senior openly, so ask directly and ask often.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: give one piece of specific positive feedback with SBI to a teammate, and ask one person: what is one thing I could do better as your lead?',
          },
        ],
        quiz: [
          q(
            'Which sentence follows the SBI model best?',
            "In Monday's stand-up, you interrupted Hoa twice, and she stopped sharing her idea",
            [
              'You are always rude in meetings',
              'You have a bad attitude toward teammates',
              'People say you do not listen',
            ],
            'It names the situation, the observable behaviour and the impact. The others are labels or rumours, which people can only argue with.',
          ),
          q(
            'A teammate keeps merging code without tests. You like them, and you never mention it to avoid upsetting them. In radical candor terms, what is this?',
            'Caring without challenging: kind, but not helpful',
            [
              'Radical candor: you care and challenge',
              'Harshness: you challenge without caring',
              'Delegation at level seven',
            ],
            'Avoiding the truth to protect feelings leaves the person unaware of the problem. Caring includes saying clearly what needs to change.',
          ),
          q(
            'A teammate tells you that your code review comments sound harsh. What is your best first response?',
            'Thank them, ask for an example, and think about what to change',
            [
              'Explain that you are only being honest and they are too sensitive',
              'Agree quickly and change the subject',
              'Ask who else complained',
            ],
            'Responding well keeps feedback coming. Defending yourself or hunting for the source teaches people to stay quiet.',
          ),
        ],
      },
      {
        id: 'em-lead-time',
        title: 'Managing your time: maker and manager schedules',
        minutes: 8,
        summary: 'Protect focus time while staying available for people.',
        blocks: [
          {
            kind: 'p',
            text: 'Paul Graham described two kinds of schedules. A maker schedule, used by programmers, needs long blocks of uninterrupted time of half a day or more. A manager schedule is cut into one-hour slots, and a meeting is simply how work happens. A lead lives in both worlds, and the two clash.',
          },
          {
            kind: 'p',
            text: "One meeting in the middle of the afternoon can destroy a maker afternoon. Remember this for your team too: each interruption you cause costs more than the minutes it takes. Protecting your team's focus time is part of your job.",
          },
          {
            kind: 'list',
            items: [
              'Batch your meetings: put them in the same half-day, so the other half is free.',
              'Block focus time in your calendar and treat it like a meeting with someone important.',
              'Set office hours: a fixed window when people can drop in with questions.',
              'Prefer writing for updates that do not need discussion. A short message beats a 30-minute meeting.',
              'Decline meetings without an agenda or without a clear reason for you to be there.',
            ],
          },
          {
            kind: 'p',
            text: 'To decide what to do first, use the Eisenhower matrix: sort tasks by urgent and important. Important and urgent: do now. Important but not urgent, such as 1:1s, hiring, and growing people: schedule it, because this is the work that new leads skip. Urgent but not important: delegate or shorten. Neither: drop.',
          },
          {
            kind: 'p',
            text: 'Be honest about code. You can still code, but do it on tasks that are not on the critical path, such as tooling, a prototype, or a small fix. If your code is blocking the sprint, you are the bottleneck again, because meetings will interrupt you and the team will wait.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: answering every chat message at once, which trains people to depend on you; saying yes to every request; having no time left for the important but quiet work; and working late every night to cover it. Overload is not a badge of honour. It is a sign that something needs to change.',
          },
          {
            kind: 'tip',
            text: "Do this tomorrow: open next week's calendar, block two focus blocks of two hours each, and move one recurring meeting to a day that already has meetings.",
          },
        ],
        quiz: [
          q(
            'Your team complains that they are interrupted all day, and you are the source of many interruptions. What helps most?',
            'Batch meetings into set times and agree on quiet focus blocks for the team',
            [
              'Hold more short stand-ups through the day',
              'Ask the team to respond to chat within one minute',
              'Cancel all meetings forever',
            ],
            'Batching meetings and defending focus time protects the long blocks makers need. Cancelling everything removes coordination, and quick replies add more interruption.',
          ),
          q(
            'Which task do new leads most often skip, although it is important but not urgent?',
            'Regular 1:1s and career conversations',
            [
              'Fixing a production outage',
              'Replying to a client message marked urgent',
              'Approving a small pull request',
            ],
            'Nothing forces you to do people work today, so it slides. Scheduling it in advance is the fix.',
          ),
          q(
            'You are the lead and also the only person on the critical-path feature. Meetings keep cutting your afternoons. What is the better setup?',
            'Give the critical feature to someone else, and keep yourself on work that can tolerate interruption',
            [
              'Work on the critical feature at night and weekends',
              'Skip the meetings with your own team',
              'Tell the client the date will slip, with no plan',
            ],
            'A lead with an interruptible schedule should not own the critical path. Moving it protects the delivery and grows someone else.',
          ),
        ],
      },
    ],
  },
  {
    id: 'em-team',
    title: 'Building and running a team',
    summary:
      'Hiring, onboarding, team health, motivation, conflict and remote work across cultures.',
    level: 'intermediate',
    lessons: [
      {
        id: 'em-team-hiring',
        title: 'Hiring: design the role, interview fairly, close well',
        minutes: 10,
        summary: 'A hiring process that is fair, repeatable and good at predicting success.',
        blocks: [
          {
            kind: 'p',
            text: 'A bad hire costs months of lost time for the team, and a good hire can lift everyone. Hiring is one of the most important things a lead does, so treat it like an engineering problem: define what you need, build a process, and measure how well it works.',
          },
          {
            kind: 'p',
            text: 'Start with job design. Before writing a job post, answer: what will this person own in the first year? What skills are must-have and which can be learned on the job? Write 4 to 6 outcomes and a few real requirements. A long list of required technologies keeps good candidates away, especially people who underrate themselves.',
          },
          {
            kind: 'p',
            text: 'Use structured interviews. Ask every candidate for the same role the same core questions, and score the answers with a simple rubric agreed beforehand. Research on hiring has long shown that structured interviews predict job performance better than free conversations. They also reduce bias, because you compare answers, not impressions.',
          },
          {
            kind: 'list',
            items: [
              'Technical skill: a realistic task, such as reviewing a short pull request or extending a small service, not a puzzle trick.',
              'Collaboration: a behavioural question such as Tell me about a time you disagreed with a teammate. What happened?',
              'Learning: Tell me about something you learned recently, and how.',
              'Score each area from 1 to 4 right after the interview, before you talk to other interviewers.',
            ],
          },
          {
            kind: 'p',
            text: 'Know the common biases. Similarity bias makes us prefer people like us, from our school or our hometown. The halo effect lets one strong point, like a famous company, colour everything else. Confirmation bias makes us look for proof of our first impression. Writing your score before the discussion and using the same questions are the best defences.',
          },
          {
            kind: 'p',
            text: 'Closing a candidate is about respect and speed. In a hot market, a good candidate may have three offers. Reply within days, be open about salary range, explain the real work and the team, and let the candidate talk to a future teammate. Do not oversell. A candidate who joins with false expectations leaves in six months. Always give a clear, kind answer to people you reject.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: write the five questions you always ask in interviews and a 1-to-4 rubric for each. Use the same sheet for the next candidate.',
          },
        ],
        quiz: [
          q(
            'Two candidates finish interviews. One came from a famous company and was very confident. Your rubric scores say the other answered better. What should you do?',
            'Trust the rubric scores and look for evidence, because the famous name may be a halo effect',
            [
              'Hire the confident candidate, because confidence matters most',
              'Ask a different set of questions to the second candidate',
              'Make the decision by a coin toss',
            ],
            'Structured scoring protects you from the halo effect and gut feeling. Different questions for each person make the comparison unfair.',
          ),
          q(
            'Why are structured interviews preferred?',
            'Same questions and a scoring rubric make comparison fairer and predict performance better',
            [
              'They are shorter, so candidates can leave sooner',
              'They let each interviewer follow personal taste',
              'They remove the need to check references',
            ],
            'Consistency is the key. The same questions and a shared rubric reduce personal bias and give you data to compare.',
          ),
          q(
            'A strong candidate says they have another offer and need an answer this week. What is the best approach?',
            'Move fast, be honest about salary and the real work, and let them meet a future teammate',
            [
              'Ignore the deadline and follow the normal slow process',
              'Promise a project or a title that you cannot guarantee',
              'Withdraw the offer because they are negotiating',
            ],
            'Speed and honesty win trust. Empty promises bring the person in, but they cause early resignations and damage your credibility.',
          ),
        ],
      },
      {
        id: 'em-team-onboarding',
        title: 'Onboarding new people: the 30-60-90 plan',
        minutes: 8,
        summary: 'Help a new teammate become productive and feel they belong.',
        blocks: [
          {
            kind: 'p',
            text: 'Onboarding is how a new person goes from a stranger to a trusted teammate. Teams without a plan often leave the person alone with a long document and a broken laptop. The first weeks decide how fast they become productive, and many people decide in this period whether they will stay.',
          },
          {
            kind: 'p',
            text: 'A 30-60-90 plan splits the first three months into steps with a clear goal for each. It sets shared expectations, so the new person knows what good looks like and you know when to help.',
          },
          {
            kind: 'code',
            code: `Before day 1: laptop, accounts and access ready; a buddy chosen; first-week plan sent.
Days 1-30 (learn): meet the team and the client context; set up the dev environment; ship one small change to production.
Days 31-60 (contribute): own a small feature with a reviewer; join code reviews; take part in on-call shadowing.
Days 61-90 (own): lead a medium task from design to release; suggest one improvement to the team; agree goals for the next quarter.`,
            caption: 'A 30-60-90 plan for a new developer',
          },
          {
            kind: 'list',
            items: [
              'Assign a buddy: a peer, not the manager, who answers small questions and explains how things really work.',
              'Get the first small win early: a safe change in production in the first week or two builds confidence.',
              'Write down the setup steps and fix the document as the newcomer finds mistakes. A new person is your best tester of the docs.',
              'Meet weekly in the first month, and ask: What was confusing? What would have helped?',
            ],
          },
          {
            kind: 'p',
            text: 'Explain the unwritten rules too: how decisions are made, who to ask, how to disagree, what working hours really are, and how the client behaves. In outsourcing projects, people also need to know the client context: who the client contacts are, what they care about, and what has gone wrong in the past.',
          },
          {
            kind: 'p',
            text: 'At day 90, hold a review: what went well, what was hard, and what the next steps are. Ask for honest feedback about the onboarding itself and improve it for the next person. Treat onboarding like a product that you keep improving.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: no plan on day one, giving a huge task with no support, expecting full speed in two weeks, and forgetting that a senior hire from another company still needs to learn your context.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: pick the next person who joins (or recently joined) and write three goals each for days 30, 60 and 90. Share them and ask what they would change.',
          },
        ],
        quiz: [
          q(
            'A new developer started on Monday. By Wednesday they have no access to the repo and nobody has talked to them. What was missing?',
            'A preparation checklist before day one and an assigned buddy',
            ['A stricter probation rule', 'A longer job description', 'A bigger first task'],
            'Access, tools and a friendly contact should be ready before the person arrives. Without this, the first days are wasted and the person feels unwelcome.',
          ),
          q(
            "What is the main purpose of the first small production change in a new hire's first weeks?",
            'To build confidence and learn the full path from code to release',
            [
              'To test whether they will make mistakes',
              'To reduce the sprint backlog quickly',
              'To avoid pair programming',
            ],
            'A safe first release teaches the pipeline, the review process and the tools, and it gives an early win that builds confidence.',
          ),
          q(
            'Why should you ask the new person to fix the setup documentation as they follow it?',
            'They see the gaps that experienced people no longer notice, and the next person benefits',
            [
              'It keeps them busy while you work',
              'It proves they can write English',
              'It replaces the need for a buddy',
            ],
            'Experts forget what is hard for beginners. A newcomer is the best test of whether the documents work.',
          ),
        ],
      },
      {
        id: 'em-team-safety',
        title: 'Team health, psychological safety and motivation',
        minutes: 10,
        summary: 'Create a team where people speak up, and understand what truly motivates them.',
        blocks: [
          {
            kind: 'p',
            text: 'Psychological safety is the shared belief that you will not be punished or embarrassed for asking a question, admitting a mistake, or disagreeing. The term comes from the researcher Amy Edmondson. Google Project Aristotle also found it was the most important factor in effective teams.',
          },
          {
            kind: 'p',
            text: 'Without safety, people hide mistakes until they become incidents. A junior engineer sees a wrong design but says nothing because the architect is senior. A team with safety is not a team that is always nice. People still have strong debates, but they feel safe to be wrong.',
          },
          {
            kind: 'list',
            items: [
              'Go first: admit your own mistakes and say I do not know when it is true.',
              'Thank people who bring bad news. Never react with anger, or the news will stop coming.',
              'Ask for opinions from quiet people first, and invite disagreement: What could go wrong with this plan?',
              'Treat failures as lessons about the system, not about a person (see blameless post-mortems in the delivery path).',
            ],
          },
          {
            kind: 'p',
            text: 'Safety alone does not make people want to work hard. For motivation, a useful model is from Daniel Pink: autonomy, mastery and purpose. Research on knowledge work supports the idea that once pay is fair, these three matter more than extra rewards.',
          },
          {
            kind: 'list',
            items: [
              'Autonomy: let people choose how to solve a problem, and some of their own tools and schedule.',
              'Mastery: give work that stretches people a little, with feedback, and time to learn.',
              'Purpose: explain who the software helps and why this task matters, not only the ticket number.',
            ],
          },
          {
            kind: 'p',
            text: 'Recognition is part of motivation. Good recognition is specific, timely and sincere: Thanks for staying with the migration bug until it was fixed. It saved us a release. Ask people how they like to be recognised, since some prefer a private note to applause. Do not give the same praise to everyone, because people notice.',
          },
          {
            kind: 'p',
            text: 'Check team health regularly. A simple way is a short anonymous survey every month with a few statements such as I can disagree with my teammates and I feel the work is fair, scored 1 to 5. Look at the trend and talk about it in the retrospective.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: in your next meeting, say one thing you got wrong this month and what you learned. Notice who speaks after you.',
          },
        ],
        quiz: [
          q(
            "A junior developer notices a security problem in the architect's design but says nothing in the meeting. What most likely explains this?",
            'Low psychological safety: speaking up feels risky',
            [
              'The junior developer does not care about quality',
              'The design is certainly perfect',
              'The meeting was too short',
            ],
            'When people fear embarrassment or punishment, they stay quiet even about serious risks. Leaders fix this by making disagreement safe.',
          ),
          q(
            'Which of these is the best example of specific recognition?',
            'Thanks Lan for writing the migration runbook; it let us switch in 20 minutes without errors',
            [
              'Great job, everyone, as always',
              'Lan is a star and everyone should be like her',
              'Nice work this quarter',
            ],
            'Specific praise names the action and its effect, so the person knows what to repeat. General praise is quickly ignored.',
          ),
          q(
            'According to the autonomy, mastery and purpose model, which change most likely raises motivation on your team?',
            'Explain the user problem behind the feature and let the team choose the implementation',
            [
              'Give a small bonus for every closed ticket',
              'Specify every technical detail in the task description',
              'Publish a ranking of who closed the most tickets',
            ],
            'Purpose and autonomy come from understanding the why and owning the how. Ticket bonuses and rankings push people toward quantity and competition.',
          ),
        ],
      },
      {
        id: 'em-team-conflict',
        title: 'Conflict and difficult personalities',
        minutes: 9,
        summary: 'Handle disagreements early and work with people who are hard to work with.',
        blocks: [
          {
            kind: 'p',
            text: "Conflict is normal in any team that cares about its work. Conflict about ideas is healthy: it produces better designs. Conflict about people, such as blame, contempt or silent anger, is harmful. A lead's job is to keep the first kind and stop the second.",
          },
          {
            kind: 'p',
            text: 'Act early. Small tensions grow quickly, especially in a culture where people avoid open disagreement. Signs are: two people who stop talking, sarcastic comments in code review, a long pull request thread, or people asking to change teams. Do not wait and hope it passes.',
          },
          {
            kind: 'p',
            text: 'A practical approach for a conflict between two teammates has four steps.',
          },
          {
            kind: 'list',
            items: [
              'Talk to each person alone first. Listen without judging, and ask what outcome they want.',
              'Separate the facts from the story. What happened, what did each person understand, and what did each assume about the other?',
              'Bring them together if both agree. Set the rule: describe the effect on you, and do not attack the person.',
              'Agree on one or two concrete changes, write them down, and follow up in a week.',
            ],
          },
          {
            kind: 'p',
            text: 'For technical disagreements, use a clear decision process. Give each side time to write their case, name the criteria (cost, risk, time), and decide with a named decision maker. The phrase disagree and commit means the team accepts the decision and supports it fully, even if some people preferred another option. Without a decision maker, arguments repeat for weeks.',
          },
          {
            kind: 'p',
            text: 'Difficult personalities need careful handling. Look for the need behind the behaviour. The brilliant jerk who is rude in reviews may be proud of quality but has no empathy. The silent expert may fear mistakes. The person who always says yes and then does not deliver may be afraid to say no. Give direct feedback with SBI, set clear expectations, and show what changes. A person who is technically strong but harms the team is still a problem, and the team will notice if you ignore it.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: avoiding the topic for months, taking sides before hearing both people, discussing the conflict in public, and promising confidentiality that you cannot keep when someone is being harassed. Harassment or discrimination is not a conflict to mediate. Follow your company policy and involve HR.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: think of a tension in your team that you have been avoiding. Book a private chat with one person this week and ask: What would a good outcome look like for you?',
          },
        ],
        quiz: [
          q(
            'Two developers have stopped speaking to each other after an argument in code review. What is the best first step?',
            'Talk to each of them privately and listen to what they want',
            [
              'Wait a month to see whether it fixes itself',
              'Announce in the team chat who was wrong',
              'Move one of them to another team immediately',
            ],
            'Private listening gives you both sides without public embarrassment. Waiting lets the problem grow, and public blame makes it worse.',
          ),
          q(
            'Two engineers argue for weeks about which database to use, and both have strong points. What should the lead do?',
            'Ask each to write their case against clear criteria, then decide, and ask everyone to disagree and commit',
            [
              'Let the argument continue until one person gives up',
              'Pick the more senior person without any explanation',
              'Use both databases to keep everyone happy',
            ],
            'A clear criteria-based decision with a named decision maker ends the loop. Running both databases adds cost and complexity just to avoid a choice.',
          ),
          q(
            'A strong engineer often makes sarcastic comments about teammates. The team is starting to avoid asking them for help. What should you do?',
            'Give direct SBI feedback, set a clear expectation, and follow up',
            [
              'Ignore it because their technical skill is rare',
              'Tell the team to be less sensitive',
              'Wait for the annual review to mention it',
            ],
            'Behaviour that harms the team needs to be addressed soon and clearly, no matter how skilled the person is. Ignoring it tells the team that the behaviour is accepted.',
          ),
        ],
      },
      {
        id: 'em-team-remote',
        title: 'Remote, hybrid and cross-cultural teams',
        minutes: 9,
        summary: 'Work well across time zones, languages and client cultures.',
        blocks: [
          {
            kind: 'p',
            text: 'Many Vietnamese teams work with clients in Japan, Europe, Australia or the United States. The team may also be remote or hybrid, with some people at home and some at the office. This brings real benefits, but it adds risks: slow feedback, misunderstanding and a feeling of distance.',
          },
          {
            kind: 'p',
            text: "The first rule is to write things down. Remote work runs on clear writing. Decisions, requirements and meeting notes should be in a shared place, not only in chat or in someone's head. Good written communication helps people who think more slowly in English or who join from different time zones.",
          },
          {
            kind: 'list',
            items: [
              'Agree on overlap hours: a window of two to four hours when everyone is online for questions and meetings. Keep the rest for focused work.',
              'Rotate unfriendly meeting times so the same people do not always join late at night.',
              'Prefer asynchronous work: write a clear message with context, the question and the deadline, so the other side can answer without a call.',
              'Record decisions in a shared document, and send a short summary after each meeting.',
              'Use video for relationship moments such as 1:1s and retrospectives. Meet in person once or twice a year if you can.',
            ],
          },
          {
            kind: 'p',
            text: 'Cultures differ in how direct people are. In some cultures, such as the Netherlands, Germany or the United States, people say no clearly and expect a direct answer. In others, including Japan and often Vietnam, a polite yes may mean I heard you, and disagreement is shown in softer ways. Erin Meyer describes this in The Culture Map. Neither style is wrong, but the difference can cause trouble.',
          },
          {
            kind: 'p',
            text: 'In practice, do not accept a quiet yes as a promise. Ask open questions: What risks do you see? What would make this hard? Repeat the agreement in writing: To confirm, we will deliver X by Friday. Please tell me if anything is unclear. Teach your team to say clearly when a deadline is not realistic, and make sure the client sees that early warning as helpful, not as failure.',
          },
          {
            kind: 'p',
            text: 'In a hybrid team, watch for two-tier treatment. People in the office get more visibility and more chances for projects, and remote people feel forgotten. Run meetings so that each person has their own camera, not a group in one room, and write notes for people who were not there.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: scheduling all meetings at your convenience, using local idioms and slang that non-native speakers do not know, treating silence as agreement, and measuring people by being online rather than by results.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: after your next client meeting, send a three-line written summary of decisions and open questions, and ask the client to correct anything wrong.',
          },
        ],
        quiz: [
          q(
            'A client in Europe says Yes, that should be possible about a deadline, but your team sees a serious risk. What is the best response?',
            'Explain the risk clearly and early, with options, and confirm the agreed plan in writing',
            [
              'Say nothing and hope the team will manage',
              'Wait until the day before the deadline to report it',
              'Reduce quality silently to meet the date',
            ],
            'Early, direct warning with options is useful to almost every client. Hiding the risk makes the problem larger and damages trust when it appears.',
          ),
          q(
            'Your team in Vietnam and a client in the United States meet every Monday at 9 pm local time. What is the fair improvement?',
            'Rotate the meeting time and move routine updates to written asynchronous notes',
            [
              'Always use the same late hour so it becomes a habit',
              'Cancel the meeting and stop all communication',
              'Ask the junior developers to attend alone',
            ],
            "Sharing the inconvenience and replacing routine meetings with writing respects everyone's time. A fixed late meeting causes tiredness and resentment.",
          ),
          q(
            'In a hybrid meeting, five people sit in one room around one laptop and three join online. What problem is most likely?',
            'The remote people cannot see or hear well and are left out of the discussion',
            [
              'The people in the room will become bored',
              'The meeting will end too early',
              'The notes will be too detailed',
            ],
            'One camera for a group makes remote people second class. Giving each person their own camera and writing notes keeps the meeting fair.',
          ),
        ],
      },
    ],
  },
  {
    id: 'em-delivery',
    title: 'Delivery, planning and stakeholders',
    summary:
      'Plan honestly, prioritise, measure without gaming, handle incidents and work with the business.',
    level: 'intermediate',
    lessons: [
      {
        id: 'em-delivery-planning',
        title: 'Planning and estimation: capacity, buffers, uncertainty',
        minutes: 10,
        summary:
          'Make plans that survive contact with reality, and talk honestly about uncertainty.',
        blocks: [
          {
            kind: 'p',
            text: "Software estimates are often wrong, and this is not because developers are careless. Every project includes things nobody knows yet. The planning fallacy is the human habit of imagining the best case and forgetting delays. Hofstadter's law says it jokingly: a task always takes longer than you expect, even when you take this law into account.",
          },
          {
            kind: 'p',
            text: 'Start with capacity, which is how much work the team can really do. A team of 5 people in a 10-day sprint does not have 50 person-days. Subtract public holidays, leave, meetings, support work and time for code review. Then plan with a realistic figure. In practice, the share left for planned feature work is often much lower than the calendar total, so measure your own team instead of guessing.',
          },
          {
            kind: 'list',
            items: [
              'Use ranges, not single numbers: 3 to 6 days says more than 4 days, because it shows the uncertainty.',
              'Break big items into small pieces. Small tasks are easier to estimate, and a surprise stays small.',
              'Compare with finished work: this is like the invoice export, which took about a week.',
              'Let the people who do the work estimate it, and ask for the reasons behind the biggest differences.',
              'Use your own history: how much did the team finish in the last five sprints? That is a better forecast than hope.',
            ],
          },
          {
            kind: 'p',
            text: "Add a buffer for the unknown, and be open about it. A buffer is time kept for risks and surprises. It is better to protect the whole project with one visible buffer at the end than to hide small safety margins in every task, because people use all the time they are given (Parkinson's law). The cone of uncertainty describes the same fact: early in a project the estimate can be several times too high or too low, and it narrows as you learn.",
          },
          {
            kind: 'p',
            text: 'Estimates are not commitments. When a stakeholder asks for a date, give a range with a confidence level and the main assumptions: We think it is between 6 and 9 weeks, if the client approves the design by the end of next week. Update it when the assumptions change, and tell people early. A date moved early is a conversation, and a date moved at the last minute is a crisis.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: planning at 100 percent of capacity, treating an estimate as a promise, estimating a task with unknowns without first doing a small spike (a short time-boxed experiment to learn), and punishing people when an honest estimate turns out wrong. If people are punished for being wrong, they will pad the numbers and hide bad news.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: look at your last five sprints. Write down how much the team planned and how much it finished. Use the finished average as the starting point of your next plan.',
          },
        ],
        quiz: [
          q(
            'Your team has 5 developers and a 10-day sprint. You plan 50 person-days of work, and the team finishes about 60 percent every sprint. What is wrong?',
            'The plan ignores real capacity: meetings, support, reviews and leave',
            [
              'The developers are lazy and need pressure',
              'The sprint should be exactly 50 days long',
              'Estimates should always be single numbers',
            ],
            'A consistent 60 percent tells you what the team can really do. Plan from the measured figure instead of the calendar total.',
          ),
          q(
            'A manager asks: When will the new reporting module be done? You know little about the data source yet. Which answer is best?',
            'Probably 6 to 9 weeks, assuming the data source is stable, and I will update you after a two-day spike',
            [
              'Exactly 7 weeks, no matter what happens',
              'I cannot say anything about it',
              'Two weeks, to look confident',
            ],
            'A range with assumptions and a plan to learn more is honest and useful. A false exact date or a refusal helps nobody.',
          ),
          q(
            'Why is one visible project buffer usually better than a small hidden margin in every task?',
            'Work expands to fill the time given, so hidden margins get used up while a shared buffer remains available',
            [
              'It makes the plan look shorter to clients',
              'It removes the need for any estimates',
              'It means the team can stop tracking progress',
            ],
            "This is Parkinson's law at work. A shared buffer is spent only where surprises really occur, and everyone can see how much is left.",
          ),
        ],
      },
      {
        id: 'em-delivery-priority',
        title: 'Prioritisation and goals: RICE, saying no, OKRs',
        minutes: 10,
        summary: 'Choose what to do first, say no with a reason, and link work to clear goals.',
        blocks: [
          {
            kind: 'p',
            text: 'A team can do many things but not everything. Prioritising means choosing what to do first and also what not to do. Without it, everything is urgent, the team switches tasks all day, and nothing is finished well.',
          },
          {
            kind: 'p',
            text: 'The simplest tool is an impact and effort grid. For each idea, ask how much value it brings (impact) and how much work it needs (effort). High impact and low effort come first: quick wins. High impact and high effort are big bets, so plan them carefully. Low impact and low effort are fill-ins. Low impact and high effort are usually a no.',
          },
          {
            kind: 'p',
            text: 'RICE is a more detailed scoring method from Intercom. It uses four numbers. Reach is how many people are affected in a period. Impact is how much each person is affected, on a simple scale. Confidence is how sure you are about your numbers, as a percentage. Effort is the work needed in person-weeks. The score is Reach times Impact times Confidence, divided by Effort.',
          },
          {
            kind: 'code',
            code: `Idea A: self-service password reset
  Reach 2000 users/quarter, Impact 1, Confidence 80%, Effort 3 person-weeks
  Score = 2000 x 1 x 0.8 / 3 = 533

Idea B: new dashboard theme
  Reach 5000 users/quarter, Impact 0.25, Confidence 50%, Effort 4 person-weeks
  Score = 5000 x 0.25 x 0.5 / 4 = 156

Do A first. The numbers are estimates, so use the score to start a discussion, not to end it.`,
            caption: 'A RICE example with two ideas',
          },
          {
            kind: 'p',
            text: 'Saying no is part of the job. A good no has a reason, a context and, when possible, an option: We cannot add the export feature this sprint, because we committed to the payment fix, which affects all users. If the export is more important, tell us what we should drop, or we can plan it for the next sprint. This is not a refusal of the person. It shows the trade-off, so the other side can decide with full information.',
          },
          {
            kind: 'p',
            text: 'OKRs (Objectives and Key Results) connect daily work to goals. An objective is a short, inspiring direction, such as Make checkout fast and reliable. Key results are two to four measurable results that show if you reached it, for example, reduce the median checkout time from 6 to 3 seconds, and keep payment errors under 0.5 percent. Andy Grove created the idea at Intel, and John Doerr spread it.',
          },
          {
            kind: 'p',
            text: 'Common mistakes with goals: key results that are only a list of tasks (launch the new page), too many objectives (more than three), using OKRs as a performance score for individuals, and writing them once and forgetting them. Review progress every few weeks, and be ready to drop a goal that no longer matters.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: list everything your team is working on. Pick the three that serve your top goal, and write down one thing you will stop or postpone.',
          },
        ],
        quiz: [
          q(
            'A sales manager asks for a new feature in the middle of the sprint, while the team is fixing a payment bug that affects all users. What is the best answer?',
            'Explain the trade-off, and ask what should be dropped if the new feature is more important',
            [
              'Accept it silently and work extra hours',
              'Refuse without any explanation',
              'Promise to do both and decide later',
            ],
            'Showing the trade-off lets the business choose with full information. Silent acceptance or a flat no both hide the real cost.',
          ),
          q(
            'Using RICE, idea X has Reach 1000, Impact 2, Confidence 50 percent and Effort 4 person-weeks. What is its score?',
            '250',
            ['500', '1000', '4000'],
            '1000 x 2 x 0.5 / 4 = 250. Reach, Impact and Confidence are multiplied, and the result is divided by Effort.',
          ),
          q(
            'Which of these is a well-written key result?',
            'Reduce the median checkout time from 6 seconds to 3 seconds',
            [
              'Launch the new checkout page',
              'Work hard on checkout speed',
              'Make everyone happy about checkout',
            ],
            'A key result is a measurable outcome with a starting point and a target. A task or a vague wish cannot show whether you succeeded.',
          ),
        ],
      },
      {
        id: 'em-delivery-metrics',
        title: "Delivery metrics: DORA, cycle time and Goodhart's law",
        minutes: 9,
        summary: 'Measure the health of delivery without turning the numbers into a weapon.',
        blocks: [
          {
            kind: 'p',
            text: 'You cannot improve what you cannot see, but the wrong numbers can harm a team. Good metrics help a team see where delivery is slow or risky. Bad metrics make people fear the numbers and game them.',
          },
          {
            kind: 'p',
            text: 'The DORA research program (DevOps Research and Assessment, now part of Google) studied thousands of teams and found four measures that describe software delivery performance. They are known as the four keys.',
          },
          {
            kind: 'list',
            items: [
              'Deployment frequency: how often you release to production. More frequent, smaller releases are usually safer.',
              'Lead time for changes: how long a commit takes to reach production.',
              'Change failure rate: the share of releases that cause a problem needing a fix or rollback.',
              'Time to restore service: how long it takes to recover when something breaks in production.',
            ],
          },
          {
            kind: 'p',
            text: 'The first two measure speed, and the last two measure stability. The research found that the best teams are good at both. Speed and stability are not a trade-off, because small, frequent, automated changes are both faster and safer.',
          },
          {
            kind: 'p',
            text: 'A simple measure that every team can track is cycle time: the time from when work starts on an item to when it is finished. Look at the median and at the slow outliers, and ask what made the slow ones slow. Waiting for review, waiting for a decision, and waiting for another team are the most common reasons. Most of the time is usually waiting, not working.',
          },
          {
            kind: 'p',
            text: "Beware of Goodhart's law: when a measure becomes a target, it stops being a good measure. If you reward lines of code, you get long code. If you reward the number of closed tickets, you get many tiny tickets. If you rank people by story points, the points inflate. Metrics about individuals, such as commits per person, almost always backfire, because software is a team effort.",
          },
          {
            kind: 'list',
            items: [
              'Use metrics to learn about the system, and never to rank or punish people.',
              'Look at trends over time rather than one number, and compare a team with its own past, not with another team.',
              'Pair a speed measure with a quality measure, so improving one cannot hide damage to the other.',
              'Share the numbers with the team and ask what they see. They know the reasons better than you.',
            ],
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: calculate the cycle time of your last ten finished items. Find the slowest two and ask the team in the next retrospective what slowed them down.',
          },
        ],
        quiz: [
          q(
            'Which pair contains only DORA four-key measures?',
            'Deployment frequency and change failure rate',
            [
              'Lines of code and number of commits',
              'Story points and hours worked',
              'Code coverage and number of meetings',
            ],
            'The four keys are deployment frequency, lead time for changes, change failure rate and time to restore service. The others are activity measures that say little about outcomes.',
          ),
          q(
            'Your director wants to rank developers by the number of tickets they close each month. What is the likely result, and what is the better approach?',
            'People split tickets and avoid hard work; track team-level flow and quality instead',
            [
              'People work better, so keep the ranking secret',
              'Nothing changes, since developers ignore metrics',
              'People will help each other more',
            ],
            "This is Goodhart's law. Once a count is the target, people optimise the count, and teamwork and hard problems suffer.",
          ),
          q(
            'Your cycle time median is 3 days, but a few items take 20 days. What is the best next step?',
            'Look at the slow items with the team to find what they waited for',
            [
              'Ignore them because the median looks fine',
              'Blame the developers who worked on them',
              'Remove the slow items from the report',
            ],
            'Outliers show the real bottlenecks, such as waiting for review or decisions. The cause is usually in the process, not in a person.',
          ),
        ],
      },
      {
        id: 'em-delivery-incidents',
        title: 'Incident management and blameless post-mortems',
        minutes: 10,
        summary:
          'Stay calm during an outage, then turn it into learning that prevents the next one.',
        blocks: [
          {
            kind: 'p',
            text: 'An incident is an unplanned event that harms the service for users, such as an outage, data errors or a security problem. Every system has them. What separates good teams is how quickly they recover and how much they learn.',
          },
          {
            kind: 'p',
            text: 'During an incident, the first goal is to restore the service, not to find the root cause. Roll back the release, switch a feature flag off, or restart a service first. Investigate afterwards. Keep one clear structure so people do not shout over each other.',
          },
          {
            kind: 'list',
            items: [
              'Incident commander: one person who coordinates, decides and keeps the big picture. They do not debug.',
              'Responders: the engineers who investigate and fix, and who report what they find in one shared channel.',
              'Communicator: one person who updates the stakeholders and the client at fixed intervals, for example every 30 minutes, even when there is no news.',
              'Severity levels: agree in advance what counts as severe, so you know who to wake up at night.',
            ],
          },
          {
            kind: 'p',
            text: 'After the incident, hold a post-mortem, also called an incident review. The aim is to understand how the system allowed the problem, and to find actions that make a repeat less likely. A blameless post-mortem assumes that people acted reasonably with the information they had. Blame does not prevent errors. It only teaches people to hide them.',
          },
          {
            kind: 'code',
            code: `Summary:      What happened, in 2-3 sentences
Impact:       Who was affected, for how long, what it cost
Timeline:     14:02 alert fired; 14:10 rollback started; 14:25 recovered
Contributing factors: no test for the new config; alert had no owner; the runbook was out of date
What went well: fast rollback; clear updates to the client
What was hard:  slow to find the right dashboard
Actions:      owner + due date for each (add a config test - Nam, by 20 Dec)`,
            caption: 'A post-mortem template',
          },
          {
            kind: 'p',
            text: 'Ask how rather than who. Instead of Why did Nam deploy without checking?, ask What made it possible to deploy without a check, and how could the pipeline catch this? Real incidents rarely have a single root cause. Several small weaknesses line up. Use the five whys as a way to dig deeper, but do not stop at one cause or at a person.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: debugging in many chat threads at once, a manager who micromanages the fix, no updates to stakeholders, a post-mortem with no actions, and actions that nobody owns. Track the actions to completion, or the same incident will come back. Also share the learning with other teams.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: write a one-page incident checklist (who leads, where to talk, how often to update). Share it with your team before the next outage, not during it.',
          },
        ],
        quiz: [
          q(
            'At 2 am the payment service is failing after a release. What do you do first?',
            'Restore service with the fastest safe step, such as rolling back, and investigate later',
            [
              'Find the developer who made the change',
              'Write the full post-mortem before touching the system',
              'Wait until morning for a complete root cause analysis',
            ],
            'Users are being harmed now, so recovery comes first. Finding causes and people can wait until the service is stable.',
          ),
          q(
            'In a post-mortem, a manager says: This happened because Nam did not test. What is the best blameless response?',
            'Ask what made it possible to ship without a test, and what the pipeline could check automatically',
            [
              'Agree and give Nam a warning',
              'End the meeting and ask Nam to apologise to everyone',
              'Skip the post-mortem to save Nam from embarrassment',
            ],
            "A single person's mistake is usually a system that allowed it. Fixing the system, with a check or a gate, prevents repeats. Blame teaches hiding.",
          ),
          q(
            'Which post-mortem outcome is the most useful?',
            'A short list of actions, each with an owner and a due date, that are tracked to completion',
            [
              'A long document that nobody reads again',
              'A promise to be more careful next time',
              'The name of the person who caused the problem',
            ],
            'Learning only matters if it changes something. Owned, tracked actions change the system. Promises to be careful do not.',
          ),
        ],
      },
      {
        id: 'em-delivery-stakeholders',
        title: 'Managing up, stakeholders and technical debt',
        minutes: 10,
        summary: 'Work well with your boss and the business, and win time for technical health.',
        blocks: [
          {
            kind: 'p',
            text: 'Managing up means helping your own manager succeed by giving them what they need. It is not flattery or politics. Your manager cannot help with problems they do not know about, and cannot defend a team they do not understand.',
          },
          {
            kind: 'list',
            items: [
              'No surprises: tell your manager about bad news early, with a plan or options, and not at the last minute.',
              'Ask what success looks like for them, and what keeps them awake at night. Align your work to that.',
              'Send a short regular update: what we did, what is next, what is at risk, what I need from you.',
              'Bring solutions, not only problems: I see two options, and I recommend the first.',
            ],
          },
          {
            kind: 'p',
            text: 'Stakeholders are the people who care about the outcome or can influence it: clients, product owners, sales, support, finance. Make a simple list. For each one, note what they want, what they fear, and how often they need news. People with high influence and high interest need regular, personal contact. People with low influence and low interest need only a short message from time to time.',
          },
          {
            kind: 'p',
            text: 'Speak the language of your listener. A business person does not need the name of the framework. They need to know the effect on customers, money, risk and time. Instead of the build is slow, say releases take two days, so we cannot fix a customer bug on the same day.',
          },
          {
            kind: 'p',
            text: 'Technical debt is the extra cost we pay later because of shortcuts taken now: messy code, missing tests, old libraries. Like financial debt, a little can be sensible, but interest builds up as slower features, more bugs and tired engineers. The business does not see code, so you must make the cost visible.',
          },
          {
            kind: 'list',
            items: [
              'Link the debt to a business effect: This module causes about half of our production bugs, and each costs a day to fix.',
              'Use data you already have: bug counts, time to release, time to onboard a new person, and incident history.',
              'Propose a steady budget, such as 15 to 20 percent of each sprint, instead of a big rewrite that stops all features. Choose the debt that hurts most.',
              'Show the result: after refactoring, the release time dropped from two days to two hours.',
            ],
          },
          {
            kind: 'p',
            text: 'Common mistakes: asking for time to clean up code because it is ugly, hiding the debt until a crisis, promising a big rewrite that never ends, and blaming the business for not understanding. The business decides well when you give them the real trade-off in their language.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: pick one technical debt item and write one sentence about its cost in time, money or risk. Bring that sentence to your next planning meeting.',
          },
        ],
        quiz: [
          q(
            'Your project will miss a client date by about two weeks. When should you tell your manager?',
            'As soon as you know, with the cause, the options and your recommendation',
            [
              'On the day before the date, so they worry less',
              'Only if the client asks about it',
              'After you have secretly worked weekends to try to catch up',
            ],
            'Early news gives your manager time to act, such as talking to the client or changing the scope. Late surprises destroy trust.',
          ),
          q(
            'Which request for technical debt time is most likely to be approved?',
            'The billing module causes half our production bugs; with two weeks of work we expect to save one developer day per week',
            [
              'We need two weeks to clean up the ugly billing code',
              'The code is a mess and everyone hates it',
              'We must rewrite everything, and it will take as long as it takes',
            ],
            'A business-language request has a clear cost, a clear benefit and a limited size. Opinions about ugliness do not.',
          ),
          q(
            'A key stakeholder has high influence but little interest in the daily detail. How should you keep them informed?',
            'Give short, regular summaries of outcomes, risks and decisions they need to make',
            [
              'Send every technical detail and every commit message',
              'Stay silent, since they do not ask questions',
              'Invite them to every daily meeting',
            ],
            'Powerful people need the right information at the right level, so they are never surprised and can help when needed. Too much detail or no contact both fail.',
          ),
        ],
      },
    ],
  },
  {
    id: 'em-people',
    title: 'Growing people and yourself',
    summary:
      'Career ladders, coaching, performance, burnout, culture, change, and whether management is right for you.',
    level: 'advanced',
    lessons: [
      {
        id: 'em-people-ladders',
        title: 'Career ladders and promotions',
        minutes: 9,
        summary: 'Make growth visible and promotions fair, with two paths: management and expert.',
        blocks: [
          {
            kind: 'p',
            text: 'A career ladder is a written description of what is expected at each level, such as junior, mid, senior, staff. It answers the question every engineer has: What do I need to do to grow? Without a ladder, promotions feel like politics, and people who speak loudly get ahead of people who deliver quietly.',
          },
          {
            kind: 'p',
            text: 'Good ladders describe behaviour and impact, not years of experience or the list of technologies. A common set of dimensions is: technical skill, scope (how big a problem you solve), autonomy (how much guidance you need), influence (how much you lift others), and communication. A senior engineer is not only someone who codes faster. It is someone who owns bigger problems and makes the people around them better.',
          },
          {
            kind: 'p',
            text: 'A mature company has a dual ladder: one path for people who want to lead people (team lead, manager, director) and one for people who want to stay technical (senior, staff, principal). Growing in seniority should not force anyone into management. Without a technical path, many of the best engineers become poor managers because it is the only way to get a raise.',
          },
          {
            kind: 'list',
            items: [
              'Promote people who already show the next level most of the time, not people who might do it after the promotion. This is how promotions stay fair and people stay successful.',
              "Collect evidence: examples of impact, feedback from peers, and the person's own summary. Write it in a short promotion case.",
              'Talk about the next level early. Do not wait for the review to tell someone they are not ready. Show the gap with examples and help close it.',
              'Calibrate: compare cases with other managers, so that the same level means the same thing across teams.',
            ],
          },
          {
            kind: 'p',
            text: 'Be careful about making the best engineer a manager as a reward. The skills are different, and the Peter principle, the idea that people rise until they are no longer good at the job, shows up often in software. Offer the move as an experiment that can be reversed, and check that the person wants the work, not only the title. The final lesson of this path covers this self-check.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: promotion by length of service, vague criteria such as show more leadership, surprising people with a no at review time, and giving a title without the scope to match it. Also watch for bias: people who are more visible, who share your background, or who work in the office often get noticed more. Look for impact that is quiet but real.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: for each person on your team, write the next level and one concrete gap in a sentence. Discuss it in your next 1:1 and agree on one stretch task.',
          },
        ],
        quiz: [
          q(
            'An engineer asks for a promotion because they have been at the company for four years. What is the best response?',
            "Compare their recent work with the next level's expectations, and share the evidence and gaps",
            [
              'Promote them, since four years is long enough',
              'Say no without explanation, because the budget is limited',
              'Tell them that asking for a promotion is unprofessional',
            ],
            'Promotion should follow demonstrated impact at the next level, not time served. Showing the evidence and gaps is fair and gives a path forward.',
          ),
          q(
            'Why do many companies have a dual career ladder?',
            'So strong engineers can grow in seniority and pay without being forced into management',
            [
              'To create more job titles for the website',
              'To keep managers and engineers in separate buildings',
              'To make promotions slower',
            ],
            'A technical path keeps expert engineers doing what they do best, and makes sure that people who become managers want the job.',
          ),
          q(
            'Your best developer is promoted to team lead as a reward and seems unhappy after three months. What is the most sensible approach?',
            'Talk openly, find what they miss, and treat a move back or a technical path as a normal option',
            [
              'Tell them to be patient because the title is an honour',
              'Say nothing and hope they will adapt',
              'Demote them publicly as a warning to others',
            ],
            'Management is a different job. Making it safe to go back protects both the person and the team, and it shows others that growth has more than one direction.',
          ),
        ],
      },
      {
        id: 'em-people-coaching',
        title: 'Coaching, mentoring and sponsoring',
        minutes: 9,
        summary: 'Three ways to help people grow, and when to use each.',
        blocks: [
          {
            kind: 'p',
            text: 'These three words are often mixed up, but they are different ways to help someone. A good lead uses all three, and knows which one the person needs now.',
          },
          {
            kind: 'list',
            items: [
              'Coaching: you help the person find their own answer by asking questions. You do not need to be an expert in their problem. The person does the thinking.',
              'Mentoring: you share your experience, stories and advice. The mentor has been there before. It works best when the person asks for it.',
              'Sponsoring: you use your influence and reputation to open doors. You recommend them for a project, speak up for them in meetings where they are absent, and put their name forward for a promotion.',
            ],
          },
          {
            kind: 'p',
            text: 'Coaching is the skill that most new leads lack, because developers like to solve problems. When a teammate says I cannot decide between two designs, the quick reply is to say which one you would choose. The coaching reply helps them think: What matters most for this system? What would you try first? What would you regret in six months?',
          },
          {
            kind: 'p',
            text: 'A simple coaching structure is the GROW model: Goal, Reality, Options, Will (or Way forward). Start with the goal, check the real situation, explore several options, then ask what the person will do and when.',
          },
          {
            kind: 'code',
            code: `Goal:     What do you want to be different after this conversation?
Reality:  What is happening now? What have you tried?
Options:  What else could you do? What if time was not a limit?
Will:     Which option will you pick? What is your first step, and by when?`,
            caption: 'GROW questions for a coaching conversation',
          },
          {
            kind: 'p',
            text: 'Sponsoring is the most powerful and the least common, and it carries a fairness risk. Leaders tend to sponsor people like themselves, so check whom you speak up for. Do it openly, and only for people whose work you know. Sponsorship needs evidence, because it spends your own reputation. It is often what makes the difference for people from groups that get fewer chances, such as women in engineering and junior staff in an outsourcing company who never meet the client.',
          },
          {
            kind: 'p',
            text: 'Match the method to the person. A beginner stuck on a technical problem needs direct teaching, or mentoring. A capable person facing a choice needs coaching. A person who is ready for a bigger role needs a sponsor. If you give advice every time, people stop thinking. If you only ask questions when someone is lost, you frustrate them.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: giving the answer in the first ten seconds, asking leading questions that hide your own answer, mentoring only people you like, and promising sponsorship that you cannot deliver.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: the next time someone asks you for a decision, answer with one question first: What options have you considered, and which do you lean toward?',
          },
        ],
        quiz: [
          q(
            'A capable mid-level engineer asks: Should I join the platform team or stay on the product team? How do you respond as a coach?',
            'Ask what they want to learn, what excites them, and what they would regret not trying',
            [
              'Tell them which team they must join',
              'Say that it does not matter',
              'Ask HR to decide for them',
            ],
            'Coaching helps a capable person reach their own decision, so they own it. Telling them what to do is mentoring or directing, which is less suitable here.',
          ),
          q(
            'Which action is sponsorship?',
            'You recommend a teammate to lead a client workshop and speak for them in a meeting they cannot attend',
            [
              'You give them a book about system design',
              'You tell a story about a mistake from your own career',
              'You ask them a series of reflective questions',
            ],
            'Sponsorship spends your influence to create opportunities. The book is a resource, the story is mentoring, and the questions are coaching.',
          ),
          q(
            'What is a risk of sponsoring only the people you know best and like most?',
            'Opportunities go to people similar to you, and others with equal talent are overlooked',
            [
              'Your own reputation grows too fast',
              'The sponsored people become too independent',
              'There is no risk, because sponsoring is always fair',
            ],
            'Similarity bias is strong. Check regularly whom you support, and look for good work you have not noticed yet.',
          ),
        ],
      },
      {
        id: 'em-people-performance',
        title: 'Performance management and difficult conversations',
        minutes: 12,
        summary:
          'Handle underperformance early, fairly and humanely, including a fair improvement plan.',
        blocks: [
          {
            kind: 'p',
            text: 'Most performance problems are visible weeks or months before anyone says a word. The kindest thing a lead can do is to speak early, when it is still a small conversation. Waiting until the annual review is unfair to the person, who could have changed, and to the team, who carry the extra work.',
          },
          {
            kind: 'p',
            text: 'First, find out what kind of problem it is. Ask yourself in order: Is the expectation clear? Does the person have the skills? Do they have the tools, time and support? Is there something outside work, such as health or family? Is it motivation or a mismatch with the role? Many problems are caused by unclear goals, not by a bad person.',
          },
          {
            kind: 'p',
            text: 'Then have a direct, private conversation. State what you observed with SBI, ask for their view, and listen. Agree on what good looks like, one or two clear changes, and when you will check again. Write a short summary after the meeting and send it to them. A good conversation ends with the person knowing exactly where they stand.',
          },
          {
            kind: 'code',
            code: `1. Purpose: I want to talk about the last two releases, because I want to help you succeed.
2. Facts (SBI): In the last two sprints, three tasks were returned from testing with the same type of bug. This delayed the release by two days.
3. Their view: How do you see it? What is getting in the way?
4. Agreement: What will we change? Example: you write tests first, and we pair on the next task.
5. Follow-up: We will review in two weeks. I will send you a summary today.`,
            caption: 'Outline of a difficult conversation',
          },
          {
            kind: 'p',
            text: 'If there is no improvement after clear feedback and real support, a formal Performance Improvement Plan (PIP) may be needed. Done well, a PIP is an honest, supported chance to improve. It has specific and measurable expectations, a fixed period (often 30 to 60 days), regular check-ins, the support you will give, and a clear description of what happens next.',
          },
          {
            kind: 'list',
            items: [
              'A PIP must never be a surprise. The person should already have heard the concerns several times.',
              'Do not use a PIP as paperwork to fire someone you have already decided to remove. If the decision is already made, be honest and manage the exit with respect.',
              "Involve HR early, and follow the labour law and your company's policy. Rules about contracts and dismissal are strict, so check them before you act.",
              "Keep the person's dignity: speak privately, keep it confidential, and tell the team only what they need to know.",
              'Be ready for either outcome. Many people recover, and some find that a different role or company suits them better.',
            ],
          },
          {
            kind: 'p',
            text: 'In many Vietnamese teams, face matters a great deal, and a direct negative message can feel like a public insult. This is a reason to be private and careful, not a reason to avoid the message. Choose gentle words and clear facts, and give the person a way to improve without losing face. Silence is not kindness.',
          },
          {
            kind: 'p',
            text: 'Common mistakes: waiting too long, vague feedback such as be more proactive, discussing the person with other teammates, a PIP with goals no one could reach, and no support from you during the plan.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: think of one issue you have noticed but not mentioned. Write the SBI sentence and plan a private conversation this week.',
          },
        ],
        quiz: [
          q(
            'Your senior engineer misses a deadline twice. What do you do first?',
            'Have a private conversation to understand the cause and clarify expectations',
            [
              'Start a formal PIP immediately',
              'Mention it in the team channel as a warning',
              'Reassign their work quietly and say nothing',
            ],
            'You must first learn why: unclear goals, a blocker, a personal issue or a skill gap. The causes need different solutions, and a formal plan is too early.',
          ),
          q(
            'Which statement describes a humane, honest PIP?',
            'Clear measurable goals, a fixed period, regular check-ins and real support from the manager',
            [
              'A surprise document for someone you have already decided to dismiss',
              'A list of vague complaints with no end date',
              'A public announcement to motivate the team',
            ],
            'A fair plan gives the person a real chance. If the outcome is already decided, a PIP is dishonest.',
          ),
          q(
            'You must give negative feedback to someone from a culture where direct criticism feels like losing face. What is the best approach?',
            'Speak privately, use gentle but clear facts, and agree on concrete next steps',
            [
              'Hint indirectly and hope they understand',
              'Say it in front of the team so the message is clear',
              'Avoid the subject until the annual review',
            ],
            'Adapting the style, privately and kindly, respects the person while the message stays clear. Hints and silence leave them uncertain, and public criticism harms trust.',
          ),
        ],
      },
      {
        id: 'em-people-culture',
        title: 'Preventing burnout and building a healthy culture',
        minutes: 10,
        summary: "Protect people's energy, and shape the habits that make a team good over time.",
        blocks: [
          {
            kind: 'p',
            text: 'Burnout is a state of deep exhaustion that comes from long-term stress at work that has not been managed. The World Health Organization describes it as an occupational phenomenon with three parts: feeling drained, feeling distant or cynical about work, and feeling less effective. It is not weakness. It is a normal reaction to a bad situation lasting too long.',
          },
          {
            kind: 'p',
            text: 'Research by Christina Maslach points to the causes in the workplace more than in the person: too much work, little control, little recognition, an unfair environment, weak relationships, and conflict with personal values. This means a lead can prevent a lot of burnout by changing the work, not by sending people to a wellness workshop.',
          },
          {
            kind: 'list',
            items: [
              'Warning signs: constant tiredness, irritation, cynical comments, missed details, withdrawing from the team, working very late and still falling behind.',
              'Plan at a sustainable pace. Constant overtime is a sign of a bad plan, not of a strong team.',
              'Share the pain fairly: rotate on-call and urgent work, and give time off after a crunch.',
              'Ask directly and privately: You seem tired lately. How are you really doing? What can I take off your plate?',
              'Model the behaviour: take your own leave, do not send messages at midnight, and do not praise heroics.',
            ],
          },
          {
            kind: 'p',
            text: "Watch for your own burnout too. Leads carry the team's stress and often hide it. Protect sleep, keep some time without work messages, talk to a peer or mentor, and ask for help early. A lead who is exhausted makes worse decisions and spreads the stress. If problems are serious, encourage professional support, and do not try to be a therapist yourself.",
          },
          {
            kind: 'p',
            text: 'Culture is what the team actually does, especially under pressure, not the values on the wall. A useful saying is that culture is the worst behaviour that the leader tolerates. You shape it through what you reward, what you ignore, and how you react when things go wrong. Engineering practices are part of culture: code review, tests, documentation, small releases and blameless learning.',
          },
          {
            kind: 'list',
            items: [
              'Write working agreements together: how we review (within one day), how we handle on-call, what done means, when we meet.',
              'Make good practice the easy path: automatic tests in the pipeline, templates, and a clear definition of done.',
              'Hold a regular retrospective, pick one improvement, and track it. Small steady changes beat a big reform.',
              'Notice and praise the quiet work: documentation, mentoring, fixing the flaky test.',
            ],
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: look at the last month of messages sent after 9 pm or on weekends, including yours. If you see a pattern, raise it in the next retrospective.',
          },
        ],
        quiz: [
          q(
            'A previously reliable teammate has become cynical, tired and withdrawn for two months. What is the best first step?',
            'Ask privately and with care how they are, and look at their workload with them',
            [
              'Put them on a PIP',
              'Tell them to take a short break and return with a better attitude',
              'Wait for the problem to disappear',
            ],
            'The signs match burnout, whose causes are mostly in the workload and environment. A caring conversation and a change to the work help more than pressure.',
          ),
          q(
            'Your team often works late to meet deadlines, and people are praised as heroes. What does this most likely show?',
            'A planning problem that the culture rewards, which will lead to burnout',
            [
              'A very strong and healthy team',
              'A sign that the deadlines are too far away',
              'A good way to save money on hiring',
            ],
            'Regular heroics hide a bad plan and teach people that exhaustion is rewarded. Fix the planning and stop celebrating overwork.',
          ),
          q(
            'What does it mean that culture is the worst behaviour a leader tolerates?',
            'The team learns what is acceptable from what the leader allows, whatever the posters say',
            [
              'Culture is only decided by the HR department',
              'Culture cannot be changed at all',
              'Only written company values matter',
            ],
            'People watch what happens when someone breaks the values. If nothing happens, the real culture is the broken behaviour.',
          ),
        ],
      },
      {
        id: 'em-people-change-path',
        title: 'Leading through change, and is management for you?',
        minutes: 11,
        summary:
          'Guide people through a reorganisation, then check honestly whether this career is right for you.',
        blocks: [
          {
            kind: 'p',
            text: 'Change is constant in software companies: a reorganisation, a new client, a different tool, a new manager, or sometimes layoffs. People do not mainly fear change. They fear loss: loss of control, of status, of friends, of certainty. A lead helps people feel safer even when the situation is uncertain.',
          },
          {
            kind: 'list',
            items: [
              'Explain why: the reason for the change, in plain words. People accept a hard change better when they understand the reason.',
              'Say what changes and what stays the same. Often most things stay the same, and saying this reduces fear.',
              'Say what it means for each person and the team, and when they will know more.',
              'Communicate early, more than once, and in different forms: a meeting, a message and 1:1s.',
              'Be honest about what you do not know. I do not know yet, and I will tell you by Friday is much better than a guess that turns out wrong.',
            ],
          },
          {
            kind: 'p',
            text: 'Expect emotions, and make room for them. Some people will be angry, some quiet, and some excited. Listen first and do not argue with feelings. Give people a part in the change when you can: ask them to help plan the transition. If you disagree with a decision from above, you may voice it to your manager, but then explain it to your team honestly, without blaming leadership and without pretending you chose it.',
          },
          {
            kind: 'p',
            text: 'Now the question that the whole path leads to: is management really for you? It is a different career from engineering, not a promotion. You will write less code, your results come slowly and through others, and your days will be full of conversations, ambiguity and problems about people. Some engineers find this deeply rewarding. Others miss the clear feedback of working code. Both are fine.',
          },
          {
            kind: 'code',
            code: `Answer honestly. There is no right score.
1. Do I get more satisfaction from a teammate's success than from my own solved problem?
2. Can I stay calm in a hard conversation and still be kind?
3. Am I comfortable making decisions with incomplete information?
4. Do I enjoy 1:1s, meetings and writing, or only tolerate them?
5. Can I be happy when a week passes with no code and no visible result?
6. Which tasks gave me energy last month, and which drained me?
7. Do I want the title, or do I want the work?`,
            caption: 'A self-check for the management path',
          },
          {
            kind: 'p',
            text: 'You can test the path cheaply. Lead a project, run a small team for a few months, mentor a junior, or act as tech lead. Ask a manager you respect what a normal week looks like. Treat the first year as an experiment, and agree with your own manager that going back to engineering is allowed. Many strong leaders move back and forth between engineering and management over the years.',
          },
          {
            kind: 'p',
            text: 'Remember the other roads: staff engineer or principal engineer for deep technical leadership, and solution architect for broad design work with clients. These roads also need influence and communication, but with less direct people management. Choose the one that fits the work you want to do daily, not only the title or the salary.',
          },
          {
            kind: 'tip',
            text: 'Do this tomorrow: write down the three activities of last week that gave you the most energy and the three that drained you. Compare them with the list of what a lead does every day.',
          },
        ],
        quiz: [
          q(
            'Your company announces a reorganisation, and your team asks you what will happen to them. You do not yet know. What is the best answer?',
            'Say honestly what you know and do not know, and promise a specific time for the next update',
            [
              'Promise that nothing will change to calm everyone',
              'Avoid the topic until the official email',
              'Guess the most likely result and present it as fact',
            ],
            'False promises and silence destroy trust, and the truth always arrives. Honesty about uncertainty with a clear next step keeps trust.',
          ),
          q(
            'You disagree with a reorganisation decision from above, but it is final. What should you do with your team?',
            'Raise your concerns to your manager, then explain the decision and the reason honestly without blaming anyone',
            [
              "Criticise leadership openly to win the team's sympathy",
              'Pretend that you proposed the change yourself',
              'Stay silent and let the team find out from rumours',
            ],
            'A lead who disagrees and commits can voice concerns upward and still support the team honestly. Undermining leadership or pretending both damage trust.',
          ),
          q(
            'You are not sure that you want to be a manager. What is a sensible way to find out?',
            'Try a time-limited experiment, such as acting as tech lead, with an agreed way back to engineering',
            [
              'Accept the title at once, since it is always a promotion',
              'Decide only by comparing salaries',
              'Refuse every leadership task for the rest of your career',
            ],
            'A reversible experiment gives real information at low cost. Management is a different career, and going back is a normal, respected choice.',
          ),
        ],
      },
    ],
  },
];
