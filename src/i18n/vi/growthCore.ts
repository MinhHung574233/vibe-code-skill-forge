/** Vietnamese strings: core career skills lessons and the templates library. Key = the exact English source string. */
export const growthCore: Record<string, string> = {
  'Communication and influence': 'Giao tiếp và tầm ảnh hưởng',
  'Write clearly, run good meetings, explain technical ideas to non-technical people, influence without authority and say no well.':
    'Viết rõ ràng, điều hành họp hiệu quả, giải thích ý tưởng kỹ thuật cho người không chuyên, gây ảnh hưởng khi không có quyền hạn và biết từ chối đúng cách.',
  'Writing clear technical messages': 'Viết tin nhắn kỹ thuật rõ ràng',
  'Put the point first with BLUF and the pyramid principle, in chat, email and PR descriptions.':
    'Đặt ý chính lên đầu bằng BLUF và nguyên tắc kim tự tháp, trong chat, email và mô tả PR.',
  'Most engineering communication is written: chat messages, emails, tickets and pull request descriptions. Readers are busy and switch between tasks all day, so your job is to make the point easy to find.':
    'Phần lớn giao tiếp trong kỹ thuật là văn bản: tin nhắn chat, email, ticket và mô tả pull request. Người đọc rất bận và liên tục chuyển việc, nên nhiệm vụ của bạn là làm cho ý chính dễ tìm thấy.',
  "BLUF means 'bottom line up front'. Put the conclusion, the decision you need or the current status in the first sentence, then give the reasons. Compare 'I was looking at the payment service and noticed a few things...' with 'The payment service will time out above 200 users. I need your OK to add a connection pool this week.'":
    "BLUF nghĩa là 'bottom line up front', tức là kết luận đặt lên trước. Hãy đưa kết luận, quyết định bạn cần hoặc tình trạng hiện tại vào câu đầu tiên, rồi mới nêu lý do. So sánh 'Mình đang xem payment service và thấy vài điều...' với 'Payment service sẽ bị timeout khi vượt 200 người dùng. Mình cần anh/chị đồng ý để thêm connection pool trong tuần này.'",
  'The pyramid principle (Barbara Minto) goes one step further. Lead with the answer, support it with two to four key points, and put the details under each point. Group related ideas, and keep one level of detail per layer, so a reader can stop at any depth and still have the right picture.':
    'Nguyên tắc kim tự tháp (Barbara Minto) đi thêm một bước. Mở đầu bằng câu trả lời, hỗ trợ nó bằng hai đến bốn ý chính, rồi đặt chi tiết dưới từng ý. Gom các ý liên quan lại và mỗi tầng chỉ có một mức chi tiết, để người đọc dừng ở bất kỳ tầng nào vẫn nắm đúng bức tranh.',
  'Subject or first line states the topic and the action, for example: Decision needed by Friday: queue for orders.':
    'Tiêu đề hoặc dòng đầu nêu chủ đề và hành động, ví dụ: Cần quyết định trước thứ Sáu: queue cho đơn hàng.',
  'One message, one topic. Send a second message for a second topic.':
    'Một tin nhắn, một chủ đề. Chủ đề thứ hai thì gửi tin thứ hai.',
  'Say exactly what you ask for and by when.': 'Nói rõ bạn đề nghị điều gì và hạn là khi nào.',
  'Link to long logs and documents instead of pasting them.':
    'Đặt link tới log và tài liệu dài thay vì dán nguyên văn.',
  "A good PR description answers four questions: what changed, why, how you tested it, and what the reviewer should look at closely. Example: 'Retry failed payment webhooks (3 tries, exponential backoff). Why: about 2% of webhooks were lost during provider outages. Tested: unit tests plus an outage drill in staging. Please check the backoff constants.'":
    "Một mô tả PR tốt trả lời bốn câu hỏi: thay đổi gì, vì sao, đã kiểm thử thế nào và reviewer nên xem kỹ chỗ nào. Ví dụ: 'Retry webhook thanh toán bị lỗi (3 lần, backoff theo cấp số nhân). Lý do: khoảng 2% webhook bị mất khi nhà cung cấp gặp sự cố. Đã test: unit test và diễn tập sự cố trên staging. Nhờ xem kỹ các hằng số backoff.'",
  "Edit before you send. Delete a first paragraph that only warms up, use short sentences, and write numbers instead of words like 'slow' or 'a lot'. Avoid idioms that translate badly: many of your readers also use English as a second language.":
    "Hãy chỉnh sửa trước khi gửi. Xóa đoạn mở đầu chỉ để khởi động, dùng câu ngắn, và viết con số thay cho các từ như 'chậm' hay 'nhiều'. Tránh thành ngữ khó dịch: nhiều người đọc của bạn cũng dùng tiếng Anh như ngôn ngữ thứ hai.",
  'Do this tomorrow: rewrite the next message that needs a decision so the first sentence holds the ask and the deadline, and re-read your last PR description to check that it explains the why.':
    'Hãy làm ngay ngày mai: viết lại tin nhắn tiếp theo cần quyết định sao cho câu đầu chứa đề nghị và hạn chót, và đọc lại mô tả PR gần nhất để kiểm tra xem nó đã giải thích lý do chưa.',
  'What does BLUF mean in writing?': 'BLUF trong văn bản nghĩa là gì?',
  'Put the conclusion or the request in the first sentence':
    'Đặt kết luận hoặc đề nghị ngay trong câu đầu tiên',
  'Write the full background first, then the point':
    'Viết toàn bộ bối cảnh trước rồi mới đến ý chính',
  'Use bullet points for everything': 'Dùng gạch đầu dòng cho mọi thứ',
  'Send the message to as many people as possible': 'Gửi tin nhắn cho càng nhiều người càng tốt',
  'BLUF means bottom line up front. The reader gets the point immediately and can decide how much of the detail they need.':
    'BLUF là kết luận đặt lên trước. Người đọc nắm ngay ý chính và tự quyết định cần đọc bao nhiêu chi tiết.',
  'Which structure follows the pyramid principle?': 'Cấu trúc nào theo nguyên tắc kim tự tháp?',
  'Answer first, then two to four supporting points, then details':
    'Câu trả lời trước, rồi hai đến bốn ý hỗ trợ, rồi đến chi tiết',
  'Details first so the reader can follow your thinking':
    'Chi tiết trước để người đọc theo kịp suy nghĩ của bạn',
  'A chronological story of everything you tried':
    'Một câu chuyện theo thứ tự thời gian về mọi thứ bạn đã thử',
  'Ten equal points with no conclusion': 'Mười ý ngang hàng nhau và không có kết luận',
  'The pyramid starts from the answer and goes down in layers, so the reader can stop at any depth.':
    'Kim tự tháp bắt đầu từ câu trả lời rồi đi xuống theo từng tầng, nên người đọc có thể dừng ở bất kỳ độ sâu nào.',
  'Besides what changed, what helps a PR reviewer most?':
    'Ngoài việc thay đổi gì, điều gì giúp reviewer PR nhiều nhất?',
  'Why the change is needed and how it was tested':
    'Vì sao cần thay đổi và đã kiểm thử như thế nào',
  'A list of every file you touched': 'Danh sách mọi file bạn đã sửa',
  'An apology for the size of the change': 'Lời xin lỗi vì thay đổi quá lớn',
  'The names of everyone who helped': 'Tên của tất cả những người đã giúp',
  'The diff already shows which files changed. The reviewer cannot see your reasons or your testing from the code alone.':
    'Diff đã cho thấy file nào thay đổi. Reviewer không thể thấy lý do hay cách bạn kiểm thử chỉ từ code.',
  'Running and speaking in meetings': 'Điều hành họp và phát biểu trong họp',
  'Decide whether to meet, run a meeting with a clear outcome, and speak up with a short structure.':
    'Quyết định có nên họp không, điều hành buổi họp có kết quả rõ ràng và phát biểu theo cấu trúc ngắn gọn.',
  'A meeting is expensive: six people for one hour is six hours of work. Meet when you need a decision, a discussion that is faster spoken than written, or a team ritual such as a retrospective. A status update that nobody will discuss is better written.':
    'Một cuộc họp rất tốn kém: sáu người họp một giờ là sáu giờ công. Hãy họp khi cần ra quyết định, cần thảo luận mà nói nhanh hơn viết, hoặc là nghi thức của nhóm như retrospective. Báo cáo tiến độ mà không ai thảo luận thì nên viết ra.',
  "Before the meeting, write the purpose in one sentence ('Decide which queue we use for orders') and the outcome you want. Send the agenda and any reading 24 hours earlier. If you cannot write the purpose, cancel the meeting.":
    "Trước buổi họp, hãy viết mục đích trong một câu ('Quyết định dùng queue nào cho đơn hàng') và kết quả bạn muốn. Gửi chương trình họp và tài liệu cần đọc trước 24 giờ. Nếu không viết ra được mục đích thì hãy hủy buổi họp.",
  'Open by stating the purpose and the time you have.':
    'Mở đầu bằng việc nêu mục đích và thời gian đang có.',
  'Name a note-taker before you start.': 'Chỉ định người ghi chú trước khi bắt đầu.',
  "Invite quieter people directly: 'Linh, what risk do you see?'":
    "Mời trực tiếp những người ít nói: 'Linh, em thấy rủi ro nào?'",
  'Write off-topic points in a parking list and move on.':
    'Ghi các ý lạc đề vào danh sách để sau và đi tiếp.',
  'Stop five minutes early and read back the decisions and actions with owner and date.':
    'Dừng sớm năm phút và đọc lại các quyết định và hành động kèm người phụ trách và ngày.',
  "As a participant, prepare one or two points and use a short structure: point, reason, example. 'I suggest we ship behind a flag, because rollback is instant, as in last month's search release.' If someone interrupts, say calmly: 'Let me finish this point, then I would like to hear yours.'":
    "Khi là người tham dự, hãy chuẩn bị một hoặc hai ý và dùng cấu trúc ngắn: ý chính, lý do, ví dụ. 'Mình đề xuất release sau một feature flag, vì rollback tức thì, như lần release search tháng trước.' Nếu ai đó ngắt lời, hãy nói bình tĩnh: 'Để mình nói hết ý này, rồi mình muốn nghe ý của bạn.'",
  'If English is your second language, it is fine to ask for a moment to think, to write key points in the chat, or to send a written follow-up. In remote meetings, speak in turn, put questions in the chat, and write decisions in the shared notes while everyone watches.':
    'Nếu tiếng Anh là ngôn ngữ thứ hai của bạn, việc xin thêm một chút thời gian suy nghĩ, ghi các ý chính vào chat hoặc gửi bổ sung bằng văn bản đều hoàn toàn ổn. Trong họp từ xa, hãy nói lần lượt, đặt câu hỏi trong chat và ghi quyết định vào ghi chú chung để mọi người cùng thấy.',
  'After the meeting, send notes within a day: decisions, actions (who, what, when) and open questions. A meeting without written outcomes tends to be repeated.':
    'Sau buổi họp, hãy gửi ghi chú trong vòng một ngày: các quyết định, các hành động (ai, việc gì, khi nào) và những câu hỏi còn mở. Cuộc họp không có kết quả bằng văn bản thường sẽ phải họp lại.',
  'Do this tomorrow: for your next meeting, write the purpose and the wanted outcome in the invitation, and finish by reading back every action with its owner.':
    'Hãy làm ngay ngày mai: với cuộc họp tiếp theo, ghi mục đích và kết quả mong muốn vào lời mời, và kết thúc bằng việc đọc lại từng hành động cùng người phụ trách.',
  'Which is a good reason to hold a meeting?': 'Đâu là lý do chính đáng để họp?',
  'The team must choose between two designs and needs a live discussion':
    'Nhóm phải chọn giữa hai thiết kế và cần thảo luận trực tiếp',
  'Reading out a status that nobody will discuss':
    'Đọc to một báo cáo tiến độ mà không ai thảo luận',
  'Showing that the team is busy': 'Cho thấy nhóm đang bận rộn',
  'Avoiding the effort of writing a document': 'Tránh phải mất công viết một tài liệu',
  'Meetings pay off for decisions and discussions where speaking is faster than writing. Status updates can usually be written.':
    'Họp có giá trị khi cần quyết định và thảo luận mà nói nhanh hơn viết. Báo cáo tiến độ thường có thể viết ra.',
  'What must be written down at the end of a meeting?': 'Cuối buổi họp cần ghi lại điều gì?',
  'Decisions and actions, each with an owner and a date':
    'Các quyết định và hành động, mỗi mục có người phụ trách và ngày',
  'A full transcript of who said what': 'Bản ghi đầy đủ ai đã nói gì',
  'Only the names of the people present': 'Chỉ tên những người có mặt',
  'Every idea that was mentioned, with no priority': 'Mọi ý kiến được nêu, không phân ưu tiên',
  'Without an owner and a date, an action is just a wish. The notes let people who missed the meeting follow up.':
    'Không có người phụ trách và ngày thì hành động chỉ là mong muốn. Ghi chú giúp cả người vắng mặt theo dõi tiếp.',
  'A colleague keeps talking over you. What is the best response?':
    'Đồng nghiệp liên tục nói chen ngang bạn. Cách ứng xử tốt nhất là gì?',
  'Say politely that you want to finish your point, then give them the floor':
    'Lịch sự nói rằng bạn muốn nói hết ý, rồi nhường lời cho họ',
  'Stay silent and complain in private later': 'Im lặng rồi sau đó phàn nàn riêng',
  'Talk louder until they stop': 'Nói to hơn cho đến khi họ dừng',
  'Leave the meeting': 'Rời khỏi cuộc họp',
  'A calm, direct sentence protects your point and keeps the relationship. It also shows others how you expect to be treated.':
    'Một câu bình tĩnh, thẳng thắn vừa giữ được ý của bạn vừa giữ được mối quan hệ, đồng thời cho người khác thấy bạn muốn được đối xử thế nào.',
  'Explaining technical ideas to non-technical people':
    'Giải thích ý tưởng kỹ thuật cho người không chuyên',
  'Translate technical facts into impact, cost, risk and time, and deliver bad news well.':
    'Chuyển các sự thật kỹ thuật thành tác động, chi phí, rủi ro và thời gian, và báo tin xấu đúng cách.',
  'Business people, customers and managers are not less intelligent. They need different information: impact, cost, risk and time. Your job is to translate technical facts into those four things.':
    'Người làm kinh doanh, khách hàng và quản lý không kém thông minh. Họ cần loại thông tin khác: tác động, chi phí, rủi ro và thời gian. Việc của bạn là chuyển các sự thật kỹ thuật thành bốn thứ đó.',
  "Start with the listener. What decision do they need to make, and what do they already know? Then answer in their terms. 'We should migrate to Kubernetes' becomes 'Deployments take two hours and fail one time in five. The change brings that to ten minutes and costs three weeks of one team.'":
    "Hãy bắt đầu từ người nghe. Họ cần ra quyết định gì và đã biết những gì? Sau đó trả lời bằng ngôn ngữ của họ. 'Chúng ta nên chuyển sang Kubernetes' trở thành 'Mỗi lần deploy mất hai giờ và cứ năm lần thì hỏng một lần. Thay đổi này đưa thời gian xuống mười phút và tốn ba tuần công của một nhóm.'",
  'Replace jargon with plain words, and define any term you must keep.':
    'Thay thuật ngữ chuyên môn bằng từ đơn giản, và giải thích mọi thuật ngữ bắt buộc phải giữ.',
  'Use numbers and examples instead of adjectives like fast or risky.':
    'Dùng con số và ví dụ thay cho các tính từ như nhanh hay rủi ro.',
  'Use an analogy: a cache is like keeping your most-used books on your desk instead of in the library.':
    'Dùng phép ví von: cache giống như để những cuốn sách hay dùng nhất trên bàn thay vì trong thư viện.',
  'Draw one picture with at most five boxes.': 'Vẽ một hình với tối đa năm ô.',
  'Offer layers: one sentence first, then a paragraph, then details if asked.':
    'Trình bày theo tầng: một câu trước, rồi một đoạn, rồi chi tiết nếu được hỏi.',
  'Every analogy breaks somewhere, so say where. Technical debt is like financial debt because the interest grows if you ignore it, but unlike money you cannot see the exact balance. Naming the limit keeps the listener from drawing the wrong conclusion.':
    'Phép ví von nào cũng có chỗ không đúng, nên hãy nói rõ chỗ đó. Nợ kỹ thuật giống nợ tài chính vì lãi tăng nếu bạn lờ đi, nhưng khác tiền ở chỗ bạn không thấy được con số chính xác. Nói rõ giới hạn giúp người nghe không rút ra kết luận sai.',
  "Bad news goes early, with impact, options and a recommendation: 'The release will slip two weeks because the vendor API changed. Option A: cut the report feature. Option B: add one engineer, which I do not recommend because onboarding takes a week. I recommend A.' Do not blame anyone, and do not hide behind detail.":
    "Tin xấu cần báo sớm, kèm tác động, các phương án và đề xuất: 'Release sẽ trễ hai tuần vì API của đối tác thay đổi. Phương án A: cắt tính năng báo cáo. Phương án B: thêm một kỹ sư, mình không khuyến nghị vì onboarding mất một tuần. Mình đề xuất A.' Đừng đổ lỗi cho ai và đừng nấp sau chi tiết kỹ thuật.",
  "Check understanding without talking down: 'To make sure I explained it well, how would you describe it to your team?' or 'What questions does this raise for you?'":
    "Kiểm tra sự thấu hiểu mà không hạ thấp người nghe: 'Để chắc là mình giải thích rõ, bạn sẽ mô tả nó cho nhóm của bạn như thế nào?' hoặc 'Điều này khiến bạn nảy sinh câu hỏi gì?'",
  'Do this tomorrow: take one technical topic you explained recently and rewrite it in two sentences with one number, one risk and one request for a decision.':
    'Hãy làm ngay ngày mai: lấy một chủ đề kỹ thuật bạn vừa giải thích và viết lại trong hai câu, gồm một con số, một rủi ro và một đề nghị quyết định.',
  'A product manager asks why the search page is slow. Which answer is best?':
    'Một product manager hỏi vì sao trang tìm kiếm chậm. Câu trả lời nào tốt nhất?',
  'Search takes 4 seconds because it scans every product. A fix should bring it under 0.5 seconds and takes about three days.':
    'Tìm kiếm mất 4 giây vì phải quét mọi sản phẩm. Cách sửa sẽ đưa xuống dưới 0,5 giây và mất khoảng ba ngày.',
  'The query does a full table scan because the composite index is missing.':
    'Câu truy vấn quét toàn bộ bảng vì thiếu composite index.',
  'It is complicated, the architecture is legacy.': 'Chuyện này phức tạp, kiến trúc cũ rồi.',
  'We need to refactor everything.': 'Chúng ta cần refactor tất cả.',
  'It gives the cause in plain words, the impact in seconds, and the cost in days. The other answers use jargon or give no useful number.':
    'Câu này nêu nguyên nhân bằng từ đơn giản, tác động bằng giây và chi phí bằng ngày. Các câu còn lại dùng thuật ngữ hoặc không cho con số hữu ích.',
  'What do non-technical stakeholders mostly need from you?':
    'Các bên liên quan không chuyên kỹ thuật chủ yếu cần gì từ bạn?',
  'Impact, cost, risk and time': 'Tác động, chi phí, rủi ro và thời gian',
  'Every implementation detail': 'Mọi chi tiết triển khai',
  'The names of the libraries you use': 'Tên các thư viện bạn dùng',
  'Proof that you are very smart': 'Bằng chứng rằng bạn rất giỏi',
  'They decide about money, people and dates. Facts that do not connect to those four things rarely help them decide.':
    'Họ quyết định về tiền, con người và thời hạn. Những sự thật không gắn với bốn điều đó hiếm khi giúp họ quyết định.',
  'What is the best way to deliver bad news?': 'Cách tốt nhất để báo tin xấu là gì?',
  'Say it early, with the impact, the options and a recommendation':
    'Nói sớm, kèm tác động, các phương án và một đề xuất',
  'Wait for the fix so you only report good news': 'Chờ có cách sửa để chỉ báo tin tốt',
  'Explain the technical cause in detail and offer no options':
    'Giải thích chi tiết nguyên nhân kỹ thuật và không đưa phương án nào',
  'Tell everyone except the person who decides': 'Báo cho mọi người trừ người ra quyết định',
  'Early news leaves time to react. Options and a recommendation turn a problem into a decision the listener can make.':
    'Tin báo sớm để lại thời gian phản ứng. Các phương án và đề xuất biến vấn đề thành một quyết định mà người nghe có thể đưa ra.',
  'Influence, saying no and negotiating': 'Gây ảnh hưởng, từ chối và đàm phán',
  'Influence without authority, separate interests from positions, and say no with an alternative.':
    'Gây ảnh hưởng khi không có quyền hạn, tách lợi ích khỏi lập trường và từ chối kèm một giải pháp thay thế.',
  'Architects and tech leads rarely have the authority to give orders. Influence without authority runs on trust, evidence and shared goals.':
    'Kiến trúc sư và tech lead hiếm khi có quyền ra lệnh. Gây ảnh hưởng khi không có quyền hạn dựa vào sự tin cậy, bằng chứng và mục tiêu chung.',
  'Build credibility by keeping small promises.':
    'Xây dựng uy tín bằng cách giữ những lời hứa nhỏ.',
  'Learn what the other person is measured on and connect your idea to it.':
    'Tìm hiểu người kia được đánh giá bằng điều gì và gắn ý tưởng của bạn với điều đó.',
  'Bring evidence: data, a small prototype or a real customer story.':
    'Mang bằng chứng: số liệu, một bản mẫu nhỏ hoặc một câu chuyện khách hàng thật.',
  'Ask questions before you propose, and let others own part of the idea.':
    'Đặt câu hỏi trước khi đề xuất, và để người khác làm chủ một phần ý tưởng.',
  'Make the next step small and easy to agree to.': 'Làm cho bước tiếp theo nhỏ và dễ đồng ý.',
  "Interests versus positions (Fisher and Ury, 'Getting to Yes'): a position is what someone says they want ('We must release on Friday'). An interest is why ('The customer demo is on Monday'). Positions clash, but interests can often both be met: ship a demo build on Friday and the full release on Tuesday.":
    "Lợi ích và lập trường (Fisher và Ury, 'Getting to Yes'): lập trường là điều ai đó nói họ muốn ('Phải release vào thứ Sáu'). Lợi ích là lý do ('Thứ Hai có buổi demo cho khách'). Các lập trường va chạm nhau, nhưng lợi ích thường có thể cùng được đáp ứng: đưa bản demo vào thứ Sáu và bản release đầy đủ vào thứ Ba.",
  "Ask 'Why is that important?' and 'What would solve that for you?' and listen to the whole answer before you reply. People who feel heard are far more open to change.":
    "Hãy hỏi 'Vì sao điều đó quan trọng?' và 'Điều gì sẽ giải quyết được việc đó cho bạn?', rồi nghe hết câu trả lời trước khi đáp lại. Người cảm thấy được lắng nghe sẽ cởi mở với thay đổi hơn nhiều.",
  "Saying no. A plain no hurts the relationship, but a yes you cannot deliver hurts more. Acknowledge the goal, say what you cannot do and why, and offer a trade-off or an alternative: 'I cannot add the report this sprint without dropping the payment fix. If the report matters more, tell me which one to drop. Otherwise it can go in the next sprint.'":
    "Từ chối. Một lời từ chối trống không làm tổn hại mối quan hệ, nhưng một lời đồng ý mà bạn không thực hiện được còn tệ hơn. Hãy ghi nhận mục tiêu, nói điều bạn không làm được và vì sao, rồi đưa ra sự đánh đổi hoặc phương án khác: 'Sprint này mình không thể thêm báo cáo mà không bỏ bản sửa thanh toán. Nếu báo cáo quan trọng hơn, anh/chị cho biết bỏ việc nào. Nếu không thì báo cáo để sprint sau.'",
  'Negotiating: know what you must have and what is only nice to have, listen first, and look for trades that each side values differently (you value time, they value scope). Keep the tone calm, treat the problem as the shared enemy rather than the person, and confirm the agreement in writing.':
    'Đàm phán: biết điều gì bắt buộc phải có và điều gì chỉ là mong muốn, lắng nghe trước, và tìm các phép đổi mà mỗi bên đánh giá khác nhau (bạn coi trọng thời gian, họ coi trọng phạm vi). Giữ giọng điệu bình tĩnh, coi vấn đề là đối thủ chung chứ không phải con người, và xác nhận thỏa thuận bằng văn bản.',
  'Restate their view until they say: yes, that is it.':
    'Diễn đạt lại quan điểm của họ cho đến khi họ nói: đúng, chính là vậy.',
  'Ask what evidence would change their mind.': 'Hỏi bằng chứng nào sẽ làm họ đổi ý.',
  'Escalate only with both views written down, and tell them first.':
    'Chỉ báo cấp trên khi đã viết ra cả hai quan điểm, và hãy báo trước cho họ.',
  'Do this tomorrow: pick one current disagreement, write the other side position and their likely interest, then ask them one Why is that important question.':
    'Hãy làm ngay ngày mai: chọn một bất đồng đang có, viết ra lập trường của phía bên kia và lợi ích có thể có của họ, rồi hỏi họ một câu: vì sao điều đó quan trọng.',
  'In a negotiation, what is an interest?': 'Trong đàm phán, lợi ích (interest) là gì?',
  'The underlying reason someone wants something': 'Lý do nằm sau việc ai đó muốn một điều gì',
  'The first offer someone makes': 'Đề nghị đầu tiên mà ai đó đưa ra',
  'A demand repeated more firmly': 'Một yêu cầu được lặp lại cứng rắn hơn',
  'The deadline written in the contract': 'Thời hạn ghi trong hợp đồng',
  'The position is what is demanded, the interest is why. Looking at interests opens options that positions hide.':
    'Lập trường là điều được yêu cầu, lợi ích là lý do. Nhìn vào lợi ích mở ra những phương án mà lập trường che khuất.',
  'What is the best way to say no to extra work?':
    'Cách tốt nhất để từ chối công việc phát sinh là gì?',
  'Explain the trade-off and ask which work to drop, or offer an alternative':
    'Giải thích sự đánh đổi và hỏi bỏ việc nào, hoặc đưa ra phương án khác',
  'Say yes and work at night to fit it in': 'Nhận lời rồi làm ban đêm cho kịp',
  'Say nothing and hope it is forgotten': 'Im lặng và hy vọng bị quên',
  'Say no with no reason so it is clear': 'Từ chối không nêu lý do cho rõ ràng',
  'The trade-off shows the real cost and gives the other person a choice, so the no becomes a shared decision.':
    'Sự đánh đổi cho thấy chi phí thật và cho đối phương một lựa chọn, nên lời từ chối trở thành quyết định chung.',
  'Which helps you influence people when you have no authority?':
    'Điều nào giúp bạn gây ảnh hưởng khi không có quyền hạn?',
  'Bring evidence, such as a small prototype, and link it to what the other person is measured on':
    'Mang bằng chứng, chẳng hạn một bản mẫu nhỏ, và gắn nó với điều người kia được đánh giá',
  'Go to their manager first': 'Báo với quản lý của họ trước',
  'Repeat the request more often': 'Lặp lại yêu cầu thường xuyên hơn',
  'Wait until you have a bigger title': 'Chờ đến khi có chức danh cao hơn',
  'Evidence and a link to their goals give people a reason to agree. Escalating or repeating usually creates resistance.':
    'Bằng chứng và sự gắn với mục tiêu của họ cho người ta lý do để đồng ý. Báo cấp trên hay lặp lại thường chỉ tạo ra sự phản kháng.',
  'Thinking and decision making': 'Tư duy và ra quyết định',
  'Reason from first principles, compare options with trade-off tables and matrices, find root causes and avoid common biases.':
    'Suy luận từ nguyên lý gốc, so sánh các phương án bằng bảng đánh đổi và ma trận, tìm nguyên nhân gốc và tránh các thiên kiến thường gặp.',
  'First principles and trade-off tables': 'Nguyên lý gốc và bảng đánh đổi',
  'Start from facts instead of habit, and compare options in a table of trade-offs.':
    'Bắt đầu từ sự thật thay vì thói quen, và so sánh các phương án trong một bảng đánh đổi.',
  "First principles thinking means breaking a problem down to the facts you are sure about, then building a solution from them. The opposite is reasoning by analogy: copying what others do or what the team did last time because 'that is how it is done'.":
    "Tư duy từ nguyên lý gốc nghĩa là phân rã vấn đề đến những sự thật bạn chắc chắn, rồi xây giải pháp từ đó. Ngược lại là suy luận theo tương tự: bắt chước người khác hoặc việc nhóm làm lần trước vì 'xưa nay vẫn làm thế'.",
  "Example: 'We need Kafka because big companies use it.' From first principles: how many messages do we send? Perhaps 50,000 a day with peaks of 200 per second. What must be guaranteed? No lost messages and order per customer. Could a managed queue do that with far less operating work? The answer may still be Kafka, but now it comes from the requirements.":
    "Ví dụ: 'Chúng ta cần Kafka vì các công ty lớn dùng nó.' Từ nguyên lý gốc: ta gửi bao nhiêu message? Có thể 50.000 mỗi ngày, đỉnh 200 mỗi giây. Cần đảm bảo điều gì? Không mất message và giữ đúng thứ tự theo từng khách hàng. Một managed queue có làm được với ít công vận hành hơn nhiều không? Câu trả lời vẫn có thể là Kafka, nhưng lúc này nó đến từ yêu cầu.",
  'State the real goal, not the solution you already like.':
    'Nêu mục tiêu thật, không phải giải pháp bạn đã thích sẵn.',
  'List the constraints and mark each as a fact (budget, a 300 ms limit, a team of five) or an assumption (we always use Oracle).':
    'Liệt kê các ràng buộc và đánh dấu từng cái là sự thật (ngân sách, giới hạn 300 ms, nhóm năm người) hay giả định (chúng ta luôn dùng Oracle).',
  'Question each assumption: what if it were not true?':
    'Đặt câu hỏi cho từng giả định: nếu nó không đúng thì sao?',
  'Build the options from the facts, then check them with rough numbers.':
    'Xây các phương án từ sự thật, rồi kiểm tra bằng những con số ước lượng.',
  'Every design choice gives something and costs something: consistency versus availability, speed versus cost, flexibility versus simplicity. There is no best solution, only the best one for these constraints. If someone says an option has no downsides, they have not looked yet.':
    'Mọi lựa chọn thiết kế đều mang lại điều gì đó và đòi hỏi một cái giá: nhất quán so với sẵn sàng, tốc độ so với chi phí, linh hoạt so với đơn giản. Không có giải pháp tốt nhất, chỉ có giải pháp tốt nhất cho những ràng buộc này. Nếu ai nói một phương án không có nhược điểm thì họ chưa tìm kỹ.',
  'A trade-off table puts the options side by side against the criteria that matter. Compare three ways to send order events:':
    'Bảng đánh đổi đặt các phương án cạnh nhau theo những tiêu chí quan trọng. Hãy so sánh ba cách gửi sự kiện đơn hàng:',
  'Managed queue: low operating effort, about $50 to $200 a month, good throughput, medium vendor lock-in.':
    'Managed queue: ít công vận hành, khoảng 50 đến 200 đô la mỗi tháng, thông lượng tốt, phụ thuộc nhà cung cấp mức trung bình.',
  'Self-hosted Kafka: high operating effort, infrastructure plus people cost, very high throughput, low lock-in.':
    'Kafka tự vận hành: nhiều công vận hành, tốn chi phí hạ tầng cộng nhân sự, thông lượng rất cao, ít bị phụ thuộc.',
  'Database table with polling: almost no operating effort, near-zero cost, limited to a few hundred messages per second, no lock-in.':
    'Bảng trong database và polling: gần như không tốn công vận hành, chi phí gần bằng không, giới hạn vài trăm message mỗi giây, không bị phụ thuộc.',
  "Agree the criteria before you look at the options, so you do not pick a winner first and shape the criteria afterwards. End with one sentence about what you give up: 'We choose the managed queue and accept vendor lock-in, because nobody on the team can operate Kafka.'":
    "Hãy thống nhất tiêu chí trước khi xem các phương án, để không chọn người thắng trước rồi chỉnh tiêu chí theo sau. Kết thúc bằng một câu nói rõ điều bạn từ bỏ: 'Chúng ta chọn managed queue và chấp nhận phụ thuộc nhà cung cấp, vì không ai trong nhóm vận hành được Kafka.'",
  'Do this tomorrow: take a technical choice you made this month and write down three assumptions behind it. Mark each as fact or assumption, and check one assumption with a real number.':
    'Hãy làm ngay ngày mai: lấy một lựa chọn kỹ thuật bạn đã đưa ra trong tháng này và viết ra ba giả định đứng sau nó. Đánh dấu từng cái là sự thật hay giả định, rồi kiểm chứng một giả định bằng một con số thật.',
  'What does first principles thinking do?': 'Tư duy từ nguyên lý gốc làm gì?',
  'It starts from verified facts and goals and questions the assumptions':
    'Nó bắt đầu từ các sự thật và mục tiêu đã kiểm chứng và đặt câu hỏi cho các giả định',
  'It copies the solution that big companies use': 'Nó sao chép giải pháp mà các công ty lớn dùng',
  'It repeats what the team did last time': 'Nó lặp lại việc nhóm đã làm lần trước',
  'It picks the newest technology available': 'Nó chọn công nghệ mới nhất hiện có',
  'First principles reasoning builds the answer from what you know to be true, instead of from habit or imitation.':
    'Suy luận từ nguyên lý gốc xây câu trả lời từ những điều bạn biết là đúng, thay vì từ thói quen hay sự bắt chước.',
  'Which of these is an assumption rather than a fact?':
    'Điều nào dưới đây là giả định chứ không phải sự thật?',
  'We always use Oracle for new services': 'Chúng ta luôn dùng Oracle cho các service mới',
  'The contract requires an answer within 300 ms': 'Hợp đồng yêu cầu phản hồi trong vòng 300 ms',
  'The team has five engineers': 'Nhóm có năm kỹ sư',
  'Peak traffic was measured at 200 requests per second':
    'Lưu lượng đỉnh đo được là 200 request mỗi giây',
  'A habit or a preference is not a constraint. It may be worth keeping, but only after you have asked what happens if it is dropped.':
    'Thói quen hay sở thích không phải là ràng buộc. Có thể nên giữ, nhưng chỉ sau khi bạn hỏi điều gì xảy ra nếu bỏ nó.',
  'What should you do first when you build a trade-off table?':
    'Bạn nên làm gì trước tiên khi lập bảng đánh đổi?',
  'Agree the criteria before you score the options':
    'Thống nhất tiêu chí trước khi chấm điểm các phương án',
  'Choose the winner and then add criteria that support it':
    'Chọn người thắng rồi thêm các tiêu chí ủng hộ nó',
  'List only the strengths of your favourite option':
    'Chỉ liệt kê điểm mạnh của phương án bạn thích nhất',
  'Hide the downsides so the team agrees faster': 'Giấu các nhược điểm để nhóm đồng ý nhanh hơn',
  'Criteria chosen after the winner are justification, not analysis. Fixing them first keeps the comparison honest.':
    'Tiêu chí chọn sau khi đã có người thắng chỉ là biện minh, không phải phân tích. Chốt chúng trước giúp phép so sánh trung thực.',
  'Decision matrices, second-order thinking and reversible decisions':
    'Ma trận quyết định, tư duy bậc hai và quyết định có thể đảo ngược',
  'Score options with weights, ask and then what, and match decision effort to how reversible it is.':
    'Chấm điểm các phương án có trọng số, hỏi rồi sau đó thì sao, và điều chỉnh công sức ra quyết định theo khả năng đảo ngược.',
  'A decision matrix (weighted scoring) turns a trade-off table into numbers. List the criteria, give each a weight from 1 to 5, score each option from 1 to 5 on each criterion, multiply score by weight and add up.':
    'Ma trận quyết định (chấm điểm có trọng số) biến bảng đánh đổi thành con số. Liệt kê các tiêu chí, gán mỗi tiêu chí một trọng số từ 1 đến 5, chấm mỗi phương án từ 1 đến 5 theo từng tiêu chí, nhân điểm với trọng số rồi cộng lại.',
  'Weights: operability 5, team skill 4, cost 3, throughput 2. Scores below follow this order.':
    'Trọng số: vận hành 5, kỹ năng của nhóm 4, chi phí 3, thông lượng 2. Điểm bên dưới theo đúng thứ tự này.',
  'Managed queue scores 5, 4, 3, 4 and totals 25 + 16 + 9 + 8 = 58.':
    'Managed queue được 5, 4, 3, 4 điểm và tổng là 25 + 16 + 9 + 8 = 58.',
  'Self-hosted Kafka scores 2, 2, 2, 5 and totals 10 + 8 + 6 + 10 = 34.':
    'Kafka tự vận hành được 2, 2, 2, 5 điểm và tổng là 10 + 8 + 6 + 10 = 34.',
  'Database polling scores 4, 5, 5, 1 and totals 20 + 20 + 15 + 2 = 57.':
    'Database polling được 4, 5, 5, 1 điểm và tổng là 20 + 20 + 15 + 2 = 57.',
  'Use the matrix to start a conversation, not to end one. When the totals are close (58 against 57) the numbers say both options are fine, so decide on another factor such as growth or risk. Test sensitivity: change one weight and see whether the winner changes. If a small change flips the result, discuss why.':
    'Hãy dùng ma trận để mở đầu cuộc thảo luận, không phải để kết thúc nó. Khi tổng điểm sát nhau (58 so với 57), con số cho thấy cả hai phương án đều ổn, nên hãy quyết định bằng yếu tố khác như khả năng tăng trưởng hay rủi ro. Kiểm tra độ nhạy: đổi một trọng số và xem người thắng có đổi không. Nếu một thay đổi nhỏ làm đảo kết quả thì hãy thảo luận vì sao.',
  'Second-order thinking asks: and then what? The first-order effect is the immediate result. The second-order effect is how people and systems react. A rule that every PR needs two reviewers improves quality at first, but reviews queue up, authors make bigger PRs to avoid reviews, and reviewers start to approve without reading.':
    'Tư duy bậc hai luôn hỏi: rồi sau đó thì sao? Hiệu ứng bậc một là kết quả tức thì. Hiệu ứng bậc hai là cách con người và hệ thống phản ứng. Quy định mỗi PR cần hai reviewer lúc đầu cải thiện chất lượng, nhưng review bị dồn lại, người viết gộp PR lớn hơn để tránh review, và reviewer bắt đầu duyệt mà không đọc.',
  'Ask three steps ahead: who will change their behaviour because of this? What becomes easier or harder in a year? What will we regret if we are wrong?':
    'Hãy nhìn trước ba bước: ai sẽ thay đổi hành vi vì điều này? Một năm sau điều gì dễ hơn hoặc khó hơn? Chúng ta sẽ hối tiếc điều gì nếu sai?',
  'Reversible versus irreversible decisions (Jeff Bezos calls them two-way and one-way doors). A two-way door is easy to undo: a feature flag, a library behind an interface, an internal tool. Decide fast with the information you have. A one-way door is costly or impossible to undo: a public API contract, a data model that will hold years of data, a multi-year vendor contract. Slow down, collect data, write the decision down and consult more people.':
    'Quyết định có thể đảo ngược và không thể đảo ngược (Jeff Bezos gọi là cánh cửa hai chiều và một chiều). Cánh cửa hai chiều dễ quay lại: một feature flag, một thư viện nằm sau interface, một công cụ nội bộ. Hãy quyết nhanh với thông tin đang có. Cánh cửa một chiều thì tốn kém hoặc không thể quay lại: hợp đồng API công khai, mô hình dữ liệu sẽ chứa nhiều năm dữ liệu, hợp đồng nhà cung cấp nhiều năm. Hãy chậm lại, thu thập dữ liệu, ghi lại quyết định và tham vấn nhiều người hơn.',
  'Use feature flags and gradual roll-out.': 'Dùng feature flag và triển khai dần.',
  'Keep an interface between your code and a vendor.':
    'Giữ một interface giữa code của bạn và nhà cung cấp.',
  'Migrate in small steps that can each be rolled back.':
    'Di chuyển theo từng bước nhỏ mà mỗi bước đều có thể rollback.',
  'Run a time-boxed pilot, and decide in advance which signals mean reverse.':
    'Chạy thử có giới hạn thời gian, và quyết định trước những tín hiệu nào nghĩa là phải quay lại.',
  'Do this tomorrow: for the next decision the team delays, ask what it costs if we are wrong and how fast we would notice. If both answers are small, decide today.':
    'Hãy làm ngay ngày mai: với quyết định tiếp theo mà nhóm đang trì hoãn, hãy hỏi nếu sai thì tốn bao nhiêu và bao lâu thì phát hiện ra. Nếu cả hai câu trả lời đều nhỏ, hãy quyết định ngay hôm nay.',
  'In a weighted decision matrix, what do you do after scoring each option on each criterion?':
    'Trong ma trận quyết định có trọng số, sau khi chấm điểm từng phương án theo từng tiêu chí thì bạn làm gì?',
  'Multiply each score by the weight of its criterion and add up per option':
    'Nhân từng điểm với trọng số của tiêu chí đó rồi cộng lại cho mỗi phương án',
  'Pick the option with the most scores of 5': 'Chọn phương án có nhiều điểm 5 nhất',
  'Remove the criteria that your favourite option lost':
    'Bỏ các tiêu chí mà phương án bạn thích bị thua',
  'Average the weights and ignore the scores': 'Lấy trung bình các trọng số và bỏ qua điểm',
  'Weights express what matters most, so each score must be multiplied by its weight before the totals are compared.':
    'Trọng số thể hiện điều gì quan trọng nhất, nên mỗi điểm phải được nhân với trọng số trước khi so sánh tổng.',
  'What does second-order thinking ask?': 'Tư duy bậc hai đặt câu hỏi gì?',
  'And then what happens as people and systems react?':
    'Rồi chuyện gì xảy ra khi con người và hệ thống phản ứng?',
  'Which option is second cheapest?': 'Phương án nào rẻ thứ hai?',
  'What did we do the last time?': 'Lần trước chúng ta đã làm gì?',
  'Who is the second most senior person to ask?': 'Ai là người cao cấp thứ hai để hỏi ý kiến?',
  'It looks past the immediate result to the reactions it causes, such as bigger PRs after a stricter review rule.':
    'Nó nhìn vượt qua kết quả tức thì để thấy những phản ứng mà nó gây ra, chẳng hạn PR to hơn sau khi quy định review chặt hơn.',
  'Which of these is a two-way door, easy to reverse?':
    'Điều nào dưới đây là cánh cửa hai chiều, dễ đảo ngược?',
  'Enabling a new feature for 5% of users behind a feature flag':
    'Bật tính năng mới cho 5% người dùng sau một feature flag',
  'Publishing a public API that customers will build on':
    'Công bố một API công khai để khách hàng xây dựng trên đó',
  'Signing a three-year contract with a cloud vendor':
    'Ký hợp đồng ba năm với một nhà cung cấp cloud',
  'Choosing the data model for years of customer records':
    'Chọn mô hình dữ liệu cho nhiều năm hồ sơ khách hàng',
  'A flag can be switched off in seconds, so a mistake is cheap. The other choices are hard to undo once others depend on them.':
    'Một flag có thể tắt trong vài giây nên sai cũng rẻ. Các lựa chọn khác khó quay lại khi người khác đã phụ thuộc vào chúng.',
  'Root cause analysis: 5 Whys and fishbone': 'Phân tích nguyên nhân gốc: 5 Whys và xương cá',
  'Find the cause you can fix with 5 Whys and a fishbone diagram, and separate trigger from root cause.':
    'Tìm nguyên nhân có thể sửa bằng 5 Whys và sơ đồ xương cá, và phân biệt tác nhân kích hoạt với nguyên nhân gốc.',
  'When something breaks, the first explanation is usually a symptom or a trigger, not the cause. If you fix only that, the problem comes back. Root cause analysis looks for conditions you can change so that it does not.':
    'Khi có thứ gì đó hỏng, lời giải thích đầu tiên thường chỉ là triệu chứng hoặc tác nhân kích hoạt, không phải nguyên nhân. Nếu chỉ sửa điều đó, vấn đề sẽ quay lại. Phân tích nguyên nhân gốc tìm những điều kiện bạn có thể thay đổi để nó không tái diễn.',
  '5 Whys: ask why again and again until you reach a cause you can act on. Five is a guide: three to six is typical. Example:':
    '5 Whys: hỏi vì sao hết lần này đến lần khác cho đến khi tới một nguyên nhân bạn có thể xử lý. Năm chỉ là gợi ý: thường từ ba đến sáu lần. Ví dụ:',
  'The site was down. Why? The database ran out of connections.':
    'Website ngừng hoạt động. Vì sao? Database hết connection.',
  'Why? A new report job opened one connection per row.':
    'Vì sao? Một job báo cáo mới mở một connection cho mỗi dòng.',
  'Why? The code was copied from a script and nobody reviewed the pattern.':
    'Vì sao? Code được sao chép từ một script và không ai review cách làm đó.',
  'Why? The job was never load tested before release.':
    'Vì sao? Job chưa bao giờ được test tải trước khi release.',
  'Why? Our release checklist has no performance check.':
    'Vì sao? Checklist release của chúng ta không có bước kiểm tra hiệu năng.',
  "The actions are now clear: add a performance check to the checklist and a connection limit to the job. Follow the rules: ask about the process and the system, not about who. 'Minh forgot' ends the investigation and teaches nothing. Each answer must be a fact you can verify. If there are several causes, follow more than one branch.":
    "Các hành động lúc này đã rõ: thêm bước kiểm tra hiệu năng vào checklist và giới hạn connection cho job. Hãy tuân thủ các quy tắc: hỏi về quy trình và hệ thống, không hỏi về ai. 'Minh quên' chấm dứt cuộc điều tra mà không dạy được gì. Mỗi câu trả lời phải là sự thật kiểm chứng được. Nếu có nhiều nguyên nhân, hãy lần theo nhiều nhánh.",
  'A fishbone (Ishikawa) diagram helps when causes are many and not in a single line. Draw the problem as the head of the fish. The main bones are categories. Useful ones for software are People, Process, Code, Infrastructure, Data and External dependencies. Brainstorm causes under each bone, then pick the most likely and check each with evidence.':
    'Sơ đồ xương cá (Ishikawa) hữu ích khi có nhiều nguyên nhân và chúng không nằm trên một đường thẳng. Vẽ vấn đề là đầu con cá. Các xương chính là các nhóm nguyên nhân. Những nhóm hữu ích cho phần mềm là Con người, Quy trình, Code, Hạ tầng, Dữ liệu và Phụ thuộc bên ngoài. Hãy động não các nguyên nhân dưới từng xương, rồi chọn những nguyên nhân có khả năng nhất và kiểm tra từng cái bằng bằng chứng.',
  'Define the problem with facts: what, when and how much.':
    'Định nghĩa vấn đề bằng sự thật: cái gì, khi nào và bao nhiêu.',
  'Build a timeline from logs, metrics and deployments.':
    'Dựng dòng thời gian từ log, metric và các lần deploy.',
  'Brainstorm causes with a fishbone, then narrow them with 5 Whys.':
    'Động não nguyên nhân bằng xương cá, rồi thu hẹp bằng 5 Whys.',
  'Agree actions with an owner and a date, and check later that the problem has gone.':
    'Thống nhất hành động với người phụ trách và ngày, và kiểm tra sau đó xem vấn đề đã hết chưa.',
  'Keep three things apart. The trigger is what started it (the deploy at 14:02). The root cause is the condition that allowed it (no limit on connections). Contributing factors made it worse (the alert fired only after 20 minutes). Good actions prevent the problem, detect it faster and reduce its impact.':
    'Hãy tách bạch ba thứ. Tác nhân kích hoạt là điều bắt đầu sự cố (lần deploy lúc 14:02). Nguyên nhân gốc là điều kiện cho phép nó xảy ra (không có giới hạn connection). Các yếu tố góp phần làm nó tệ hơn (cảnh báo chỉ nổ sau 20 phút). Hành động tốt vừa ngăn vấn đề, vừa phát hiện nhanh hơn, vừa giảm tác động.',
  'Do this tomorrow: take the last bug that came back and run a 5 Whys on it with a colleague. Stop only at a cause that you could change.':
    'Hãy làm ngay ngày mai: lấy lỗi gần nhất bị tái diễn và cùng một đồng nghiệp chạy 5 Whys cho nó. Chỉ dừng khi tới một nguyên nhân mà bạn có thể thay đổi.',
  'Why should you avoid ending a 5 Whys with Minh made a mistake?':
    'Vì sao không nên kết thúc 5 Whys bằng câu Minh đã mắc lỗi?',
  'It names a person, not a condition you can fix, and ends the investigation':
    'Nó chỉ ra một người, không phải điều kiện có thể sửa, và chấm dứt cuộc điều tra',
  'Minh might not be available to confirm it': 'Có thể Minh không có mặt để xác nhận',
  '5 Whys answers must always be technical': 'Câu trả lời của 5 Whys luôn phải mang tính kỹ thuật',
  'Good teams never make mistakes': 'Các nhóm giỏi không bao giờ mắc lỗi',
  'People make mistakes in every system. The useful question is what let the mistake reach production, because that you can change.':
    'Ở hệ thống nào con người cũng mắc lỗi. Câu hỏi hữu ích là điều gì để lỗi đó lọt lên production, vì đó là điều bạn có thể thay đổi.',
  'When is a fishbone diagram most useful?': 'Khi nào sơ đồ xương cá hữu ích nhất?',
  'When many possible causes lie in different areas and you need to organise a brainstorm':
    'Khi có nhiều nguyên nhân khả dĩ ở các lĩnh vực khác nhau và bạn cần sắp xếp buổi động não',
  'When the cause is already known': 'Khi nguyên nhân đã biết rồi',
  'When you want to decide who is to blame': 'Khi bạn muốn quyết định ai có lỗi',
  'When a single log line failed': 'Khi chỉ có một dòng log bị lỗi',
  'The categories prompt you to look at people, process, code and infrastructure instead of only the area you already suspect.':
    'Các nhóm nguyên nhân nhắc bạn xem xét con người, quy trình, code và hạ tầng thay vì chỉ khu vực bạn đã nghi ngờ.',
  'A deploy at 14:02 started an outage, but the real gap was no limit on connections. What is the deploy?':
    'Một lần deploy lúc 14:02 làm khởi phát sự cố, nhưng lỗ hổng thật là không có giới hạn connection. Lần deploy đó là gì?',
  'The trigger, not the root cause': 'Tác nhân kích hoạt, không phải nguyên nhân gốc',
  'The root cause': 'Nguyên nhân gốc',
  'A contributing factor that can be ignored': 'Một yếu tố góp phần có thể bỏ qua',
  'An irrelevant detail': 'Một chi tiết không liên quan',
  'The deploy started the failure, but a safer system would have survived it. Fixing only the trigger would leave the real gap open.':
    'Lần deploy làm khởi phát lỗi, nhưng một hệ thống an toàn hơn đã chịu được nó. Chỉ sửa tác nhân kích hoạt sẽ để lại lỗ hổng thật.',
  'Cognitive biases in engineering decisions': 'Thiên kiến nhận thức trong các quyết định kỹ thuật',
  'Spot anchoring, sunk cost, confirmation bias and the planning fallacy, and build habits that catch them.':
    'Nhận ra hiệu ứng mỏ neo, chi phí chìm, thiên kiến xác nhận và ngụy biện lập kế hoạch, và xây thói quen để phát hiện chúng.',
  'The brain uses shortcuts. They work most of the time and fail in predictable ways. You cannot simply try harder not to be biased, but you can build habits that catch the common mistakes.':
    'Bộ não dùng các lối tắt. Phần lớn thời gian chúng hiệu quả và chúng sai theo những cách có thể đoán trước. Bạn không thể chỉ cố gắng hơn để không thiên kiến, nhưng có thể xây thói quen để bắt các lỗi phổ biến.',
  "Anchoring: the first number you hear pulls every later estimate towards it. A manager says 'this should take about two weeks' before the team has looked at the code. Counter it: write estimates privately before discussing (as in planning poker), and ask for a range instead of one number.":
    "Hiệu ứng mỏ neo: con số đầu tiên bạn nghe kéo mọi ước lượng sau đó về phía nó. Một quản lý nói 'việc này chắc khoảng hai tuần' trước khi nhóm xem code. Cách khắc phục: viết ước lượng riêng trước khi thảo luận (như planning poker) và hỏi một khoảng thay vì một con số.",
  "Sunk cost: continuing because of what you have already spent, not because of what you will gain. 'We spent six months on this framework, so we cannot switch now.' Ask instead: if we started today, knowing what we know, would we choose this? Only future costs and benefits matter.":
    "Chi phí chìm: tiếp tục vì những gì đã bỏ ra, không phải vì những gì sẽ thu về. 'Chúng ta đã dành sáu tháng cho framework này nên không thể đổi bây giờ.' Hãy hỏi: nếu bắt đầu từ hôm nay, với những gì đã biết, chúng ta có chọn nó không? Chỉ chi phí và lợi ích trong tương lai mới đáng kể.",
  'Confirmation bias: looking for evidence that supports what you already believe. You suspect the database, so you check only database metrics and skip the network. Counter it: write down what result would change your mind before you look, search for evidence against your idea, and ask a colleague to argue the other side.':
    'Thiên kiến xác nhận: tìm bằng chứng ủng hộ điều bạn đã tin. Bạn nghi database nên chỉ xem metric của database và bỏ qua mạng. Cách khắc phục: viết ra kết quả nào sẽ làm bạn đổi ý trước khi xem, chủ động tìm bằng chứng chống lại ý tưởng của mình, và nhờ đồng nghiệp tranh luận phía ngược lại.',
  'Planning fallacy: we underestimate time, cost and risk, even when we know that similar tasks ran late. Counter it with a reference class: look up how long the last five similar tasks really took. Split work into small pieces, give estimates as best, likely and worst cases, and add a buffer.':
    'Ngụy biện lập kế hoạch: chúng ta đánh giá thấp thời gian, chi phí và rủi ro, ngay cả khi biết các việc tương tự từng bị trễ. Cách khắc phục là dùng nhóm tham chiếu: tra xem năm việc tương tự gần nhất thực sự mất bao lâu. Chia việc thành các phần nhỏ, ước lượng theo trường hợp tốt nhất, khả dĩ nhất và xấu nhất, rồi thêm khoảng đệm.',
  'Survivorship bias: we study the startups that succeeded and copy their stack, and we do not see the ones that failed with the same stack.':
    'Thiên kiến người sống sót: ta nghiên cứu các startup thành công rồi sao chép stack của họ, mà không thấy những startup thất bại với cùng stack đó.',
  'Shiny object bias: a new technology looks better than it is, because we mostly see the demo.':
    'Thiên kiến vật sáng bóng: công nghệ mới trông tốt hơn thực tế vì ta chủ yếu thấy bản demo.',
  'Groupthink: everybody agrees, so it must be right. Often nobody wanted to be the first to doubt.':
    'Tư duy bầy đàn: ai cũng đồng ý nên chắc là đúng. Thường là không ai muốn là người đầu tiên nghi ngờ.',
  'Process beats willpower. Run a pre-mortem: imagine the project failed in six months and list the reasons. Write decision records with the alternatives you rejected. Estimate independently. Nominate a devil’s advocate. Keep a decision journal and check a few decisions after three months.':
    'Quy trình thắng ý chí. Chạy pre-mortem: tưởng tượng dự án đã thất bại sau sáu tháng và liệt kê các lý do. Viết hồ sơ quyết định kèm các phương án đã bị loại. Ước lượng độc lập. Chỉ định một người đóng vai phản biện. Giữ nhật ký quyết định và xem lại vài quyết định sau ba tháng.',
  'Do this tomorrow: before your next estimate, look up the real duration of the last three similar tasks and use that as your starting point.':
    'Hãy làm ngay ngày mai: trước lần ước lượng tiếp theo, tra thời gian thực tế của ba việc tương tự gần nhất và dùng nó làm điểm xuất phát.',
  'A team says: we already spent six months on this framework, so we must keep it. Which bias is this?':
    'Một nhóm nói: chúng ta đã dành sáu tháng cho framework này nên phải giữ nó. Đây là thiên kiến nào?',
  'Sunk cost': 'Chi phí chìm',
  Anchoring: 'Hiệu ứng mỏ neo',
  'Confirmation bias': 'Thiên kiến xác nhận',
  'Planning fallacy': 'Ngụy biện lập kế hoạch',
  'The six months are gone whatever you decide. A good decision compares only the future cost and benefit of each option.':
    'Sáu tháng đó mất rồi dù bạn quyết định thế nào. Quyết định tốt chỉ so sánh chi phí và lợi ích trong tương lai của từng phương án.',
  'Which habit best counters anchoring in estimates?':
    'Thói quen nào chống hiệu ứng mỏ neo trong ước lượng tốt nhất?',
  'Everyone writes an estimate privately before the discussion':
    'Mọi người viết ước lượng riêng trước khi thảo luận',
  'The most senior person speaks first': 'Người cao cấp nhất nói trước',
  'Use the first number mentioned to save time':
    'Dùng con số đầu tiên được nhắc đến để tiết kiệm thời gian',
  'Round every estimate to the nearest week': 'Làm tròn mọi ước lượng đến tuần gần nhất',
  'Private estimates stop the first spoken number from pulling everyone towards it. Comparing them afterwards shows the real spread of opinion.':
    'Ước lượng riêng ngăn con số đầu tiên được nói ra kéo mọi người về phía nó. So sánh chúng sau đó cho thấy mức phân tán ý kiến thật.',
  'What is a pre-mortem?': 'Pre-mortem là gì?',
  'Imagining that the project has failed and listing the reasons before you start':
    'Tưởng tượng dự án đã thất bại và liệt kê các lý do trước khi bắt đầu',
  'A meeting after an incident to find who is guilty': 'Một cuộc họp sau sự cố để tìm ra ai có lỗi',
  'A budget review before the last payment': 'Một buổi rà soát ngân sách trước lần thanh toán cuối',
  'A test run on the production database': 'Một lần chạy thử trên database production',
  'Picturing failure in advance makes it safe to voice doubts, and it surfaces risks that optimism would hide.':
    'Hình dung thất bại từ trước khiến việc nói ra nghi ngại trở nên an toàn, và phơi bày những rủi ro mà sự lạc quan che giấu.',
  'Learning, focus and career habits': 'Học tập, tập trung và thói quen nghề nghiệp',
  'Practise deliberately, protect deep work, document your impact, build relationships and a public portfolio, and stay healthy.':
    'Luyện tập có chủ đích, bảo vệ thời gian làm việc sâu, ghi lại tác động của mình, xây dựng quan hệ và hồ sơ công khai, và giữ gìn sức khỏe.',
  'Deliberate practice and spaced learning for engineers':
    'Luyện tập có chủ đích và học ngắt quãng cho kỹ sư',
  'Learn faster with focused practice, active recall and reviews at growing intervals.':
    'Học nhanh hơn nhờ luyện tập tập trung, chủ động nhớ lại và ôn theo các khoảng cách tăng dần.',
  'Years of experience do not equal skill: ten years can be one year repeated ten times. The difference is deliberate practice (Anders Ericsson): work on a specific skill slightly beyond your current ability, with full focus and fast feedback, and repeat the parts you get wrong.':
    'Nhiều năm kinh nghiệm không đồng nghĩa với kỹ năng: mười năm có thể chỉ là một năm lặp lại mười lần. Sự khác biệt nằm ở luyện tập có chủ đích (Anders Ericsson): rèn một kỹ năng cụ thể hơi vượt quá khả năng hiện tại, tập trung hoàn toàn, có phản hồi nhanh, và lặp lại những phần bạn làm sai.',
  "Pick a narrow skill: 'write a SQL window function without looking up the syntax' or 'sketch a rate limiter in 30 minutes'.":
    "Chọn một kỹ năng hẹp: 'viết window function trong SQL mà không tra cú pháp' hoặc 'phác thảo một rate limiter trong 30 phút'.",
  'Aim slightly beyond what is comfortable.': 'Đặt mục tiêu hơi vượt quá vùng thoải mái.',
  'Get feedback: tests, code review, a mentor, or a reference solution to compare with.':
    'Có phản hồi: test, code review, một người hướng dẫn, hoặc lời giải tham chiếu để so sánh.',
  'Repeat what you failed, in short sessions of 25 to 60 minutes with full focus.':
    'Lặp lại những gì bạn làm hỏng, trong các phiên ngắn từ 25 đến 60 phút với sự tập trung hoàn toàn.',
  'Passive learning, such as watching videos or re-reading, feels productive but fades fast. Active recall is stronger: close the book and write what you remember, or implement it from memory. Explaining an idea aloud or in a short note (the Feynman technique) shows you exactly where your understanding has gaps.':
    'Học thụ động, như xem video hay đọc lại, tạo cảm giác hiệu quả nhưng phai rất nhanh. Chủ động nhớ lại mạnh hơn: gấp sách lại và viết ra điều bạn nhớ, hoặc cài đặt lại từ trí nhớ. Giải thích một ý tưởng thành tiếng hoặc trong một ghi chú ngắn (phương pháp Feynman) cho bạn thấy chính xác chỗ nào mình còn hổng.',
  'Spaced repetition means reviewing at growing intervals, for example after one day, three days, one week and one month, just as you are about to forget. The same total time gives much better memory than cramming. Use flashcards (for example Anki) for facts, commands and vocabulary, and schedule repeat practice for skills.':
    'Ôn ngắt quãng nghĩa là ôn lại theo các khoảng cách tăng dần, ví dụ sau một ngày, ba ngày, một tuần và một tháng, đúng lúc bạn sắp quên. Với cùng tổng thời gian, trí nhớ tốt hơn nhiều so với học nhồi. Dùng flashcard (ví dụ Anki) cho kiến thức, câu lệnh và từ vựng, và lên lịch luyện lại cho các kỹ năng.',
  'Plan your learning. Aim to be T-shaped: deep in your main area and broad in the neighbouring ones. For the solution architect path that means databases, messaging, cloud and security. Three sessions of 30 minutes a week beat one four-hour Saturday, and one theme per quarter keeps you from spreading too thin.':
    'Hãy lên kế hoạch học. Hướng tới hình chữ T: sâu ở lĩnh vực chính và rộng ở các lĩnh vực lân cận. Với lộ trình kiến trúc sư giải pháp, đó là database, messaging, cloud và bảo mật. Ba phiên 30 phút mỗi tuần tốt hơn một buổi thứ Bảy bốn tiếng, và mỗi quý một chủ đề giúp bạn không bị dàn trải.',
  'Learn from your own work too. After each task write three lines: what was hard, what you would do differently, what you learned. Read code written by stronger engineers, including open source projects, and ask why it is structured the way it is.':
    'Hãy học từ chính công việc của bạn. Sau mỗi task viết ba dòng: điều gì khó, bạn sẽ làm khác đi điều gì, bạn học được gì. Đọc code của các kỹ sư giỏi hơn, kể cả các dự án mã nguồn mở, và tự hỏi vì sao nó được cấu trúc như vậy.',
  'Do this tomorrow: book three 30-minute blocks this week for one narrow skill, and turn something you learned today into five flashcards.':
    'Hãy làm ngay ngày mai: đặt ba khung 30 phút trong tuần này cho một kỹ năng hẹp, và biến điều bạn học hôm nay thành năm flashcard.',
  'Which best describes deliberate practice?': 'Điều nào mô tả đúng nhất luyện tập có chủ đích?',
  'Focused work on a specific skill just beyond your ability, with quick feedback':
    'Làm việc tập trung vào một kỹ năng cụ thể hơi vượt khả năng, có phản hồi nhanh',
  'Repeating tasks you already do well': 'Lặp lại những việc bạn đã làm tốt',
  'Watching tutorial videos at double speed': 'Xem video hướng dẫn ở tốc độ gấp đôi',
  'Working long hours on whatever comes up': 'Làm việc nhiều giờ vào bất cứ việc gì xuất hiện',
  'Growth needs a specific target at the edge of your ability and feedback that tells you what to fix.':
    'Sự tiến bộ cần một mục tiêu cụ thể ở rìa khả năng và phản hồi cho bạn biết cần sửa gì.',
  'What is spaced repetition?': 'Ôn ngắt quãng (spaced repetition) là gì?',
  'Reviewing at growing intervals, just before you would forget':
    'Ôn lại theo các khoảng cách tăng dần, ngay trước khi bạn quên',
  'Reading everything again the night before an exam': 'Đọc lại mọi thứ vào đêm trước kỳ thi',
  'Reviewing the same card ten times in a row': 'Ôn cùng một thẻ mười lần liên tiếp',
  'Taking long breaks without any review': 'Nghỉ dài mà không ôn lại lần nào',
  'Each review at the edge of forgetting strengthens memory more than the same time spent cramming.':
    'Mỗi lần ôn ở ngưỡng sắp quên củng cố trí nhớ tốt hơn cùng thời gian đó dành cho học nhồi.',
  'Which is an example of active recall?': 'Điều nào là ví dụ về chủ động nhớ lại?',
  'Closing your notes and writing down what you remember':
    'Đóng ghi chú lại và viết ra những gì bạn nhớ',
  'Highlighting the page in yellow': 'Tô vàng trang sách',
  'Re-reading the chapter': 'Đọc lại chương đó',
  'Listening to the video again': 'Nghe lại video lần nữa',
  'Pulling information out of memory is what strengthens it. Highlighting and re-reading only feel familiar.':
    'Việc lôi thông tin ra từ trí nhớ mới là điều củng cố nó. Tô sáng và đọc lại chỉ tạo cảm giác quen thuộc.',
  'Deep work and managing interruptions': 'Làm việc sâu và quản lý sự gián đoạn',
  'Protect focus blocks, handle interruptions politely and work in sprints.':
    'Bảo vệ các khung thời gian tập trung, xử lý gián đoạn lịch sự và làm việc theo từng đợt ngắn.',
  'Deep work, a term from Cal Newport, is focused work on a hard task without distraction. Design, debugging a difficult problem and learning all need it. An interruption costs more than its own length: studies suggest it can take 15 minutes or more to regain full focus.':
    'Làm việc sâu (deep work), thuật ngữ của Cal Newport, là làm việc tập trung vào một nhiệm vụ khó mà không bị xao nhãng. Thiết kế, gỡ một lỗi khó và học tập đều cần nó. Một lần gián đoạn tốn nhiều hơn độ dài của chính nó: các nghiên cứu cho thấy có thể mất từ 15 phút trở lên để lấy lại sự tập trung hoàn toàn.',
  'Block one or two focus periods in your calendar at your best time of day, for example 9:00 to 11:00.':
    'Chặn một hoặc hai khung tập trung trong lịch vào thời điểm bạn làm việc tốt nhất, ví dụ 9:00 đến 11:00.',
  'Give each block one clear target: finish the retry logic and its tests.':
    'Cho mỗi khung một mục tiêu rõ ràng: hoàn thành logic retry và test của nó.',
  'Close chat, email and phone notifications, and set a status such as Focus until 11:00.':
    'Tắt thông báo chat, email và điện thoại, và đặt trạng thái như Tập trung đến 11:00.',
  'Do shallow work (email, chat, small admin) in fixed windows.':
    'Làm các việc nông (email, chat, hành chính nhỏ) trong các khung cố định.',
  'Agree team norms too: core hours without meetings, meetings grouped on two days, written updates by default, and a clear way to flag something urgent, such as a phone call for production issues only. Chat is not a to-do list: if a request takes more than two minutes, it belongs in a ticket.':
    'Hãy thống nhất cả quy ước của nhóm: giờ làm việc cốt lõi không họp, các cuộc họp gom vào hai ngày, mặc định cập nhật bằng văn bản, và cách rõ ràng để báo việc khẩn, chẳng hạn gọi điện chỉ cho sự cố production. Chat không phải danh sách việc cần làm: nếu một yêu cầu mất hơn hai phút thì nó thuộc về một ticket.',
  "When someone interrupts you, a fair reply keeps the relationship: 'I am in the middle of something. Can I come to you at 11:15?' Most requests are not urgent. Sort them by urgency and importance (the Eisenhower matrix) instead of reacting to whoever speaks first.":
    "Khi ai đó ngắt quãng bạn, một câu trả lời công bằng giữ được mối quan hệ: 'Mình đang làm dở một việc. Mình qua chỗ bạn lúc 11:15 được không?' Phần lớn yêu cầu không khẩn cấp. Hãy phân loại theo mức khẩn cấp và quan trọng (ma trận Eisenhower) thay vì phản ứng với bất kỳ ai lên tiếng trước.",
  'Keep a parking-lot list. When a stray idea or task pops into your head, write one line and go back to work. It frees your mind without breaking focus.':
    'Hãy giữ một danh sách để sau. Khi một ý nghĩ hay việc lặt vặt chợt nảy ra, viết một dòng rồi quay lại làm việc. Cách này giải phóng đầu óc mà không phá vỡ sự tập trung.',
  'Work in short sprints: 25 minutes of work and 5 minutes of break (Pomodoro), or 50 and 10. Take breaks away from the screen. Stop at a point where the next step is obvious and leave yourself a TODO note, so restarting is easy.':
    'Làm việc theo các đợt ngắn: 25 phút làm việc và 5 phút nghỉ (Pomodoro), hoặc 50 và 10. Nghỉ ngơi cách xa màn hình. Hãy dừng ở điểm mà bước tiếp theo đã rõ và để lại một ghi chú TODO cho chính mình, để việc bắt đầu lại dễ dàng.',
  'Deep work is limited. Three to four hours a day is realistic for most people. If meetings take the rest of the day, guard your best two hours and do not feel guilty about the shallow work that fills the remainder.':
    'Làm việc sâu có giới hạn. Ba đến bốn giờ mỗi ngày là thực tế với đa số người. Nếu họp chiếm phần còn lại của ngày, hãy bảo vệ hai giờ tốt nhất của bạn và đừng thấy tội lỗi về những việc nông lấp đầy phần thời gian còn lại.',
  'Do this tomorrow: block a 90-minute focus period in your calendar, write its single goal on a sticky note, and put chat on do-not-disturb.':
    'Hãy làm ngay ngày mai: chặn một khung tập trung 90 phút trong lịch, ghi mục tiêu duy nhất của nó lên một tờ giấy nhớ, và đặt chat ở chế độ không làm phiền.',
  'What is a sensible way to protect deep work?':
    'Đâu là cách hợp lý để bảo vệ thời gian làm việc sâu?',
  'Block a focus period, silence notifications and set one clear goal':
    'Chặn một khung tập trung, tắt thông báo và đặt một mục tiêu rõ ràng',
  'Keep chat open so you can answer within a minute': 'Mở chat để trả lời trong vòng một phút',
  'Start every day with email and meetings': 'Bắt đầu mỗi ngày bằng email và họp',
  'Work only late in the evening': 'Chỉ làm việc vào buổi tối muộn',
  'Deep work needs uninterrupted time and a defined target. Constant availability makes both impossible.':
    'Làm việc sâu cần thời gian không bị gián đoạn và một mục tiêu xác định. Luôn sẵn sàng liên tục khiến cả hai đều không thể.',
  'A colleague interrupts your debugging with a question that is not urgent. What is the best reply?':
    'Một đồng nghiệp ngắt lúc bạn đang gỡ lỗi bằng một câu hỏi không khẩn cấp. Cách đáp tốt nhất là gì?',
  'Agree on a specific time later when you can help':
    'Hẹn một thời điểm cụ thể sau đó khi bạn có thể giúp',
  'Drop everything every time': 'Bỏ hết mọi thứ mỗi lần như vậy',
  'Ignore them completely': 'Hoàn toàn phớt lờ họ',
  'Tell them to ask someone else': 'Bảo họ đi hỏi người khác',
  'A specific time respects both their need and your focus, and it keeps the relationship friendly.':
    'Một thời điểm cụ thể tôn trọng cả nhu cầu của họ lẫn sự tập trung của bạn, và giữ mối quan hệ thân thiện.',
  'What is a parking-lot list for?': 'Danh sách để sau (parking-lot) dùng để làm gì?',
  'Writing down stray ideas and tasks so you can return to focus':
    'Ghi lại các ý nghĩ và việc lặt vặt để bạn quay lại sự tập trung',
  'Planning where to park your car near the office': 'Lên kế hoạch đỗ xe gần văn phòng',
  'Listing every meeting you have declined': 'Liệt kê mọi cuộc họp bạn đã từ chối',
  'Keeping the tasks you want to avoid forever': 'Giữ những việc bạn muốn né mãi mãi',
  'Writing a stray thought down lets your mind let go of it, so you do not have to act on it now.':
    'Ghi ra một ý nghĩ lặt vặt giúp đầu óc buông nó, nên bạn không phải xử lý ngay bây giờ.',
  'Brag documents and promotion cases': 'Tài liệu thành tích và hồ sơ đề xuất thăng tiến',
  'Keep a running record of impact and turn it into a promotion case for the next level.':
    'Duy trì bản ghi tác động liên tục và biến nó thành hồ sơ đề xuất thăng tiến cho cấp độ tiếp theo.',
  'Good work does not speak for itself. Your manager sees only part of what you do and forgets much of it, and a promotion committee reads a document. A brag document (an idea from Julia Evans) is a running list of your accomplishments that you update every week or two, so at review time you are not trying to remember a whole year.':
    'Việc làm tốt không tự lên tiếng. Quản lý chỉ thấy một phần việc bạn làm và quên nhiều thứ, còn hội đồng thăng tiến đọc một tài liệu. Brag document (ý tưởng của Julia Evans) là danh sách thành tích liên tục mà bạn cập nhật mỗi một hai tuần, để đến kỳ đánh giá bạn không phải cố nhớ lại cả một năm.',
  'Projects you delivered and their outcome.': 'Các dự án bạn đã giao và kết quả của chúng.',
  'Numbers: latency from 800 ms to 200 ms, 30% fewer incidents, onboarding from two weeks to four days.':
    'Con số: độ trễ từ 800 ms xuống 200 ms, ít hơn 30% sự cố, onboarding từ hai tuần còn bốn ngày.',
  'Things you led, designed or decided.': 'Những việc bạn dẫn dắt, thiết kế hoặc quyết định.',
  'Mentoring, interviews, talks and documentation.':
    'Việc hướng dẫn người khác, phỏng vấn, bài nói chuyện và tài liệu.',
  'Help you gave other teams, and thanks or feedback you received, with the date.':
    'Sự giúp đỡ bạn dành cho các nhóm khác, và lời cảm ơn hay phản hồi bạn nhận được, kèm ngày.',
  "Write impact, not activity. Activity: 'Worked on the payment migration.' Impact: 'Led the migration of three payment services to the new gateway with no downtime. Refunds now take one day instead of five.' The pattern is action, result, number and who benefited.":
    "Hãy viết tác động, không viết hoạt động. Hoạt động: 'Làm việc trên migration thanh toán.' Tác động: 'Dẫn dắt việc chuyển ba service thanh toán sang cổng mới mà không có downtime. Hoàn tiền nay mất một ngày thay vì năm ngày.' Mẫu là hành động, kết quả, con số và ai được hưởng lợi.",
  'A promotion case is about the next level. It shows that you already work at that level consistently, not that you will be ready one day. Get your company level guidelines, pick three to five pieces of evidence and match each to an expectation such as scope, ambiguity and influence beyond your team. For an architect, that is decisions with a larger blast radius. For a manager, it is results achieved through others.':
    'Hồ sơ thăng tiến nói về cấp độ tiếp theo. Nó cho thấy bạn đã làm việc ở cấp đó một cách nhất quán, chứ không phải một ngày nào đó sẽ sẵn sàng. Hãy lấy tiêu chuẩn cấp bậc của công ty, chọn ba đến năm bằng chứng và gắn mỗi cái với một kỳ vọng như phạm vi, mức độ mơ hồ và ảnh hưởng vượt ra ngoài nhóm. Với kiến trúc sư, đó là các quyết định có phạm vi ảnh hưởng lớn hơn. Với quản lý, đó là kết quả đạt được thông qua người khác.',
  'A summary in three sentences: what you ask for and why now.':
    'Phần tóm tắt trong ba câu: bạn đề xuất gì và vì sao là lúc này.',
  'Three to five key projects, each with the problem, your role, your actions, the impact and links as evidence.':
    'Ba đến năm dự án chính, mỗi dự án có vấn đề, vai trò của bạn, hành động, tác động và các link làm bằng chứng.',
  'How you grew others: mentoring, hiring, documentation.':
    'Cách bạn giúp người khác phát triển: hướng dẫn, tuyển dụng, tài liệu.',
  'Quotes from peers and partners.': 'Trích dẫn từ đồng nghiệp và đối tác.',
  'Gaps you are working on, which shows honesty.':
    'Những điểm còn thiếu bạn đang cải thiện, thể hiện sự trung thực.',
  "Share it with your manager regularly so review week holds no surprises. Ask: 'What would I need to show for the next level, and which of my work matches it best?' Ask them to be a sponsor, someone who speaks for you in rooms you are not in.":
    "Hãy chia sẻ nó với quản lý thường xuyên để tuần đánh giá không có bất ngờ. Hãy hỏi: 'Em cần chứng minh điều gì cho cấp tiếp theo, và việc nào của em phù hợp nhất?' Hãy nhờ họ làm người bảo trợ (sponsor), người nói giúp bạn trong những cuộc họp bạn không có mặt.",
  'It is not bragging if it is true. If humility is valued in your workplace, you can state facts neutrally, for example the team and I did this, but still name your own part.':
    'Nói đúng sự thật thì không phải khoe khoang. Nếu nơi làm việc của bạn đề cao sự khiêm tốn, bạn có thể nêu sự việc một cách trung tính, ví dụ cả nhóm và mình đã làm việc này, nhưng vẫn nêu rõ phần của bạn.',
  'Do this tomorrow: create a note called Brag document and write down your three best outcomes from the last three months, each with a number.':
    'Hãy làm ngay ngày mai: tạo một ghi chú tên Brag document và ghi ba kết quả tốt nhất của bạn trong ba tháng qua, mỗi cái kèm một con số.',
  'How often should you update a brag document?':
    'Bạn nên cập nhật brag document thường xuyên đến mức nào?',
  'Every week or two, so nothing is forgotten': 'Mỗi một hai tuần, để không quên điều gì',
  'Once a year before the review': 'Mỗi năm một lần trước kỳ đánh giá',
  'Only after you are promoted': 'Chỉ sau khi bạn được thăng chức',
  'Never, you just remember it': 'Không bao giờ, bạn chỉ cần nhớ',
  'Details such as numbers, dates and quotes are lost within weeks. Frequent short updates keep the evidence fresh.':
    'Các chi tiết như con số, ngày tháng và trích dẫn bị quên trong vài tuần. Cập nhật ngắn và thường xuyên giữ bằng chứng luôn mới.',
  'Which line is written as impact?': 'Dòng nào được viết như một tác động?',
  'Cut the p95 latency of the checkout API from 800 ms to 200 ms':
    'Giảm độ trễ p95 của API thanh toán từ 800 ms xuống 200 ms',
  'Worked on checkout API performance': 'Làm việc về hiệu năng API thanh toán',
  'Attended all the performance meetings': 'Tham dự mọi cuộc họp về hiệu năng',
  'Was assigned the checkout latency ticket': 'Được giao ticket về độ trễ thanh toán',
  'It names the action, the result and a number. The other lines describe activity, which says nothing about what changed.':
    'Nó nêu hành động, kết quả và một con số. Các dòng khác mô tả hoạt động, không nói gì về điều đã thay đổi.',
  'What should a promotion case mainly show?': 'Hồ sơ thăng tiến chủ yếu nên chứng minh điều gì?',
  'That you already perform at the next level consistently, with evidence':
    'Rằng bạn đã làm việc ở cấp tiếp theo một cách nhất quán, có bằng chứng',
  'That you have been at the company a long time': 'Rằng bạn đã ở công ty rất lâu',
  'That you work longer hours than your peers': 'Rằng bạn làm nhiều giờ hơn đồng nghiệp',
  'That you plan to take more responsibility next year':
    'Rằng bạn dự định nhận thêm trách nhiệm vào năm sau',
  'Committees promote people who already operate at the higher level. Tenure, hours and promises are not evidence of that.':
    'Hội đồng thăng tiến những người đã làm việc ở cấp cao hơn. Thâm niên, số giờ làm và lời hứa không phải bằng chứng cho điều đó.',
  'Networking, mentoring, a public portfolio and staying healthy':
    'Xây dựng quan hệ, hướng dẫn người khác, hồ sơ công khai và giữ gìn sức khỏe',
  'Grow through people and visible work, and keep your health for a career of thirty years.':
    'Phát triển nhờ con người và công việc được nhìn thấy, và giữ sức khỏe cho một sự nghiệp ba mươi năm.',
  'Careers grow through people and visible work. Three habits help: build relationships before you need them, help others learn, and make your work visible beyond your own team.':
    'Sự nghiệp phát triển nhờ con người và công việc được nhìn thấy. Ba thói quen giúp ích: xây quan hệ trước khi cần đến chúng, giúp người khác học, và làm cho công việc của bạn được thấy bên ngoài nhóm.',
  "Networking is not collecting contacts. It is staying in touch with people who know your work. Have coffee with someone from another team every month, join a meetup, answer a question online, and thank people who helped you and tell them the result. Give first, and ask specific questions such as 'How did you choose between X and Y?' instead of 'Can you get me a job?'":
    "Kết nối không phải là sưu tầm danh bạ. Đó là giữ liên lạc với những người biết công việc của bạn. Mỗi tháng đi cà phê với một người ở nhóm khác, tham gia một meetup, trả lời một câu hỏi trên mạng, và cảm ơn những người đã giúp bạn kèm kết quả. Hãy cho đi trước, và hỏi những câu cụ thể như 'Anh chọn giữa X và Y như thế nào?' thay vì 'Anh giúp em xin việc được không?'",
  'Mentoring others also teaches you. A good mentor asks questions, shares their own mistakes, gives specific feedback and lets the other person make small mistakes. To find a mentor, choose someone one or two steps ahead, bring a topic and a question to every meeting, and follow up with what you did. For the manager path, mentoring is the first practice of leading.':
    'Hướng dẫn người khác cũng dạy chính bạn. Một người hướng dẫn tốt đặt câu hỏi, chia sẻ lỗi của chính mình, đưa phản hồi cụ thể và để người kia mắc những lỗi nhỏ. Để tìm người hướng dẫn, hãy chọn người đi trước một hai bước, mang một chủ đề và một câu hỏi tới mỗi buổi gặp, và báo lại những gì bạn đã làm. Với lộ trình quản lý, hướng dẫn người khác là bài tập đầu tiên của việc dẫn dắt.',
  'Blog: write up a problem you solved, with the trade-offs. One post a quarter is enough.':
    'Blog: viết lại một vấn đề bạn đã giải quyết, kèm các đánh đổi. Mỗi quý một bài là đủ.',
  'Talks: start with a ten-minute internal talk or a meetup lightning talk.':
    'Bài nói chuyện: bắt đầu bằng một buổi nói chuyện nội bộ mười phút hoặc một lightning talk ở meetup.',
  "Open source: start with documentation fixes, small bug fixes and issues labelled 'good first issue'.":
    "Mã nguồn mở: bắt đầu bằng sửa tài liệu, sửa lỗi nhỏ và các issue gắn nhãn 'good first issue'.",
  'Profile: pin two or three projects with a README that explains the why.':
    'Hồ sơ: ghim hai hoặc ba dự án với README giải thích lý do.',
  'Share lessons, not secrets. Check your company rules about confidential code, customer names and metrics, and anonymise your examples. Quality matters more than quantity: your future employers will see what you publish.':
    'Hãy chia sẻ bài học, không chia sẻ bí mật. Kiểm tra quy định của công ty về code mật, tên khách hàng và số liệu, và ẩn danh hóa các ví dụ. Chất lượng quan trọng hơn số lượng: các nhà tuyển dụng tương lai sẽ thấy những gì bạn đăng.',
  'Stay healthy: a career lasts thirty years or more. Sleep seven to eight hours, since sleep is the best performance tool for your brain. Stand up and walk every hour. Use the 20-20-20 rule: every 20 minutes, look at something about six metres away for 20 seconds. Aim for about 150 minutes of moderate exercise a week and set a time when work stops.':
    'Giữ sức khỏe: một sự nghiệp kéo dài ba mươi năm hoặc hơn. Ngủ bảy đến tám tiếng, vì giấc ngủ là công cụ tăng hiệu suất tốt nhất cho não. Đứng dậy đi lại mỗi giờ. Dùng quy tắc 20-20-20: cứ 20 phút, nhìn vào vật cách khoảng sáu mét trong 20 giây. Đặt mục tiêu khoảng 150 phút vận động vừa phải mỗi tuần và đặt giờ ngừng làm việc.',
  'Watch for burnout: constant exhaustion, cynicism and a feeling that nothing you do matters. Act early: talk to your manager or a friend, reduce your load, take real days off, and seek professional help if a low mood lasts. Saying no to the sixth urgent task is part of being sustainable. This is general advice and not medical care.':
    'Hãy để ý dấu hiệu kiệt sức: mệt mỏi liên tục, hoài nghi và cảm giác không việc gì bạn làm có ý nghĩa. Hãy hành động sớm: nói với quản lý hoặc một người bạn, giảm khối lượng, nghỉ thật sự vài ngày, và tìm sự trợ giúp chuyên môn nếu tâm trạng thấp kéo dài. Biết từ chối việc khẩn thứ sáu là một phần của việc làm bền lâu. Đây là lời khuyên chung chứ không phải chăm sóc y tế.',
  'Do this tomorrow: send a short thank-you to someone who helped you this year, and put a five-minute walk in your calendar after lunch.':
    'Hãy làm ngay ngày mai: gửi một lời cảm ơn ngắn tới người đã giúp bạn trong năm nay, và đặt một buổi đi bộ năm phút vào lịch sau bữa trưa.',
  'What is a good way to approach networking?': 'Đâu là cách tiếp cận kết nối quan hệ tốt?',
  'Stay in touch, help first and ask specific questions':
    'Giữ liên lạc, giúp người khác trước và hỏi những câu cụ thể',
  'Collect as many contacts as you can at an event':
    'Thu thập càng nhiều liên hệ càng tốt ở một sự kiện',
  'Only contact people when you need a job': 'Chỉ liên hệ với mọi người khi bạn cần việc',
  'Send the same request to everyone you know': 'Gửi cùng một đề nghị cho mọi người bạn biết',
  'Relationships built over time through helpfulness are strong. Asking only when you need something is weak.':
    'Các mối quan hệ được xây dần theo thời gian qua sự giúp đỡ thì vững. Chỉ hỏi khi cần điều gì đó thì yếu.',
  'What is a sensible first open source contribution?':
    'Đóng góp mã nguồn mở đầu tiên hợp lý là gì?',
  'Fixing a documentation error or a small bug labelled good first issue':
    'Sửa một lỗi trong tài liệu hoặc một lỗi nhỏ gắn nhãn good first issue',
  'Rewriting the architecture of the project': 'Viết lại kiến trúc của dự án',
  'Submitting a huge feature without discussing it first':
    'Gửi một tính năng rất lớn mà không thảo luận trước',
  'Copying code from another project without credit':
    'Sao chép code từ dự án khác mà không ghi nguồn',
  'A small, welcome change teaches you the project workflow and builds trust with the maintainers.':
    'Một thay đổi nhỏ và được hoan nghênh dạy bạn quy trình của dự án và xây dựng niềm tin với những người bảo trì.',
  'What does the 20-20-20 rule mean?': 'Quy tắc 20-20-20 nghĩa là gì?',
  'Every 20 minutes, look at something about six metres away for 20 seconds':
    'Cứ 20 phút, nhìn vào vật cách khoảng sáu mét trong 20 giây',
  'Exercise for 20 minutes on 20 days a month for 20 weeks':
    'Tập 20 phút, 20 ngày mỗi tháng, trong 20 tuần',
  'Take a 20-minute break after every 20 tickets': 'Nghỉ 20 phút sau mỗi 20 ticket',
  'Answer 20 emails in 20 minutes': 'Trả lời 20 email trong 20 phút',
  'Looking far away regularly relaxes the eye muscles that tire during long screen work.':
    'Nhìn xa đều đặn giúp thư giãn các cơ mắt vốn mỏi khi làm việc lâu với màn hình.',
  Architecture: 'Kiến trúc',
  Management: 'Quản lý',
  Delivery: 'Triển khai',
  'Design doc / RFC': 'Design doc / RFC',
  'A structure for proposing a technical change so reviewers can challenge it before you build it.':
    'Cấu trúc để đề xuất một thay đổi kỹ thuật, giúp người review phản biện trước khi bạn xây dựng.',
  'Use it for any change that takes more than a week, touches several teams, or is hard to reverse.':
    'Dùng cho mọi thay đổi mất hơn một tuần, ảnh hưởng nhiều nhóm hoặc khó đảo ngược.',
  '# [Title of the proposal]\nAuthor: [name] | Reviewers: [names] | Status: [Draft | In review | Approved | Rejected] | Date: [yyyy-mm-dd]\n\n## 1. Summary\n[Two or three sentences: what you propose and why it matters.]\n\n## 2. Context and problem\n[What is the situation today? Which problem or opportunity? Add facts and numbers.]\n\n## 3. Goals and non-goals\nGoals:\n- [Goal 1, measurable]\n- [Goal 2]\nNon-goals:\n- [What this proposal deliberately does not do]\n\n## 4. Proposed design\n[Overview with a diagram: components, data flow, APIs, data model.]\n[Key decisions and the reason for each.]\n\n## 5. Alternatives considered\n- [Option A]: [advantages, disadvantages, why not chosen]\n- [Option B]: [advantages, disadvantages, why not chosen]\n\n## 6. Cross-cutting concerns\n- Security and privacy: [risks and controls]\n- Performance and scale: [expected load, limits]\n- Reliability and operations: [monitoring, rollback]\n- Cost: [estimate per month]\n\n## 7. Rollout plan\n[Phases, feature flags, migration steps, how to roll back.]\n\n## 8. Risks and open questions\n- [Risk or question] - owner: [name] - due: [date]\n\n## 9. Decision\n[Decision, date and who decided. Link to the ADR.]':
    '# [Tiêu đề của đề xuất]\nTác giả: [tên] | Người review: [danh sách tên] | Trạng thái: [Nháp | Đang review | Đã duyệt | Bị từ chối] | Ngày: [yyyy-mm-dd]\n\n## 1. Tóm tắt\n[Hai hoặc ba câu: bạn đề xuất gì và vì sao nó quan trọng.]\n\n## 2. Bối cảnh và vấn đề\n[Hiện tại tình hình ra sao? Vấn đề hoặc cơ hội nào? Thêm sự kiện và con số.]\n\n## 3. Mục tiêu và ngoài phạm vi\nMục tiêu:\n- [Mục tiêu 1, đo lường được]\n- [Mục tiêu 2]\nNgoài phạm vi:\n- [Điều đề xuất này cố ý không làm]\n\n## 4. Thiết kế đề xuất\n[Tổng quan kèm sơ đồ: thành phần, luồng dữ liệu, API, mô hình dữ liệu.]\n[Các quyết định chính và lý do cho từng quyết định.]\n\n## 5. Các phương án đã cân nhắc\n- [Phương án A]: [ưu điểm, nhược điểm, vì sao không chọn]\n- [Phương án B]: [ưu điểm, nhược điểm, vì sao không chọn]\n\n## 6. Các mối quan tâm xuyên suốt\n- Bảo mật và quyền riêng tư: [rủi ro và biện pháp kiểm soát]\n- Hiệu năng và quy mô: [tải dự kiến, giới hạn]\n- Độ tin cậy và vận hành: [giám sát, rollback]\n- Chi phí: [ước tính mỗi tháng]\n\n## 7. Kế hoạch triển khai\n[Các giai đoạn, feature flag, các bước migration, cách rollback.]\n\n## 8. Rủi ro và câu hỏi còn mở\n- [Rủi ro hoặc câu hỏi] - người phụ trách: [tên] - hạn: [ngày]\n\n## 9. Quyết định\n[Quyết định, ngày và người quyết định. Link tới ADR.]',
  'Architecture decision record (ADR)': 'Architecture decision record (ADR)',
  'A one-page record of one decision, the options considered and the consequences.':
    'Bản ghi một trang về một quyết định, các phương án đã xét và hệ quả.',
  'Write one whenever you pick a technology, pattern or approach that others will have to live with. Keep it in the repository.':
    'Viết mỗi khi bạn chọn một công nghệ, mẫu thiết kế hay cách tiếp cận mà người khác sẽ phải sống chung. Lưu nó trong repository.',
  '# ADR-[number]: [Short title of the decision]\nStatus: [Proposed | Accepted | Deprecated | Superseded by ADR-number]\nDate: [yyyy-mm-dd]\nDeciders: [names]\n\n## Context\n[The forces at play: requirements, constraints, facts and numbers.]\n[Describe the problem, not the solution.]\n\n## Decision\nWe will [the decision, in one active sentence].\n\n## Options considered\n1. [Option A] - [advantages and disadvantages]\n2. [Option B] - [advantages and disadvantages]\n3. [Do nothing] - [what happens if we do not decide]\n\n## Consequences\nPositive:\n- [What gets better]\nNegative:\n- [What gets worse, or what we give up]\nFollow-up:\n- [What we must do next: migrate, train people, monitor]\n\n## Review\n[Date or trigger to revisit this decision, for example when traffic passes a number.]\n\nNotes\n- One decision per ADR. Keep it to one page.\n- Store it next to the code, for example docs/adr.\n- Never edit an accepted ADR. Write a new one that supersedes it.':
    '# ADR-[số]: [Tiêu đề ngắn của quyết định]\nTrạng thái: [Đề xuất | Đã chấp nhận | Không còn dùng | Bị thay thế bởi ADR-số]\nNgày: [yyyy-mm-dd]\nNgười quyết định: [danh sách tên]\n\n## Bối cảnh\n[Các lực tác động: yêu cầu, ràng buộc, sự kiện và con số.]\n[Mô tả vấn đề, không mô tả giải pháp.]\n\n## Quyết định\nChúng ta sẽ [quyết định, trong một câu chủ động].\n\n## Các phương án đã xét\n1. [Phương án A] - [ưu điểm và nhược điểm]\n2. [Phương án B] - [ưu điểm và nhược điểm]\n3. [Không làm gì] - [điều gì xảy ra nếu chúng ta không quyết định]\n\n## Hệ quả\nTích cực:\n- [Điều gì tốt hơn]\nTiêu cực:\n- [Điều gì tệ hơn, hoặc ta từ bỏ điều gì]\nViệc tiếp theo:\n- [Việc phải làm tiếp: migrate, đào tạo, giám sát]\n\n## Xem lại\n[Ngày hoặc điều kiện để xem lại quyết định này, ví dụ khi lưu lượng vượt một con số.]\n\nGhi chú\n- Mỗi ADR một quyết định. Giữ trong một trang.\n- Lưu cạnh code, ví dụ docs/adr.\n- Không sửa ADR đã chấp nhận. Viết ADR mới thay thế nó.',
  'C4 context checklist': 'Checklist sơ đồ C4',
  'Check that your context and container diagrams are complete and readable.':
    'Kiểm tra sơ đồ context và container của bạn đã đầy đủ và dễ đọc.',
  'Use it before you share an architecture diagram in a review, a design doc or an onboarding page.':
    'Dùng trước khi chia sẻ sơ đồ kiến trúc trong buổi review, design doc hoặc trang onboarding.',
  'C4 diagram checklist - [system name]\nDate: [yyyy-mm-dd] | Owner: [name]\n\nLevel 1: System context\n- [ ] The system is one box with a one-line description: [what it does, for whom]\n- [ ] Every person or role who uses it is shown: [users, admins, support]\n- [ ] Every external system it talks to is shown: [payment provider, email service, other teams]\n- [ ] Every arrow has a label with intent and direction: [sends invoices by REST]\n- [ ] No technology details at this level\n\nLevel 2: Containers\n- [ ] Every separately runnable or deployable unit is a box: [web app, API, database, queue]\n- [ ] Each box names its technology: [Java 21 and Spring Boot, PostgreSQL 16]\n- [ ] Each arrow shows protocol and purpose: [HTTPS and JSON, AMQP]\n- [ ] It is clear which container owns which data store: [service - database]\n- [ ] Trust boundaries and network zones are marked: [internet, DMZ, internal]\n\nLevel 3: Components (only for the container that needs it)\n- [ ] Main components and their responsibilities: [controller, service, repository]\n- [ ] Dependencies point in one direction: [no cycles]\n\nDiagram hygiene\n- [ ] Title, date and a legend for shapes and colours\n- [ ] Every box has a name, a type and a short description\n- [ ] At most about [10] boxes per diagram; split if there are more\n- [ ] A new teammate can explain the diagram back in five minutes':
    'Checklist sơ đồ C4 - [tên hệ thống]\nNgày: [yyyy-mm-dd] | Người phụ trách: [tên]\n\nCấp 1: System context\n- [ ] Hệ thống là một ô với mô tả một dòng: [làm gì, cho ai]\n- [ ] Mọi người hoặc vai trò sử dụng đều được thể hiện: [người dùng, quản trị viên, hỗ trợ]\n- [ ] Mọi hệ thống bên ngoài mà nó giao tiếp đều được thể hiện: [nhà cung cấp thanh toán, dịch vụ email, nhóm khác]\n- [ ] Mọi mũi tên đều có nhãn nêu mục đích và chiều: [gửi hóa đơn qua REST]\n- [ ] Không có chi tiết công nghệ ở cấp này\n\nCấp 2: Container\n- [ ] Mọi đơn vị chạy hoặc triển khai riêng đều là một ô: [web app, API, database, queue]\n- [ ] Mỗi ô ghi rõ công nghệ: [Java 21 và Spring Boot, PostgreSQL 16]\n- [ ] Mỗi mũi tên cho biết giao thức và mục đích: [HTTPS và JSON, AMQP]\n- [ ] Rõ container nào sở hữu kho dữ liệu nào: [service - database]\n- [ ] Đã đánh dấu ranh giới tin cậy và vùng mạng: [internet, DMZ, nội bộ]\n\nCấp 3: Component (chỉ cho container cần thiết)\n- [ ] Các component chính và trách nhiệm của chúng: [controller, service, repository]\n- [ ] Các phụ thuộc đi theo một chiều: [không có vòng]\n\nVệ sinh sơ đồ\n- [ ] Có tiêu đề, ngày và chú giải cho hình dạng và màu sắc\n- [ ] Mỗi ô có tên, loại và mô tả ngắn\n- [ ] Tối đa khoảng [10] ô mỗi sơ đồ; tách ra nếu nhiều hơn\n- [ ] Một đồng đội mới có thể giải thích lại sơ đồ trong năm phút',
  'Non-functional requirements checklist': 'Checklist yêu cầu phi chức năng',
  'Turn quality words like fast and secure into numbers you can test.':
    'Biến các từ về chất lượng như nhanh và an toàn thành con số có thể kiểm thử.',
  'Use it at the start of a project or feature, before design, and again before go-live.':
    'Dùng ở đầu dự án hoặc tính năng, trước khi thiết kế, và dùng lại trước khi go-live.',
  'Non-functional requirements - [system or feature name]\nOwner: [name] | Date: [yyyy-mm-dd]\nRule: each line gets a number, a unit and a way to measure it, or N/A with a reason.\n\nPerformance\n- [ ] Response time: p95 under [300] ms and p99 under [800] ms at [expected load]\n- [ ] Throughput: [number] requests per second at peak\nScalability\n- [ ] Growth: [number] users or [volume] of data in [12] months; scale by [adding instances | bigger machines]\nAvailability and reliability\n- [ ] Availability target: [99.9]% per month (about 43 minutes of downtime)\n- [ ] RPO (data we can lose): [minutes]; RTO (time to recover): [minutes]\n- [ ] Behaviour when a dependency fails: [degrade | fail over | reject]\nSecurity\n- [ ] Authentication and authorization: [OIDC, roles]\n- [ ] Encryption in transit [TLS 1.2 or higher] and at rest [AES-256]\n- [ ] Personal data and retention: [what, how long, legal basis]\n- [ ] Audit log: [which events, kept for how long]\nOperability\n- [ ] Logs, metrics, traces and alerts: [tools, SLOs]\n- [ ] Deployment: [CI/CD, zero downtime, rollback within 15 minutes]\nMaintainability and compatibility\n- [ ] Quality gate: [coverage target, static analysis]\n- [ ] Supported browsers, devices and API versions: [list]\nCost and compliance\n- [ ] Monthly cost limit: [amount]\n- [ ] Standards and laws: [PCI DSS, GDPR, local data law]':
    'Yêu cầu phi chức năng - [tên hệ thống hoặc tính năng]\nNgười phụ trách: [tên] | Ngày: [yyyy-mm-dd]\nQuy tắc: mỗi dòng có một con số, một đơn vị và cách đo, hoặc ghi N/A kèm lý do.\n\nHiệu năng\n- [ ] Thời gian phản hồi: p95 dưới [300] ms và p99 dưới [800] ms ở [mức tải dự kiến]\n- [ ] Thông lượng: [số] request mỗi giây ở giờ cao điểm\nKhả năng mở rộng\n- [ ] Tăng trưởng: [số] người dùng hoặc [khối lượng] dữ liệu trong [12] tháng; mở rộng bằng [thêm instance | máy mạnh hơn]\nTính sẵn sàng và độ tin cậy\n- [ ] Mục tiêu sẵn sàng: [99,9]% mỗi tháng (khoảng 43 phút ngừng hoạt động)\n- [ ] RPO (dữ liệu có thể mất): [phút]; RTO (thời gian khôi phục): [phút]\n- [ ] Hành vi khi một phụ thuộc lỗi: [suy giảm | chuyển dự phòng | từ chối]\nBảo mật\n- [ ] Xác thực và phân quyền: [OIDC, vai trò]\n- [ ] Mã hóa khi truyền [TLS 1.2 trở lên] và khi lưu trữ [AES-256]\n- [ ] Dữ liệu cá nhân và thời gian lưu: [gì, bao lâu, cơ sở pháp lý]\n- [ ] Nhật ký kiểm toán: [sự kiện nào, lưu bao lâu]\nKhả năng vận hành\n- [ ] Log, metric, trace và cảnh báo: [công cụ, SLO]\n- [ ] Triển khai: [CI/CD, không downtime, rollback trong 15 phút]\nKhả năng bảo trì và tương thích\n- [ ] Ngưỡng chất lượng: [mục tiêu độ phủ, phân tích tĩnh]\n- [ ] Trình duyệt, thiết bị và phiên bản API được hỗ trợ: [danh sách]\nChi phí và tuân thủ\n- [ ] Giới hạn chi phí hằng tháng: [số tiền]\n- [ ] Tiêu chuẩn và luật: [PCI DSS, GDPR, luật dữ liệu địa phương]',
  'Production readiness review checklist': 'Checklist rà soát sẵn sàng production',
  'A go or no-go checklist covering reliability, monitoring, operations, security and rollout.':
    'Checklist go hoặc no-go bao gồm độ tin cậy, giám sát, vận hành, bảo mật và triển khai.',
  'Use it one to two weeks before a new service or a risky change goes live.':
    'Dùng một đến hai tuần trước khi một service mới hoặc một thay đổi rủi ro đi vào hoạt động.',
  'Production readiness review - [service name]\nDate: [yyyy-mm-dd] | Owner: [name] | Reviewers: [names] | Go-live target: [date]\nMark each item Yes, No (with owner and date) or N/A (with reason).\n\nReliability\n- [ ] SLOs agreed: [availability, latency]\n- [ ] Load tested to [2x] expected peak; results: [link]\n- [ ] Timeouts, retries with backoff and circuit breakers on every dependency\n- [ ] Failure of each dependency tested: [list of dependencies]\nObservability\n- [ ] Dashboards for latency, traffic, errors and saturation: [link]\n- [ ] Alerts are actionable and each links to a runbook: [link]\n- [ ] Structured logs with a request id; no secrets or personal data\nOperations\n- [ ] Runbook covers deploy, rollback, restart and common failures: [link]\n- [ ] On-call rota and escalation path: [team, tool]\n- [ ] Rollback tested and takes under [15] minutes\n- [ ] Backups run and a restore was tested on [date]\nSecurity\n- [ ] Threat model or security review done: [link]\n- [ ] Secrets in a vault, not in code or config files\n- [ ] Dependencies scanned for known vulnerabilities\n- [ ] Least-privilege access for service accounts\nCapacity and cost\n- [ ] Capacity plan for [6] months; autoscaling limits set\n- [ ] Cost estimate approved: [amount] per month\nLaunch\n- [ ] Gradual rollout behind a feature flag: [1%, 10%, 50%, 100%]\n- [ ] Support and stakeholders informed on [date]\n\nDecision: [Go | Go with conditions | No go]\nConditions: [item - owner - date]':
    'Rà soát sẵn sàng production - [tên service]\nNgày: [yyyy-mm-dd] | Người phụ trách: [tên] | Người review: [danh sách tên] | Mục tiêu go-live: [ngày]\nĐánh dấu mỗi mục là Có, Không (kèm người phụ trách và ngày) hoặc N/A (kèm lý do).\n\nĐộ tin cậy\n- [ ] Đã thống nhất SLO: [độ sẵn sàng, độ trễ]\n- [ ] Đã test tải tới [2 lần] mức đỉnh dự kiến; kết quả: [link]\n- [ ] Có timeout, retry với backoff và circuit breaker cho mọi phụ thuộc\n- [ ] Đã test việc từng phụ thuộc bị lỗi: [danh sách phụ thuộc]\nKhả năng quan sát\n- [ ] Dashboard cho độ trễ, lưu lượng, lỗi và độ bão hòa: [link]\n- [ ] Cảnh báo có thể hành động được và mỗi cảnh báo có link tới runbook: [link]\n- [ ] Log có cấu trúc kèm request id; không chứa bí mật hay dữ liệu cá nhân\nVận hành\n- [ ] Runbook gồm deploy, rollback, khởi động lại và các lỗi thường gặp: [link]\n- [ ] Lịch trực on-call và đường báo cáo lên cấp trên: [nhóm, công cụ]\n- [ ] Đã test rollback và mất dưới [15] phút\n- [ ] Backup chạy đều và đã thử khôi phục vào [ngày]\nBảo mật\n- [ ] Đã làm threat model hoặc rà soát bảo mật: [link]\n- [ ] Bí mật nằm trong vault, không nằm trong code hay file cấu hình\n- [ ] Đã quét các thư viện phụ thuộc để tìm lỗ hổng đã biết\n- [ ] Tài khoản service chỉ có quyền tối thiểu cần thiết\nNăng lực và chi phí\n- [ ] Kế hoạch năng lực cho [6] tháng; đã đặt giới hạn autoscaling\n- [ ] Đã duyệt ước tính chi phí: [số tiền] mỗi tháng\nRa mắt\n- [ ] Triển khai dần sau feature flag: [1%, 10%, 50%, 100%]\n- [ ] Đã thông báo cho bộ phận hỗ trợ và các bên liên quan vào [ngày]\n\nQuyết định: [Go | Go có điều kiện | No go]\nĐiều kiện: [mục - người phụ trách - ngày]',
  'System design interview framework': 'Khung trả lời phỏng vấn thiết kế hệ thống',
  'Seven steps and a time plan for a 45-minute system design interview.':
    'Bảy bước và kế hoạch thời gian cho buổi phỏng vấn thiết kế hệ thống 45 phút.',
  'Use it to practise before an interview, or as the agenda when you interview others.':
    'Dùng để luyện tập trước buổi phỏng vấn, hoặc làm chương trình khi bạn phỏng vấn người khác.',
  'System design interview framework - about [45] minutes\nProblem: [for example: design a URL shortener]\n\n1. Clarify requirements (5 min)\n- Functional: [3 to 5 things the system must do]\n- Out of scope: [what we skip]\n- Ask: [who uses it, how many users, read heavy or write heavy, what matters most]\n2. Estimate scale (5 min)\n- Traffic: [users x actions per day / 86,400 = requests per second]\n- Storage: [bytes per record x records x years]\n- Targets: latency [ms], availability [%], consistency [strong | eventual]\n3. API and data model (5 min)\n- Endpoints: [POST /urls, GET /code]\n- Entities, keys and indexes: [tables or collections, main fields]\n4. High-level design (10 min)\n- Draw client, load balancer, services, database, cache and queue\n- Walk through the main flows: [write path, read path]\n5. Deep dive (10 min)\n- Pick the one or two hardest parts: [hot keys, ID generation, ranking, fan-out]\n- Compare options and say the trade-off aloud: [A versus B because]\n6. Bottlenecks and failures (5 min)\n- Single points of failure: [component]\n- Scaling: [sharding key, replication, caching, CDN]\n- Monitoring: [what to alert on]\n7. Wrap up (2 min)\n- Summarize your decisions and what you would improve with more time: [list]\n\nHabits\n- Think aloud and state your assumptions\n- Ask before you assume\n- Start simple; add complexity only when your numbers need it\n- Watch the clock':
    'Khung phỏng vấn thiết kế hệ thống - khoảng [45] phút\nĐề bài: [ví dụ: thiết kế một dịch vụ rút gọn URL]\n\n1. Làm rõ yêu cầu (5 phút)\n- Chức năng: [3 đến 5 việc hệ thống phải làm]\n- Ngoài phạm vi: [điều ta bỏ qua]\n- Hỏi: [ai dùng, bao nhiêu người dùng, nặng đọc hay nặng ghi, điều gì quan trọng nhất]\n2. Ước lượng quy mô (5 phút)\n- Lưu lượng: [người dùng x thao tác mỗi ngày / 86.400 = request mỗi giây]\n- Lưu trữ: [byte mỗi bản ghi x số bản ghi x số năm]\n- Mục tiêu: độ trễ [ms], độ sẵn sàng [%], tính nhất quán [mạnh | cuối cùng]\n3. API và mô hình dữ liệu (5 phút)\n- Endpoint: [POST /urls, GET /code]\n- Thực thể, khóa và index: [bảng hoặc collection, các trường chính]\n4. Thiết kế tổng quan (10 phút)\n- Vẽ client, load balancer, service, database, cache và queue\n- Đi qua các luồng chính: [luồng ghi, luồng đọc]\n5. Đào sâu (10 phút)\n- Chọn một hoặc hai phần khó nhất: [hot key, sinh ID, xếp hạng, fan-out]\n- So sánh các phương án và nói to sự đánh đổi: [A so với B vì]\n6. Điểm nghẽn và sự cố (5 phút)\n- Điểm lỗi đơn lẻ: [thành phần]\n- Mở rộng: [khóa sharding, replication, caching, CDN]\n- Giám sát: [cảnh báo về điều gì]\n7. Kết thúc (2 phút)\n- Tóm tắt các quyết định và điều bạn sẽ cải thiện nếu có thêm thời gian: [danh sách]\n\nThói quen\n- Vừa nghĩ vừa nói và nêu rõ các giả định\n- Hỏi trước khi giả định\n- Bắt đầu đơn giản; chỉ thêm độ phức tạp khi con số của bạn cần\n- Để ý đồng hồ',
  '1:1 agenda': 'Chương trình họp 1:1',
  'A simple structure that gives the report most of the time and ends with clear actions.':
    'Cấu trúc đơn giản dành phần lớn thời gian cho nhân viên và kết thúc bằng các hành động rõ ràng.',
  'Use it for each weekly or fortnightly 1:1 with a direct report.':
    'Dùng cho mỗi buổi 1:1 hằng tuần hoặc hai tuần một lần với nhân viên trực tiếp của bạn.',
  '1:1 with [name] - [date]\nCadence: [weekly, 30 minutes]\nThis is their meeting: I listen more than I talk.\n\nCheck-in (3 min)\n- How are you, really? [energy from 1 to 5, anything on your mind]\nTheir agenda (15 min) - they go first\n- [Topic they bring]\n- [Blockers or things slowing them down]\n- [Question for me]\nWork and growth (7 min)\n- Progress on goals: [goal and status]\n- Career and learning: [skill they want to build, next stretch task]\n- Recognition: [what went well since last time]\nMy agenda (3 min)\n- Feedback: [one specific item in SBI form]\n- Context from above: [news they should know]\n- A request: [one ask]\nWrap-up (2 min)\n- Actions with owners and dates: [me: action] [them: action]\n- Change to how we meet: [anything to adjust]\n\nQuestions to rotate\n- What would make this week a good one?\n- What is frustrating you right now?\n- What do you want to learn next?\n- How can I help you more?\n- What feedback do you have for me?\n\nNotes (private to us): [key points]\nFollow up next time: [open items]':
    '1:1 với [tên] - [ngày]\nTần suất: [hằng tuần, 30 phút]\nĐây là buổi họp của họ: mình lắng nghe nhiều hơn nói.\n\nHỏi thăm (3 phút)\n- Bạn thật sự thế nào? [năng lượng từ 1 đến 5, có điều gì trong đầu]\nChương trình của họ (15 phút) - họ nói trước\n- [Chủ đề họ mang đến]\n- [Vướng mắc hoặc điều đang làm họ chậm lại]\n- [Câu hỏi dành cho mình]\nCông việc và phát triển (7 phút)\n- Tiến độ mục tiêu: [mục tiêu và trạng thái]\n- Nghề nghiệp và học tập: [kỹ năng họ muốn xây dựng, việc thử thách tiếp theo]\n- Ghi nhận: [điều gì tốt kể từ lần trước]\nChương trình của mình (3 phút)\n- Phản hồi: [một mục cụ thể theo dạng SBI]\n- Thông tin từ cấp trên: [tin họ nên biết]\n- Một đề nghị: [một yêu cầu]\nKết thúc (2 phút)\n- Hành động kèm người phụ trách và ngày: [mình: hành động] [họ: hành động]\n- Thay đổi cách ta họp: [điều cần điều chỉnh]\n\nCác câu hỏi để luân phiên\n- Điều gì sẽ làm tuần này tốt đẹp?\n- Hiện giờ điều gì đang làm bạn khó chịu?\n- Bạn muốn học điều gì tiếp theo?\n- Mình có thể giúp bạn thêm như thế nào?\n- Bạn có phản hồi nào dành cho mình không?\n\nGhi chú (riêng giữa hai người): [các ý chính]\nTheo dõi lần sau: [các việc còn mở]',
  'Feedback using SBI': 'Phản hồi theo mô hình SBI',
  'Prepare specific feedback with Situation, Behaviour and Impact, for praise and for improvement.':
    'Chuẩn bị phản hồi cụ thể với Tình huống, Hành vi và Tác động, cho cả lời khen lẫn góp ý cải thiện.',
  'Use it before a feedback conversation, and soon after the event while both of you remember it.':
    'Dùng trước một cuộc trò chuyện phản hồi, và sớm sau sự việc khi cả hai còn nhớ rõ.',
  'SBI feedback for [name]\n\nPrepare before you speak\n- Situation: [when and where, for example in yesterday\'s design review at 14:00]\n- Behaviour: [what you saw or heard, facts only: you interrupted Linh twice]\n- Impact: [the effect on you, the team or the customer: she stopped sharing ideas]\n- Their view: [what you will ask to learn their intent]\n- Request: [the specific change you would like to see]\n\nSay it like this\n"[Name], can I give you some feedback about [topic]?"\n"In [situation], I saw [behaviour]. The impact was [impact]."\n"How did you see it?" Then listen.\n"Next time, could you [request]?"\n\nPositive example\n- Situation: [during the incident on Friday night]\n- Behaviour: [you wrote a clear status update every 30 minutes]\n- Impact: [the customer team stayed calm and did not escalate]\n- Keep doing: [continue, and share your template with the team]\n\nRules\n- Give it soon: corrective feedback in private, praise in public if the person likes that\n- Describe behaviour, not personality: you interrupted, not you are rude\n- One topic at a time; listen more than you talk\n- Agree the next step, and follow up after [two weeks]: [what improved]':
    'Phản hồi SBI cho [tên]\n\nChuẩn bị trước khi nói\n- Tình huống: [khi nào và ở đâu, ví dụ trong buổi review thiết kế hôm qua lúc 14:00]\n- Hành vi: [điều bạn thấy hoặc nghe, chỉ nêu sự việc: bạn đã ngắt lời Linh hai lần]\n- Tác động: [ảnh hưởng đến bạn, nhóm hoặc khách hàng: bạn ấy ngừng chia sẻ ý tưởng]\n- Góc nhìn của họ: [điều bạn sẽ hỏi để hiểu ý định của họ]\n- Đề nghị: [thay đổi cụ thể bạn muốn thấy]\n\nHãy nói như sau\n"[Tên], mình góp ý với bạn về [chủ đề] được không?"\n"Trong [tình huống], mình thấy [hành vi]. Tác động là [tác động]."\n"Bạn nhìn nhận chuyện này thế nào?" Rồi lắng nghe.\n"Lần sau, bạn có thể [đề nghị] được không?"\n\nVí dụ tích cực\n- Tình huống: [trong sự cố tối thứ Sáu]\n- Hành vi: [bạn viết cập nhật trạng thái rõ ràng mỗi 30 phút]\n- Tác động: [nhóm khách hàng giữ được bình tĩnh và không leo thang]\n- Hãy tiếp tục: [tiếp tục làm vậy, và chia sẻ mẫu của bạn với nhóm]\n\nNguyên tắc\n- Góp ý sớm: phản hồi cần sửa nói riêng, lời khen nói công khai nếu người đó thích\n- Mô tả hành vi, không mô tả tính cách: bạn đã ngắt lời, chứ không phải bạn thô lỗ\n- Mỗi lần một chủ đề; lắng nghe nhiều hơn nói\n- Thống nhất bước tiếp theo, và theo dõi sau [hai tuần]: [điều gì đã cải thiện]',
  'Performance review notes': 'Ghi chú đánh giá hiệu suất',
  'Collect evidence for a fair review of results, behaviours and growth against the level.':
    'Thu thập bằng chứng để đánh giá công bằng kết quả, hành vi và sự phát triển so với cấp bậc.',
  'Use it a few weeks before a review cycle, and keep adding to it during the year.':
    'Dùng vài tuần trước kỳ đánh giá, và tiếp tục bổ sung trong suốt năm.',
  'Performance review notes - [name], [role and level], period [dates]\nReviewer: [name] | Date: [yyyy-mm-dd]\n\nExpectations for the level\n- [Expectation 1 from the career ladder]\n- [Expectation 2 from the career ladder]\n\nResults (what was delivered, with evidence)\n- [Project or goal]: [outcome with numbers] - evidence: [link]\n- [Project or goal]: [outcome with numbers] - evidence: [link]\n\nHow (behaviours and values)\n- Strengths: [specific example 1], [specific example 2]\n- Growth areas: [specific example and its impact]\n\nFeedback from others\n- [Peer, partner or customer]: [short quote and date]\n\nImpact beyond own work\n- [Mentoring, hiring, documentation, help for other teams]\n\nOverall: [Exceeds | Meets | Partly meets | Does not meet] expectations for [level]\nReason in two sentences: [summary of the evidence]\n\nGoals for the next period\n1. [Goal] - measure: [metric] - date: [date]\n2. [Goal] - measure: [metric] - date: [date]\nDevelopment plan\n- [Skill] - [course, project or mentor] - [date]\n\nConversation plan\n- Start with: [something positive and specific]\n- Ask for their self-assessment first: [questions]\n- No surprises: [points already discussed in 1:1s]\nCheck yourself: do my notes cover the whole period, not only the last month?':
    'Ghi chú đánh giá hiệu suất - [tên], [vai trò và cấp bậc], giai đoạn [ngày]\nNgười đánh giá: [tên] | Ngày: [yyyy-mm-dd]\n\nKỳ vọng của cấp bậc\n- [Kỳ vọng 1 từ khung nghề nghiệp]\n- [Kỳ vọng 2 từ khung nghề nghiệp]\n\nKết quả (đã giao gì, kèm bằng chứng)\n- [Dự án hoặc mục tiêu]: [kết quả kèm con số] - bằng chứng: [link]\n- [Dự án hoặc mục tiêu]: [kết quả kèm con số] - bằng chứng: [link]\n\nCách làm (hành vi và giá trị)\n- Điểm mạnh: [ví dụ cụ thể 1], [ví dụ cụ thể 2]\n- Điểm cần phát triển: [ví dụ cụ thể và tác động của nó]\n\nPhản hồi từ người khác\n- [Đồng nghiệp, đối tác hoặc khách hàng]: [trích dẫn ngắn và ngày]\n\nTác động ngoài công việc của bản thân\n- [Hướng dẫn, tuyển dụng, tài liệu, giúp các nhóm khác]\n\nTổng thể: [Vượt | Đạt | Đạt một phần | Chưa đạt] kỳ vọng của [cấp bậc]\nLý do trong hai câu: [tóm tắt bằng chứng]\n\nMục tiêu cho giai đoạn tới\n1. [Mục tiêu] - thước đo: [chỉ số] - ngày: [ngày]\n2. [Mục tiêu] - thước đo: [chỉ số] - ngày: [ngày]\nKế hoạch phát triển\n- [Kỹ năng] - [khóa học, dự án hoặc người hướng dẫn] - [ngày]\n\nKế hoạch cuộc trò chuyện\n- Bắt đầu bằng: [điều gì đó tích cực và cụ thể]\n- Mời họ tự đánh giá trước: [các câu hỏi]\n- Không có bất ngờ: [các điểm đã trao đổi trong các buổi 1:1]\nTự kiểm tra: ghi chú của mình có bao phủ cả giai đoạn, chứ không chỉ tháng vừa rồi?',
  '30-60-90 onboarding plan': 'Kế hoạch onboarding 30-60-90',
  'A plan to take a new team member from learning to contributing to owning in 90 days.':
    'Kế hoạch đưa thành viên mới từ học hỏi, đến đóng góp, đến làm chủ trong 90 ngày.',
  'Use it before a new hire starts, and review it with them at each milestone.':
    'Dùng trước khi nhân viên mới bắt đầu, và cùng họ xem lại ở mỗi cột mốc.',
  "30-60-90 day plan - [new hire], [role], start date [date]\nManager: [name] | Buddy: [name]\n\nBefore day 1\n- [ ] Laptop, accounts and access ready: [list]\n- [ ] Welcome message and first-week schedule sent\n- [ ] Buddy assigned and 1:1s booked: [dates]\n\nDays 1 to 30: Learn\nGoal: [understand the product, the team and the codebase]\n- [ ] Meet [10] people across [teams]\n- [ ] Set up the environment and ship a first small change by [day 5]\n- [ ] Read: [architecture docs, ADRs, runbooks]\n- [ ] Shadow on-call or support: [dates]\nSuccess at day 30: [can explain the system in 10 minutes and has merged 3 changes]\n\nDays 31 to 60: Contribute\nGoal: [own a small feature or area]\n- [ ] Deliver [feature or task] with little help\n- [ ] Join on-call as secondary\n- [ ] Suggest one improvement to the team: [topic]\nSuccess at day 60: [owns an area and reviews other people's code]\n\nDays 61 to 90: Own\nGoal: [work independently and start to influence]\n- [ ] Lead [project or design] from start to finish\n- [ ] Share what they learned: [talk or document]\n- [ ] Agree goals for the next [6] months together\nSuccess at day 90: [meets expectations for the level]\n\nCheck-ins\n- Weekly 1:1 for the first [90] days; formal review at day [30], [60] and [90]\n- Ask both ways: what could we do better for you?":
    'Kế hoạch 30-60-90 ngày - [nhân viên mới], [vai trò], ngày bắt đầu [ngày]\nQuản lý: [tên] | Buddy: [tên]\n\nTrước ngày đầu tiên\n- [ ] Laptop, tài khoản và quyền truy cập đã sẵn sàng: [danh sách]\n- [ ] Đã gửi tin chào mừng và lịch tuần đầu\n- [ ] Đã chỉ định buddy và đặt lịch các buổi 1:1: [ngày]\n\nNgày 1 đến 30: Học hỏi\nMục tiêu: [hiểu sản phẩm, nhóm và codebase]\n- [ ] Gặp [10] người ở [các nhóm]\n- [ ] Cài đặt môi trường và đưa một thay đổi nhỏ đầu tiên lên trước [ngày thứ 5]\n- [ ] Đọc: [tài liệu kiến trúc, ADR, runbook]\n- [ ] Theo dõi người trực on-call hoặc hỗ trợ: [ngày]\nThành công ở ngày 30: [giải thích được hệ thống trong 10 phút và đã merge 3 thay đổi]\n\nNgày 31 đến 60: Đóng góp\nMục tiêu: [làm chủ một tính năng hoặc mảng nhỏ]\n- [ ] Hoàn thành [tính năng hoặc công việc] với ít sự giúp đỡ\n- [ ] Tham gia on-call ở vai trò phụ\n- [ ] Đề xuất một cải tiến cho nhóm: [chủ đề]\nThành công ở ngày 60: [làm chủ một mảng và review code của người khác]\n\nNgày 61 đến 90: Làm chủ\nMục tiêu: [làm việc độc lập và bắt đầu gây ảnh hưởng]\n- [ ] Dẫn dắt [dự án hoặc thiết kế] từ đầu đến cuối\n- [ ] Chia sẻ điều đã học: [bài nói hoặc tài liệu]\n- [ ] Cùng thống nhất mục tiêu cho [6] tháng tới\nThành công ở ngày 90: [đạt kỳ vọng của cấp bậc]\n\nCác buổi check-in\n- 1:1 hằng tuần trong [90] ngày đầu; đánh giá chính thức ở ngày [30], [60] và [90]\n- Hỏi theo cả hai chiều: chúng tôi có thể làm gì tốt hơn cho bạn?',
  'Interview scorecard': 'Phiếu chấm phỏng vấn',
  'Record evidence per competency and a clear recommendation, free from first impressions.':
    'Ghi lại bằng chứng theo từng năng lực và một khuyến nghị rõ ràng, không bị chi phối bởi ấn tượng đầu.',
  'Use it in every interview round, and fill it in before you talk to the other interviewers.':
    'Dùng trong mọi vòng phỏng vấn, và điền xong trước khi trao đổi với các người phỏng vấn khác.',
  'Interview scorecard - [role and level]\nCandidate: [name] | Interviewer: [name] | Date: [yyyy-mm-dd] | Round: [round name]\nRules: write your notes and score before you read other feedback. Judge evidence, not feelings.\n\nScale: 1 = no evidence, 2 = partial, 3 = clear and solid, 4 = outstanding\n\n1. [Competency, for example technical depth] - score: [1 to 4]\n   Question asked: [question]\n   Evidence (what they said or did): [specific examples]\n2. [Competency, for example problem solving] - score: [1 to 4]\n   Question asked: [question]\n   Evidence: [specific examples]\n3. [Competency, for example communication] - score: [1 to 4]\n   Question asked: [question]\n   Evidence: [specific examples]\n4. [Competency, for example ownership and teamwork] - score: [1 to 4]\n   Question asked: [question]\n   Evidence: [specific examples]\n\nConcerns: [specific, with evidence]\nQuestions for the next round: [list]\n\nRecommendation: [Strong hire | Hire | No hire | Strong no hire]\nReason in two sentences: [summary of the evidence]\n\nBias check\n- [ ] I compared the answers with the criteria, not with myself\n- [ ] I did not decide in the first five minutes\n- [ ] Nothing in my notes depends on accent, school, age or appearance':
    'Phiếu chấm phỏng vấn - [vị trí và cấp bậc]\nỨng viên: [tên] | Người phỏng vấn: [tên] | Ngày: [yyyy-mm-dd] | Vòng: [tên vòng]\nQuy tắc: viết ghi chú và chấm điểm trước khi đọc phản hồi của người khác. Đánh giá bằng chứng, không đánh giá cảm giác.\n\nThang điểm: 1 = không có bằng chứng, 2 = một phần, 3 = rõ ràng và vững, 4 = xuất sắc\n\n1. [Năng lực, ví dụ chiều sâu kỹ thuật] - điểm: [1 đến 4]\n   Câu hỏi đã hỏi: [câu hỏi]\n   Bằng chứng (họ đã nói hoặc làm gì): [ví dụ cụ thể]\n2. [Năng lực, ví dụ giải quyết vấn đề] - điểm: [1 đến 4]\n   Câu hỏi đã hỏi: [câu hỏi]\n   Bằng chứng: [ví dụ cụ thể]\n3. [Năng lực, ví dụ giao tiếp] - điểm: [1 đến 4]\n   Câu hỏi đã hỏi: [câu hỏi]\n   Bằng chứng: [ví dụ cụ thể]\n4. [Năng lực, ví dụ làm chủ công việc và làm việc nhóm] - điểm: [1 đến 4]\n   Câu hỏi đã hỏi: [câu hỏi]\n   Bằng chứng: [ví dụ cụ thể]\n\nMối lo ngại: [cụ thể, kèm bằng chứng]\nCâu hỏi cho vòng sau: [danh sách]\n\nKhuyến nghị: [Tuyển chắc chắn | Tuyển | Không tuyển | Chắc chắn không tuyển]\nLý do trong hai câu: [tóm tắt bằng chứng]\n\nKiểm tra thiên kiến\n- [ ] Mình so sánh câu trả lời với tiêu chí, không so với bản thân mình\n- [ ] Mình không quyết định trong năm phút đầu\n- [ ] Không điều gì trong ghi chú của mình phụ thuộc vào giọng nói, trường học, tuổi tác hay ngoại hình',
  'Promotion case / brag document': 'Hồ sơ thăng tiến / brag document',
  'A running log of impact and a structure that turns it into a promotion case.':
    'Nhật ký tác động liên tục và cấu trúc biến nó thành hồ sơ đề xuất thăng tiến.',
  'Use it for yourself, or help a team member write theirs. Update the log every week or two.':
    'Dùng cho chính bạn, hoặc giúp một thành viên trong nhóm viết hồ sơ của họ. Cập nhật nhật ký mỗi một hai tuần.',
  'Promotion case - [name], from [current level] to [target level]\nManager: [name] | Period: [dates] | Date: [yyyy-mm-dd]\n\nSummary (3 sentences)\n[What I ask for, why now, and the strongest evidence in one line.]\n\nExpectations of the target level and my evidence\n1. Scope: [expectation] -> [what I did, at what scale] -> [link]\n2. Handling ambiguity: [expectation] -> [example] -> [link]\n3. Influence beyond my team: [expectation] -> [example] -> [link]\n4. Technical or leadership quality: [expectation] -> [example] -> [link]\n\nKey projects (3 to 5)\nProject: [name]\n- Problem: [what was wrong, for whom]\n- My role: [led | designed | decided | contributed]\n- Actions: [three bullets]\n- Impact: [numbers: latency, cost, incidents, revenue, time saved]\n- Evidence: [design doc, dashboard, PR, thank-you message]\n\nGrowing others\n- [Mentoring, interviews, onboarding, talks, documentation]\n\nFeedback from others\n- [Name, role, date]: [short quote]\n\nGaps I am working on\n- [Gap] - [action] - [date]\n\nRunning log (update every week or two)\n[date] - [what I did] - [result with a number] - [who benefited]':
    'Hồ sơ thăng tiến - [tên], từ [cấp hiện tại] lên [cấp mục tiêu]\nQuản lý: [tên] | Giai đoạn: [ngày] | Ngày: [yyyy-mm-dd]\n\nTóm tắt (3 câu)\n[Mình đề nghị gì, vì sao là lúc này, và bằng chứng mạnh nhất trong một dòng.]\n\nKỳ vọng của cấp mục tiêu và bằng chứng của mình\n1. Phạm vi: [kỳ vọng] -> [mình đã làm gì, ở quy mô nào] -> [link]\n2. Xử lý sự mơ hồ: [kỳ vọng] -> [ví dụ] -> [link]\n3. Ảnh hưởng ngoài nhóm của mình: [kỳ vọng] -> [ví dụ] -> [link]\n4. Chất lượng kỹ thuật hoặc lãnh đạo: [kỳ vọng] -> [ví dụ] -> [link]\n\nCác dự án chính (3 đến 5)\nDự án: [tên]\n- Vấn đề: [điều gì sai, với ai]\n- Vai trò của mình: [dẫn dắt | thiết kế | quyết định | đóng góp]\n- Hành động: [ba gạch đầu dòng]\n- Tác động: [con số: độ trễ, chi phí, sự cố, doanh thu, thời gian tiết kiệm]\n- Bằng chứng: [design doc, dashboard, PR, tin nhắn cảm ơn]\n\nGiúp người khác phát triển\n- [Hướng dẫn, phỏng vấn, onboarding, bài nói, tài liệu]\n\nPhản hồi từ người khác\n- [Tên, vai trò, ngày]: [trích dẫn ngắn]\n\nNhững điểm mình đang cải thiện\n- [Điểm còn thiếu] - [hành động] - [ngày]\n\nNhật ký liên tục (cập nhật mỗi một hai tuần)\n[ngày] - [mình đã làm gì] - [kết quả kèm con số] - [ai được hưởng lợi]',
  'Blameless post-mortem': 'Post-mortem không đổ lỗi',
  'Learn from an incident with a timeline, causes and action items, without blaming people.':
    'Rút bài học từ một sự cố bằng dòng thời gian, nguyên nhân và các hành động, không đổ lỗi cho con người.',
  'Use it within a week of any incident with customer impact, and share the result widely.':
    'Dùng trong vòng một tuần sau mọi sự cố ảnh hưởng khách hàng, và chia sẻ kết quả rộng rãi.',
  'Post-mortem: [incident title]\nIncident date: [yyyy-mm-dd] | Duration: [hh:mm] | Severity: [SEV1 to SEV4] | Author: [name]\nStatus: [Draft | Reviewed | Actions complete]\nBlameless: we look at how the system allowed this, not at who made a mistake.\n\nSummary\n[Two sentences: what happened and the customer impact.]\n\nImpact\n- Users affected: [number or percent] | Duration: [minutes]\n- Revenue or SLA impact: [amount]\n\nTimeline (all times in [timezone])\n- [hh:mm] - [event, for example deploy of version X]\n- [hh:mm] - [alert fired or first customer report]\n- [hh:mm] - [action taken]\n- [hh:mm] - [service restored]\n\nDetection\n[How did we find out, and how long after the start?]\n\nRoot cause and contributing factors\n- Trigger: [what started it]\n- Root cause: [the condition that allowed it, from 5 Whys]\n- Contributing factors: [what made it worse or longer]\n\nWhat went well: [list]\nWhat went badly: [list]\nWhere we got lucky: [list]\n\nAction items (prevent, detect, mitigate)\n| Action | Type | Owner | Due | Ticket |\n| [action] | [prevent] | [name] | [date] | [link] |\n\nLessons learned: [list]':
    'Post-mortem: [tiêu đề sự cố]\nNgày sự cố: [yyyy-mm-dd] | Thời lượng: [hh:mm] | Mức độ: [SEV1 đến SEV4] | Tác giả: [tên]\nTrạng thái: [Nháp | Đã review | Đã xong các hành động]\nKhông đổ lỗi: ta xem hệ thống đã cho phép chuyện này xảy ra thế nào, không xem ai đã mắc lỗi.\n\nTóm tắt\n[Hai câu: chuyện gì đã xảy ra và tác động tới khách hàng.]\n\nTác động\n- Người dùng bị ảnh hưởng: [số lượng hoặc phần trăm] | Thời lượng: [phút]\n- Tác động doanh thu hoặc SLA: [số tiền]\n\nDòng thời gian (mọi giờ theo [múi giờ])\n- [hh:mm] - [sự kiện, ví dụ deploy phiên bản X]\n- [hh:mm] - [cảnh báo nổ hoặc báo cáo đầu tiên của khách hàng]\n- [hh:mm] - [hành động đã làm]\n- [hh:mm] - [dịch vụ được khôi phục]\n\nPhát hiện\n[Ta biết bằng cách nào, và sau bao lâu kể từ lúc bắt đầu?]\n\nNguyên nhân gốc và các yếu tố góp phần\n- Tác nhân kích hoạt: [điều bắt đầu sự cố]\n- Nguyên nhân gốc: [điều kiện cho phép nó xảy ra, từ 5 Whys]\n- Yếu tố góp phần: [điều làm nó tệ hơn hoặc kéo dài hơn]\n\nĐiều đã tốt: [danh sách]\nĐiều đã tệ: [danh sách]\nChỗ ta may mắn: [danh sách]\n\nCác hành động (ngăn ngừa, phát hiện, giảm thiểu)\n| Hành động | Loại | Người phụ trách | Hạn | Ticket |\n| [hành động] | [ngăn ngừa] | [tên] | [ngày] | [link] |\n\nBài học rút ra: [danh sách]',
  'Incident status update': 'Cập nhật trạng thái sự cố',
  'A short, regular message that tells people what is wrong, what you know and when you will update.':
    'Thông điệp ngắn và đều đặn cho mọi người biết điều gì đang sai, bạn biết gì và khi nào cập nhật tiếp.',
  'Use it during an incident, in the incident channel, to stakeholders and on the status page.':
    'Dùng trong lúc có sự cố, trong kênh sự cố, gửi cho các bên liên quan và trên trang trạng thái.',
  '[SEV level] [Service] incident - update [number] - [hh:mm timezone]\n\nStatus: [Investigating | Identified | Mitigating | Monitoring | Resolved]\n\nWhat is happening (customer view)\n[One or two plain sentences: what users cannot do.]\n\nImpact\n[Who is affected, which regions or features, since when.]\n\nWhat we know\n- [Cause or leading theory, marked as confirmed or suspected]\n\nWhat we are doing\n- [Action 1] - owner: [name]\n- [Action 2] - owner: [name]\n\nWorkaround for users\n[Steps, or: none at the moment]\n\nNext update: [hh:mm] or earlier if something changes\nIncident lead: [name] | Channel: [link] | Status page: [link]\n\nRules of thumb\n- Update on a fixed schedule, for example every [30] minutes, even with no news: no change, still investigating\n- Say what you know, what you do not know and when you will update\n- No blame, no guesses presented as facts, no internal jargon\n- Resolved message: [what was fixed, final impact, date of the post-mortem]':
    '[Mức SEV] Sự cố [Service] - cập nhật [số] - [hh:mm múi giờ]\n\nTrạng thái: [Đang điều tra | Đã xác định | Đang giảm thiểu | Đang theo dõi | Đã giải quyết]\n\nChuyện gì đang xảy ra (góc nhìn khách hàng)\n[Một hoặc hai câu đơn giản: người dùng không làm được gì.]\n\nTác động\n[Ai bị ảnh hưởng, vùng hoặc tính năng nào, từ khi nào.]\n\nChúng tôi biết gì\n- [Nguyên nhân hoặc giả thuyết chính, ghi rõ là đã xác nhận hay nghi ngờ]\n\nChúng tôi đang làm gì\n- [Hành động 1] - người phụ trách: [tên]\n- [Hành động 2] - người phụ trách: [tên]\n\nCách xoay xở cho người dùng\n[Các bước, hoặc: hiện chưa có]\n\nCập nhật tiếp theo: [hh:mm] hoặc sớm hơn nếu có thay đổi\nNgười điều phối sự cố: [tên] | Kênh: [link] | Trang trạng thái: [link]\n\nNguyên tắc thực hành\n- Cập nhật theo lịch cố định, ví dụ mỗi [30] phút, kể cả khi không có tin mới: không thay đổi, vẫn đang điều tra\n- Nói điều bạn biết, điều bạn chưa biết và khi nào bạn sẽ cập nhật\n- Không đổ lỗi, không đưa phỏng đoán như sự thật, không dùng biệt ngữ nội bộ\n- Tin đã giải quyết: [đã sửa gì, tác động cuối cùng, ngày họp post-mortem]',
  'Stakeholder update': 'Cập nhật cho các bên liên quan',
  'A one-page project update with a status colour, risks and the decisions you need.':
    'Bản cập nhật dự án một trang với màu trạng thái, rủi ro và các quyết định bạn cần.',
  'Send it on a fixed schedule, for example every two weeks, in the same format every time.':
    'Gửi theo lịch cố định, ví dụ hai tuần một lần, luôn cùng một định dạng.',
  'Project update - [project] - [date]\nOverall status: [Green | Yellow | Red] (trend: [improving | stable | worsening])\n\nSummary (bottom line first)\n[One to three sentences: where we are and what you need from the reader.]\n\nProgress since the last update\n- [Done item and its result]\n- [Done item and its result]\n\nNext [two weeks]\n- [Planned item]\n- [Planned item]\n\nMilestones\n| Milestone | Date | Status |\n| [name] | [date] | [On track | At risk | Late] |\n\nRisks and issues\n- [Risk]: [impact] - mitigation: [plan] - owner: [name]\n- [Issue]: [impact] - what we are doing: [plan]\n\nDecisions or help needed\n- [Decision] - needed from [name] by [date]; options: [A and B]; recommendation: [A]\n\nMetrics\n- [Metric]: [current] against [target]\nBudget: [spent] of [total]\n\nTips\n- Keep it to one page\n- The colour shows the real risk to date, scope or budget\n- Bring bad news early, with options\n- Use the same format every time':
    'Cập nhật dự án - [dự án] - [ngày]\nTrạng thái chung: [Xanh | Vàng | Đỏ] (xu hướng: [đang tốt lên | ổn định | xấu đi])\n\nTóm tắt (kết luận trước)\n[Một đến ba câu: ta đang ở đâu và bạn cần gì từ người đọc.]\n\nTiến triển kể từ lần cập nhật trước\n- [Mục đã xong và kết quả]\n- [Mục đã xong và kết quả]\n\n[Hai tuần] tới\n- [Mục dự kiến]\n- [Mục dự kiến]\n\nCột mốc\n| Cột mốc | Ngày | Trạng thái |\n| [tên] | [ngày] | [Đúng tiến độ | Có nguy cơ | Trễ] |\n\nRủi ro và vấn đề\n- [Rủi ro]: [tác động] - giảm thiểu: [kế hoạch] - người phụ trách: [tên]\n- [Vấn đề]: [tác động] - chúng tôi đang làm: [kế hoạch]\n\nQuyết định hoặc sự giúp đỡ cần có\n- [Quyết định] - cần từ [tên] trước [ngày]; phương án: [A và B]; đề xuất: [A]\n\nChỉ số\n- [Chỉ số]: [hiện tại] so với [mục tiêu]\nNgân sách: [đã chi] trên [tổng]\n\nMẹo\n- Giữ trong một trang\n- Màu sắc thể hiện rủi ro thật đối với thời hạn, phạm vi hoặc ngân sách\n- Báo tin xấu sớm, kèm các phương án\n- Dùng cùng một định dạng mọi lần',
  'Sprint retrospective formats': 'Các định dạng retrospective cho sprint',
  'A 60-minute agenda with four formats to choose from, ending in a few concrete actions.':
    'Chương trình 60 phút với bốn định dạng để chọn, kết thúc bằng vài hành động cụ thể.',
  'Use it at the end of each sprint. Change the format every few sprints to keep it fresh.':
    'Dùng ở cuối mỗi sprint. Đổi định dạng sau vài sprint để buổi họp luôn mới mẻ.',
  "Sprint retrospective - [team] - [sprint or date] - [60] minutes\nFacilitator: [name] | Note taker: [name]\nRules: blameless; what is said here stays here; we improve the system, we do not judge people.\n\n1. Set the stage (5 min)\n- Check-in question: [one word for this sprint]\n- Review last time's actions: [done or not, and why]\n\n2. Gather data (15 min) - pick one format\n- Start, Stop, Continue: what should we begin, end and keep?\n- 4Ls: Liked, Learned, Lacked, Longed for\n- Mad, Sad, Glad: how did the sprint feel?\n- Sailboat: wind (what helps us), anchors (what slows us), rocks (risks), island (our goal)\nWrite silently on notes for five minutes, then read them aloud.\n\n3. Generate insights (15 min)\n- Group similar notes and vote with [3] dots each\n- Take the top [2] topics and ask why, looking for causes, not people\n\n4. Decide what to do (15 min)\n- One action per topic, small enough for the next sprint\n- Action: [what] - owner: [name] - due: [date] - how we will know it worked: [measure]\n\n5. Close (5 min)\n- Appreciations: [one thank-you each]\n- Rate this retro from 1 to 5: [score] - what would improve it?\n\nTips\n- Limit yourself to one to three actions\n- Check last sprint's actions first\n- Keep outside observers away":
    'Retrospective sprint - [nhóm] - [sprint hoặc ngày] - [60] phút\nNgười điều phối: [tên] | Người ghi chú: [tên]\nQuy tắc: không đổ lỗi; chuyện nói ở đây ở lại đây; ta cải thiện hệ thống, không phán xét con người.\n\n1. Mở đầu (5 phút)\n- Câu hỏi check-in: [một từ cho sprint này]\n- Xem lại hành động lần trước: [đã xong hay chưa, và vì sao]\n\n2. Thu thập dữ liệu (15 phút) - chọn một định dạng\n- Start, Stop, Continue: ta nên bắt đầu, dừng và giữ lại điều gì?\n- 4L: Thích, Học được, Thiếu, Mong muốn\n- Giận, Buồn, Vui: sprint này đem lại cảm giác thế nào?\n- Thuyền buồm: gió (điều giúp ta), neo (điều làm ta chậm), đá ngầm (rủi ro), đảo (mục tiêu)\nViết lặng lẽ lên giấy ghi chú trong năm phút, rồi đọc to.\n\n3. Rút ra nhận định (15 phút)\n- Gom các ghi chú giống nhau và bình chọn, mỗi người [3] chấm\n- Lấy [2] chủ đề được nhiều phiếu nhất và hỏi vì sao, tìm nguyên nhân, không tìm người\n\n4. Quyết định hành động (15 phút)\n- Mỗi chủ đề một hành động, đủ nhỏ cho sprint tới\n- Hành động: [việc gì] - người phụ trách: [tên] - hạn: [ngày] - cách biết nó hiệu quả: [thước đo]\n\n5. Kết thúc (5 phút)\n- Lời ghi nhận: [mỗi người một lời cảm ơn]\n- Chấm retro này từ 1 đến 5: [điểm] - điều gì sẽ cải thiện nó?\n\nMẹo\n- Tự giới hạn một đến ba hành động\n- Xem lại hành động của sprint trước trước tiên\n- Không cho người ngoài dự thính',
  'Code review checklist': 'Checklist code review',
  'A checklist for reviewing a pull request on design, correctness, tests, security and readability.':
    'Checklist để review một pull request về thiết kế, tính đúng đắn, test, bảo mật và khả năng đọc.',
  'Use it as a reviewer, or as a self-review before you ask for a review.':
    'Dùng khi bạn là reviewer, hoặc để tự review trước khi nhờ người khác review.',
  'Code review checklist - [PR title or link]\nReviewer: [name] | Author: [name] | Date: [yyyy-mm-dd]\n\nBefore reading the code\n- [ ] The description explains what, why and how it was tested\n- [ ] The change is small enough to review well (aim for under [400] lines)\n- [ ] CI is green: build, tests, lint and security scan\n\nDesign\n- [ ] It solves the right problem in the simplest way\n- [ ] It fits the existing architecture and boundaries: [module, layer]\n- [ ] No unnecessary new dependency or duplicated logic\n\nCorrectness\n- [ ] Edge cases: null or empty values, boundaries, time zones, large input\n- [ ] Errors are handled, not swallowed, with clear messages\n- [ ] Concurrency and transactions: [thread safety, idempotency, retries]\n- [ ] Backward compatibility: API, database migrations, configuration\n\nTests\n- [ ] New behaviour has tests that would fail without the change\n- [ ] Tests are readable and not flaky\n\nSecurity and data\n- [ ] Input is validated; no SQL, command or path injection\n- [ ] No secrets, tokens or personal data in code or logs\n- [ ] Access checks on every new endpoint\n\nOperations\n- [ ] Logs and metrics for the new behaviour, without noise\n- [ ] No N+1 queries, no unbounded loops or memory growth\n- [ ] Rollout and rollback plan if risky: [feature flag]\n\nReadability\n- [ ] Names say what things are; comments explain why, not what\n- [ ] Dead code and debug leftovers are removed\n\nHow to write comments\n- Label them: blocking (must fix), suggestion, question, nit (style only), praise\n- Ask, do not order: what do you think about extracting this into a method?\n- Decision: [Approve | Approve with comments | Request changes]':
    'Checklist code review - [tiêu đề hoặc link PR]\nReviewer: [tên] | Tác giả: [tên] | Ngày: [yyyy-mm-dd]\n\nTrước khi đọc code\n- [ ] Mô tả giải thích thay đổi gì, vì sao và đã kiểm thử thế nào\n- [ ] Thay đổi đủ nhỏ để review kỹ (nên dưới [400] dòng)\n- [ ] CI xanh: build, test, lint và quét bảo mật\n\nThiết kế\n- [ ] Giải quyết đúng vấn đề theo cách đơn giản nhất\n- [ ] Phù hợp kiến trúc và ranh giới hiện có: [module, tầng]\n- [ ] Không có thư viện phụ thuộc mới không cần thiết hay logic bị lặp\n\nTính đúng đắn\n- [ ] Các trường hợp biên: giá trị null hoặc rỗng, ranh giới, múi giờ, đầu vào lớn\n- [ ] Lỗi được xử lý, không bị nuốt, kèm thông báo rõ ràng\n- [ ] Đồng thời và giao dịch: [an toàn luồng, tính idempotent, retry]\n- [ ] Tương thích ngược: API, migration database, cấu hình\n\nTest\n- [ ] Hành vi mới có test sẽ thất bại nếu không có thay đổi\n- [ ] Test dễ đọc và không chập chờn\n\nBảo mật và dữ liệu\n- [ ] Đầu vào được kiểm tra; không có injection SQL, lệnh hay đường dẫn\n- [ ] Không có bí mật, token hay dữ liệu cá nhân trong code hoặc log\n- [ ] Có kiểm tra quyền truy cập ở mọi endpoint mới\n\nVận hành\n- [ ] Có log và metric cho hành vi mới, không gây nhiễu\n- [ ] Không có truy vấn N+1, vòng lặp vô hạn hay bộ nhớ tăng không giới hạn\n- [ ] Có kế hoạch triển khai và rollback nếu rủi ro: [feature flag]\n\nKhả năng đọc\n- [ ] Tên gọi nói rõ nó là gì; chú thích giải thích vì sao, không phải cái gì\n- [ ] Đã xóa code chết và phần còn sót của việc debug\n\nCách viết nhận xét\n- Gắn nhãn: blocking (bắt buộc sửa), suggestion (gợi ý), question (câu hỏi), nit (chỉ về style), praise (khen)\n- Hãy hỏi, đừng ra lệnh: bạn thấy sao nếu tách đoạn này thành một method?\n- Quyết định: [Duyệt | Duyệt kèm nhận xét | Yêu cầu sửa]',
  'Meeting agenda with decisions and actions': 'Chương trình họp kèm quyết định và hành động',
  'An agenda with a purpose and desired outcome, and a place to record decisions and actions.':
    'Chương trình họp có mục đích và kết quả mong muốn, cùng chỗ ghi lại quyết định và hành động.',
  'Use it for any meeting with more than two people. Send it 24 hours ahead, and send the notes within a day.':
    'Dùng cho mọi cuộc họp có hơn hai người. Gửi trước 24 giờ, và gửi ghi chú trong vòng một ngày.',
  'Meeting: [title] - [date, time and length]\nPurpose (one sentence): [what we need to decide or achieve]\nDesired outcome: [a decision | shared understanding | a plan]\nFacilitator: [name] | Note taker: [name]\nRequired: [names] | Optional: [names]\nRead before the meeting: [links], sent [24 hours] ahead\n\nAgenda\n| Time | Topic | Owner | Goal |\n| [5 min] | [Context and goal] | [name] | [align] |\n| [20 min] | [Topic 1] | [name] | [decide] |\n| [15 min] | [Topic 2] | [name] | [discuss] |\n| [5 min] | [Recap of decisions and actions] | [name] | [confirm] |\n\nNotes\n- [Key points, short]\n\nDecisions\n1. [Decision] - decided by: [name] - date: [date] - reason: [short]\n\nActions\n| Action | Owner | Due | Status |\n| [action] | [name] | [date] | [Open] |\n\nParking lot (off-topic, for later)\n- [Item] - follow up with: [name]\n\nOpen questions\n- [Question] - who will find out: [name]\n\nAfter the meeting\n- Send the notes within [24 hours] to attendees and absent stakeholders\n- Cancel the meeting if the purpose can be handled in writing':
    'Cuộc họp: [tiêu đề] - [ngày, giờ và thời lượng]\nMục đích (một câu): [điều ta cần quyết định hoặc đạt được]\nKết quả mong muốn: [một quyết định | hiểu biết chung | một kế hoạch]\nNgười điều phối: [tên] | Người ghi chú: [tên]\nBắt buộc: [danh sách tên] | Tùy chọn: [danh sách tên]\nĐọc trước cuộc họp: [link], gửi trước [24 giờ]\n\nChương trình\n| Thời gian | Chủ đề | Người phụ trách | Mục tiêu |\n| [5 phút] | [Bối cảnh và mục tiêu] | [tên] | [thống nhất] |\n| [20 phút] | [Chủ đề 1] | [tên] | [quyết định] |\n| [15 phút] | [Chủ đề 2] | [tên] | [thảo luận] |\n| [5 phút] | [Tóm tắt quyết định và hành động] | [tên] | [xác nhận] |\n\nGhi chú\n- [Các ý chính, ngắn gọn]\n\nQuyết định\n1. [Quyết định] - người quyết định: [tên] - ngày: [ngày] - lý do: [ngắn gọn]\n\nHành động\n| Hành động | Người phụ trách | Hạn | Trạng thái |\n| [hành động] | [tên] | [ngày] | [Đang mở] |\n\nDanh sách để sau (lạc đề, xử lý sau)\n- [Mục] - theo dõi với: [tên]\n\nCâu hỏi còn mở\n- [Câu hỏi] - ai sẽ tìm hiểu: [tên]\n\nSau cuộc họp\n- Gửi ghi chú trong vòng [24 giờ] cho người tham dự và các bên liên quan vắng mặt\n- Hủy cuộc họp nếu có thể xử lý mục đích bằng văn bản',
  '{n} templates': '{n} mẫu',
  'When to use': 'Khi nào dùng',
  'Template text': 'Nội dung mẫu',
  Copy: 'Sao chép',
  Copied: 'Đã sao chép',
  'Could not copy, select the text instead':
    'Không sao chép được, hãy chọn văn bản rồi sao chép thủ công',
  'Replace the [placeholders] with your own details, then copy.':
    'Thay các [phần trong ngoặc] bằng thông tin của bạn rồi sao chép.',
  'Filter by group': 'Lọc theo nhóm',
  'Template not found': 'Không tìm thấy mẫu',
  'This template does not exist.': 'Mẫu này không tồn tại.',
};
