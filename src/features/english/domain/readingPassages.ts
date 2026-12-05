/**
 * Reading comprehension texts: short, realistic pieces a developer reads at work. Each has four
 * questions that can be answered from the text alone. The Vietnamese translation of every
 * paragraph, explanation and prompt lives in `src/i18n/vi/englishReading.ts`, keyed by the exact
 * English string, so edit both together.
 */
export type ReadingLevel = 'A2' | 'B1' | 'B2';

/** What a question tests: main idea, detail, inference, vocabulary in context, true/false/not given. */
export type ReadingQuestionType = 'main' | 'detail' | 'inference' | 'vocab' | 'tfng';

export interface ReadingQuestionSource {
  type: ReadingQuestionType;
  prompt: string;
  options: readonly string[];
  /** The text of the one right option. */
  answer: string;
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  level: ReadingLevel;
  /** The kind of text, e.g. "Release notes". */
  genre: string;
  /** Two or three short paragraphs. The runtime passage joins them with a blank line. */
  paragraphs: readonly string[];
  /** Exactly four questions. */
  questions: readonly ReadingQuestionSource[];
}

export const READING_PASSAGES: readonly ReadingPassage[] = [
  {
    id: 'standup-chat',
    title: 'Daily stand-up in chat',
    level: 'A2',
    genre: 'Team chat',
    paragraphs: [
      'Hi team, here is my update for today. Yesterday I finished the login page and sent it for review. Anna looked at it in the afternoon and left two small comments about button names. I fixed both comments this morning, so the page is ready to merge.',
      "Today I will start the password reset feature. It needs a new email template, so I will ask Tom for the design. I have no blockers right now. One more thing: I will leave early at 4 pm because I have a doctor's appointment, but I will check my messages in the evening if something urgent comes up.",
    ],
    questions: [
      {
        type: 'main',
        prompt: 'Why did the writer send this message?',
        options: [
          'To share progress and plans for the day',
          'To ask Anna to review a page',
          'To report a serious bug',
          'To ask the team for a day off',
        ],
        answer: 'To share progress and plans for the day',
        explanation:
          'It is a stand-up update: it says what was done yesterday, what is planned today and that nothing is stopping the work.',
      },
      {
        type: 'detail',
        prompt: 'Who will the writer ask for the design?',
        options: ['Tom', 'Anna', 'The client', 'The manager'],
        answer: 'Tom',
        explanation:
          'The new email template needs a design, and the writer says they will ask Tom for it.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "blockers" are problems that…',
        options: [
          'stop you from continuing your work',
          'make a page load faster',
          'appear only in the evening',
          'are comments in a code review',
        ],
        answer: 'stop you from continuing your work',
        explanation:
          'A blocker is a problem that stops you from continuing. The writer says they have none right now.',
      },
      {
        type: 'tfng',
        prompt: 'Anna approved the login page without any comments.',
        options: ['True', 'False', 'Not given'],
        answer: 'False',
        explanation: 'Anna left two small comments about button names, and the writer fixed them.',
      },
    ],
  },
  {
    id: 'first-day-guide',
    title: 'Your first day',
    level: 'A2',
    genre: 'Onboarding guide',
    paragraphs: [
      'Welcome to the team! Your first day starts at 9:30 in the main office, on the third floor. Please ask for Maria at the front desk. She will give you your laptop, your ID card and a bag with some company gifts. You do not need to bring anything except your passport for the paperwork.',
      'At 10:30 you will meet your buddy, Daniel. A buddy is a colleague who helps you during your first month. He will show you the kitchen, explain how to book meeting rooms and help you set up your computer. Lunch is free on your first day, and the whole team will eat together at 12:30. In the afternoon you will read the setup guide and run the project on your laptop. Do not worry if it takes time. Nobody expects you to write code on day one.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is this text mainly about?',
        options: [
          "What happens on a new employee's first day",
          'How to set up a laptop',
          'The rules for booking meeting rooms',
          "A company's lunch menu",
        ],
        answer: "What happens on a new employee's first day",
        explanation:
          'The text explains the schedule and the people a new employee meets on the first day.',
      },
      {
        type: 'detail',
        prompt: 'Who gives the new employee a laptop?',
        options: ['Maria', 'Daniel', 'The manager', 'The IT team'],
        answer: 'Maria',
        explanation:
          'Maria is at the front desk and gives the laptop, the ID card and the gifts. Daniel only helps with the setup.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, a "buddy" is…',
        options: [
          'a colleague who helps a new person',
          'a new type of laptop',
          'a kind of meeting room',
          'the manager of the office',
        ],
        answer: 'a colleague who helps a new person',
        explanation:
          'The text explains it: a buddy is a colleague who helps you during your first month.',
      },
      {
        type: 'tfng',
        prompt: 'The new employee should bring a passport on the first day.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation:
          'The text says you do not need to bring anything except your passport for the paperwork.',
      },
    ],
  },
  {
    id: 'junior-java-advert',
    title: 'Junior Java developer wanted',
    level: 'A2',
    genre: 'Job advert',
    paragraphs: [
      'Brightly Software is looking for a junior Java developer to join our team in Da Nang. You will work with two senior developers on a web application that helps small shops manage their orders. You will write code, fix small bugs and learn how we test and release software.',
      'We are looking for someone who knows basic Java and SQL. You do not need work experience, but a small project on GitHub is a big plus. You should be able to read English documents and write short messages in English.',
      'We offer a friendly team, a laptop, English classes twice a week and flexible hours. You can work from home on Fridays. To apply, send your CV and a link to your best project to jobs@brightly.example by 30 June.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the purpose of this text?',
        options: [
          'To find a new junior developer',
          'To announce a new product',
          'To explain how to get a visa',
          'To describe a coding course',
        ],
        answer: 'To find a new junior developer',
        explanation:
          'It is a job advert: the company describes the work, the skills it wants and how to apply.',
      },
      {
        type: 'detail',
        prompt: 'Which of these does the job require?',
        options: [
          'Basic knowledge of Java and SQL',
          'Two years of work experience',
          'A master’s degree',
          'Fluent spoken English',
        ],
        answer: 'Basic knowledge of Java and SQL',
        explanation:
          'The second paragraph asks for basic Java and SQL and says that work experience is not needed.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "a big plus" means…',
        options: [
          'something that makes you a better candidate',
          'a problem for the company',
          'a salary increase',
          'a mathematical sign in code',
        ],
        answer: 'something that makes you a better candidate',
        explanation:
          'A plus is an extra advantage. A small GitHub project is not required, but it helps your application.',
      },
      {
        type: 'tfng',
        prompt: 'The company has an office in Hanoi.',
        options: ['True', 'False', 'Not given'],
        answer: 'Not given',
        explanation: 'The only office mentioned is in Da Nang. The text says nothing about Hanoi.',
      },
    ],
  },
  {
    id: 'maintenance-notice',
    title: 'Planned maintenance notice',
    level: 'A2',
    genre: 'Status page',
    paragraphs: [
      'Planned maintenance: Saturday, 14 June, from 01:00 to 03:00 (UTC+7). During this time, our payment service will not be available. Customers will not be able to pay by card, but they can still look at products and add items to the basket.',
      'What are we doing? We are moving our database to a faster server. The work should take about one hour, but we have reserved two hours to be safe. We will test everything before we open the service again.',
      'What do you need to do? Nothing. If you are in the middle of a payment at 01:00, please wait until 03:00 and try again. Your basket will be saved. If you still have a problem after 03:00, write to support@shopline.example and we will help you quickly.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the main message of this notice?',
        options: [
          'The payment service will be off for a short time',
          'The website will close for ever',
          'Customers must change their passwords',
          'The company has a new database manager',
        ],
        answer: 'The payment service will be off for a short time',
        explanation:
          'The notice tells customers that payments will not work between 01:00 and 03:00 on one Saturday.',
      },
      {
        type: 'detail',
        prompt: 'What can customers still do during the maintenance?',
        options: [
          'Look at products and add them to the basket',
          'Pay by card',
          'Change their payment details',
          'Call the database team',
        ],
        answer: 'Look at products and add them to the basket',
        explanation:
          'The first paragraph says customers cannot pay by card but can still look at products and fill the basket.',
      },
      {
        type: 'inference',
        prompt: 'Why do they reserve two hours for work that should take one hour?',
        options: [
          'To have extra time if something goes wrong',
          'Because the new server is slow',
          'Because customers asked for it',
          'To test the payment cards',
        ],
        answer: 'To have extra time if something goes wrong',
        explanation:
          'The work takes about one hour, but two hours are reserved to be safe, so there is extra time for problems and testing.',
      },
      {
        type: 'tfng',
        prompt: 'The basket will be saved during the maintenance.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation: 'The last paragraph says that the basket will be saved.',
      },
    ],
  },
  {
    id: 'quicknote-readme',
    title: 'A small tool for your notes',
    level: 'A2',
    genre: 'README',
    paragraphs: [
      'QuickNote is a small command-line tool for saving notes. You type one short command, and your note is saved in a text file on your computer. It works on Windows, macOS and Linux. QuickNote does not use the internet, so your notes stay private.',
      'To install QuickNote, you need Python 3.10 or newer. Open a terminal and type pip install quicknote. When the installation finishes, type quicknote add “buy milk” to save your first note. To see all notes, type quicknote list. To delete a note, type quicknote remove followed by its number.',
      'If you find a bug or have an idea, please open an issue on our GitHub page. We read every issue, and we are happy to get help from new contributors. QuickNote is free and uses the MIT licence.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is QuickNote?',
        options: [
          'A command-line tool for saving notes',
          'A website for sharing notes',
          'A programming language',
          'A Python tutorial',
        ],
        answer: 'A command-line tool for saving notes',
        explanation:
          'The first sentence says that QuickNote is a small command-line tool for saving notes.',
      },
      {
        type: 'detail',
        prompt: 'What do you need before you install QuickNote?',
        options: [
          'Python 3.10 or newer',
          'A GitHub account',
          'A paid licence',
          'The Linux operating system',
        ],
        answer: 'Python 3.10 or newer',
        explanation:
          'The second paragraph says you need Python 3.10 or newer. It works on three operating systems, and it is free.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "contributors" are…',
        options: [
          'people who help to improve the project',
          'people who pay for the tool',
          'users who delete notes',
          'companies that sell the tool',
        ],
        answer: 'people who help to improve the project',
        explanation:
          'Contributors give their time or code to help a project. The text says new contributors are welcome.',
      },
      {
        type: 'tfng',
        prompt: 'QuickNote saves your notes on a server on the internet.',
        options: ['True', 'False', 'Not given'],
        answer: 'False',
        explanation:
          'Notes are saved in a text file on your computer, and the tool does not use the internet.',
      },
    ],
  },
  {
    id: 'release-notes-2-4',
    title: 'Version 2.4 release notes',
    level: 'B1',
    genre: 'Release notes',
    paragraphs: [
      'Version 2.4 of the Taskboard app is now available. The biggest change is a new search bar at the top of every project. You can now find tasks by title, label, assignee or due date, and the results appear as you type. We also made the app about 30% faster when you open a project with more than a thousand tasks.',
      'Several things have been fixed in this release. Notification emails no longer arrive twice when someone mentions you in a comment. Dates are now shown in your own time zone instead of the server time zone. The dark theme no longer hides the text on the calendar page.',
      'Please note that we have removed the old import tool for CSV files. If you still need it, you can use the new importer in Settings, which supports Excel files as well. The API has not changed, so existing integrations will keep working.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the most important new feature in this version?',
        options: [
          'A search bar in every project',
          'A faster login page',
          'A new dark theme',
          'An importer for Excel files',
        ],
        answer: 'A search bar in every project',
        explanation:
          'The text says that the biggest change is the new search bar at the top of every project.',
      },
      {
        type: 'detail',
        prompt: 'What problem with notification emails was fixed?',
        options: [
          'Some people received the same email twice',
          'Emails arrived too late',
          'Emails showed the wrong time zone',
          'Emails were not sent to managers',
        ],
        answer: 'Some people received the same email twice',
        explanation:
          'The second paragraph says notification emails no longer arrive twice when someone mentions you.',
      },
      {
        type: 'inference',
        prompt: 'What should people who use the old CSV import tool do?',
        options: [
          'Switch to the new importer in Settings',
          'Update their API integrations',
          'Pay for the Excel version',
          'Wait for version 2.5',
        ],
        answer: 'Switch to the new importer in Settings',
        explanation:
          'The old tool has been removed, and the text points to the new importer in Settings. Nothing says the API changed or that Excel costs extra.',
      },
      {
        type: 'tfng',
        prompt: 'The old CSV import tool is no longer available.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation:
          'The last paragraph says that the old import tool for CSV files has been removed.',
      },
    ],
  },
  {
    id: 'pull-request-thread',
    title: 'A pull request discussion',
    level: 'B1',
    genre: 'Code review',
    paragraphs: [
      'Priya: Thanks for the quick fix, Ben! The change looks good, but I have one concern. In getUser(), you now catch every error and return null. That hides real problems, for example when the database is down. Could we only catch the “not found” case and let other errors go up?',
      'Ben: Good point. I added the try/catch because the profile page crashed for deleted users. I will change it so that only NotFoundError returns null. I also want to add a test for that case. Should I put it in the existing test file or create a new one?',
      'Priya: Please use the existing file, it already has the helper functions. One small thing, not a blocker: the variable name tmp is not very clear. Maybe call it deletedUser? Either way, I will approve once the null change is done.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is Priya’s main concern about the change?',
        options: [
          'It hides real errors by returning null for all of them',
          'It makes the profile page crash',
          'It is too slow for the database',
          'It has no comments in the code',
        ],
        answer: 'It hides real errors by returning null for all of them',
        explanation:
          'Priya says that catching every error and returning null hides real problems, such as a database that is down.',
      },
      {
        type: 'detail',
        prompt: 'Why did Ben add the try/catch?',
        options: [
          'The profile page crashed for deleted users',
          'Priya asked him to add it',
          'The database was down',
          'He wanted to rename a variable',
        ],
        answer: 'The profile page crashed for deleted users',
        explanation:
          'Ben explains that the profile page crashed for deleted users, and the try/catch was his fix.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "not a blocker" means the comment…',
        options: [
          'is a suggestion that does not stop approval',
          'must be fixed before approval',
          'is about a serious security problem',
          'has already been fixed',
        ],
        answer: 'is a suggestion that does not stop approval',
        explanation:
          'A blocker stops a change from being approved. Priya says she will approve once the null change is done, so the name is only a suggestion.',
      },
      {
        type: 'tfng',
        prompt: 'Priya wants the new test in the existing test file.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation:
          'Priya answers Ben’s question: use the existing file, because it already has the helper functions.',
      },
    ],
  },
  {
    id: 'sprint-planning-minutes',
    title: 'Sprint planning minutes',
    level: 'B1',
    genre: 'Meeting minutes',
    paragraphs: [
      'Attendees: Lan (product owner), Hugo, Mai, Tuan. Absent: Kim (on leave). The team agreed to focus this sprint on the checkout bug and the new coupon feature. The checkout bug has the highest priority because it affects about 5% of orders. Hugo estimated three days to fix it.',
      'Decisions: The coupon feature will be split into two parts. Part one, simple percentage discounts, will be finished in this sprint. Part two, discounts for specific products, moves to the next sprint because the design is not ready. Mai raised a concern that the test environment is often slow. Tuan will ask the DevOps team to look at it.',
      'Action items: Hugo will fix the checkout bug by Wednesday. Mai will write the tests for the discount feature. Lan will send the final design to the team on Thursday. The next meeting is on Monday at 10:00.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What was the main result of the meeting?',
        options: [
          'The team decided what to work on this sprint',
          'The team chose a new product owner',
          'The team cancelled the coupon feature',
          'The team moved to a new test environment',
        ],
        answer: 'The team decided what to work on this sprint',
        explanation:
          'The minutes record the priorities, the split of the coupon feature and the action items for this sprint.',
      },
      {
        type: 'detail',
        prompt: 'Why does the second part of the coupon feature move to the next sprint?',
        options: [
          'The design is not ready',
          'Hugo is on leave',
          'It affects 5% of orders',
          'The tests are too slow',
        ],
        answer: 'The design is not ready',
        explanation:
          'The text says part two moves to the next sprint because the design is not ready.',
      },
      {
        type: 'inference',
        prompt: 'What can we conclude about the test environment?',
        options: [
          'Its slowness is a real problem for the team',
          'It is used only by the DevOps team',
          'It was built by Tuan',
          'It is faster than production',
        ],
        answer: 'Its slowness is a real problem for the team',
        explanation:
          'Mai raised the slowness as a concern, and Tuan will ask DevOps to look at it, so the team treats it as a real problem.',
      },
      {
        type: 'tfng',
        prompt: 'Kim will return to work next week.',
        options: ['True', 'False', 'Not given'],
        answer: 'Not given',
        explanation: 'The minutes only say that Kim is on leave. They give no date for her return.',
      },
    ],
  },
  {
    id: 'upload-crash-report',
    title: 'App crashes when uploading a photo',
    level: 'B1',
    genre: 'Bug report',
    paragraphs: [
      'Summary: The app closes without any message when I try to upload a profile photo larger than 5 MB. Environment: version 3.2.1, Android 14, Pixel 7. Steps to reproduce: open Settings, tap Profile, tap Change photo, choose a photo from the gallery. The photo I used was 8 MB.',
      'Expected result: The photo is uploaded, or the app shows a message that the file is too big. Actual result: The app closes immediately. When I open it again, I am logged out. This happens every time with large photos. Photos smaller than 3 MB work normally. I have not tested photos between 3 MB and 5 MB.',
      'Extra information: I have attached the crash log and a short screen recording. The problem started after the update last week. A colleague with an iPhone does not have the problem, so it may only affect Android.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the main problem described in the report?',
        options: [
          'The app crashes when a large photo is uploaded',
          'The app is very slow after the update',
          'Users cannot log in on an iPhone',
          'The profile page does not open',
        ],
        answer: 'The app crashes when a large photo is uploaded',
        explanation:
          'The summary says that the app closes without a message when a photo larger than 5 MB is uploaded.',
      },
      {
        type: 'detail',
        prompt: 'What happens when the reporter opens the app again?',
        options: [
          'The reporter is logged out',
          'The photo is uploaded anyway',
          'A message about file size appears',
          'The phone restarts',
        ],
        answer: 'The reporter is logged out',
        explanation:
          'The actual result section says that after the crash, the reporter is logged out.',
      },
      {
        type: 'vocab',
        prompt: 'In a bug report, "steps to reproduce" are…',
        options: [
          'the actions that make the problem happen again',
          'the ways to fix the bug',
          'the changes in the new update',
          'the names of the testers',
        ],
        answer: 'the actions that make the problem happen again',
        explanation:
          'To reproduce a bug is to make it happen again. The steps list exactly what to tap, so a developer can see the crash.',
      },
      {
        type: 'tfng',
        prompt: 'Photos between 3 MB and 5 MB upload correctly.',
        options: ['True', 'False', 'Not given'],
        answer: 'Not given',
        explanation:
          'The reporter has not tested photos of that size, so the text does not say what happens.',
      },
    ],
  },
  {
    id: 'library-changelog',
    title: 'Library changelog: 3.0.0',
    level: 'B1',
    genre: 'Changelog',
    paragraphs: [
      '3.0.0 (breaking changes). This is a major release. The function connect() now returns a Promise instead of using a callback. Callbacks are no longer supported, so every call to connect() in your code must be updated. We removed the deprecated option timeoutSeconds. Please use timeoutMs instead.',
      'Added: Support for TLS 1.3. A new method close(), which closes all open connections in one call. Improved: Error messages now include the host name and the port, which makes problems easier to find. The default timeout is now 10 seconds, down from 30 seconds.',
      'Fixed: A memory leak that happened when a connection closed during a retry. Upgrade notes: Node 16 is no longer supported. You need Node 18 or newer. A migration guide with examples is available in the docs.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'Why is 3.0.0 called a major release?',
        options: [
          'It includes changes that can break existing code',
          'It is the first public version',
          'It has more new features than any other version',
          'It was released after a long break',
        ],
        answer: 'It includes changes that can break existing code',
        explanation:
          'The text marks 3.0.0 as having breaking changes: callbacks are gone and an option was removed, so existing code must be updated.',
      },
      {
        type: 'detail',
        prompt: 'What should developers use instead of timeoutSeconds?',
        options: ['timeoutMs', 'timeout', 'close()', 'connect()'],
        answer: 'timeoutMs',
        explanation:
          'The first paragraph says that timeoutSeconds was removed and tells developers to use timeoutMs instead.',
      },
      {
        type: 'inference',
        prompt: 'A team uses Node 16. What must they do before they upgrade to 3.0.0?',
        options: [
          'Move to Node 18 or newer',
          'Replace connect() with close()',
          'Set the timeout to 30 seconds',
          'Install TLS 1.3',
        ],
        answer: 'Move to Node 18 or newer',
        explanation:
          'The upgrade notes say Node 16 is no longer supported and Node 18 or newer is needed.',
      },
      {
        type: 'tfng',
        prompt: 'The default timeout is shorter than in the previous version.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation: 'The default timeout is now 10 seconds, down from 30 seconds.',
      },
    ],
  },
  {
    id: 'client-delay-email',
    title: 'Asking a client for more time',
    level: 'B1',
    genre: 'Client email',
    paragraphs: [
      'Subject: Update on the reporting module. Dear Ms Carter, I am writing to let you know about the delivery date of the reporting module. We planned to finish it on 20 March, but we now need until 27 March. I am sorry for the inconvenience.',
      'The reason is that the payment data from your old system is in a different format than we expected. Our team needs one more week to convert it correctly. We prefer to take the time now, because wrong numbers in a report would cause bigger problems later.',
      'To help you, we can give you a first version with the sales charts on 20 March, as planned. The finance charts will follow a week later. Would this work for your team? Please let me know by Friday, and we can plan the next steps together. Best regards, Linh Pham, Project Manager',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'Why did Linh write this email?',
        options: [
          'To ask for a later delivery date',
          'To ask for payment',
          'To cancel the project',
          'To report a new bug',
        ],
        answer: 'To ask for a later delivery date',
        explanation:
          'Linh explains that the module needs until 27 March instead of 20 March, so the email asks the client to accept a later date.',
      },
      {
        type: 'detail',
        prompt: 'What is the reason for the delay?',
        options: [
          'The old payment data has an unexpected format',
          'The team does not have enough developers',
          'The client changed the design',
          'The server is too slow',
        ],
        answer: 'The old payment data has an unexpected format',
        explanation:
          'The second paragraph says the payment data from the old system has a different format than the team expected.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "convert" means to…',
        options: [
          'change data from one format into another',
          'delete old data',
          'copy data to a new server',
          'send data by email',
        ],
        answer: 'change data from one format into another',
        explanation:
          'To convert data is to change it into another format. The team needs a week to do this correctly.',
      },
      {
        type: 'tfng',
        prompt: 'Linh offers to deliver the whole module on 20 March.',
        options: ['True', 'False', 'Not given'],
        answer: 'False',
        explanation:
          'Only the sales charts can be ready on 20 March. The finance charts come a week later.',
      },
    ],
  },
  {
    id: 'orders-api-rate-limits',
    title: 'Rate limits in the Orders API',
    level: 'B1',
    genre: 'API documentation',
    paragraphs: [
      'The Orders API limits how many requests you can send. Every API key can make up to 100 requests per minute. If you send more, the API returns the status code 429 (Too Many Requests) and does not process the request. The limit is counted separately for each key, so a second key does not share the limit of the first one.',
      'Each response contains two headers that help you stay under the limit. X-RateLimit-Remaining shows how many requests you can still send in the current minute. X-RateLimit-Reset shows the time when the counter starts again. We recommend that you check these headers and slow down before you reach zero.',
      'If you receive a 429 response, wait until the reset time and try again. Do not retry immediately in a loop, because this makes the problem worse. If your application needs a higher limit, contact our sales team to discuss a custom plan.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is this text mainly about?',
        options: [
          'How many requests a key may send and what to do at the limit',
          'How to create an API key',
          'How to pay for a custom plan',
          'How to process orders faster',
        ],
        answer: 'How many requests a key may send and what to do at the limit',
        explanation:
          'The text explains the request limit per key, the headers that show it and what to do after a 429 response.',
      },
      {
        type: 'detail',
        prompt: 'What does the status code 429 mean?',
        options: [
          'Too many requests were sent',
          'The order was not found',
          'The API key is wrong',
          'The server is down',
        ],
        answer: 'Too many requests were sent',
        explanation:
          'The text names the code: 429 is Too Many Requests, returned when you send more than 100 requests per minute.',
      },
      {
        type: 'inference',
        prompt: 'Why does the text advise against retrying immediately in a loop?',
        options: [
          'It sends even more requests while the limit is still reached',
          'It deletes the API key',
          'It changes the reset time',
          'It costs extra money',
        ],
        answer: 'It sends even more requests while the limit is still reached',
        explanation:
          'During the limit, every new request is refused, and a loop keeps sending requests. That is why the text says it makes the problem worse.',
      },
      {
        type: 'tfng',
        prompt: 'Two API keys share the same limit of 100 requests per minute.',
        options: ['True', 'False', 'Not given'],
        answer: 'False',
        explanation: 'The limit is counted separately for each key.',
      },
    ],
  },
  {
    id: 'remote-work-policy',
    title: 'Remote work policy',
    level: 'B1',
    genre: 'Company policy',
    paragraphs: [
      'Our teams can work remotely up to three days a week. The days should be agreed with your manager and written in the team calendar, so everyone knows who is in the office. Core hours are from 10:00 to 15:00. During this time, you should be available for meetings and quick questions, wherever you work.',
      'Remote work only works well when communication is clear. Please answer messages in a reasonable time, and keep your status up to date. If you are away from your computer for more than an hour, tell your team. For meetings, turn on your camera whenever possible, because it helps people feel connected.',
      'The company provides a laptop and a monitor. We also pay a monthly allowance of 500,000 VND for internet costs. You are responsible for working in a quiet place with a secure connection. Please do not use public Wi-Fi to access company systems unless you are using the VPN.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What does the policy mainly describe?',
        options: [
          'The rules and support for working from home',
          'How to take a holiday',
          'How to set up a VPN',
          'The layout of the office',
        ],
        answer: 'The rules and support for working from home',
        explanation:
          'The text covers how many remote days are allowed, the core hours, communication rules and what the company pays for.',
      },
      {
        type: 'detail',
        prompt: 'When should employees be available?',
        options: [
          'Between 10:00 and 15:00',
          'All day',
          'Only in the evening',
          'From 08:00 to 12:00',
        ],
        answer: 'Between 10:00 and 15:00',
        explanation:
          'The text calls 10:00 to 15:00 the core hours, when you should be available for meetings and quick questions.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, an "allowance" is…',
        options: [
          'an amount of money paid regularly for a cost',
          'a rule about working hours',
          'a type of laptop',
          'permission to leave early',
        ],
        answer: 'an amount of money paid regularly for a cost',
        explanation:
          'An allowance is money that the company pays regularly. Here it covers internet costs: 500,000 VND a month.',
      },
      {
        type: 'tfng',
        prompt: 'Employees get extra pay for working at weekends.',
        options: ['True', 'False', 'Not given'],
        answer: 'Not given',
        explanation: 'The policy does not mention weekend work or extra pay.',
      },
    ],
  },
  {
    id: 'checkout-postmortem',
    title: 'Post-mortem: the checkout outage',
    level: 'B2',
    genre: 'Post-mortem email',
    paragraphs: [
      'Subject: Post-mortem summary, checkout outage on 3 May. Between 14:05 and 15:40, customers could not complete purchases. About 4,200 orders failed. The direct cause was a database migration that added an index to the orders table. It locked the table far longer than we had tested, so every checkout request waited until it timed out.',
      'The deeper cause was our process. We tested the migration on a staging database with 50,000 rows, but production has 80 million. Nobody asked whether it would scale, and the checklist did not require it. Detection was slow too: the error-rate alert fired after 25 minutes because its threshold was too high.',
      'We are taking three actions. Large-table migrations will be tested on a copy of production data. The alert will fire after five minutes instead of twenty-five. The checklist will ask how long a change locks a table. We are not looking for someone to blame: the process allowed the mistake, so we are fixing the process.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the main purpose of this email?',
        options: [
          'To explain what caused the outage and how to prevent it',
          'To find the developer who made the mistake',
          'To announce a new database',
          'To ask customers for forgiveness',
        ],
        answer: 'To explain what caused the outage and how to prevent it',
        explanation:
          'The email describes the direct and deeper causes of the outage and lists three actions to stop it happening again.',
      },
      {
        type: 'inference',
        prompt: 'Why did the migration cause problems in production but not in testing?',
        options: [
          'The production table is much larger than the test table',
          'Production uses a different database',
          'The index was missing in testing',
          'The alert was switched off in testing',
        ],
        answer: 'The production table is much larger than the test table',
        explanation:
          'Staging had 50,000 rows and production has 80 million, so the table stayed locked far longer in production.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "the deeper cause" refers to…',
        options: [
          'the weakness in the team’s process behind the technical trigger',
          'a second database error',
          'a bug in the alert system',
          'a problem inside the index',
        ],
        answer: 'the weakness in the team’s process behind the technical trigger',
        explanation:
          'The direct cause was the migration. The deeper cause is why it happened: no scale test, no checklist step and a slow alert.',
      },
      {
        type: 'tfng',
        prompt: 'The alert on the error rate reacted late.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation: 'The alert fired after 25 minutes because its threshold was set too high.',
      },
    ],
  },
  {
    id: 'token-leak-advisory',
    title: 'Security advisory: token leak',
    level: 'B2',
    genre: 'Security advisory',
    paragraphs: [
      'Advisory SA-2025-07: Exposure of API tokens in debug logs. Severity: high. Affected versions: 5.1.0 to 5.3.2. When debug logging is enabled, the library writes the full request headers to the log file, including the Authorization header. Anyone who can read the logs can therefore copy a valid token and use it until it expires. Systems that run with the default log level are not affected.',
      'Fixed in version 5.3.3. The new release hides sensitive headers before anything is written to the log. We recommend that all users upgrade as soon as possible. If you cannot upgrade immediately, disable debug logging in production, which removes the risk completely.',
      'Because tokens may already have been exposed, we also advise you to rotate any tokens that were used while debug logging was on, and to delete old log files that contain them. We have found no evidence that the issue has been exploited, but we cannot rule it out. The problem was reported privately by an external researcher, and we thank her for her responsible disclosure.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the main message of this advisory?',
        options: [
          'A bug can expose tokens in logs, so users should upgrade',
          'Debug logging should always be turned on',
          'Version 5.3.3 adds a new feature',
          'Researchers must report bugs in public',
        ],
        answer: 'A bug can expose tokens in logs, so users should upgrade',
        explanation:
          'The advisory describes how tokens can leak into logs and tells users to upgrade to 5.3.3 or turn off debug logging.',
      },
      {
        type: 'inference',
        prompt: 'Why does the advisory recommend rotating tokens?',
        options: [
          'The tokens might already have been copied from the logs',
          'The new version deletes old tokens',
          'All tokens expire after one day',
          'The law requires it',
        ],
        answer: 'The tokens might already have been copied from the logs',
        explanation:
          'The text says that tokens may already have been exposed, and a copied token stays valid until it expires, so a new token is safer.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "responsible disclosure" means the researcher…',
        options: [
          'told the vendor privately so that it could fix the problem first',
          'published the problem at once on social media',
          'sold the information to other companies',
          'fixed the problem in the library herself',
        ],
        answer: 'told the vendor privately so that it could fix the problem first',
        explanation:
          'The problem was reported privately. Responsible disclosure means the vendor gets time to fix the problem before the details become public.',
      },
      {
        type: 'tfng',
        prompt: 'The issue has been used in attacks against customers.',
        options: ['True', 'False', 'Not given'],
        answer: 'Not given',
        explanation:
          'The authors found no evidence of attacks, but they cannot rule them out. The text does not say that it has been used.',
      },
    ],
  },
  {
    id: 'performance-review-feedback',
    title: 'Feedback from a performance review',
    level: 'B2',
    genre: 'Performance review',
    paragraphs: [
      'Over the past six months, Minh has grown from a reliable developer into someone the whole team depends on. His work on the billing service stands out: he took a messy, poorly tested module, simplified it and raised test coverage from 40% to 85%. As a result, the number of billing bugs reported by support fell by more than half.',
      'Minh’s main area for development is communication. In design discussions he often waits until the end of the meeting before sharing a concern, and by then decisions have already been made. Several colleagues said they only learned about his reservations afterwards. Also, his pull request descriptions are brief, which slows down reviewers who do not know the background.',
      'For the next period, I would like Minh to share his opinions earlier, even when he is not completely sure, and to write fuller descriptions of his changes. I would also like him to mentor Hoa, who joined in March. If he does these things, I believe he is ready for a senior role by the end of next year.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the overall message of the review?',
        options: [
          'Minh is strong technically but should communicate earlier and more fully',
          'Minh should move to a different team',
          'Minh is not ready for any new tasks',
          'Minh needs to improve his testing',
        ],
        answer: 'Minh is strong technically but should communicate earlier and more fully',
        explanation:
          'The first paragraph praises Minh’s technical work and the second names communication as the main area to develop.',
      },
      {
        type: 'inference',
        prompt: 'Why is Minh’s late feedback a problem for the team?',
        options: [
          'Decisions have often been made before he speaks',
          'It makes meetings too long',
          'It shows that he does not care about quality',
          'It breaks the billing service',
        ],
        answer: 'Decisions have often been made before he speaks',
        explanation:
          'The text says he shares concerns at the end of the meeting, when decisions have already been made, so colleagues learn about them too late.',
      },
      {
        type: 'vocab',
        prompt: 'In the text, "reservations" means…',
        options: ['doubts or concerns', 'bookings', 'written approvals', 'technical limits'],
        answer: 'doubts or concerns',
        explanation:
          'Here reservations are doubts. Colleagues only learned about Minh’s doubts after the decisions were made.',
      },
      {
        type: 'tfng',
        prompt: 'Minh will be promoted to a senior role next year.',
        options: ['True', 'False', 'Not given'],
        answer: 'Not given',
        explanation:
          'The writer believes Minh could be ready if he makes the changes, but no promotion is promised.',
      },
    ],
  },
  {
    id: 'message-queue-choice',
    title: 'Choosing a message queue',
    level: 'B2',
    genre: 'Tool comparison',
    paragraphs: [
      'We compared two message queues for the notification service: Broker A and Broker B. Broker A is simple to run. One small server handles our current load, and the team can learn it in an afternoon. However, it keeps messages in memory by default, so a crash can lose messages unless we configure persistence, which reduces its speed noticeably.',
      'Broker B stores messages on disk from the start and can replay old messages, which would help when we need to fix a bug and process events again. The price is complexity: it needs a cluster of at least three servers, and nobody on the team has run one before. Our estimate is two weeks of setup plus ongoing maintenance, against two days for Broker A.',
      'Our recommendation is Broker A for now. Our traffic is small, and losing a notification is annoying but not serious. We will revisit this decision if we begin to send payment events through the queue, because those messages must never be lost.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What does the author recommend?',
        options: [
          'Using Broker A for now and reviewing the choice later',
          'Using Broker B immediately',
          'Using both brokers together',
          'Waiting until payments are added',
        ],
        answer: 'Using Broker A for now and reviewing the choice later',
        explanation:
          'The last paragraph recommends Broker A for now and says the decision will be revisited if payment events are added.',
      },
      {
        type: 'vocab',
        prompt: 'In the first paragraph, "persistence" means…',
        options: [
          'saving messages so that they survive a crash',
          'sending messages faster',
          'removing old messages',
          'running on several servers',
        ],
        answer: 'saving messages so that they survive a crash',
        explanation:
          'The sentence explains the idea: by default messages stay in memory and a crash can lose them, so persistence means keeping them safely.',
      },
      {
        type: 'inference',
        prompt: 'In which situation would the author probably choose Broker B?',
        options: [
          'If the queue had to carry payment events',
          'If the team wanted to learn the tool in an afternoon',
          'If the traffic became smaller',
          'If the server had more memory',
        ],
        answer: 'If the queue had to carry payment events',
        explanation:
          'Payment messages must never be lost, and Broker B stores messages on disk from the start, so it would fit that case.',
      },
      {
        type: 'tfng',
        prompt: 'Broker A can never be made to keep messages after a crash.',
        options: ['True', 'False', 'Not given'],
        answer: 'False',
        explanation: 'It can, if persistence is configured, but this reduces its speed.',
      },
    ],
  },
  {
    id: 'coverage-blog-post',
    title: 'Why we stopped chasing coverage',
    level: 'B2',
    genre: 'Tech blog',
    paragraphs: [
      'Two years ago, our team made a rule: no pull request could be merged if it lowered test coverage. We were proud of the number, and for a while it did make us careful. Then we noticed something odd. Developers started writing tests that executed code but checked nothing, just to keep the percentage up. Our dashboard showed 92% while real bugs kept reaching production.',
      'The problem is that coverage measures which lines ran, not whether the behaviour is correct. A test with no assertions gives full coverage and zero protection. Once a metric becomes a target, people optimise for the metric instead of the goal behind it.',
      'We have not abandoned coverage. We still look at it, but only to find untested areas, never as a gate. Instead, we ask reviewers one question: if this code broke, would a test fail? We also started reviewing the bugs that escaped to production and adding the missing test each time. Coverage has dropped to 81%, yet the number of production incidents has halved.',
    ],
    questions: [
      {
        type: 'main',
        prompt: 'What is the main point of the article?',
        options: [
          'A coverage target alone does not guarantee good tests',
          'Tests are not necessary for good code',
          'Coverage should always be 100%',
          'Pull requests should be merged faster',
        ],
        answer: 'A coverage target alone does not guarantee good tests',
        explanation:
          'The author shows that a coverage rule led to empty tests while bugs still reached production, so the number alone says little about quality.',
      },
      {
        type: 'vocab',
        prompt: 'In the third paragraph, "a gate" is…',
        options: [
          'a condition that must be met before a change can be merged',
          'a type of automated test',
          'a meeting about production bugs',
          'a dashboard for incidents',
        ],
        answer: 'a condition that must be met before a change can be merged',
        explanation:
          'Earlier the team blocked pull requests that lowered coverage. A gate is that kind of rule: it stops a change unless the condition is met.',
      },
      {
        type: 'inference',
        prompt: 'What does the author suggest about the 92% on the dashboard?',
        options: [
          'It gave a false sense of security',
          'It was the highest in the company',
          'It was measured incorrectly',
          'It proved that the tests were excellent',
        ],
        answer: 'It gave a false sense of security',
        explanation:
          'The dashboard showed 92% while real bugs kept reaching production, so the number made the team feel safer than it should have.',
      },
      {
        type: 'tfng',
        prompt: 'The team still looks at coverage numbers.',
        options: ['True', 'False', 'Not given'],
        answer: 'True',
        explanation:
          'The author says they still look at coverage, but only to find untested areas.',
      },
    ],
  },
];
