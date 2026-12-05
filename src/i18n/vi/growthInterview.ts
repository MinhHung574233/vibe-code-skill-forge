/** Vietnamese strings: growthInterview. Key = the exact English source string. */
export const growthInterview: Record<string, string> = {
  'You are given a one-line system design prompt. How do you spend the first ten minutes?':
    'Bạn được giao một đề thiết kế hệ thống chỉ có một dòng. Mười phút đầu bạn làm gì?',
  'Clarify scope first: the two or three core use cases, who the users are, and what is explicitly out of scope.':
    'Làm rõ phạm vi trước: hai hoặc ba use case cốt lõi, người dùng là ai và điều gì nằm ngoài phạm vi.',
  'Pin down non-functional needs with numbers: read/write ratio, requests per second, data volume, latency target, availability target.':
    'Chốt các yêu cầu phi chức năng bằng con số: tỷ lệ đọc/ghi, số request mỗi giây, khối lượng dữ liệu, mục tiêu độ trễ và độ sẵn sàng.',
  'Do a quick back-of-envelope estimate (QPS, storage per year) so later choices are justified by scale, not taste.':
    'Ước lượng nhanh (QPS, dung lượng lưu trữ mỗi năm) để các lựa chọn sau đó dựa trên quy mô chứ không dựa trên sở thích.',
  'Sketch the API and the core data model before drawing boxes, then a simple end-to-end design that works at low scale.':
    'Phác thảo API và mô hình dữ liệu cốt lõi trước khi vẽ sơ đồ, rồi đưa ra thiết kế đơn giản chạy được từ đầu đến cuối ở quy mô nhỏ.',
  'Say your assumptions out loud and invite correction; then pick the one or two riskiest parts to deep-dive.':
    'Nói to các giả định của bạn và mời người phỏng vấn chỉnh lại; sau đó chọn một hai phần rủi ro nhất để đào sâu.',
  'Jumping straight to Kafka, microservices and sharding before knowing the scale or the use case.':
    'Nhảy ngay vào Kafka, microservice và sharding khi chưa biết quy mô hay use case.',
  'The interviewer says traffic will be 100 times higher than you assumed. What changes first?':
    'Người phỏng vấn nói lưu lượng cao gấp 100 lần giả định của bạn. Thứ gì thay đổi đầu tiên?',
  'Design a URL shortener.': 'Thiết kế một dịch vụ rút gọn URL.',
  'State the profile: very read-heavy (around 100 reads per write), so redirect latency and caching matter more than write throughput.':
    'Nêu đặc điểm: đọc rất nhiều so với ghi (khoảng 100 lần đọc cho mỗi lần ghi), nên độ trễ redirect và cache quan trọng hơn thông lượng ghi.',
  'Generate short codes without collisions: a counter or ID generator encoded in base62 (7 characters give about 3.5 trillion codes), or random codes with a uniqueness check.':
    'Sinh mã ngắn không trùng: dùng bộ đếm hoặc bộ sinh ID mã hóa base62 (7 ký tự cho khoảng 3,5 nghìn tỷ mã), hoặc mã ngẫu nhiên kèm kiểm tra trùng.',
  'Store code to long URL in a key-value or simple SQL table; put hot codes in a cache and serve redirects from the edge or a CDN.':
    'Lưu ánh xạ mã sang URL dài trong kho key-value hoặc bảng SQL đơn giản; đặt mã nóng vào cache và phục vụ redirect từ edge hoặc CDN.',
  'Choose 301 (cacheable, fewer hits, lose analytics) or 302 (every click reaches you) on purpose, and record clicks asynchronously.':
    'Chọn có chủ đích giữa 301 (được cache, ít request hơn, mất thống kê) và 302 (mọi lượt click đều tới bạn), và ghi lượt click bất đồng bộ.',
  'Cover expiry, custom aliases, abuse and malware scanning, and rate limiting on creation.':
    'Nêu thêm việc hết hạn, alias tùy chọn, chống lạm dụng và quét mã độc, giới hạn tốc độ khi tạo link.',
  'Hashing the long URL and truncating it without handling collisions, or ignoring that the same URL can be submitted many times.':
    'Băm URL dài rồi cắt ngắn mà không xử lý trùng mã, hoặc bỏ qua việc cùng một URL có thể được gửi nhiều lần.',
  'How would you guarantee two app servers never issue the same code?':
    'Làm sao bạn đảm bảo hai máy chủ ứng dụng không bao giờ cấp cùng một mã?',
  'Design a rate limiter for a public API.':
    'Thiết kế bộ giới hạn tốc độ (rate limiter) cho một API công khai.',
  'Decide what you limit by (API key, user, IP) and what the rules are (per second, per minute, per endpoint, paid tiers).':
    'Xác định giới hạn theo gì (API key, người dùng, IP) và quy tắc ra sao (theo giây, theo phút, theo endpoint, theo gói trả phí).',
  'Compare algorithms: fixed window is simple but allows a 2x burst at the boundary; sliding window is accurate; token bucket allows controlled bursts and is the usual choice.':
    'So sánh thuật toán: fixed window đơn giản nhưng cho phép đột biến gấp đôi ở ranh giới; sliding window chính xác; token bucket cho phép đột biến có kiểm soát và là lựa chọn thường gặp.',
  'Keep counters in a shared fast store such as Redis, updated atomically (Lua script or INCR with expiry) so several app nodes agree.':
    'Giữ bộ đếm trong kho dùng chung nhanh như Redis, cập nhật nguyên tử (script Lua hoặc INCR kèm thời gian hết hạn) để nhiều node ứng dụng thống nhất.',
  'Enforce at the gateway, return 429 with Retry-After and rate-limit headers so well-behaved clients back off.':
    'Áp dụng tại gateway, trả về 429 kèm Retry-After và các header giới hạn để client tử tế biết lùi lại.',
  'Decide fail-open versus fail-closed when the limiter store is down, and how multi-region limits may be approximate.':
    'Quyết định fail-open hay fail-closed khi kho của rate limiter ngừng hoạt động, và chấp nhận giới hạn đa vùng chỉ mang tính xấp xỉ.',
  "Counting requests in each app server's memory, so the real limit grows with the number of servers.":
    'Đếm request trong bộ nhớ của từng máy chủ ứng dụng, khiến giới hạn thực tế tăng theo số máy chủ.',
  'A customer is hitting the limit legitimately during a sale. How do you handle that without removing protection?':
    'Một khách hàng chạm giới hạn một cách chính đáng trong đợt khuyến mãi. Bạn xử lý thế nào mà không bỏ lớp bảo vệ?',
  'Design a notification service that sends push, email and SMS.':
    'Thiết kế dịch vụ thông báo gửi push, email và SMS.',
  'Separate producers from delivery: services publish an event, a notification service applies user preferences and templates, then one queue per channel feeds channel workers.':
    'Tách bên tạo thông báo khỏi bên gửi: các dịch vụ phát một sự kiện, dịch vụ thông báo áp dụng tùy chọn người dùng và mẫu, rồi mỗi kênh có một hàng đợi riêng cấp cho các worker.',
  'Wrap each provider (FCM/APNs, email, SMS gateway) behind an interface so you can fail over or switch vendors.':
    'Bọc từng nhà cung cấp (FCM/APNs, email, cổng SMS) sau một interface để có thể chuyển dự phòng hoặc đổi nhà cung cấp.',
  'Make delivery safe to retry: idempotency key per notification, exponential backoff, a dead-letter queue for permanent failures.':
    'Làm cho việc gửi an toàn khi thử lại: idempotency key cho mỗi thông báo, backoff lũy thừa, dead-letter queue cho các lỗi vĩnh viễn.',
  'Prioritise: one-time passwords must not wait behind a marketing blast, so use separate queues or priorities.':
    'Phân ưu tiên: mã OTP không được chờ sau một đợt gửi quảng cáo hàng loạt, nên dùng hàng đợi hoặc mức ưu tiên riêng.',
  'Track status through provider callbacks, respect opt-outs and quiet hours, and rate-limit per user to avoid spamming.':
    'Theo dõi trạng thái qua callback của nhà cung cấp, tôn trọng việc từ chối nhận tin và giờ yên lặng, giới hạn tốc độ theo người dùng để tránh spam.',
  'Calling the SMS or email provider synchronously inside the business transaction, so a slow vendor blocks checkout.':
    'Gọi nhà cung cấp SMS hoặc email đồng bộ ngay trong giao dịch nghiệp vụ, khiến một nhà cung cấp chậm làm nghẽn thanh toán.',
  'How do you avoid sending the same notification twice when a worker crashes after sending?':
    'Làm sao tránh gửi cùng một thông báo hai lần khi worker bị sập ngay sau khi gửi?',
  'Design a chat system like a messenger, one-to-one and group.':
    'Thiết kế hệ thống chat như messenger, gồm nhắn một-một và nhóm.',
  'Use persistent connections (WebSocket) through stateless gateway nodes, with a registry mapping each user to the gateway holding their connection.':
    'Dùng kết nối bền vững (WebSocket) qua các node gateway không giữ trạng thái, kèm một registry ánh xạ mỗi người dùng tới gateway đang giữ kết nối của họ.',
  'Persist the message before acknowledging, then route it via pub/sub to the recipient gateways; use push notifications and sync-from-last-seen for offline users.':
    'Lưu tin nhắn trước khi xác nhận, rồi định tuyến qua pub/sub tới gateway của người nhận; dùng push notification và đồng bộ từ tin cuối đã thấy cho người đang offline.',
  'Order messages per conversation with a sequence number or time-ordered ID, and make client resends idempotent with a client message ID.':
    'Sắp xếp thứ tự tin nhắn theo từng cuộc trò chuyện bằng số thứ tự hoặc ID có thứ tự thời gian, và làm cho việc client gửi lại là idempotent nhờ client message ID.',
  'Store messages in a partition-friendly store keyed by conversation ID (wide-column or sharded SQL); keep recent history hot.':
    'Lưu tin nhắn trong kho dễ phân vùng theo ID cuộc trò chuyện (wide-column hoặc SQL được shard); giữ lịch sử gần đây ở lớp nóng.',
  'Handle groups: fan-out on write for small groups, read-time fan-out for huge channels; presence and read receipts as lossy, low-priority data.':
    'Xử lý nhóm: fan-out khi ghi cho nhóm nhỏ, fan-out khi đọc cho kênh rất lớn; presence và đã xem là dữ liệu có thể mất, ưu tiên thấp.',
  'Polling the database every second from every client, or treating presence and typing indicators with the same durability as messages.':
    'Mỗi client truy vấn cơ sở dữ liệu mỗi giây, hoặc đối xử với presence và trạng thái đang gõ có độ bền như tin nhắn.',
  'A gateway node dies with 100,000 connections. What happens to those users and to in-flight messages?':
    'Một node gateway chết khi đang giữ 100.000 kết nối. Chuyện gì xảy ra với những người dùng đó và các tin nhắn đang bay?',
  'Design a news feed or timeline for a social app.':
    'Thiết kế news feed hoặc timeline cho một ứng dụng mạng xã hội.',
  "Frame the core trade-off: fan-out on write (precompute each follower's feed, fast reads, costly writes) versus fan-out on read (cheap writes, slow reads).":
    'Nêu đánh đổi cốt lõi: fan-out khi ghi (tính trước feed của từng người theo dõi, đọc nhanh, ghi tốn kém) so với fan-out khi đọc (ghi rẻ, đọc chậm).',
  'Propose a hybrid: push for ordinary accounts, pull for celebrities with millions of followers, merged at read time.':
    'Đề xuất giải pháp lai: push cho tài khoản thường, pull cho người nổi tiếng có hàng triệu người theo dõi, trộn lại khi đọc.',
  'Keep each feed as a capped list of post IDs in a cache such as Redis, then hydrate IDs into posts and authors in a batch.':
    'Giữ mỗi feed dưới dạng danh sách ID bài viết có giới hạn độ dài trong cache như Redis, rồi nạp ID thành bài viết và tác giả theo lô.',
  'Use cursor-based pagination so scrolling is stable while new posts arrive; treat ranking as a separate, replaceable stage.':
    'Dùng phân trang theo cursor để cuộn ổn định khi có bài mới; coi xếp hạng là một giai đoạn riêng, có thể thay thế.',
  'Plan for deletes and unfollows, cold start for inactive users, and eventual consistency being acceptable for feeds.':
    'Tính tới việc xóa bài và bỏ theo dõi, khởi động nguội cho người dùng không hoạt động, và chấp nhận nhất quán cuối cùng cho feed.',
  'Choosing only fan-out on write and not noticing one celebrity post triggers tens of millions of writes.':
    'Chỉ chọn fan-out khi ghi mà không nhận ra một bài của người nổi tiếng kéo theo hàng chục triệu lượt ghi.',
  'How would you add ranking by relevance instead of by time without rewriting the pipeline?':
    'Làm sao thêm xếp hạng theo mức liên quan thay vì theo thời gian mà không phải viết lại toàn bộ pipeline?',
  'Design a file upload and sharing service.': 'Thiết kế dịch vụ tải lên và chia sẻ tệp.',
  'Upload directly to object storage with pre-signed URLs so large files never pass through your app servers.':
    'Tải thẳng lên object storage bằng pre-signed URL để tệp lớn không đi qua máy chủ ứng dụng.',
  'Use multipart or resumable uploads for big files so a dropped connection restarts one chunk, not the whole file.':
    'Dùng tải lên nhiều phần hoặc có thể tiếp tục cho tệp lớn để mất kết nối chỉ phải tải lại một phần, không phải cả tệp.',
  'Keep metadata (owner, name, size, checksum, permissions) in a database; content in object storage; serve downloads via CDN with expiring signed URLs.':
    'Giữ metadata (chủ sở hữu, tên, kích thước, checksum, quyền) trong cơ sở dữ liệu; nội dung trong object storage; phục vụ tải xuống qua CDN với signed URL có hạn.',
  'Process after upload asynchronously: virus scan, thumbnails, type validation; the file is unavailable until the scan passes.':
    'Xử lý sau khi tải lên một cách bất đồng bộ: quét virus, tạo ảnh thu nhỏ, kiểm tra loại tệp; tệp chưa dùng được cho tới khi quét xong.',
  'Mention deduplication by content hash, per-user quotas, lifecycle rules to cheaper storage tiers, and access control checks on every download.':
    'Nêu thêm khử trùng lặp theo hash nội dung, hạn mức theo người dùng, quy tắc vòng đời chuyển sang tầng lưu trữ rẻ hơn, và kiểm tra quyền ở mỗi lần tải xuống.',
  'Streaming uploads through the application server, which ties up threads and makes it the bottleneck.':
    'Cho luồng tải lên đi qua máy chủ ứng dụng, chiếm luồng xử lý và biến nó thành nút thắt cổ chai.',
  'How do you stop someone guessing a download link or sharing it forever?':
    'Làm sao ngăn người khác đoán được link tải xuống hoặc chia sẻ link đó vĩnh viễn?',
  'Design a distributed job scheduler that runs millions of delayed and recurring jobs.':
    'Thiết kế bộ lập lịch công việc phân tán chạy hàng triệu job hẹn giờ và định kỳ.',
  'Persist every job with a next-run time, status and payload; scheduling is a query for due jobs, not in-memory timers that die with a process.':
    'Lưu mọi job cùng thời điểm chạy kế tiếp, trạng thái và payload; lập lịch là truy vấn các job đến hạn, không phải timer trong bộ nhớ sẽ mất khi tiến trình chết.',
  'Claim jobs with a lease (for example SELECT ... FOR UPDATE SKIP LOCKED, or partitioned ownership) so two workers never run the same job at once.':
    'Nhận job bằng lease (ví dụ SELECT ... FOR UPDATE SKIP LOCKED, hoặc phân vùng quyền sở hữu) để hai worker không chạy cùng một job cùng lúc.',
  'Accept at-least-once execution and require idempotent job handlers; heartbeats extend leases and expired leases make jobs available again.':
    'Chấp nhận thực thi ít nhất một lần và yêu cầu handler của job là idempotent; heartbeat gia hạn lease và lease hết hạn khiến job được giao lại.',
  'Add retries with backoff, a retry cap and dead-letter state, priorities, and per-tenant concurrency limits to avoid noisy neighbours.':
    'Thêm thử lại với backoff, giới hạn số lần thử và trạng thái dead-letter, mức ưu tiên, giới hạn đồng thời theo từng tenant để tránh hàng xóm ồn ào.',
  'Handle recurring jobs (compute the next run only after scheduling the current one), time zones and missed runs after downtime (misfire policy).':
    'Xử lý job định kỳ (chỉ tính lần chạy kế tiếp sau khi đã lên lịch lần hiện tại), múi giờ và các lần chạy bị lỡ sau thời gian ngừng (chính sách misfire).',
  'Using one leader with in-memory timers and no persistence, so a restart silently drops scheduled work.':
    'Dùng một leader với timer trong bộ nhớ và không lưu bền, khiến việc khởi động lại lặng lẽ làm mất công việc đã hẹn.',
  'A job takes longer than its lease and another worker starts it. What protects the data?':
    'Một job chạy lâu hơn lease và worker khác bắt đầu chạy nó. Điều gì bảo vệ dữ liệu?',
  'Design a payment API that never charges a customer twice.':
    'Thiết kế API thanh toán không bao giờ tính tiền khách hàng hai lần.',
  'Require an idempotency key on every charge request; store key, request hash and final response under a unique constraint and replay the stored response on a retry.':
    'Bắt buộc idempotency key cho mọi yêu cầu thanh toán; lưu key, hash của request và phản hồi cuối cùng với ràng buộc duy nhất, rồi trả lại đúng phản hồi đã lưu khi bị thử lại.',
  'Model payments as an explicit state machine (created, authorised, captured, failed, refunded) with allowed transitions only.':
    'Mô hình hóa thanh toán thành máy trạng thái tường minh (đã tạo, đã ủy quyền, đã thu, thất bại, đã hoàn tiền) chỉ cho phép các chuyển trạng thái hợp lệ.',
  'Treat a provider timeout as an unknown outcome: query the provider or wait for its webhook, never blindly retry the charge.':
    'Coi việc nhà cung cấp hết thời gian chờ là kết quả chưa biết: truy vấn nhà cung cấp hoặc chờ webhook, không thử lại thu tiền một cách mù quáng.',
  'Record money in a double-entry ledger in integer minor units, and reconcile daily against provider settlement reports.':
    'Ghi nhận tiền trong sổ cái bút toán kép bằng số nguyên theo đơn vị nhỏ nhất, và đối soát hằng ngày với báo cáo thanh toán của nhà cung cấp.',
  'Use the outbox pattern to publish payment events reliably, and tokenise cards so you stay out of most PCI scope.':
    'Dùng outbox pattern để phát sự kiện thanh toán một cách tin cậy, và token hóa thẻ để nằm ngoài phần lớn phạm vi PCI.',
  'Adding a retry button or retry loop around the charge call with no idempotency key, trusting the network to be reliable.':
    'Thêm nút hoặc vòng lặp thử lại quanh lệnh thu tiền mà không có idempotency key, tin rằng mạng luôn đáng tin.',
  'Two identical requests with the same key arrive at the same millisecond. What happens?':
    'Hai request giống hệt nhau với cùng một key đến cùng một mili giây. Chuyện gì xảy ra?',
  'Design search autocomplete (type-ahead suggestions).':
    'Thiết kế tính năng gợi ý khi gõ tìm kiếm (autocomplete).',
  'State the target: suggestions in under about 100 ms, so serve from memory or cache, not from a live database query.':
    'Nêu mục tiêu: gợi ý trong khoảng dưới 100 ms, nên phục vụ từ bộ nhớ hoặc cache, không truy vấn cơ sở dữ liệu trực tiếp.',
  'Build the data offline: aggregate query logs into counts, then precompute the top K suggestions per prefix (a trie or a prefix-to-list map).':
    'Dựng dữ liệu offline: gộp log truy vấn thành số đếm, rồi tính trước top K gợi ý cho từng tiền tố (trie hoặc map từ tiền tố sang danh sách).',
  'Refresh on a schedule (hourly or daily) with a faster path for trending terms; do not update on every keystroke.':
    'Làm mới theo lịch (mỗi giờ hoặc mỗi ngày) và có đường nhanh hơn cho từ khóa đang thịnh hành; không cập nhật ở mỗi lần gõ phím.',
  'Cut load on the client with debouncing, minimum prefix length and browser or CDN caching of popular prefixes.':
    'Giảm tải ở phía client bằng debounce, độ dài tiền tố tối thiểu và cache ở trình duyệt hoặc CDN cho các tiền tố phổ biến.',
  'Shard by prefix, filter offensive or illegal terms, and personalise lightly only if the latency budget allows.':
    'Shard theo tiền tố, lọc các từ phản cảm hoặc vi phạm pháp luật, và chỉ cá nhân hóa nhẹ nếu ngân sách độ trễ cho phép.',
  "Running LIKE 'prefix%' against the main database on every keystroke.":
    "Chạy LIKE 'prefix%' trên cơ sở dữ liệu chính ở mỗi lần gõ phím.",
  'How would you surface a term that suddenly trends in the last ten minutes?':
    'Làm sao đưa lên một từ khóa vừa đột ngột thịnh hành trong mười phút qua?',
  'How would you generate unique IDs across many servers?':
    'Bạn sẽ sinh ID duy nhất trên nhiều máy chủ như thế nào?',
  'Clarify requirements first: must IDs be sortable by time, fit in 64 bits, or be unguessable?':
    'Làm rõ yêu cầu trước: ID có cần sắp xếp được theo thời gian, vừa 64 bit, hay không thể đoán được?',
  'Random UUIDv4 needs no coordination but is large and scatters inserts across a B-tree index, hurting write performance.':
    'UUIDv4 ngẫu nhiên không cần phối hợp nhưng lớn và rải các lần chèn khắp chỉ mục B-tree, làm giảm hiệu năng ghi.',
  'Snowflake-style IDs pack timestamp, machine ID and a per-millisecond sequence into 64 bits: roughly time-ordered and coordination-free after machine IDs are assigned.':
    'ID kiểu Snowflake gói timestamp, ID máy và số thứ tự theo mili giây vào 64 bit: gần như có thứ tự thời gian và không cần phối hợp sau khi đã gán ID máy.',
  'Time-ordered UUIDv7 or ULID gives index-friendly inserts without a central service.':
    'UUIDv7 hoặc ULID có thứ tự thời gian cho phép chèn thân thiện với chỉ mục mà không cần dịch vụ trung tâm.',
  'Discuss clock skew (refuse to go backwards, wait it out) and a single database sequence as a simple option that becomes a bottleneck.':
    'Bàn về lệch đồng hồ (từ chối chạy lùi, chờ cho qua) và một sequence của cơ sở dữ liệu là lựa chọn đơn giản nhưng sẽ thành nút thắt.',
  'Using auto-increment IDs from one database for everything, without noticing it blocks sharding and leaks business volume.':
    'Dùng ID tự tăng từ một cơ sở dữ liệu cho mọi thứ mà không nhận ra nó cản trở sharding và làm lộ quy mô kinh doanh.',
  'What happens to a Snowflake generator if the server clock jumps backwards?':
    'Điều gì xảy ra với bộ sinh Snowflake nếu đồng hồ máy chủ nhảy lùi?',
  'Design a leaderboard for a game with tens of millions of players.':
    'Thiết kế bảng xếp hạng cho một trò chơi có hàng chục triệu người chơi.',
  'Use an in-memory sorted structure such as a Redis sorted set: updating a score and reading a rank are O(log n).':
    'Dùng cấu trúc đã sắp xếp trong bộ nhớ như sorted set của Redis: cập nhật điểm và đọc thứ hạng đều có độ phức tạp O(log n).',
  "Separate the hot read path (top N, a player's rank and neighbours) from the durable record; persist scores in a database and rebuild the sorted set from it.":
    'Tách đường đọc nóng (top N, thứ hạng của người chơi và những người quanh họ) khỏi bản ghi bền vững; lưu điểm trong cơ sở dữ liệu và dựng lại sorted set từ đó.',
  'Use one key per period (daily, weekly, season) with expiry for time-windowed boards.':
    'Dùng một key cho mỗi kỳ (ngày, tuần, mùa giải) kèm thời gian hết hạn cho các bảng theo khoảng thời gian.',
  'Scale beyond one node by sharding on score range or by keeping an exact top N plus approximate ranks (percentiles) for the long tail.':
    'Mở rộng vượt một node bằng cách shard theo khoảng điểm hoặc giữ top N chính xác cùng thứ hạng xấp xỉ (phân vị) cho phần đuôi dài.',
  'Define tie-breaking (earliest to reach the score wins) and cache the top 100 for a few seconds, since most readers only look there.':
    'Định nghĩa cách phân xử hòa điểm (ai đạt điểm sớm hơn thắng) và cache top 100 vài giây, vì đa số người xem chỉ nhìn phần đó.',
  'Running ORDER BY score DESC with a COUNT on a large table for every rank request.':
    'Chạy ORDER BY score DESC kèm COUNT trên bảng lớn cho mỗi yêu cầu xem thứ hạng.',
  'Design a ticket or seat booking system so two people cannot book the same seat.':
    'Thiết kế hệ thống đặt vé hoặc ghế để hai người không thể đặt cùng một ghế.',
  'Enforce correctness in the database: a unique constraint on (show, seat) is the final guard no matter what the application does.':
    'Đảm bảo tính đúng đắn ở cơ sở dữ liệu: ràng buộc duy nhất trên (suất chiếu, ghế) là chốt chặn cuối cùng bất kể ứng dụng làm gì.',
  'Choose pessimistic locking (SELECT FOR UPDATE) for high contention or optimistic versioning for low contention, and say why.':
    'Chọn khóa bi quan (SELECT FOR UPDATE) cho tranh chấp cao hoặc đánh phiên bản lạc quan cho tranh chấp thấp, và giải thích lý do.',
  'Add a temporary hold with a TTL (for example 10 minutes) between selecting a seat and paying, and release expired holds automatically.':
    'Thêm bước giữ chỗ tạm thời có TTL (ví dụ 10 phút) giữa lúc chọn ghế và thanh toán, và tự động nhả các chỗ giữ hết hạn.',
  'For flash sales use a virtual waiting room or queue to smooth the spike instead of letting everyone hit the database.':
    'Với đợt mở bán chớp nhoáng, dùng phòng chờ ảo hoặc hàng đợi để làm phẳng đỉnh tải thay vì để mọi người cùng đổ vào cơ sở dữ liệu.',
  'Make payment and confirmation idempotent, and prefer consistency over availability for the seat inventory.':
    'Làm cho thanh toán và xác nhận là idempotent, và ưu tiên nhất quán hơn sẵn sàng cho kho ghế.',
  'Checking availability with a SELECT and then inserting later, leaving a race window between the two steps.':
    'Kiểm tra còn chỗ bằng SELECT rồi chèn bản ghi sau đó, để lại khoảng hở race giữa hai bước.',
  'The user pays after the hold expired and someone else took the seat. What do you do?':
    'Người dùng thanh toán sau khi giữ chỗ hết hạn và người khác đã lấy ghế. Bạn xử lý thế nào?',
  'Design an audit log for a system that handles sensitive customer data.':
    'Thiết kế nhật ký kiểm toán (audit log) cho hệ thống xử lý dữ liệu khách hàng nhạy cảm.',
  'Record who did what, to which entity, when and from where, with before and after values or a diff, and the request or correlation ID.':
    'Ghi lại ai làm gì, trên thực thể nào, khi nào và từ đâu, kèm giá trị trước và sau hoặc phần khác biệt, và request hoặc correlation ID.',
  'Make it append-only and tamper-evident: separate store with restricted write-only access, optionally a hash chain over entries.':
    'Làm cho nó chỉ ghi thêm và phát hiện được can thiệp: kho riêng với quyền chỉ ghi bị hạn chế, có thể thêm chuỗi hash trên các bản ghi.',
  'Capture reliably: write in the same transaction as the change, or use an outbox or change data capture so no change goes unlogged.':
    'Thu thập đáng tin cậy: ghi trong cùng giao dịch với thay đổi, hoặc dùng outbox hay change data capture để không có thay đổi nào không được ghi.',
  'Never log secrets or full personal data; mask fields and respect retention and deletion rules.':
    'Không bao giờ ghi bí mật hoặc toàn bộ dữ liệu cá nhân; che các trường nhạy cảm và tuân thủ quy tắc lưu giữ và xóa dữ liệu.',
  'Index for the real queries (by entity and by actor over a time range) and move old entries to cheap storage.':
    'Đánh chỉ mục cho các truy vấn thực tế (theo thực thể và theo người thực hiện trong một khoảng thời gian) và chuyển bản ghi cũ sang kho lưu trữ rẻ.',
  'Writing free-text lines to an application log file that admins can edit and that gets rotated away after a week.':
    'Ghi các dòng văn bản tự do vào file log ứng dụng mà quản trị viên có thể sửa và bị xoay vòng xóa sau một tuần.',
  'Compliance asks you to prove an entry was not altered a year ago. How?':
    'Bên tuân thủ yêu cầu chứng minh một bản ghi không bị sửa từ một năm trước. Bạn làm thế nào?',
  'Design a page-view counter that must handle a very high write rate.':
    'Thiết kế bộ đếm lượt xem trang phải chịu tốc độ ghi rất cao.',
  'Avoid updating one database row per view: a hot row serialises writers and becomes the bottleneck.':
    'Tránh cập nhật một dòng cơ sở dữ liệu cho mỗi lượt xem: dòng nóng làm các lần ghi xếp hàng tuần tự và thành nút thắt.',
  'Buffer increments in memory or Redis (INCR) and flush to durable storage in batches every few seconds.':
    'Đệm các lần tăng trong bộ nhớ hoặc Redis (INCR) rồi ghi xuống kho bền theo lô mỗi vài giây.',
  'For precision and replay, stream raw events (Kafka) and aggregate by time window; late events are handled with a watermark.':
    'Để chính xác và phát lại được, truyền các sự kiện thô (Kafka) và tổng hợp theo cửa sổ thời gian; sự kiện đến muộn được xử lý bằng watermark.',
  'Use approximate structures such as HyperLogLog when counting unique viewers at scale, and state the error rate.':
    'Dùng cấu trúc xấp xỉ như HyperLogLog khi đếm người xem duy nhất ở quy mô lớn, và nêu sai số.',
  'Be explicit about what accuracy the business needs: analytics can be eventually consistent, billing cannot.':
    'Nói rõ độ chính xác mà doanh nghiệp cần: số liệu phân tích có thể nhất quán cuối cùng, còn tính tiền thì không.',
  'UPDATE pages SET views = views + 1 on every request, then wondering why the database locks up.':
    'UPDATE pages SET views = views + 1 ở mỗi request rồi thắc mắc vì sao cơ sở dữ liệu bị nghẽn khóa.',
  'How do you choose between a SQL and a NoSQL database?':
    'Bạn chọn giữa cơ sở dữ liệu SQL và NoSQL như thế nào?',
  'Start from access patterns and consistency needs, not from fashion: what are the queries, relationships and transactions?':
    'Bắt đầu từ cách truy cập dữ liệu và nhu cầu nhất quán, không phải theo mốt: các truy vấn, quan hệ và giao dịch là gì?',
  'Relational fits structured data with joins, ad hoc queries and ACID transactions; it is the sensible default and scales further than most teams need.':
    'Quan hệ phù hợp với dữ liệu có cấu trúc cần join, truy vấn tùy ý và giao dịch ACID; đây là lựa chọn mặc định hợp lý và mở rộng được xa hơn nhiều so với nhu cầu của đa số đội.',
  'NoSQL families solve specific problems: key-value for fast lookups, document for flexible aggregates, wide-column for huge write volume, graph for relationship traversal.':
    'Các họ NoSQL giải quyết bài toán cụ thể: key-value cho tra cứu nhanh, document cho các aggregate linh hoạt, wide-column cho lượng ghi khổng lồ, graph cho duyệt quan hệ.',
  'Name what you give up: many NoSQL stores trade joins and multi-row transactions for horizontal scale and you must model data around known queries.':
    'Nêu rõ điều bạn đánh đổi: nhiều kho NoSQL đổi join và giao dịch nhiều dòng lấy khả năng mở rộng ngang, và bạn phải mô hình hóa dữ liệu theo các truy vấn đã biết.',
  'Polyglot is fine when justified, but each extra datastore adds operational cost.':
    'Dùng nhiều loại kho dữ liệu là chấp nhận được khi có lý do, nhưng mỗi kho thêm vào làm tăng chi phí vận hành.',
  'Saying NoSQL is faster or more scalable than SQL without naming the workload, or choosing it only because the schema is undecided.':
    'Nói NoSQL nhanh hơn hoặc dễ mở rộng hơn SQL mà không nêu khối lượng công việc, hoặc chọn nó chỉ vì chưa chốt schema.',
  'A new product has unclear requirements. Which would you start with and why?':
    'Một sản phẩm mới có yêu cầu chưa rõ. Bạn sẽ bắt đầu với loại nào và vì sao?',
  'When would you shard a database, and how do you pick the shard key?':
    'Khi nào bạn sẽ shard cơ sở dữ liệu, và chọn shard key thế nào?',
  'Shard late: first exhaust indexing, query tuning, caching, read replicas and a bigger machine, because sharding makes joins, transactions and operations harder.':
    'Shard muộn: trước hết tận dụng hết đánh chỉ mục, tối ưu truy vấn, cache, read replica và máy mạnh hơn, vì sharding làm join, giao dịch và vận hành khó hơn.',
  'A good key spreads load evenly, matches the dominant query (so most requests hit one shard), and rarely changes.':
    'Key tốt phân bổ tải đều, khớp với truy vấn chiếm ưu thế (để đa số request chỉ chạm một shard) và hiếm khi thay đổi.',
  'Compare strategies: hash (even, but range scans are scattered), range (good scans, risk of hot spots), directory or lookup (flexible, extra hop).':
    'So sánh các chiến lược: hash (đều nhưng quét theo khoảng bị phân tán), range (quét tốt nhưng có nguy cơ điểm nóng), thư mục tra cứu (linh hoạt nhưng thêm một bước).',
  'Plan resharding from day one: consistent hashing or many small logical shards mapped to fewer physical nodes.':
    'Lên kế hoạch chia lại shard ngay từ đầu: consistent hashing hoặc nhiều shard logic nhỏ ánh xạ vào ít node vật lý hơn.',
  'Call out the costs: cross-shard queries and transactions, global unique IDs, uneven tenants (hot shards), and operational tooling.':
    'Chỉ ra các cái giá: truy vấn và giao dịch liên shard, ID duy nhất toàn cục, tenant không đồng đều (shard nóng) và công cụ vận hành.',
  'Sharding by an auto-increment ID or by creation date, so all new writes land on one shard.':
    'Shard theo ID tự tăng hoặc ngày tạo, khiến mọi lần ghi mới đều dồn vào một shard.',
  'One tenant is 40 percent of your traffic. What does that do to your key choice?':
    'Một tenant chiếm 40 phần trăm lưu lượng của bạn. Điều đó ảnh hưởng thế nào tới việc chọn key?',
  'Explain strong versus eventual consistency and the CAP theorem in practical terms.':
    'Giải thích nhất quán mạnh và nhất quán cuối cùng cũng như định lý CAP theo cách thực tế.',
  'Strong consistency: after a write completes, every reader sees it. Eventual: replicas converge, but a reader may briefly see stale data.':
    'Nhất quán mạnh: sau khi ghi xong, mọi người đọc đều thấy. Nhất quán cuối cùng: các bản sao hội tụ, nhưng người đọc có thể thấy dữ liệu cũ trong chốc lát.',
  'CAP is about behaviour during a network partition: choose to refuse some requests (consistency) or serve possibly stale data (availability); without partitions you can have both.':
    'CAP nói về hành vi khi mạng bị chia cắt: chọn từ chối một số request (nhất quán) hoặc phục vụ dữ liệu có thể cũ (sẵn sàng); khi không có chia cắt thì có thể có cả hai.',
  'PACELC adds the everyday trade-off: even with no partition, lower latency usually costs some consistency.':
    'PACELC bổ sung đánh đổi hằng ngày: kể cả khi không có chia cắt, độ trễ thấp hơn thường phải trả bằng một phần nhất quán.',
  'Decide per use case: account balances and inventory need strong; likes, view counts and feeds tolerate eventual.':
    'Quyết định theo từng use case: số dư tài khoản và tồn kho cần mạnh; lượt thích, lượt xem và feed chấp nhận cuối cùng.',
  'Mention practical techniques: read-your-writes, quorum reads and writes, idempotent and commutative updates.':
    'Nêu các kỹ thuật thực tế: read-your-writes, đọc và ghi theo quorum, cập nhật idempotent và giao hoán.',
  'Reciting "pick two of three" without saying that partitions are not optional and the choice is made per operation.':
    'Đọc thuộc lòng "chọn hai trong ba" mà không nói rằng chia cắt mạng không phải là tùy chọn và lựa chọn được đưa ra theo từng thao tác.',
  'A user updates their profile and immediately sees the old one. What happened and how do you fix it?':
    'Người dùng cập nhật hồ sơ rồi lập tức thấy hồ sơ cũ. Chuyện gì đã xảy ra và sửa thế nào?',
  'You add read replicas to scale reads. What problems should you expect?':
    'Bạn thêm read replica để mở rộng đọc. Bạn nên chờ đợi những vấn đề gì?',
  'Replication lag: a user writes then reads from a replica and sees stale data; under load the lag grows.':
    'Độ trễ nhân bản: người dùng ghi rồi đọc từ replica và thấy dữ liệu cũ; khi tải cao độ trễ này tăng lên.',
  'Mitigate with read-your-writes: route a user to the primary for a short time after they write, or pin by session or by replication position.':
    'Giảm thiểu bằng read-your-writes: định tuyến người dùng tới primary trong một thời gian ngắn sau khi họ ghi, hoặc gắn cố định theo phiên hay theo vị trí nhân bản.',
  'Send only tolerant queries (reports, search, listings) to replicas; critical reads that drive writes stay on the primary.':
    'Chỉ gửi các truy vấn chịu được dữ liệu cũ (báo cáo, tìm kiếm, danh sách) tới replica; các lần đọc quan trọng dẫn đến ghi thì giữ ở primary.',
  'Replicas do not scale writes, and the primary is still a single point of failure unless you plan failover and promotion.':
    'Replica không mở rộng được việc ghi, và primary vẫn là điểm lỗi duy nhất trừ khi bạn lên kế hoạch failover và thăng cấp.',
  'Monitor lag as an SLI and have the router stop using a replica that falls too far behind.':
    'Giám sát độ trễ như một SLI và để bộ định tuyến ngừng dùng replica tụt quá xa.',
  'Assuming replicas are instantly in sync, or adding them to fix a write bottleneck.':
    'Cho rằng replica luôn đồng bộ tức thì, hoặc thêm chúng để sửa nút thắt ghi.',
  'A business operation spans three services. How do you keep data consistent without a distributed transaction?':
    'Một nghiệp vụ trải qua ba dịch vụ. Làm sao giữ dữ liệu nhất quán mà không dùng giao dịch phân tán?',
  'Explain why two-phase commit is rarely used across services: it blocks on a failed coordinator, couples availability and many stores do not support it.':
    'Giải thích vì sao two-phase commit hiếm khi dùng giữa các dịch vụ: nó bị chặn khi bộ điều phối lỗi, ràng buộc độ sẵn sàng với nhau và nhiều kho dữ liệu không hỗ trợ.',
  'Use a saga: a sequence of local transactions, each with a compensating action (cancel the booking, refund the payment) if a later step fails.':
    'Dùng saga: một chuỗi giao dịch cục bộ, mỗi bước có hành động bù (hủy đặt chỗ, hoàn tiền) nếu bước sau thất bại.',
  'Choose orchestration (a coordinator owns the flow, easy to see and test) or choreography (events, loosely coupled but harder to follow).':
    'Chọn orchestration (một bộ điều phối sở hữu luồng, dễ nhìn và dễ kiểm thử) hoặc choreography (dùng sự kiện, ghép lỏng nhưng khó theo dõi hơn).',
  'Make every step and compensation idempotent and retryable, and persist saga state so it survives crashes.':
    'Làm mọi bước và hành động bù đều idempotent và có thể thử lại, và lưu trạng thái saga để sống sót qua sự cố.',
  'Accept that intermediate states are visible, so design the domain for them (pending, confirmed) and tell the user honestly.':
    'Chấp nhận rằng trạng thái trung gian có thể nhìn thấy, nên thiết kế miền nghiệp vụ cho chúng (chờ xử lý, đã xác nhận) và thông báo trung thực cho người dùng.',
  'Wrapping three HTTP calls in one try/catch and calling it a transaction, with no plan when step three fails.':
    'Bọc ba lời gọi HTTP trong một try/catch rồi gọi đó là giao dịch, không có kế hoạch khi bước ba thất bại.',
  'What if a compensating action itself fails?': 'Nếu chính hành động bù cũng thất bại thì sao?',
  'What is the outbox pattern and what problem does it solve?':
    'Outbox pattern là gì và nó giải quyết vấn đề gì?',
  'The dual-write problem: updating the database and publishing a message are two systems, so a crash between them loses the event or publishes a phantom one.':
    'Vấn đề dual-write: cập nhật cơ sở dữ liệu và phát tin nhắn là hai hệ thống, nên sự cố xen giữa làm mất sự kiện hoặc phát ra một sự kiện ma.',
  'Write the business change and an outbox row in one local transaction, so they succeed or fail together.':
    'Ghi thay đổi nghiệp vụ và một dòng outbox trong cùng một giao dịch cục bộ, để chúng cùng thành công hoặc cùng thất bại.',
  'A relay process (a poller or change data capture such as Debezium) reads the outbox and publishes to the broker, marking rows as sent.':
    'Một tiến trình relay (bộ poll hoặc change data capture như Debezium) đọc outbox và phát lên broker, rồi đánh dấu các dòng đã gửi.',
  'Delivery is at least once, so consumers must be idempotent, typically by deduplicating on the event ID.':
    'Việc giao là ít nhất một lần, nên consumer phải idempotent, thường bằng cách khử trùng theo event ID.',
  'Mention ordering per aggregate, cleaning old outbox rows, and monitoring outbox lag.':
    'Nêu thêm thứ tự theo từng aggregate, dọn các dòng outbox cũ và giám sát độ trễ của outbox.',
  'Saving to the database and then calling the message broker in the next line, hoping nothing fails in between.':
    'Lưu vào cơ sở dữ liệu rồi gọi message broker ở dòng kế tiếp, hy vọng không có gì hỏng ở giữa.',
  'How is this different from simply publishing inside the transaction?':
    'Cách này khác gì so với việc chỉ phát tin ngay bên trong giao dịch?',
  'How do you change a database schema with zero downtime?':
    'Bạn thay đổi schema cơ sở dữ liệu mà không có thời gian ngừng như thế nào?',
  'Use expand and contract: add new columns or tables in a backward-compatible way first, then migrate code, then remove the old structures later.':
    'Dùng expand và contract: trước tiên thêm cột hoặc bảng mới theo cách tương thích ngược, sau đó chuyển mã, rồi mới xóa cấu trúc cũ.',
  'Deploy in separate steps so old and new application versions both work against the schema during a rolling release.':
    'Triển khai thành các bước riêng để cả phiên bản ứng dụng cũ và mới đều chạy được với schema trong lúc phát hành cuốn chiếu.',
  'Backfill large tables in small batches with throttling; avoid long locks and know which DDL statements lock in your database.':
    'Điền bù dữ liệu cho bảng lớn theo từng lô nhỏ có điều tiết; tránh khóa kéo dài và biết câu lệnh DDL nào gây khóa trong cơ sở dữ liệu của bạn.',
  'For a rename, add the new column, write to both, backfill, switch reads, then drop the old one in a later release.':
    'Với việc đổi tên, thêm cột mới, ghi vào cả hai, điền bù, chuyển phần đọc, rồi xóa cột cũ ở lần phát hành sau.',
  'Version migrations in source control, test them on production-sized data, and keep a rollback or roll-forward plan.':
    'Quản lý phiên bản migration trong source control, kiểm thử trên dữ liệu cỡ production và luôn có kế hoạch rollback hoặc roll-forward.',
  'Renaming or dropping a column in the same release as the code change, which breaks the old version still running.':
    'Đổi tên hoặc xóa cột trong cùng đợt phát hành với thay đổi mã, làm hỏng phiên bản cũ vẫn đang chạy.',
  'The backfill is slowing production queries. What do you do?':
    'Việc điền bù đang làm chậm các truy vấn production. Bạn làm gì?',
  'When are CQRS and event sourcing worth the complexity?':
    'Khi nào CQRS và event sourcing đáng với độ phức tạp của chúng?',
  'Define them separately: CQRS splits the write model from read models; event sourcing stores the sequence of events as the source of truth.':
    'Định nghĩa riêng từng cái: CQRS tách mô hình ghi khỏi các mô hình đọc; event sourcing lưu chuỗi sự kiện làm nguồn sự thật.',
  'CQRS pays off when read and write needs differ sharply: heavy reporting, very different scaling, or several read shapes of the same data.':
    'CQRS có lợi khi nhu cầu đọc và ghi khác nhau rõ rệt: báo cáo nặng, mở rộng rất khác nhau, hoặc nhiều dạng đọc của cùng một dữ liệu.',
  'Event sourcing pays off when history is the product: audit trails, temporal queries, rebuilding state, regulated domains.':
    'Event sourcing có lợi khi lịch sử chính là sản phẩm: dấu vết kiểm toán, truy vấn theo thời gian, dựng lại trạng thái, các lĩnh vực chịu quản lý.',
  'Name the costs: eventual consistency of read models, event schema versioning, replay time, and a steep learning curve for the team.':
    'Nêu các cái giá: nhất quán cuối cùng của mô hình đọc, quản lý phiên bản schema sự kiện, thời gian phát lại và đường học tập dốc cho cả đội.',
  'Most CRUD systems should use neither; apply them to the one bounded context that needs them.':
    'Hầu hết hệ thống CRUD không nên dùng cả hai; chỉ áp dụng cho một bounded context thực sự cần.',
  'Adopting event sourcing for a simple admin screen because it sounds modern.':
    'Áp dụng event sourcing cho một màn hình quản trị đơn giản chỉ vì nghe có vẻ hiện đại.',
  'How do you decide which indexes to create, and what do they cost?':
    'Bạn quyết định tạo chỉ mục nào như thế nào, và chúng có chi phí gì?',
  'Start from real queries: look at slow query logs and execution plans (EXPLAIN) rather than guessing.':
    'Bắt đầu từ các truy vấn thực tế: xem log truy vấn chậm và kế hoạch thực thi (EXPLAIN) thay vì đoán.',
  'Index columns used in WHERE, JOIN and ORDER BY; in a composite index put equality columns first and the range column last.':
    'Đánh chỉ mục các cột dùng trong WHERE, JOIN và ORDER BY; trong chỉ mục ghép đặt cột so sánh bằng trước và cột khoảng sau cùng.',
  'Selectivity matters: an index on a low-cardinality column such as a boolean rarely helps.':
    'Độ chọn lọc quan trọng: chỉ mục trên cột có ít giá trị phân biệt như boolean hiếm khi có ích.',
  'Every index slows writes, uses storage and memory, and must be maintained; drop unused and duplicate indexes.':
    'Mỗi chỉ mục làm chậm việc ghi, tốn dung lượng và bộ nhớ, và phải được bảo trì; hãy xóa các chỉ mục không dùng và trùng lặp.',
  'Covering indexes can answer a query without touching the table; verify the change with the plan and real timings.':
    'Covering index có thể trả lời truy vấn mà không cần chạm vào bảng; kiểm chứng thay đổi bằng kế hoạch thực thi và thời gian đo thực tế.',
  'Indexing every column "just in case", or never looking at the execution plan.':
    'Đánh chỉ mục mọi cột "phòng khi cần", hoặc không bao giờ xem kế hoạch thực thi.',
  'When would you choose microservices over a monolith, and when would you not?':
    'Khi nào bạn chọn microservice thay vì monolith, và khi nào thì không?',
  'Microservices solve organisational and scaling problems: independent deploys for many teams, different scaling profiles, fault isolation, mixed technology.':
    'Microservice giải quyết vấn đề về tổ chức và mở rộng: triển khai độc lập cho nhiều đội, nhu cầu mở rộng khác nhau, cô lập lỗi, công nghệ đa dạng.',
  'They add real costs: network failures, distributed data and transactions, versioned contracts, observability, and a platform team to run it all.':
    'Chúng thêm chi phí thật: lỗi mạng, dữ liệu và giao dịch phân tán, hợp đồng API có phiên bản, khả năng quan sát và một đội nền tảng để vận hành tất cả.',
  'A small team with an unclear domain should start with a well-structured (modular) monolith and split only along proven seams.':
    'Đội nhỏ với miền nghiệp vụ chưa rõ nên bắt đầu bằng monolith có cấu trúc tốt (module hóa) và chỉ tách theo những đường ranh đã được chứng minh.',
  'Signals to split: teams blocked by shared releases, one component needing very different scaling, or a stable bounded context with a clear owner.':
    'Dấu hiệu nên tách: các đội bị nghẽn vì phát hành chung, một thành phần cần mở rộng rất khác, hoặc một bounded context ổn định có chủ sở hữu rõ ràng.',
  'Frame it as a reversible decision with measurable criteria rather than a belief.':
    'Trình bày nó như một quyết định có thể đảo ngược với tiêu chí đo được, thay vì một niềm tin.',
  'Treating microservices as automatically better, then ending up with a distributed monolith: many services that must deploy together.':
    'Coi microservice mặc nhiên tốt hơn, rồi kết thúc với một distributed monolith: nhiều dịch vụ buộc phải triển khai cùng nhau.',
  'How would you know your microservices have become a distributed monolith?':
    'Làm sao bạn biết các microservice của mình đã trở thành distributed monolith?',
  'What is a modular monolith, and why might it be the right target architecture?':
    'Modular monolith là gì, và vì sao nó có thể là kiến trúc đích phù hợp?',
  'One deployable unit with strict internal module boundaries: each module owns its data and exposes a small public interface.':
    'Một đơn vị triển khai duy nhất với ranh giới module nội bộ nghiêm ngặt: mỗi module sở hữu dữ liệu của mình và chỉ lộ ra một interface công khai nhỏ.',
  'You get simple deploys, in-process calls and ACID transactions, with most of the design discipline of services.':
    'Bạn có triển khai đơn giản, gọi trong tiến trình và giao dịch ACID, cùng phần lớn kỷ luật thiết kế của kiến trúc dịch vụ.',
  'Enforce boundaries with tooling, not goodwill: package visibility, architecture tests (ArchUnit), no cross-module table access.':
    'Thực thi ranh giới bằng công cụ chứ không dựa vào thiện chí: phạm vi truy cập package, test kiến trúc (ArchUnit), cấm truy cập bảng chéo module.',
  'It is a cheap path to services later: a module with clean boundaries can be extracted with little rework.':
    'Đây là con đường rẻ để lên dịch vụ sau này: một module có ranh giới sạch có thể được tách ra với ít việc làm lại.',
  'Be honest about limits: one runtime means shared scaling and a shared failure domain.':
    'Nói thẳng về giới hạn: một runtime nghĩa là mở rộng chung và cùng miền lỗi.',
  'Describing it as the old big ball of mud with folders, where any class can call any other.':
    'Mô tả nó như một cục bùn lớn kiểu cũ có thêm thư mục, nơi lớp nào cũng gọi được lớp nào.',
  'How would you migrate a large legacy system to a new architecture without a big-bang rewrite?':
    'Bạn sẽ di chuyển một hệ thống legacy lớn sang kiến trúc mới như thế nào mà không viết lại toàn bộ một lần?',
  'Use the strangler fig approach: put a facade or routing layer in front, and move one capability at a time to the new system.':
    'Dùng cách strangler fig: đặt một facade hoặc lớp định tuyến phía trước, và chuyển từng chức năng một sang hệ thống mới.',
  'Choose slices by value and risk: start with something small but real to prove the pipeline, then the part that hurts most.':
    'Chọn lát cắt theo giá trị và rủi ro: bắt đầu với thứ nhỏ nhưng thật để chứng minh quy trình, rồi đến phần gây đau nhất.',
  'Handle data deliberately: sync or change-data-capture between old and new stores, one writer per dataset at any time, and a clear cutover.':
    'Xử lý dữ liệu có chủ đích: đồng bộ hoặc change data capture giữa kho cũ và mới, mỗi tập dữ liệu có một nơi ghi tại mỗi thời điểm, và có cutover rõ ràng.',
  'Run old and new in parallel with shadow traffic or comparison tests, and keep rollback possible at each step.':
    'Chạy song song cũ và mới với shadow traffic hoặc test so sánh, và luôn giữ khả năng rollback ở mỗi bước.',
  'Deliver value continuously and set an explicit end: decommission the old pieces, or you maintain two systems forever.':
    'Liên tục mang lại giá trị và đặt điểm kết thúc rõ ràng: tắt hẳn phần cũ, nếu không bạn sẽ bảo trì hai hệ thống mãi mãi.',
  'Proposing a full rewrite while the old system keeps changing, so the new one never catches up.':
    'Đề xuất viết lại toàn bộ trong khi hệ thống cũ vẫn tiếp tục thay đổi, khiến hệ thống mới không bao giờ đuổi kịp.',
  'The business wants new features in the legacy area during the migration. What do you do?':
    'Doanh nghiệp muốn có tính năng mới ở vùng legacy trong lúc di chuyển. Bạn làm gì?',
  'What are the benefits and risks of an event-driven architecture?':
    'Kiến trúc hướng sự kiện (event-driven) có lợi ích và rủi ro gì?',
  'Benefits: loose coupling (producers do not know consumers), easy to add new reactions, buffering of spikes and independent scaling.':
    'Lợi ích: ghép lỏng (bên phát không biết bên nhận), dễ thêm phản ứng mới, đệm được các đợt tăng đột biến và mở rộng độc lập.',
  'Risks: hard-to-follow flows, eventual consistency, duplicate and out-of-order events, and debugging across services.':
    'Rủi ro: luồng khó theo dõi, nhất quán cuối cùng, sự kiện trùng lặp và sai thứ tự, và khó gỡ lỗi xuyên dịch vụ.',
  'Distinguish event notification (small, consumers call back for data) from event-carried state transfer (full data, fewer calls, more coupling to the schema).':
    'Phân biệt thông báo sự kiện (nhỏ, bên nhận gọi lại để lấy dữ liệu) với truyền trạng thái qua sự kiện (đủ dữ liệu, ít lời gọi hơn, ghép chặt hơn vào schema).',
  'Treat event schemas as public contracts: versioning, a schema registry and backward-compatible changes.':
    'Coi schema sự kiện như hợp đồng công khai: quản lý phiên bản, schema registry và các thay đổi tương thích ngược.',
  'Invest in tracing with correlation IDs, dead-letter handling and idempotent consumers from the start.':
    'Đầu tư ngay từ đầu vào tracing với correlation ID, xử lý dead-letter và consumer idempotent.',
  'Using events for everything, including simple request-response calls where the caller needs the answer now.':
    'Dùng sự kiện cho mọi thứ, kể cả các lời gọi request-response đơn giản mà bên gọi cần câu trả lời ngay.',
  'How do you find the right service boundaries?':
    'Làm sao bạn tìm được ranh giới dịch vụ phù hợp?',
  'Start from the business domain, not the technical layers: bounded contexts from domain-driven design, discovered with domain experts (event storming).':
    'Bắt đầu từ miền nghiệp vụ chứ không phải các tầng kỹ thuật: bounded context theo domain-driven design, khám phá cùng chuyên gia nghiệp vụ (event storming).',
  'A good boundary has high cohesion inside and low coupling outside: most changes touch one service.':
    'Ranh giới tốt có độ gắn kết cao bên trong và ghép lỏng bên ngoài: phần lớn thay đổi chỉ chạm một dịch vụ.',
  'Each service owns its data; sharing one database between services is a coupling that hides in the schema.':
    'Mỗi dịch vụ sở hữu dữ liệu của mình; dùng chung một cơ sở dữ liệu giữa các dịch vụ là sự ghép nối ẩn trong schema.',
  "Match boundaries to team ownership (Conway's law): a service that two teams must change together is a smell.":
    'Khớp ranh giới với quyền sở hữu của đội (định luật Conway): một dịch vụ mà hai đội phải cùng sửa là dấu hiệu xấu.',
  'Expect to be wrong: start coarser, split when change patterns prove it, and merge services that always change together.':
    'Hãy chuẩn bị rằng mình sẽ sai: bắt đầu thô hơn, tách khi mô hình thay đổi chứng minh được điều đó, và gộp những dịch vụ luôn thay đổi cùng nhau.',
  'One service per database table or per technical layer (a UI service, a data service), which forces every feature to touch many services.':
    'Một dịch vụ cho mỗi bảng cơ sở dữ liệu hoặc mỗi tầng kỹ thuật (dịch vụ UI, dịch vụ dữ liệu), buộc mọi tính năng phải chạm nhiều dịch vụ.',
  'Two services keep needing coordinated releases. What do you do?':
    'Hai dịch vụ cứ phải phát hành phối hợp với nhau. Bạn làm gì?',
  'How would you design a multi-tenant SaaS platform?':
    'Bạn sẽ thiết kế nền tảng SaaS đa tenant như thế nào?',
  'Compare isolation models: shared schema with a tenant ID column (cheapest), schema per tenant, database per tenant (strongest isolation, highest cost).':
    'So sánh các mô hình cô lập: schema chung với cột tenant ID (rẻ nhất), schema riêng cho mỗi tenant, cơ sở dữ liệu riêng cho mỗi tenant (cô lập mạnh nhất, chi phí cao nhất).',
  'Enforce tenant isolation centrally, not in every query: row-level security or a data access layer that always adds the tenant filter.':
    'Thực thi cô lập tenant ở một chỗ, không phải trong từng truy vấn: row-level security hoặc tầng truy cập dữ liệu luôn tự thêm bộ lọc tenant.',
  'Plan for noisy neighbours: per-tenant rate limits, quotas and fair scheduling; move very large tenants to dedicated capacity.':
    'Tính tới hàng xóm ồn ào: giới hạn tốc độ, hạn mức và lập lịch công bằng theo từng tenant; chuyển tenant rất lớn sang hạ tầng riêng.',
  'Make tenant context flow through requests, logs, metrics and background jobs, so you can debug and bill per tenant.':
    'Cho ngữ cảnh tenant đi xuyên suốt request, log, metric và job nền, để có thể gỡ lỗi và tính phí theo tenant.',
  'Think about tenant lifecycle: onboarding automation, per-tenant backup and restore, data residency and deletion on request.':
    'Nghĩ tới vòng đời tenant: tự động hóa onboarding, sao lưu và khôi phục theo tenant, nơi lưu trữ dữ liệu và xóa dữ liệu theo yêu cầu.',
  'Relying on developers to remember WHERE tenant_id = ? in every query, with no safety net.':
    'Trông chờ lập trình viên nhớ WHERE tenant_id = ? ở mọi truy vấn mà không có lưới an toàn.',
  'One customer demands their data live in a specific country. How does the design accommodate it?':
    'Một khách hàng yêu cầu dữ liệu của họ phải nằm ở một quốc gia cụ thể. Thiết kế đáp ứng việc đó thế nào?',
  'A team wants to add layers, interfaces and patterns everywhere "for flexibility". How do you decide how much architecture is enough?':
    'Một đội muốn thêm tầng, interface và pattern khắp nơi "cho linh hoạt". Bạn quyết định bao nhiêu kiến trúc là đủ như thế nào?',
  'Tie structure to a concrete force: a known change axis, a second implementation, a testing need or a team boundary, not a hypothetical future.':
    'Gắn cấu trúc với một lực thật sự: một trục thay đổi đã biết, cài đặt thứ hai, nhu cầu kiểm thử hoặc ranh giới đội, không phải một tương lai giả định.',
  'Abstract at the volatile and risky boundaries (external systems, persistence, payment providers); keep stable internals simple.':
    'Trừu tượng hóa ở các ranh giới hay biến động và rủi ro (hệ thống bên ngoài, lưu trữ, nhà cung cấp thanh toán); giữ phần lõi ổn định đơn giản.',
  "Prefer the simplest design that meets today's requirements and keep it easy to change; delay irreversible decisions to the last responsible moment.":
    'Ưu tiên thiết kế đơn giản nhất đáp ứng yêu cầu hôm nay và giữ nó dễ thay đổi; trì hoãn các quyết định không thể đảo ngược đến thời điểm cuối cùng còn hợp lý.',
  'Measure the cost of extra layers: indirection, onboarding time, and more code to test and read.':
    'Đo chi phí của các tầng thừa: gián tiếp, thời gian làm quen và nhiều mã hơn phải kiểm thử và đọc.',
  'Record the decision and its trade-offs (an ADR) so it can be revisited when the context changes.':
    'Ghi lại quyết định và các đánh đổi (ADR) để có thể xem xét lại khi bối cảnh thay đổi.',
  'Either approving every pattern because the team is enthusiastic, or rejecting all abstraction as over-engineering without looking at the context.':
    'Hoặc duyệt mọi pattern vì cả đội hào hứng, hoặc bác bỏ mọi trừu tượng là over-engineering mà không xem bối cảnh.',
  'Kafka or a traditional queue such as RabbitMQ or SQS: how do you choose?':
    'Kafka hay hàng đợi truyền thống như RabbitMQ hoặc SQS: bạn chọn thế nào?',
  'Queues distribute work: a message is consumed by one worker and removed; good for task processing, retries and per-message routing.':
    'Hàng đợi phân phối công việc: một tin nhắn được một worker xử lý rồi bị xóa; phù hợp xử lý tác vụ, thử lại và định tuyến theo từng tin.',
  'Kafka is a replicated, ordered log: many consumer groups read the same events independently, can replay from an offset and see very high throughput.':
    'Kafka là nhật ký có sao chép và có thứ tự: nhiều consumer group đọc cùng sự kiện một cách độc lập, có thể phát lại từ một offset và đạt thông lượng rất cao.',
  'Ordering in Kafka is per partition, so choose the partition key to match what must stay ordered (for example the order ID).':
    'Thứ tự trong Kafka chỉ theo từng partition, nên chọn partition key khớp với thứ cần giữ đúng thứ tự (ví dụ ID đơn hàng).',
  'Weigh operations: a managed queue is far simpler than running Kafka; do not pay Kafka complexity for a simple background job.':
    'Cân nhắc vận hành: hàng đợi được quản lý đơn giản hơn nhiều so với tự chạy Kafka; đừng trả giá phức tạp của Kafka cho một job nền đơn giản.',
  'Either way: at-least-once delivery, idempotent consumers, a dead-letter path and monitoring of consumer lag.':
    'Dù chọn gì: giao ít nhất một lần, consumer idempotent, đường dead-letter và giám sát độ trễ consumer.',
  'Choosing Kafka because it is popular for a few hundred messages a day with no replay need.':
    'Chọn Kafka vì nó phổ biến cho vài trăm tin nhắn mỗi ngày mà không có nhu cầu phát lại.',
  'A consumer falls two hours behind. What do you check and what can you do?':
    'Một consumer bị tụt lại hai giờ. Bạn kiểm tra gì và có thể làm gì?',
  'REST, gRPC or GraphQL: how do you choose an API style?':
    'REST, gRPC hay GraphQL: bạn chọn kiểu API thế nào?',
  'REST over JSON: universal, cacheable, easy to debug; the default for public and partner APIs.':
    'REST qua JSON: phổ biến, cache được, dễ gỡ lỗi; là mặc định cho API công khai và API đối tác.',
  'gRPC: compact binary Protocol Buffers over HTTP/2, strong contracts, streaming; a good fit for internal service-to-service calls.':
    'gRPC: Protocol Buffers nhị phân gọn trên HTTP/2, hợp đồng chặt chẽ, hỗ trợ streaming; phù hợp cho các lời gọi nội bộ giữa dịch vụ.',
  'GraphQL: clients choose fields, which removes over- and under-fetching for varied front ends; costs are caching, query-cost control and N+1 resolvers.':
    'GraphQL: client chọn trường cần lấy, loại bỏ việc lấy thừa và thiếu cho nhiều front end khác nhau; cái giá là cache, kiểm soát chi phí truy vấn và resolver N+1.',
  'Consider the clients: browsers and third parties favour REST or GraphQL; gRPC needs a proxy for browsers.':
    'Xét theo client: trình duyệt và bên thứ ba ưa REST hoặc GraphQL; gRPC cần proxy cho trình duyệt.',
  'Whatever you choose, define the contract first (OpenAPI, .proto, schema), version it and generate clients.':
    'Dù chọn gì, hãy định nghĩa hợp đồng trước (OpenAPI, .proto, schema), quản lý phiên bản và sinh client từ đó.',
  'Picking the style you like best without naming who the consumers are and what they need.':
    'Chọn kiểu mình thích nhất mà không nêu ai là bên dùng và họ cần gì.',
  'How do you evolve a public API without breaking existing clients?':
    'Làm sao bạn phát triển một API công khai mà không làm hỏng các client hiện có?',
  'Prefer additive, backward-compatible changes: new optional fields and endpoints; never remove or repurpose existing ones.':
    'Ưu tiên thay đổi chỉ thêm và tương thích ngược: trường và endpoint tùy chọn mới; không bao giờ xóa hay đổi nghĩa cái đã có.',
  'Require clients to ignore unknown fields (tolerant reader) so you can add data safely.':
    'Yêu cầu client bỏ qua các trường không biết (tolerant reader) để bạn có thể thêm dữ liệu một cách an toàn.',
  'When a breaking change is unavoidable, version it (URL, header or media type) and run both versions during a published deprecation window.':
    'Khi không tránh được thay đổi gây hỏng, đặt phiên bản (URL, header hoặc media type) và chạy cả hai phiên bản trong thời gian ngừng hỗ trợ đã công bố.',
  'Use contract tests and an OpenAPI diff in CI to catch accidental breaking changes before release.':
    'Dùng contract test và so sánh OpenAPI trong CI để bắt các thay đổi gây hỏng vô tình trước khi phát hành.',
  'Watch usage per version and per client, announce sunsets early with dates, and contact the biggest consumers directly.':
    'Theo dõi lượng dùng theo phiên bản và theo client, thông báo ngày ngừng hỗ trợ từ sớm và liên hệ trực tiếp các bên dùng lớn nhất.',
  'Changing a field type or meaning in place and announcing it in a release note nobody reads.':
    'Đổi kiểu hoặc ý nghĩa của một trường ngay tại chỗ và thông báo trong release note mà không ai đọc.',
  'A message broker gives at-least-once delivery. How do you build correct consumers?':
    'Message broker chỉ đảm bảo giao ít nhất một lần. Bạn xây consumer đúng đắn như thế nào?',
  'Explain why exactly-once delivery across systems is not realistic; aim for effectively-once processing through idempotency.':
    'Giải thích vì sao giao đúng một lần giữa các hệ thống là không thực tế; hướng tới xử lý hiệu quả một lần thông qua tính idempotent.',
  'Make handlers idempotent: deduplicate on a message ID stored in the same transaction as the effect, or use naturally idempotent operations (set, upsert).':
    'Làm handler idempotent: khử trùng theo message ID lưu trong cùng giao dịch với tác động, hoặc dùng các thao tác vốn idempotent (set, upsert).',
  'Commit the offset or acknowledge only after the work is durable, accepting the possibility of reprocessing.':
    'Chỉ commit offset hoặc xác nhận sau khi công việc đã được lưu bền, chấp nhận khả năng xử lý lại.',
  'Handle poison messages: bounded retries with backoff, then a dead-letter queue with alerting, so one bad message does not block a partition.':
    'Xử lý poison message: thử lại có giới hạn với backoff, rồi chuyển vào dead-letter queue có cảnh báo, để một tin xấu không chặn cả partition.',
  'Be explicit about ordering needs: key by entity, and tolerate or detect out-of-order events with versions or timestamps.':
    'Nói rõ nhu cầu về thứ tự: dùng key theo thực thể, và chịu được hoặc phát hiện sự kiện sai thứ tự bằng phiên bản hoặc dấu thời gian.',
  'Claiming the broker guarantees exactly-once so the consumer needs no extra care.':
    'Khẳng định broker bảo đảm đúng một lần nên consumer không cần thêm biện pháp nào.',
  'Your consumer sends an email as a side effect. How do you stop duplicates?':
    'Consumer của bạn gửi email như một tác dụng phụ. Làm sao ngăn gửi trùng?',
  'When should two services talk synchronously, and when asynchronously?':
    'Khi nào hai dịch vụ nên giao tiếp đồng bộ, và khi nào bất đồng bộ?',
  'Synchronous when the caller needs the answer to continue and latency is bounded: validation, price lookup, authorisation.':
    'Đồng bộ khi bên gọi cần câu trả lời để tiếp tục và độ trễ có giới hạn: xác thực dữ liệu, tra giá, phân quyền.',
  'Asynchronous when work can finish later or fan out: notifications, reporting, search indexing, long-running processes.':
    'Bất đồng bộ khi công việc có thể hoàn tất sau hoặc cần lan ra nhiều nơi: thông báo, báo cáo, lập chỉ mục tìm kiếm, tiến trình chạy lâu.',
  'Chains of synchronous calls multiply latency and combine failure probabilities: availability is roughly the product of the parts.':
    'Chuỗi lời gọi đồng bộ nhân độ trễ và cộng gộp xác suất lỗi: độ sẵn sàng xấp xỉ tích của các phần.',
  'Async decouples availability and absorbs spikes, but adds eventual consistency and harder debugging.':
    'Bất đồng bộ tách rời độ sẵn sàng và hấp thụ đỉnh tải, nhưng thêm nhất quán cuối cùng và khó gỡ lỗi hơn.',
  'For synchronous calls always set timeouts, retries with budgets and circuit breakers; for async, design for duplicates and delay.':
    'Với lời gọi đồng bộ luôn đặt timeout, thử lại có ngân sách và circuit breaker; với bất đồng bộ, thiết kế cho trường hợp trùng lặp và chậm trễ.',
  'Making everything asynchronous "for scalability", leaving the user staring at a spinner with no way to know the outcome.':
    'Làm mọi thứ bất đồng bộ "để dễ mở rộng", để người dùng nhìn vòng quay mà không biết kết quả.',
  'You are building webhooks that other companies will consume. What makes them reliable and safe?':
    'Bạn đang xây webhook cho các công ty khác dùng. Điều gì làm chúng đáng tin và an toàn?',
  'Deliver at least once with retries and exponential backoff over hours, then disable and notify after sustained failure.':
    'Giao ít nhất một lần với thử lại và backoff lũy thừa trong nhiều giờ, rồi vô hiệu hóa và thông báo khi lỗi kéo dài.',
  'Sign each payload (HMAC with a per-customer secret) and include a timestamp so receivers can verify origin and reject replays.':
    'Ký từng payload (HMAC với bí mật riêng cho mỗi khách hàng) và kèm timestamp để bên nhận kiểm tra nguồn gốc và từ chối phát lại.',
  'Include a unique event ID so receivers can deduplicate; document that ordering is not guaranteed.':
    'Kèm event ID duy nhất để bên nhận khử trùng; ghi rõ trong tài liệu rằng thứ tự không được đảm bảo.',
  'Send from a queue with short timeouts so a slow customer endpoint cannot stall other tenants.':
    'Gửi từ một hàng đợi với timeout ngắn để endpoint chậm của một khách hàng không làm nghẽn các tenant khác.',
  'Give customers a delivery log, a manual replay button and a way to rotate secrets.':
    'Cung cấp cho khách hàng nhật ký giao, nút phát lại thủ công và cách xoay vòng bí mật.',
  'Firing one HTTP POST in the request thread and forgetting about it if the receiver is down.':
    'Bắn một HTTP POST trong luồng request rồi quên nó nếu bên nhận đang ngừng hoạt động.',
  'Explain common caching strategies and the hard part of caching.':
    'Giải thích các chiến lược cache phổ biến và phần khó của việc cache.',
  'Cache-aside: the app reads the cache, on a miss loads from the database and fills the cache; simplest and most common.':
    'Cache-aside: ứng dụng đọc cache, nếu trượt thì tải từ cơ sở dữ liệu và nạp vào cache; đơn giản và phổ biến nhất.',
  'Write-through updates cache and store together (consistent, slower writes); write-behind batches writes later (fast, risk of loss).':
    'Write-through cập nhật cache và kho cùng lúc (nhất quán, ghi chậm hơn); write-behind gom ghi để làm sau (nhanh, có rủi ro mất dữ liệu).',
  'The hard part is invalidation: choose TTLs, explicit invalidation on writes, or versioned keys, based on how stale data is allowed to be.':
    'Phần khó là vô hiệu hóa cache: chọn TTL, vô hiệu hóa tường minh khi ghi, hoặc key có phiên bản, tùy mức dữ liệu cũ được phép.',
  'Decide eviction (LRU is a common default), size memory by hit rate, and monitor hit ratio, evictions and latency.':
    'Quyết định chính sách loại bỏ (LRU là mặc định phổ biến), định cỡ bộ nhớ theo tỷ lệ trúng, và giám sát hit ratio, số lần loại bỏ và độ trễ.',
  'Cache only what is read often, expensive to compute and tolerant of staleness; never make the cache the only copy of data.':
    'Chỉ cache thứ được đọc thường xuyên, tốn kém để tính và chịu được dữ liệu cũ; không bao giờ để cache là bản sao duy nhất của dữ liệu.',
  'Adding a cache first and only then discovering that users see stale data and nobody knows how to invalidate it.':
    'Thêm cache trước rồi mới phát hiện người dùng thấy dữ liệu cũ và không ai biết cách vô hiệu hóa.',
  'A popular cache entry expires and the database collapses under load. What happened and how do you prevent it?':
    'Một mục cache phổ biến hết hạn và cơ sở dữ liệu sụp đổ dưới tải. Chuyện gì xảy ra và phòng tránh thế nào?',
  'This is a cache stampede (thundering herd): many requests miss at once and all recompute the same expensive value.':
    'Đây là cache stampede (thundering herd): nhiều request cùng trượt cache và cùng tính lại một giá trị tốn kém.',
  'Coalesce requests: a per-key lock or single-flight so one request rebuilds while others wait or serve the stale value.':
    'Gộp các request: khóa theo từng key hoặc single-flight để một request dựng lại còn các request khác chờ hoặc dùng giá trị cũ.',
  'Add jitter to TTLs so related keys do not all expire together, and refresh hot keys early (probabilistic early expiry or background refresh).':
    'Thêm jitter vào TTL để các key liên quan không cùng hết hạn, và làm mới sớm các key nóng (hết hạn sớm theo xác suất hoặc làm mới nền).',
  'Serve stale-while-revalidate for data that tolerates it, and protect the database with concurrency limits or a circuit breaker.':
    'Phục vụ stale-while-revalidate cho dữ liệu chịu được, và bảo vệ cơ sở dữ liệu bằng giới hạn đồng thời hoặc circuit breaker.',
  'Also prevent cache penetration (many requests for missing keys) with negative caching or a Bloom filter, and warm the cache before a big launch.':
    'Đồng thời ngăn cache penetration (nhiều request cho key không tồn tại) bằng negative caching hoặc Bloom filter, và làm nóng cache trước đợt ra mắt lớn.',
  'Increasing the TTL or the database size without addressing why all requests recompute at the same moment.':
    'Tăng TTL hoặc nâng cấu hình cơ sở dữ liệu mà không giải quyết việc mọi request cùng tính lại vào một thời điểm.',
  'Users report the system is slow. How do you find out why?':
    'Người dùng báo hệ thống chậm. Làm sao bạn tìm ra nguyên nhân?',
  'Quantify first: which endpoints, which users, since when, and what percentiles (p95, p99), not just averages.':
    'Định lượng trước: endpoint nào, người dùng nào, từ khi nào, và theo phân vị nào (p95, p99), không chỉ trung bình.',
  'Correlate with changes: a recent deploy, a traffic spike, a data growth threshold, a dependency incident.':
    'Đối chiếu với các thay đổi: đợt triển khai gần đây, đỉnh lưu lượng, ngưỡng tăng dữ liệu, sự cố của một phụ thuộc.',
  'Use distributed traces and metrics to locate the slow hop; check the usual suspects: slow queries and missing indexes, N+1, lock contention, GC pauses, thread or connection pool exhaustion.':
    'Dùng distributed trace và metric để xác định chặng chậm; kiểm tra các nghi phạm quen thuộc: truy vấn chậm và thiếu chỉ mục, N+1, tranh chấp khóa, GC pause, cạn luồng hoặc connection pool.',
  'Reproduce with a profile or load test, change one thing at a time and measure the result.':
    'Tái hiện bằng profile hoặc load test, mỗi lần chỉ đổi một thứ và đo kết quả.',
  'Fix the bottleneck, then add an alert or dashboard so the next regression is caught before users report it.':
    'Sửa nút thắt, rồi thêm cảnh báo hoặc dashboard để lần suy giảm sau được phát hiện trước khi người dùng báo.',
  'Guessing and adding caches or servers without measuring where the time goes.':
    'Đoán mò rồi thêm cache hoặc máy chủ mà không đo xem thời gian mất ở đâu.',
  'How do you plan capacity and load-test a system before a big launch?':
    'Bạn lập kế hoạch năng lực và load test hệ thống thế nào trước một đợt ra mắt lớn?',
  'Turn the business forecast into numbers: peak requests per second, concurrent users and data growth, with a safety margin (often 2x).':
    'Biến dự báo kinh doanh thành con số: số request đỉnh mỗi giây, người dùng đồng thời và tăng trưởng dữ liệu, kèm biên an toàn (thường 2 lần).',
  'Test with realistic traffic shapes and data volumes, in a production-like environment: spike, soak (hours) and stress tests until something breaks.':
    'Kiểm thử với hình dạng lưu lượng và khối lượng dữ liệu thực tế, trong môi trường giống production: test đột biến, test kéo dài (nhiều giờ) và stress test cho tới khi có thứ hỏng.',
  'Find the first bottleneck and the failure mode: does it degrade gracefully or collapse?':
    'Tìm nút thắt đầu tiên và kiểu hỏng: hệ thống suy giảm êm hay sụp đổ?',
  'Check dependencies and limits too: connection pools, third-party quotas, database connections, autoscaling lag.':
    'Kiểm tra cả các phụ thuộc và giới hạn: connection pool, hạn mức bên thứ ba, số kết nối cơ sở dữ liệu, độ trễ autoscaling.',
  'Prepare a runbook, a rollback plan, extra on-call cover and a way to shed load or switch features off during the launch.':
    'Chuẩn bị runbook, kế hoạch rollback, thêm người trực và cách giảm tải hoặc tắt tính năng trong lúc ra mắt.',
  'Load-testing one endpoint on a laptop with an empty database and concluding that production is fine.':
    'Load test một endpoint trên laptop với cơ sở dữ liệu trống rồi kết luận production ổn.',
  'What is the N+1 query problem and how do you fix it?':
    'Vấn đề truy vấn N+1 là gì và sửa thế nào?',
  'One query loads a list of N items and then N more queries load a related record for each item, so latency grows with the list size.':
    'Một truy vấn tải danh sách N phần tử rồi N truy vấn nữa tải bản ghi liên quan cho từng phần tử, nên độ trễ tăng theo kích thước danh sách.',
  'Fix it by loading in bulk: a join or JOIN FETCH, an IN query or a batch fetch, or a DTO projection of just what the view needs.':
    'Sửa bằng cách tải theo lô: join hoặc JOIN FETCH, truy vấn IN hoặc batch fetch, hoặc DTO projection chỉ lấy những gì màn hình cần.',
  'Detect it by logging SQL statement counts per request in tests and local development, not by waiting for production slowness.':
    'Phát hiện bằng cách ghi lại số câu lệnh SQL mỗi request trong test và môi trường local, không chờ đến khi production chậm.',
  'Watch the trade-off: fetching too much with big joins creates cartesian blow-ups, so fetch what the use case needs.':
    'Chú ý đánh đổi: lấy quá nhiều bằng join lớn gây bùng nổ tích Descartes, nên chỉ lấy những gì use case cần.',
  'Switching every association to eager loading, which fixes one screen and slows down every other query.':
    'Chuyển mọi quan hệ sang eager loading, sửa được một màn hình nhưng làm chậm mọi truy vấn khác.',
  'How do you make calls between services resilient to failures and slowness?':
    'Làm sao bạn làm cho các lời gọi giữa dịch vụ chịu được lỗi và độ chậm?',
  "Set timeouts on every remote call, shorter than the caller's own deadline; a missing timeout lets one slow dependency exhaust all threads.":
    'Đặt timeout cho mọi lời gọi từ xa, ngắn hơn thời hạn của chính bên gọi; thiếu timeout khiến một phụ thuộc chậm làm cạn toàn bộ luồng.',
  'Retry only idempotent calls, with exponential backoff and jitter and a retry budget, to avoid retry storms that amplify an outage.':
    'Chỉ thử lại các lời gọi idempotent, với backoff lũy thừa kèm jitter và ngân sách thử lại, để tránh bão thử lại làm trầm trọng sự cố.',
  'Use a circuit breaker to stop calling a failing dependency and fail fast, then probe to recover.':
    'Dùng circuit breaker để ngừng gọi phụ thuộc đang lỗi và thất bại nhanh, rồi thăm dò để phục hồi.',
  'Isolate with bulkheads (separate pools per dependency) so one failure cannot take everything down.':
    'Cô lập bằng bulkhead (pool riêng cho từng phụ thuộc) để một lỗi không kéo sập mọi thứ.',
  'Define a fallback: cached data, a default, or a clearly degraded feature, decided with the product owner.':
    'Định nghĩa phương án dự phòng: dữ liệu cache, giá trị mặc định hoặc tính năng suy giảm rõ ràng, thống nhất với product owner.',
  'Retrying every failure three times immediately, which triples the load on a dependency that is already struggling.':
    'Thử lại mọi lỗi ba lần ngay lập tức, nhân ba tải lên một phụ thuộc vốn đã đang chật vật.',
  'Service A calls B, which calls C, and each retries three times. What happens when C slows down?':
    'Dịch vụ A gọi B, B gọi C, và mỗi bên thử lại ba lần. Chuyện gì xảy ra khi C chậm đi?',
  'What are SLIs, SLOs and error budgets, and how do you use them?':
    'SLI, SLO và error budget là gì, và bạn dùng chúng như thế nào?',
  'An SLI is a measured indicator (the fraction of requests under 300 ms, the success rate); an SLO is the target for it (99.9 percent over 30 days).':
    'SLI là chỉ số đo được (tỷ lệ request dưới 300 ms, tỷ lệ thành công); SLO là mục tiêu cho chỉ số đó (99,9 phần trăm trong 30 ngày).',
  "Pick SLIs from the user's point of view (availability, latency, correctness), not from server internals such as CPU.":
    'Chọn SLI từ góc nhìn người dùng (độ sẵn sàng, độ trễ, tính đúng), không phải từ nội bộ máy chủ như CPU.',
  'The error budget is 100 percent minus the SLO: 99.9 percent allows about 43 minutes of failure in 30 days.':
    'Error budget là 100 phần trăm trừ đi SLO: 99,9 phần trăm cho phép khoảng 43 phút lỗi trong 30 ngày.',
  'Use the budget to balance reliability and speed: plenty left means ship features, nearly spent means freeze risky changes and invest in reliability.':
    'Dùng budget để cân bằng độ tin cậy và tốc độ: còn nhiều thì cứ phát hành tính năng, gần hết thì đóng băng thay đổi rủi ro và đầu tư cho độ tin cậy.',
  'Alert on burn rate of the budget rather than on every blip; agree SLOs with the business, and make 100 percent a non-goal.':
    'Cảnh báo theo tốc độ tiêu hao budget thay vì mọi dao động nhỏ; thống nhất SLO với doanh nghiệp, và không đặt 100 phần trăm làm mục tiêu.',
  'Promising 99.99 percent availability to customers without measuring it or checking that every dependency can support it.':
    'Hứa độ sẵn sàng 99,99 phần trăm với khách hàng mà không đo và không kiểm tra mọi phụ thuộc có đáp ứng nổi.',
  'Explain RPO and RTO and how they drive a disaster recovery design.':
    'Giải thích RPO và RTO và cách chúng định hình thiết kế khôi phục thảm họa.',
  'RPO is how much data you can afford to lose (time since last good copy); RTO is how long you can be down before service returns.':
    'RPO là lượng dữ liệu bạn chấp nhận mất (thời gian từ bản sao tốt gần nhất); RTO là thời gian ngừng tối đa trước khi dịch vụ trở lại.',
  'Derive them from business impact per system, not one number for everything; tighter targets cost much more.':
    'Rút ra chúng từ tác động kinh doanh của từng hệ thống, không dùng một con số cho mọi thứ; mục tiêu chặt hơn tốn kém hơn nhiều.',
  'Match strategy to targets: backup and restore (hours), pilot light, warm standby, active-active (minutes to seconds, highest cost and complexity).':
    'Chọn chiến lược phù hợp mục tiêu: sao lưu và khôi phục (hàng giờ), pilot light, warm standby, active-active (từ phút đến giây, chi phí và độ phức tạp cao nhất).',
  'Backups only count if restores are tested: schedule restore drills and measure the real RTO.':
    'Sao lưu chỉ có giá trị khi việc khôi phục được kiểm thử: lên lịch diễn tập khôi phục và đo RTO thực tế.',
  'Cover dependencies: DNS, secrets, identity, third-party services, and a documented, practised failover runbook.':
    'Bao gồm cả các phụ thuộc: DNS, bí mật, định danh, dịch vụ bên thứ ba, và runbook failover có tài liệu và được diễn tập.',
  'Saying "we have backups" without ever having restored one or knowing how long a restore takes.':
    'Nói "chúng tôi có sao lưu" mà chưa từng khôi phục và không biết khôi phục mất bao lâu.',
  'The business wants zero data loss and zero downtime but has a small budget. How do you respond?':
    'Doanh nghiệp muốn không mất dữ liệu và không ngừng hoạt động nhưng ngân sách nhỏ. Bạn đáp lại thế nào?',
  'How do you deploy changes with minimal risk and downtime?':
    'Làm sao bạn triển khai thay đổi với rủi ro và thời gian ngừng tối thiểu?',
  'Rolling deploys with health checks and readiness probes keep capacity while instances are replaced.':
    'Triển khai cuốn chiếu kèm health check và readiness probe giữ được năng lực trong lúc thay từng instance.',
  'Blue/green runs two full environments and switches traffic, giving instant rollback at double the cost; canary sends a small percentage first and watches metrics.':
    'Blue/green chạy hai môi trường đầy đủ và chuyển lưu lượng, cho rollback tức thì với chi phí gấp đôi; canary gửi trước một tỷ lệ nhỏ và theo dõi metric.',
  'Decouple deploy from release with feature flags: ship dark, enable gradually, turn off without a redeploy.':
    'Tách triển khai khỏi phát hành bằng feature flag: đưa mã lên ở trạng thái tắt, bật dần, tắt đi mà không cần triển khai lại.',
  'Keep database changes backward compatible (expand and contract) so any version can roll back.':
    'Giữ các thay đổi cơ sở dữ liệu tương thích ngược (expand và contract) để bản nào cũng rollback được.',
  'Automate rollback on bad signals (error rate, latency) and keep the pipeline fast so small changes are the norm.':
    'Tự động rollback khi có tín hiệu xấu (tỷ lệ lỗi, độ trễ) và giữ pipeline nhanh để thay đổi nhỏ là chuẩn mực.',
  'Large infrequent releases at midnight with a manual runbook and no automatic way back.':
    'Phát hành lớn, thưa thớt vào nửa đêm với runbook thủ công và không có đường quay lui tự động.',
  'What does good observability look like for a distributed system?':
    'Khả năng quan sát (observability) tốt của một hệ thống phân tán trông như thế nào?',
  'Three signals working together: metrics for trends and alerts, structured logs for detail, distributed traces for the path of one request.':
    'Ba tín hiệu phối hợp: metric cho xu hướng và cảnh báo, log có cấu trúc cho chi tiết, distributed trace cho hành trình của một request.',
  'Propagate a correlation or trace ID through every service, queue message and log line.':
    'Truyền một correlation hoặc trace ID qua mọi dịch vụ, tin nhắn hàng đợi và dòng log.',
  'Measure the golden signals per service: latency, traffic, errors, saturation; and business metrics such as orders per minute.':
    'Đo các golden signal cho từng dịch vụ: độ trễ, lưu lượng, lỗi, độ bão hòa; và các chỉ số kinh doanh như số đơn mỗi phút.',
  'Alert on symptoms users feel (SLO burn), not on every cause; each alert must be actionable and linked to a runbook.':
    'Cảnh báo theo triệu chứng người dùng cảm nhận được (tiêu hao SLO), không theo mọi nguyên nhân; mỗi cảnh báo phải hành động được và gắn với runbook.',
  'Watch metric cardinality and log volume (cost), and never log secrets or personal data.':
    'Để ý số chiều của metric và khối lượng log (chi phí), và không bao giờ ghi bí mật hay dữ liệu cá nhân.',
  'Grepping unstructured log files on individual servers and alerting on CPU only.':
    'Grep file log không cấu trúc trên từng máy chủ và chỉ cảnh báo theo CPU.',
  'What are backpressure and load shedding, and why do they matter?':
    'Backpressure và load shedding là gì, và vì sao chúng quan trọng?',
  'Without limits, a system under overload accepts everything, queues grow, latency climbs, memory runs out and it collapses for everyone.':
    'Không có giới hạn, hệ thống quá tải nhận mọi thứ, hàng đợi dài ra, độ trễ tăng, bộ nhớ cạn và sụp đổ với tất cả mọi người.',
  'Backpressure pushes the slowdown back to producers: bounded queues, blocking or rejecting when full, clients that slow down on 429 or 503.':
    'Backpressure đẩy sự chậm lại về phía bên tạo tải: hàng đợi có giới hạn, chặn hoặc từ chối khi đầy, client giảm tốc khi nhận 429 hoặc 503.',
  'Load shedding deliberately drops the least valuable work early and cheaply (low-priority traffic, expired requests) to protect critical paths.':
    'Load shedding chủ động bỏ sớm và rẻ phần việc ít giá trị nhất (lưu lượng ưu tiên thấp, request đã hết hạn) để bảo vệ các đường quan trọng.',
  'Use admission control with priorities, concurrency limits per dependency, and deadlines so abandoned requests are not processed.':
    'Dùng kiểm soát tiếp nhận có mức ưu tiên, giới hạn đồng thời theo từng phụ thuộc, và deadline để request đã bị bỏ không bị xử lý.',
  'Autoscaling reacts too slowly for spikes and cannot fix a saturated database; it complements, not replaces, these limits.':
    'Autoscaling phản ứng quá chậm với đột biến và không sửa được cơ sở dữ liệu đã bão hòa; nó bổ sung chứ không thay thế các giới hạn này.',
  'Using unbounded queues and thread pools so nothing is ever rejected, until everything is slow or dead at once.':
    'Dùng hàng đợi và thread pool không giới hạn nên không thứ gì bị từ chối, cho đến khi mọi thứ cùng chậm hoặc cùng chết.',
  'You must move an on-premises Java application to the cloud. How do you plan it?':
    'Bạn phải chuyển một ứng dụng Java đang chạy tại chỗ (on-premises) lên cloud. Bạn lập kế hoạch thế nào?',
  'Start with the goal (cost, speed, scale, exiting a data centre) and an inventory of apps, dependencies, data size and compliance constraints.':
    'Bắt đầu từ mục tiêu (chi phí, tốc độ, mở rộng, rời data center) và bản kiểm kê ứng dụng, phụ thuộc, dung lượng dữ liệu và ràng buộc tuân thủ.',
  'Choose a strategy per application: rehost (lift and shift), replatform (managed database, containers), refactor, replace, or retire.':
    'Chọn chiến lược cho từng ứng dụng: rehost (lift and shift), replatform (cơ sở dữ liệu được quản lý, container), refactor, thay thế hoặc ngừng dùng.',
  'Build the landing zone first: accounts, networking, identity, logging, guardrails and infrastructure as code.':
    'Dựng landing zone trước: tài khoản, mạng, định danh, logging, rào chắn an toàn và infrastructure as code.',
  'Plan data migration (bulk copy plus replication, then a short cutover), connectivity during the transition, and measured rollback.':
    'Lên kế hoạch di chuyển dữ liệu (sao chép hàng loạt cộng nhân bản, rồi cutover ngắn), kết nối trong giai đoạn chuyển tiếp và rollback đã được đo đạc.',
  'Migrate in waves starting with low-risk systems; validate performance, cost and security after each wave before the next.':
    'Di chuyển theo từng đợt bắt đầu từ hệ thống rủi ro thấp; xác nhận hiệu năng, chi phí và bảo mật sau mỗi đợt trước khi sang đợt tiếp theo.',
  'Saying "we will containerise it and put it on Kubernetes" without a goal, an inventory or a cost model.':
    'Nói "chúng ta sẽ đóng gói container và đưa lên Kubernetes" mà không có mục tiêu, kiểm kê hay mô hình chi phí.',
  'Lift and shift is faster but costs more to run. When is it still the right first step?':
    'Lift and shift nhanh hơn nhưng vận hành tốn kém hơn. Khi nào nó vẫn là bước đầu đúng đắn?',
  'Virtual machines, containers with Kubernetes, or serverless: how do you choose?':
    'Máy ảo, container với Kubernetes hay serverless: bạn chọn thế nào?',
  'Virtual machines: maximum control and the easiest path for legacy software, but you patch, scale and pay for idle capacity.':
    'Máy ảo: kiểm soát tối đa và là con đường dễ nhất cho phần mềm legacy, nhưng bạn phải vá lỗi, mở rộng và trả tiền cho phần năng lực nhàn rỗi.',
  'Containers on Kubernetes: portability, bin-packing and a rich ecosystem; the price is a complex platform that needs real operational skill.':
    'Container trên Kubernetes: tính di động, xếp gọn tài nguyên và hệ sinh thái phong phú; cái giá là một nền tảng phức tạp đòi hỏi kỹ năng vận hành thực sự.',
  'Serverless functions: scale to zero and no servers to manage, suited to spiky or event-driven work; watch cold starts, execution limits and per-invocation cost at sustained high volume.':
    'Hàm serverless: co về không và không phải quản lý máy chủ, hợp với tải đột biến hoặc hướng sự kiện; để ý cold start, giới hạn thời gian chạy và chi phí mỗi lần gọi khi lưu lượng cao kéo dài.',
  'Managed container services (such as ECS or Cloud Run) are often the sweet spot when a team wants containers without running Kubernetes.':
    'Dịch vụ container được quản lý (như ECS hoặc Cloud Run) thường là điểm cân bằng khi đội muốn dùng container mà không tự chạy Kubernetes.',
  'Decide with team skills, workload shape, latency needs and cost at expected load, not with fashion.':
    'Quyết định dựa trên kỹ năng của đội, hình dạng khối lượng công việc, nhu cầu độ trễ và chi phí ở mức tải dự kiến, không theo mốt.',
  "Running a small team's three internal services on a self-managed Kubernetes cluster because everyone else does.":
    'Chạy ba dịch vụ nội bộ của một đội nhỏ trên cụm Kubernetes tự quản lý chỉ vì ai cũng làm vậy.',
  'Is avoiding vendor lock-in worth designing for?':
    'Việc tránh bị khóa nhà cung cấp (vendor lock-in) có đáng để thiết kế hay không?',
  'Lock-in is a cost-benefit decision, not a sin: managed services save engineering time, and a portability layer costs time and loses features.':
    'Lock-in là quyết định cân nhắc lợi hại, không phải tội lỗi: dịch vụ được quản lý tiết kiệm công sức kỹ thuật, còn lớp trừu tượng để di chuyển thì tốn thời gian và mất tính năng.',
  'Estimate the exit cost and its likelihood (price rise, regulation, outage, acquisition) and spend on portability only where that risk is high.':
    'Ước lượng chi phí rời đi và khả năng xảy ra (tăng giá, quy định, sự cố, bị mua lại) và chỉ chi cho tính di động ở nơi rủi ro đó cao.',
  'Cheap hedges: standard protocols and open formats (SQL, S3-compatible APIs, Kafka protocol), containers, infrastructure as code, and keeping domain logic free of provider SDKs.':
    'Các biện pháp rẻ: giao thức chuẩn và định dạng mở (SQL, API tương thích S3, giao thức Kafka), container, infrastructure as code, và giữ logic nghiệp vụ không dính SDK của nhà cung cấp.',
  'Be sceptical of multi-cloud as a default: it multiplies skills, tooling and cost, and often reduces you to the lowest common denominator.':
    'Hãy hoài nghi về multi-cloud như mặc định: nó nhân đôi kỹ năng, công cụ và chi phí, và thường kéo bạn về mẫu số chung thấp nhất.',
  'Document the lock-in you accept on purpose in an ADR, with the trigger that would make you revisit it.':
    'Ghi lại sự lock-in bạn chủ đích chấp nhận trong ADR, kèm điều kiện kích hoạt khiến bạn xem xét lại.',
  'Declaring "we will be cloud-agnostic" and then using only the lowest common features of every service.':
    'Tuyên bố "chúng ta sẽ không phụ thuộc cloud" rồi chỉ dùng các tính năng chung thấp nhất của mọi dịch vụ.',
  'The monthly cloud bill doubled. How do you bring it down without hurting reliability?':
    'Hóa đơn cloud hằng tháng tăng gấp đôi. Làm sao bạn giảm xuống mà không ảnh hưởng độ tin cậy?',
  'Make cost visible first: tag resources by team and service, break the bill down by service and find the top few cost drivers.':
    'Làm cho chi phí nhìn thấy được trước: gắn thẻ tài nguyên theo đội và dịch vụ, tách hóa đơn theo dịch vụ và tìm vài khoản chi chính.',
  'Remove waste: idle and orphaned resources, oversized instances, unattached disks, forgotten environments, old snapshots.':
    'Loại bỏ lãng phí: tài nguyên nhàn rỗi và mồ côi, instance quá lớn, ổ đĩa không gắn, môi trường bị quên, snapshot cũ.',
  'Right-size and schedule: shut non-production down out of hours, autoscale to demand, and use committed-use or reserved capacity for the steady baseline.':
    'Chỉnh cỡ và lên lịch: tắt môi trường không phải production ngoài giờ, autoscale theo nhu cầu, và dùng mức cam kết hoặc dự trữ cho phần tải nền ổn định.',
  'Look at data transfer, storage tiers and log volume, which often hide big costs; consider spot capacity for fault-tolerant jobs.':
    'Xem xét chi phí truyền dữ liệu, các tầng lưu trữ và khối lượng log, những thứ thường giấu khoản chi lớn; cân nhắc spot cho các job chịu lỗi.',
  'Put guardrails in place (budgets, anomaly alerts, cost review per team) and measure unit cost, such as cost per order, not just the total.':
    'Đặt rào chắn (ngân sách, cảnh báo bất thường, rà soát chi phí theo đội) và đo chi phí đơn vị, như chi phí mỗi đơn hàng, không chỉ tổng số.',
  'Cutting capacity or replicas across the board in a panic, then having an outage during the next peak.':
    'Hoảng hốt cắt giảm năng lực hay số bản sao trên diện rộng, rồi gặp sự cố ở đợt cao điểm kế tiếp.',
  'Finance asks you to cut cost by 30 percent in a quarter. What do you ask them first?':
    'Bộ phận tài chính yêu cầu giảm 30 phần trăm chi phí trong một quý. Bạn hỏi họ điều gì đầu tiên?',
  'Your team can build a capability or buy a product. How do you decide?':
    'Đội của bạn có thể tự xây một năng lực hoặc mua một sản phẩm. Bạn quyết định thế nào?',
  'Ask whether it differentiates the business: build what is a competitive advantage, buy what is a commodity (identity, payments, email, monitoring).':
    'Hỏi xem nó có tạo khác biệt cho doanh nghiệp không: tự xây thứ là lợi thế cạnh tranh, mua thứ là hàng hóa phổ thông (định danh, thanh toán, email, giám sát).',
  'Compare total cost of ownership over three to five years: licence or usage fees against build, run, on-call, upgrades and opportunity cost.':
    'So sánh tổng chi phí sở hữu trong ba đến năm năm: phí bản quyền hoặc sử dụng so với chi phí xây, vận hành, trực, nâng cấp và chi phí cơ hội.',
  'Test fit with a time-boxed proof of concept against your real requirements, including integration, security and data residency.':
    'Kiểm tra mức phù hợp bằng một proof of concept có giới hạn thời gian với yêu cầu thực của bạn, gồm tích hợp, bảo mật và nơi lưu dữ liệu.',
  'Assess vendor risk: roadmap, financial health, support, data export and exit options.':
    'Đánh giá rủi ro nhà cung cấp: lộ trình, sức khỏe tài chính, hỗ trợ, khả năng xuất dữ liệu và phương án rút lui.',
  'Decide with explicit criteria and weights, write it up as an ADR, and set a date to review it.':
    'Quyết định theo tiêu chí và trọng số tường minh, ghi lại thành ADR và đặt ngày xem xét lại.',
  'Choosing to build because engineers prefer it, or to buy because of a slick demo, with no cost comparison.':
    'Chọn tự xây vì kỹ sư thích, hoặc chọn mua vì một buổi demo bóng bẩy, mà không so sánh chi phí.',
  'How would you design authentication and authorisation for a set of APIs and a single-page app?':
    'Bạn sẽ thiết kế xác thực và phân quyền cho một tập API và một ứng dụng một trang (SPA) như thế nào?',
  'Use a standard: OpenID Connect for login with an identity provider and OAuth 2.0 with the authorization code flow plus PKCE for SPAs; do not invent your own scheme.':
    'Dùng chuẩn: OpenID Connect để đăng nhập qua nhà cung cấp định danh và OAuth 2.0 với authorization code flow cộng PKCE cho SPA; đừng tự phát minh cơ chế riêng.',
  'Keep access tokens short-lived; rotate refresh tokens; store tokens carefully (prefer httpOnly secure cookies or a backend-for-frontend over localStorage).':
    'Giữ access token có thời hạn ngắn; xoay vòng refresh token; lưu token cẩn thận (ưu tiên cookie httpOnly secure hoặc backend-for-frontend hơn localStorage).',
  'Validate JWTs properly: signature, issuer, audience, expiry and algorithm allow-list; remember a JWT cannot be revoked before expiry without extra state.':
    'Xác thực JWT đúng cách: chữ ký, issuer, audience, hạn dùng và danh sách thuật toán cho phép; nhớ rằng JWT không thể thu hồi trước hạn nếu không có thêm trạng thái.',
  'Separate authentication (who) from authorisation (what): enforce permissions on the server for every request, using roles or finer-grained policies; never trust the client.':
    'Tách xác thực (là ai) khỏi phân quyền (được làm gì): thực thi quyền ở máy chủ cho mọi request, bằng vai trò hoặc chính sách chi tiết hơn; không bao giờ tin client.',
  'Add defence in depth: rate limiting, MFA for sensitive accounts, audit logging, and least-privilege scopes per client.':
    'Thêm phòng thủ nhiều lớp: giới hạn tốc độ, MFA cho tài khoản nhạy cảm, audit log và scope đặc quyền tối thiểu cho từng client.',
  'Rolling a custom login with home-made tokens in localStorage, or hiding the "admin" button in the UI as the only access control.':
    'Tự viết đăng nhập riêng với token tự chế trong localStorage, hoặc ẩn nút "admin" trên giao diện làm cơ chế kiểm soát truy cập duy nhất.',
  'How do you run a threat model for a new feature?':
    'Bạn thực hiện mô hình hóa mối đe dọa (threat modelling) cho một tính năng mới như thế nào?',
  'Draw a simple data flow diagram: actors, processes, data stores, and the trust boundaries where data crosses.':
    'Vẽ một sơ đồ luồng dữ liệu đơn giản: các tác nhân, tiến trình, kho dữ liệu và các ranh giới tin cậy nơi dữ liệu đi qua.',
  'Walk each element with a checklist such as STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.':
    'Duyệt từng thành phần với danh sách kiểm tra như STRIDE: giả mạo, can thiệp, chối bỏ, lộ thông tin, từ chối dịch vụ, nâng quyền.',
  'Rank threats by likelihood and impact so effort goes to the few that matter, rather than listing everything.':
    'Xếp hạng các mối đe dọa theo khả năng xảy ra và tác động để công sức dồn vào vài thứ quan trọng, thay vì liệt kê tất cả.',
  'Decide a mitigation, an owner and a test for each: design change, control, monitoring, or consciously accepted risk.':
    'Quyết định biện pháp giảm thiểu, người chịu trách nhiệm và cách kiểm thử cho từng mối đe dọa: đổi thiết kế, kiểm soát, giám sát hoặc chấp nhận rủi ro một cách có ý thức.',
  'Do it early with developers in the room and a short session, and revisit when the design changes.':
    'Làm sớm với các lập trình viên có mặt trong một buổi ngắn, và xem lại khi thiết kế thay đổi.',
  'Treating security as a penetration test at the end of the project, when changing the design is already too expensive.':
    'Coi bảo mật là một đợt kiểm thử xâm nhập vào cuối dự án, khi việc đổi thiết kế đã quá tốn kém.',
  'How should an application manage secrets such as database passwords and API keys?':
    'Ứng dụng nên quản lý bí mật như mật khẩu cơ sở dữ liệu và API key như thế nào?',
  'Never commit secrets to source control or bake them into images; scan repositories and history for leaks.':
    'Không bao giờ commit bí mật vào source control hay nhúng vào image; quét repository và lịch sử để phát hiện rò rỉ.',
  'Keep them in a secret manager (such as Vault or a cloud secrets service) and inject them at runtime, with access limited by identity.':
    'Giữ chúng trong trình quản lý bí mật (như Vault hoặc dịch vụ bí mật của cloud) và đưa vào lúc chạy, với quyền truy cập giới hạn theo định danh.',
  'Prefer short-lived, automatically rotated or dynamic credentials, and workload identity over long-lived static keys.':
    'Ưu tiên thông tin xác thực ngắn hạn, tự động xoay vòng hoặc động, và định danh workload hơn khóa tĩnh sống lâu.',
  'Use a different secret per environment and per service, with least privilege, so a leak has a small blast radius.':
    'Dùng bí mật khác nhau cho từng môi trường và từng dịch vụ, với đặc quyền tối thiểu, để một vụ rò rỉ có phạm vi ảnh hưởng nhỏ.',
  'Have a tested leak playbook: revoke, rotate, find where it was used, and review audit logs.':
    'Có sẵn kịch bản xử lý rò rỉ đã được thử: thu hồi, xoay vòng, tìm nơi đã dùng và xem lại audit log.',
  'Putting the password in application.properties, committing it, and removing it in a later commit as if the history were gone.':
    'Đặt mật khẩu trong application.properties, commit nó, rồi xóa ở commit sau như thể lịch sử đã biến mất.',
  'A developer pushed a cloud key to a public repository ten minutes ago. What do you do?':
    'Một lập trình viên vừa đẩy khóa cloud lên repository công khai mười phút trước. Bạn làm gì?',
  'How do you protect personal and sensitive data in a system?':
    'Bạn bảo vệ dữ liệu cá nhân và dữ liệu nhạy cảm trong một hệ thống như thế nào?',
  'Minimise first: collect only what you need, keep it only as long as needed, and know where every copy lives (data inventory).':
    'Tối thiểu hóa trước: chỉ thu thập thứ cần, chỉ giữ trong thời gian cần thiết và biết mọi bản sao nằm ở đâu (kiểm kê dữ liệu).',
  'Encrypt in transit (TLS everywhere, including internal traffic) and at rest, with keys in a managed service (KMS) and rotation.':
    'Mã hóa khi truyền (TLS ở mọi nơi, kể cả lưu lượng nội bộ) và khi lưu, với khóa nằm trong dịch vụ quản lý (KMS) và có xoay vòng.',
  'Apply field-level protection for the most sensitive items: tokenisation, hashing with a slow algorithm for passwords, masking in logs and test data.':
    'Áp dụng bảo vệ mức trường cho phần nhạy cảm nhất: token hóa, băm bằng thuật toán chậm cho mật khẩu, che trong log và dữ liệu kiểm thử.',
  'Enforce access by least privilege, with audit logging of who read what; keep production data out of development environments.':
    'Thực thi truy cập theo đặc quyền tối thiểu, có audit log ai đọc gì; không đưa dữ liệu production vào môi trường phát triển.',
  "Meet legal duties: consent, deletion and export requests, breach notification, and data residency under local rules such as Vietnam's Decree 13/2023 or GDPR where applicable.":
    'Đáp ứng nghĩa vụ pháp lý: sự đồng ý, yêu cầu xóa và xuất dữ liệu, thông báo vi phạm và nơi lưu dữ liệu theo quy định địa phương như Nghị định 13/2023 của Việt Nam hoặc GDPR khi áp dụng.',
  'Believing that encrypting the disk is enough, while developers copy production dumps to their laptops.':
    'Tin rằng mã hóa ổ đĩa là đủ, trong khi lập trình viên chép bản dump production về laptop.',
  'How do you manage the security risk of third-party libraries and your software supply chain?':
    'Bạn quản lý rủi ro bảo mật của thư viện bên thứ ba và chuỗi cung ứng phần mềm như thế nào?',
  'Keep an inventory of dependencies (an SBOM) and scan them continuously for known vulnerabilities (for example with OWASP Dependency-Check or Dependabot).':
    'Giữ danh mục các phụ thuộc (SBOM) và quét liên tục tìm lỗ hổng đã biết (ví dụ bằng OWASP Dependency-Check hoặc Dependabot).',
  'Pin versions and use lock files and a private artifact repository, so a build is reproducible and a compromised upstream release does not flow in automatically.':
    'Ghim phiên bản và dùng lock file cùng kho artifact riêng, để bản build tái lập được và một bản phát hành gốc bị xâm phạm không tự động tràn vào.',
  'Triage by exploitability and exposure rather than score alone; set a time target to fix critical issues and update regularly in small steps.':
    'Phân loại theo khả năng khai thác và mức độ phơi bày chứ không chỉ theo điểm số; đặt thời hạn sửa lỗi nghiêm trọng và cập nhật đều đặn theo bước nhỏ.',
  'Harden the pipeline: least-privilege CI credentials, signed artifacts and base images from trusted sources, and review of new dependencies.':
    'Gia cố pipeline: thông tin xác thực CI đặc quyền tối thiểu, artifact được ký và base image từ nguồn tin cậy, cùng việc rà soát phụ thuộc mới.',
  'Keep the dependency tree small: every library is code you now operate.':
    'Giữ cây phụ thuộc nhỏ gọn: mỗi thư viện là mã bạn giờ phải chịu trách nhiệm vận hành.',
  'Never updating dependencies because "it works", until a critical vulnerability forces a risky multi-year upgrade in one weekend.':
    'Không bao giờ cập nhật phụ thuộc vì "nó đang chạy", cho đến khi một lỗ hổng nghiêm trọng buộc phải nâng cấp nhiều năm trong một cuối tuần đầy rủi ro.',
  'The requirements are vague or contradictory. How do you proceed with a design?':
    'Yêu cầu mơ hồ hoặc mâu thuẫn. Bạn tiến hành thiết kế như thế nào?',
  'Ask what problem and which user the work serves, and what decision or outcome would change if the requirement were different.':
    'Hỏi công việc phục vụ vấn đề nào và người dùng nào, và quyết định hay kết quả nào sẽ đổi nếu yêu cầu khác đi.',
  'Make assumptions explicit in writing, mark them as assumptions with an owner to confirm, and share them early.':
    'Nêu giả định một cách tường minh bằng văn bản, đánh dấu chúng là giả định với người xác nhận, và chia sẻ sớm.',
  'Quantify what drives the design (peak load, data size, latency, compliance) and agree on ranges when exact numbers are unknown.':
    'Định lượng những thứ chi phối thiết kế (tải đỉnh, dung lượng dữ liệu, độ trễ, tuân thủ) và thống nhất khoảng giá trị khi chưa biết số chính xác.',
  'Design for the likely change: keep the expensive-to-reverse decisions few, delay them, and build the cheapest slice that teaches you the most.':
    'Thiết kế cho sự thay đổi có khả năng xảy ra: giữ ít các quyết định tốn kém để đảo ngược, trì hoãn chúng và xây lát cắt rẻ nhất mà dạy bạn nhiều nhất.',
  'When stakeholders conflict, bring them together with the trade-offs on one page and let the accountable owner decide.':
    'Khi các bên liên quan mâu thuẫn, đưa họ lại với nhau cùng các đánh đổi trên một trang và để người chịu trách nhiệm quyết định.',
  'Either waiting weeks for perfect requirements, or silently guessing and building something nobody asked for.':
    'Hoặc chờ nhiều tuần cho yêu cầu hoàn hảo, hoặc lặng lẽ đoán rồi xây thứ không ai yêu cầu.',
  'How do you document an architecture so other teams can understand and review it?':
    'Bạn viết tài liệu kiến trúc thế nào để các đội khác hiểu và rà soát được?',
  'Write a short design document: context and goals, non-goals, the proposed design, alternatives considered, risks and open questions.':
    'Viết một design doc ngắn: bối cảnh và mục tiêu, phi mục tiêu, thiết kế đề xuất, các phương án đã xét, rủi ro và câu hỏi còn mở.',
  'Use diagrams at several zoom levels (the C4 model: context, containers, components) and keep each diagram to one idea.':
    'Dùng sơ đồ ở nhiều mức phóng to (mô hình C4: context, container, component) và mỗi sơ đồ chỉ nói một ý.',
  'Capture significant decisions as short ADRs: the context, the decision, and the consequences, kept in the repository.':
    'Ghi lại các quyết định quan trọng thành ADR ngắn: bối cảnh, quyết định và hệ quả, lưu trong repository.',
  'Keep it alive: docs next to the code, diagrams as code, an owner, and a review date, so it does not rot.':
    'Giữ cho nó sống: tài liệu cạnh mã nguồn, sơ đồ dưới dạng mã, có người chịu trách nhiệm và ngày xem lại, để nó không mục nát.',
  'Write for the reader: lead with the decision and its why, then details; ask for review early while change is still cheap.':
    'Viết cho người đọc: mở đầu bằng quyết định và lý do, rồi đến chi tiết; xin rà soát sớm khi thay đổi còn rẻ.',
  'Producing a 60-page document or one beautiful diagram with no explanation of alternatives or why the choice was made.':
    'Tạo một tài liệu 60 trang hoặc một sơ đồ đẹp mà không giải thích các phương án thay thế hay lý do chọn.',
  'Senior engineers challenge your design in a review meeting. How do you defend it?':
    'Các kỹ sư cấp cao phản biện thiết kế của bạn trong buổi review. Bạn bảo vệ nó thế nào?',
  'Prepare: know the requirements, the alternatives you rejected and why, and the weakest points of your own design.':
    'Chuẩn bị: nắm yêu cầu, các phương án đã loại và lý do, cùng những điểm yếu nhất của chính thiết kế của bạn.',
  'Listen to the full objection and restate it to check understanding; separate facts from preferences.':
    'Nghe hết phản biện và nhắc lại để kiểm tra mình hiểu đúng; tách sự kiện khỏi sở thích.',
  'Argue with evidence and trade-offs: numbers, a prototype, a past incident, not seniority or volume.':
    'Lập luận bằng bằng chứng và đánh đổi: con số, một prototype, một sự cố trước đây, không phải thâm niên hay giọng to.',
  'Change your mind visibly when the point is good, and update the document; this builds more credibility than winning.':
    'Đổi ý một cách công khai khi lập luận tốt, và cập nhật tài liệu; điều này tạo uy tín hơn là thắng.',
  'If you disagree, define what evidence would settle it, agree who decides, and record the outcome and open risks.':
    'Nếu bất đồng, xác định bằng chứng nào sẽ giải quyết được, thống nhất ai quyết định, và ghi lại kết quả cùng rủi ro còn mở.',
  'Getting defensive and repeating the same argument, or giving in immediately to the most senior voice without understanding the concern.':
    'Phòng thủ và lặp lại cùng một lập luận, hoặc nhượng bộ ngay trước người cấp cao nhất mà không hiểu mối lo của họ.',
  'Someone raises a risk you had not considered. What do you say in the room?':
    'Có người nêu một rủi ro bạn chưa nghĩ tới. Bạn nói gì ngay trong buổi họp?',
  'A developer on the team disagrees with your architectural decision and is quietly working around it. What do you do?':
    'Một lập trình viên trong đội không đồng ý với quyết định kiến trúc của bạn và âm thầm làm theo cách khác. Bạn làm gì?',
  'Talk to them privately and with curiosity first: ask what they see that you might have missed.':
    'Trước hết nói chuyện riêng với họ và với sự tò mò: hỏi họ thấy điều gì mà có thể bạn đã bỏ sót.',
  'Separate the decision from the person: explain the constraints, context and trade-offs behind it, which may not have been visible to them.':
    'Tách quyết định khỏi con người: giải thích ràng buộc, bối cảnh và đánh đổi đằng sau nó, những thứ có thể họ chưa thấy.',
  'If they have a better idea, test it with a small experiment or a spike and be willing to change the decision.':
    'Nếu họ có ý tưởng tốt hơn, kiểm chứng bằng một thử nghiệm nhỏ hoặc spike và sẵn sàng đổi quyết định.',
  'If the decision stands, make sure they are heard and then ask for disagree-and-commit: the team does not diverge in the codebase.':
    'Nếu quyết định giữ nguyên, bảo đảm họ được lắng nghe rồi đề nghị bất đồng nhưng cam kết: đội không tách rẽ trong codebase.',
  'Fix the cause too: involve the team earlier through design reviews and ADRs so decisions are not a surprise.':
    'Sửa cả nguyên nhân: đưa đội vào sớm hơn qua design review và ADR để quyết định không còn là bất ngờ.',
  'Pulling rank ("I am the architect, do it my way") or ignoring the workaround until it spreads through the codebase.':
    'Dùng chức vụ ép ("tôi là kiến trúc sư, làm theo cách của tôi") hoặc phớt lờ giải pháp lách luật cho tới khi nó lan khắp codebase.',
  'How do you explain a technical trade-off to a non-technical executive?':
    'Làm sao bạn giải thích một đánh đổi kỹ thuật cho một lãnh đạo không có chuyên môn kỹ thuật?',
  'Start from the business outcome they care about (revenue, risk, cost, time to market), not the technology.':
    'Bắt đầu từ kết quả kinh doanh họ quan tâm (doanh thu, rủi ro, chi phí, thời gian ra thị trường), không phải công nghệ.',
  'Offer two or three options with a clear recommendation, each with cost, time, risk and what you give up.':
    'Đưa hai hoặc ba phương án kèm khuyến nghị rõ ràng, mỗi phương án nêu chi phí, thời gian, rủi ro và điều phải đánh đổi.',
  'Use an analogy or a concrete number instead of jargon: "one hour of downtime costs roughly this much" beats "five nines".':
    'Dùng phép so sánh hoặc con số cụ thể thay vì thuật ngữ: "một giờ ngừng hoạt động tốn khoảng chừng này" hiệu quả hơn "năm số chín".',
  'Be honest about uncertainty and give ranges; say what you would watch to know early if the choice is going wrong.':
    'Trung thực về sự bất định và đưa ra khoảng giá trị; nói điều bạn sẽ theo dõi để biết sớm nếu lựa chọn đang đi sai.',
  'End with the decision you need and the date it is needed by.':
    'Kết thúc bằng quyết định bạn cần và ngày cần có quyết định.',
  'Walking through the architecture diagram and technology names, so the listener never learns what decision is expected of them.':
    'Dẫn người nghe đi qua sơ đồ kiến trúc và tên công nghệ, để họ không bao giờ biết mình được kỳ vọng ra quyết định gì.',
  'How do you make sure teams actually follow the architecture without becoming a bottleneck or an ivory-tower architect?':
    'Làm sao bạn bảo đảm các đội thực sự theo kiến trúc mà không trở thành điểm nghẽn hay kiến trúc sư tháp ngà?',
  'Stay close to the code: pair on hard problems, review key pull requests and keep building something, so advice is grounded.':
    'Ở gần mã nguồn: làm cặp ở các bài toán khó, review các pull request quan trọng và vẫn tự xây một thứ gì đó, để lời khuyên có cơ sở thực tế.',
  'Set a small number of clear principles and guardrails (an architecture decision record, a paved road) instead of reviewing everything.':
    'Đặt một số ít nguyên tắc và rào chắn rõ ràng (ADR, con đường trải sẵn) thay vì duyệt mọi thứ.',
  'Automate enforcement where possible: fitness functions, architecture tests, linters and templates.':
    'Tự động hóa việc thực thi khi có thể: fitness function, test kiến trúc, linter và template.',
  'Decide with teams, not for them: lightweight design reviews, an open decision log, and ownership of decisions close to the people affected.':
    'Quyết định cùng các đội, không quyết định thay họ: design review nhẹ, nhật ký quyết định công khai, và quyền quyết định gần với những người bị ảnh hưởng.',
  'Measure outcomes (lead time, incidents, onboarding time) rather than compliance with diagrams, and retire rules that no longer help.':
    'Đo kết quả (lead time, sự cố, thời gian làm quen) thay vì mức tuân thủ sơ đồ, và bỏ những quy tắc không còn hữu ích.',
  'Requiring every change to be approved by one architect, then complaining that teams route around the process.':
    'Yêu cầu mọi thay đổi phải được một kiến trúc sư duyệt, rồi phàn nàn rằng các đội tìm đường tránh quy trình.',
  'How would you design a hiring process for a backend engineer?':
    'Bạn sẽ thiết kế quy trình tuyển dụng cho một kỹ sư backend như thế nào?',
  'Start from the role: define what success looks like in the first year and the three or four skills that really matter, so every stage tests something specific.':
    'Bắt đầu từ vai trò: xác định thành công trong năm đầu trông ra sao và ba bốn kỹ năng thật sự quan trọng, để mỗi vòng kiểm tra một thứ cụ thể.',
  'Use a short, structured loop: a screen, a practical technical exercise close to real work, a design or code-review conversation, and a values and collaboration interview.':
    'Dùng một chuỗi vòng ngắn, có cấu trúc: sàng lọc, bài kỹ thuật thực tế gần với công việc thật, buổi trao đổi về thiết kế hoặc review mã, và phỏng vấn về giá trị và cộng tác.',
  'Give every interviewer a rubric and independent written feedback before the debrief, to reduce bias and groupthink.':
    'Cho mỗi người phỏng vấn một thang đánh giá và phản hồi bằng văn bản độc lập trước buổi tổng kết, để giảm thiên kiến và tư duy bầy đàn.',
  'Respect the candidate: clear timeline, a reasonable time commitment, fast feedback, and a good experience even for rejections.':
    'Tôn trọng ứng viên: lộ trình rõ ràng, thời gian dành ra hợp lý, phản hồi nhanh và trải nghiệm tốt kể cả khi bị từ chối.',
  'Track the process with data (time to hire, pass rates, offer acceptance, 6-month performance of hires) and improve it.':
    'Theo dõi quy trình bằng dữ liệu (thời gian tuyển, tỷ lệ qua vòng, tỷ lệ nhận offer, hiệu quả sau 6 tháng của người được tuyển) và cải tiến nó.',
  'Asking each interviewer to improvise their favourite puzzle questions and then deciding on gut feeling.':
    'Để mỗi người phỏng vấn tự nghĩ ra câu đố yêu thích của mình rồi quyết định theo cảm tính.',
  'How do you keep the loop fair if you have only one interviewer who knows a certain technology?':
    'Làm sao giữ quy trình công bằng nếu chỉ có một người phỏng vấn biết một công nghệ nhất định?',
  'How do you reduce bias and still judge candidates fairly?':
    'Làm sao bạn giảm thiên kiến mà vẫn đánh giá ứng viên công bằng?',
  'Define criteria before seeing candidates and score each against them, rather than comparing candidates to each other or to yourself.':
    'Định nghĩa tiêu chí trước khi gặp ứng viên và chấm từng người theo tiêu chí đó, thay vì so các ứng viên với nhau hoặc với chính mình.',
  'Ask every candidate the same core questions in the same order, and use work-sample tasks that predict the job.':
    'Hỏi mọi ứng viên cùng các câu hỏi cốt lõi theo cùng thứ tự, và dùng bài làm mẫu có khả năng dự đoán công việc.',
  'Collect written scores independently before discussion so the loudest or most senior opinion does not anchor the others.':
    'Thu điểm bằng văn bản một cách độc lập trước thảo luận để ý kiến to tiếng hoặc cấp cao nhất không làm neo cho những người khác.',
  'Watch for "culture fit" used as a vague reason; replace it with specific behaviours such as how they handle disagreement or feedback.':
    'Cảnh giác khi "hợp văn hóa" được dùng như lý do mơ hồ; thay bằng các hành vi cụ thể như cách họ xử lý bất đồng hoặc phản hồi.',
  'Use diverse interview panels, and review outcomes by stage to spot where particular groups drop out.':
    'Dùng hội đồng phỏng vấn đa dạng, và rà soát kết quả theo từng vòng để phát hiện nhóm nào bị loại ở đâu.',
  'Saying "I just know a good engineer when I see one" and hiring people similar to yourself.':
    'Nói "tôi nhìn là biết kỹ sư giỏi" rồi tuyển những người giống mình.',
  'A candidate is technically excellent but showed worrying attitudes in the interview. What do you do?':
    'Một ứng viên xuất sắc về kỹ thuật nhưng thể hiện thái độ đáng lo trong buổi phỏng vấn. Bạn làm gì?',
  'Get specific: write down the exact behaviours you saw (interrupting, dismissing a teammate, blaming past colleagues) rather than a vague feeling.':
    'Cụ thể hóa: ghi lại chính xác các hành vi đã thấy (ngắt lời, coi thường đồng nghiệp, đổ lỗi cho người cũ) thay vì cảm giác mơ hồ.',
  'Check whether it is a pattern or a one-off: ask other interviewers and run a targeted behavioural question or a reference call.':
    'Kiểm tra xem đó là quy luật hay chỉ một lần: hỏi những người phỏng vấn khác, đặt một câu hỏi hành vi nhắm trúng đích hoặc gọi người tham chiếu.',
  'Weigh the cost honestly: one person who damages collaboration can lower the output of the whole team more than their skill adds.':
    'Cân nhắc cái giá một cách trung thực: một người làm hỏng sự cộng tác có thể kéo năng suất cả đội xuống nhiều hơn phần kỹ năng họ thêm vào.',
  'If the evidence is solid, decline and give professional, respectful feedback; if it is ambiguous, add a conversation rather than guessing.':
    'Nếu bằng chứng chắc chắn thì từ chối và phản hồi chuyên nghiệp, tôn trọng; nếu còn mơ hồ thì thêm một buổi trao đổi thay vì đoán.',
  'Never hire hoping to fix attitude later; a manager can coach habits but rarely values.':
    'Đừng bao giờ tuyển với hy vọng sửa thái độ sau; quản lý có thể huấn luyện thói quen nhưng hiếm khi đổi được giá trị.',
  'Hiring them anyway because the team is understaffed and "we will manage the attitude".':
    'Vẫn tuyển vì đội đang thiếu người và "chúng ta sẽ xử lý thái độ sau".',
  'Your top candidate has two other offers. How do you win them without overpaying or promising what you cannot deliver?':
    'Ứng viên hàng đầu của bạn có hai offer khác. Làm sao thuyết phục họ mà không trả quá mức hay hứa điều không thực hiện được?',
  'Find out what matters to them (growth, scope, team, flexibility, stability, pay) by asking, instead of assuming it is money.':
    'Tìm hiểu điều gì quan trọng với họ (phát triển, phạm vi công việc, đội, linh hoạt, ổn định, lương) bằng cách hỏi, thay vì giả định là tiền.',
  'Sell honestly: real projects, who they would learn from, the path to the next level, and the problems the team faces.':
    'Giới thiệu trung thực: dự án thật, họ sẽ học từ ai, con đường lên cấp tiếp theo và những vấn đề đội đang gặp.',
  'Stay within the compensation bands for the level to protect fairness with current team members; use levers inside the band (scope, title, review timing).':
    'Giữ trong khung lương của cấp bậc để bảo vệ sự công bằng với các thành viên hiện tại; dùng các đòn bẩy trong khung (phạm vi, chức danh, thời điểm xét lương).',
  'Move fast and keep them warm: involve the future manager and peers, and give a clear deadline with a reason.':
    'Hành động nhanh và giữ liên lạc: để quản lý tương lai và đồng nghiệp tham gia, đưa hạn chót rõ ràng kèm lý do.',
  'Never promise promotions, projects or remote terms you do not control; broken promises cost far more than a lost hire.':
    'Không bao giờ hứa thăng chức, dự án hay điều kiện làm việc từ xa mà bạn không kiểm soát; lời hứa bị phá còn tốn hơn nhiều so với mất một ứng viên.',
  'Matching any counter-offer with a salary above everyone on the team, which creates a retention problem next quarter.':
    'Đáp ứng mọi offer đối thủ bằng mức lương cao hơn cả đội, tạo ra vấn đề giữ người ở quý sau.',
  'You can hire one senior engineer or two juniors for the same budget. How do you decide?':
    'Với cùng ngân sách, bạn có thể tuyển một kỹ sư senior hoặc hai junior. Bạn quyết định thế nào?',
  "Diagnose the team's real constraint: is it capability and judgement (senior), or sheer throughput of well-understood work (juniors)?":
    'Chẩn đoán ràng buộc thật sự của đội: là năng lực và phán đoán (senior), hay chỉ là khối lượng công việc đã rõ ràng (junior)?',
  'Count the mentoring load: juniors need senior time, so a team with no seniors to spare gets slower, not faster.':
    'Tính gánh nặng kèm cặp: junior cần thời gian của senior, nên đội không có senior dư thừa sẽ chậm đi chứ không nhanh lên.',
  'Consider the mix and pipeline: a healthy team has a spread of levels and a growth path; all-senior is expensive, all-junior is risky.':
    'Cân nhắc cơ cấu và nguồn kế cận: đội khỏe có nhiều cấp bậc và lộ trình phát triển; toàn senior thì đắt, toàn junior thì rủi ro.',
  'Look at the time horizon: juniors pay back after months of investment; a project with a hard deadline favours experience.':
    'Nhìn vào khung thời gian: junior hoàn vốn sau nhiều tháng đầu tư; dự án có hạn chót cứng thì nghiêng về kinh nghiệm.',
  'Decide with the evidence on hand (backlog shape, incidents, review load) and revisit after six months.':
    'Quyết định bằng bằng chứng có sẵn (hình dạng backlog, sự cố, tải review) và xem lại sau sáu tháng.',
  'Assuming two people always produce twice the output of one, ignoring onboarding and review cost.':
    'Cho rằng hai người luôn cho gấp đôi sản lượng của một người, bỏ qua chi phí làm quen và review.',
  'An engineer on your team is consistently missing expectations. What do you do?':
    'Một kỹ sư trong đội liên tục không đạt kỳ vọng. Bạn làm gì?',
  'Check your side first: were expectations clear, written and agreed, and did they have the context, tools and support?':
    'Kiểm tra phần của bạn trước: kỳ vọng có rõ ràng, được viết ra và thống nhất không, họ có đủ bối cảnh, công cụ và hỗ trợ không?',
  'Have a direct, private conversation with specific examples and impact, then listen: skill, will, or something outside work?':
    'Trao đổi trực tiếp, riêng tư với ví dụ và tác động cụ thể, rồi lắng nghe: do kỹ năng, do động lực, hay do điều ngoài công việc?',
  'Agree on concrete, measurable changes and a short timeline with check-ins; offer help such as pairing, training or a smaller scope.':
    'Thống nhất các thay đổi cụ thể, đo được và mốc thời gian ngắn kèm các lần kiểm tra; đề nghị hỗ trợ như làm cặp, đào tạo hoặc thu hẹp phạm vi.',
  'Document conversations and progress factually; no surprises means they always know where they stand.':
    'Ghi lại các cuộc trao đổi và tiến triển một cách khách quan; không bất ngờ nghĩa là họ luôn biết mình đang ở đâu.',
  'If there is no improvement, escalate with HR through a formal plan with clear outcomes, treating them with dignity throughout.':
    'Nếu không cải thiện, chuyển sang kế hoạch chính thức cùng bộ phận nhân sự với kết quả rõ ràng, luôn đối xử tử tế với họ.',
  'Waiting for the annual review to bring it up, or complaining about them to the team instead of to them.':
    'Chờ đến kỳ đánh giá cuối năm mới nêu ra, hoặc phàn nàn về họ với cả đội thay vì nói với chính họ.',
  'They say you never told them they were underperforming. How could that have been avoided?':
    'Họ nói bạn chưa bao giờ cho họ biết họ làm chưa tốt. Làm sao tránh được tình huống đó?',
  'How do you give feedback that people actually act on?':
    'Làm sao bạn đưa phản hồi để người ta thực sự hành động theo?',
  'Be timely and specific: talk soon after the event and describe observable behaviour, not character.':
    'Kịp thời và cụ thể: nói ngay sau sự việc và mô tả hành vi quan sát được, không nói về tính cách.',
  'Use a simple structure such as situation, behaviour, impact: "In yesterday\'s review you interrupted Linh twice; she stopped sharing ideas."':
    'Dùng cấu trúc đơn giản như tình huống, hành vi, tác động: "Trong buổi review hôm qua bạn ngắt lời Linh hai lần; sau đó bạn ấy không chia sẻ ý tưởng nữa."',
  'Give feedback privately for corrections and publicly for recognition; mix positive and developmental feedback regularly, not as a "sandwich" formula.':
    'Góp ý riêng tư khi cần sửa và khen công khai khi ghi nhận; thường xuyên đưa cả phản hồi tích cực và phát triển, không theo công thức "bánh kẹp".',
  'Ask for their view and agree on a next step; feedback is a conversation, and they may know something you do not.':
    'Hỏi quan điểm của họ và thống nhất bước tiếp theo; phản hồi là một cuộc trò chuyện, và họ có thể biết điều bạn không biết.',
  'Follow up later to notice and acknowledge the change; also ask for feedback on yourself.':
    'Theo dõi lại sau đó để nhận ra và ghi nhận thay đổi; cũng hãy xin phản hồi về chính bạn.',
  'Saving everything for the performance review, or giving vague feedback such as "be more proactive".':
    'Dồn mọi thứ cho kỳ đánh giá, hoặc phản hồi mơ hồ như "hãy chủ động hơn".',
  'A high-performing engineer is condescending and demoralising teammates. How do you handle it?':
    'Một kỹ sư làm việc xuất sắc nhưng hay coi thường và làm đồng đội nản lòng. Bạn xử lý thế nào?',
  'Treat behaviour as part of performance: results delivered at the expense of the team are not high performance.':
    'Coi hành vi là một phần của hiệu quả công việc: kết quả đạt được bằng cách làm tổn hại đội không phải hiệu suất cao.',
  'Gather specific examples and their impact (people avoiding reviews, juniors going quiet, attrition risk) and describe them plainly, without labels.':
    'Thu thập ví dụ cụ thể và tác động của chúng (mọi người né review, junior im lặng, nguy cơ nghỉ việc) rồi mô tả thẳng thắn, không gán nhãn.',
  'Be clear about the expected behaviours and the consequences, and agree on observable changes within a short period.':
    'Nói rõ các hành vi mong đợi và hậu quả, và thống nhất những thay đổi quan sát được trong thời gian ngắn.',
  'Coach with an alternative: how to give critical review kindly, and let them lead mentoring where strong skills become an asset.':
    'Huấn luyện bằng phương án thay thế: cách review phê bình nhưng tử tế, và để họ dẫn dắt việc kèm cặp nơi kỹ năng mạnh trở thành tài sản.',
  'If behaviour does not change, act: the rest of the team is watching what you tolerate, and your credibility depends on it.':
    'Nếu hành vi không đổi thì phải hành động: cả đội đang nhìn xem bạn dung thứ điều gì, và uy tín của bạn phụ thuộc vào đó.',
  'Protecting them because they ship the most code and hoping the team will adapt.':
    'Bao che vì họ viết nhiều mã nhất và hy vọng cả đội sẽ tự thích nghi.',
  'How do you run a fair performance improvement plan (PIP)?':
    'Làm sao bạn thực hiện một kế hoạch cải thiện hiệu suất (PIP) công bằng?',
  'Use it only after clear, documented feedback has not worked; it must not be a surprise or a disguised dismissal.':
    'Chỉ dùng sau khi phản hồi rõ ràng, có ghi chép đã không hiệu quả; nó không được là bất ngờ hay sa thải trá hình.',
  'Write specific, measurable goals tied to the role, with a realistic timeframe (often 30 to 90 days) and the support you will provide.':
    'Viết các mục tiêu cụ thể, đo được gắn với vai trò, với khung thời gian thực tế (thường 30 đến 90 ngày) và sự hỗ trợ bạn sẽ cung cấp.',
  'Involve HR and your own manager and follow the company and legal process, which in Vietnam means respecting labour-law procedures on dismissal.':
    'Phối hợp với nhân sự và quản lý của bạn và tuân theo quy trình của công ty và pháp luật, ở Việt Nam nghĩa là tôn trọng thủ tục của luật lao động về chấm dứt hợp đồng.',
  'Hold frequent check-ins, give honest feedback on progress and keep records; be genuinely open to the person succeeding.':
    'Gặp thường xuyên, phản hồi trung thực về tiến triển và lưu hồ sơ; thực sự cởi mở với việc người đó thành công.',
  'Be honest about outcomes: either they meet the goals and the plan closes, or you part ways respectfully with clear support.':
    'Trung thực về kết quả: hoặc họ đạt mục tiêu và kế hoạch kết thúc, hoặc hai bên chia tay trong tôn trọng với hỗ trợ rõ ràng.',
  'Starting a PIP only to create paperwork for a decision that has already been made, with goals the person cannot meet.':
    'Bắt đầu PIP chỉ để tạo giấy tờ cho quyết định đã có sẵn, với mục tiêu người đó không thể đạt.',
  "A reliable engineer's performance suddenly drops. What do you do?":
    'Hiệu suất của một kỹ sư vốn đáng tin cậy bỗng sa sút. Bạn làm gì?',
  'Start with care, not judgement: a private, open conversation about what you have noticed and whether they are okay.':
    'Bắt đầu bằng sự quan tâm, không phải phán xét: một cuộc trao đổi riêng, cởi mở về điều bạn nhận thấy và liệu họ có ổn không.',
  'Explore causes without prying: workload, burnout, unclear work, conflict, health or family; they choose what to share.':
    'Tìm hiểu nguyên nhân mà không tọc mạch: khối lượng việc, kiệt sức, công việc không rõ ràng, xung đột, sức khỏe hoặc gia đình; họ tự chọn chia sẻ điều gì.',
  'Offer flexibility that helps: reduced scope, time off, deadline changes, or a different kind of work for a while.':
    'Đề nghị sự linh hoạt có ích: giảm phạm vi, nghỉ phép, đổi hạn chót hoặc đổi loại công việc trong một thời gian.',
  'Point to company resources (leave, counselling, HR) and keep the conversation confidential.':
    'Chỉ tới các nguồn lực của công ty (nghỉ phép, tư vấn, nhân sự) và giữ bí mật cuộc trao đổi.',
  'Agree on a review point; if work expectations still cannot be met for a long time, switch to a normal performance conversation with support.':
    'Hẹn một thời điểm xem lại; nếu kỳ vọng công việc vẫn không đáp ứng được trong thời gian dài thì chuyển sang trao đổi hiệu suất thông thường kèm hỗ trợ.',
  'Opening with "your numbers are down" and starting a performance process before asking what happened.':
    'Mở đầu bằng "chỉ số của bạn giảm" và khởi động quy trình đánh giá hiệu suất trước khi hỏi chuyện gì đã xảy ra.',
  'How do you keep performance reviews and ratings fair across a team?':
    'Làm sao bạn giữ cho việc đánh giá và xếp hạng hiệu suất công bằng trong cả đội?',
  'Collect evidence all year (a running log of outcomes, feedback, peer input) to avoid recency bias.':
    'Thu thập bằng chứng quanh năm (nhật ký kết quả, phản hồi, ý kiến đồng nghiệp) để tránh thiên kiến gần nhất.',
  'Judge against the level expectations (a career ladder) and impact, not against personality, visibility or hours worked.':
    'Đánh giá theo kỳ vọng của cấp bậc (khung nghề nghiệp) và tác động, không theo tính cách, mức độ nổi bật hay số giờ làm.',
  'Look at who gets the high-visibility work: do quieter, remote or newer people get a fair chance to show impact?':
    'Xem ai được giao việc nổi bật: người ít nói, làm từ xa hoặc mới vào có cơ hội công bằng để thể hiện tác động không?',
  "Calibrate with other managers using the same standards, and challenge each other's evidence.":
    'Hiệu chỉnh cùng các quản lý khác bằng cùng tiêu chuẩn, và chất vấn bằng chứng của nhau.',
  'Share the result with no surprises: the person should already know the themes from regular feedback, with clear next steps.':
    'Chia sẻ kết quả không có bất ngờ: người đó đã biết các chủ đề từ phản hồi thường xuyên, kèm bước tiếp theo rõ ràng.',
  'Rating from memory of the last two months, or rewarding the people who talk loudest about their work.':
    'Chấm điểm theo trí nhớ của hai tháng gần nhất, hoặc thưởng cho những người nói to nhất về công việc của họ.',
  'Two engineers on your team are in open conflict. What do you do?':
    'Hai kỹ sư trong đội đang xung đột công khai. Bạn làm gì?',
  'Step in early: listen to each person separately first, to understand facts, feelings and what each needs.':
    'Can thiệp sớm: trước hết nghe từng người riêng để hiểu sự kiện, cảm xúc và điều mỗi người cần.',
  'Separate the issue type: a disagreement about a technical decision, a clash of working styles, or personal disrespect; each needs a different response.':
    'Phân loại vấn đề: bất đồng về quyết định kỹ thuật, va chạm phong cách làm việc, hay thiếu tôn trọng cá nhân; mỗi loại cần cách xử lý khác nhau.',
  'Bring them together to focus on shared goals and behaviours, not blame, and let each describe the impact on them.':
    'Đưa họ lại với nhau để tập trung vào mục tiêu chung và hành vi, không đổ lỗi, và để mỗi người nói về tác động với mình.',
  'Agree on specific working agreements and a follow-up date; for a technical dispute, clarify who decides and how.':
    'Thống nhất các thỏa thuận làm việc cụ thể và ngày kiểm tra lại; với tranh chấp kỹ thuật, làm rõ ai quyết định và theo cách nào.',
  'Stay neutral, do not take sides in front of the team, and escalate to HR if behaviour crosses into harassment.':
    'Giữ trung lập, không đứng về phía nào trước mặt cả đội, và chuyển cho nhân sự nếu hành vi đã thành quấy rối.',
  'Hoping it resolves itself, or announcing a winner after hearing only one side.':
    'Hy vọng tự nó êm đi, hoặc tuyên bố bên thắng sau khi chỉ nghe một phía.',
  'One of them refuses to meet. What next?':
    'Một trong hai người từ chối gặp. Tiếp theo bạn làm gì?',
  'How do you lead a remote or distributed team across time zones?':
    'Bạn dẫn dắt một đội làm từ xa hoặc phân tán qua nhiều múi giờ như thế nào?',
  'Default to written, asynchronous communication: decisions, designs and context in documents anyone can read later, so the team does not depend on meetings.':
    'Mặc định giao tiếp bằng văn bản, bất đồng bộ: quyết định, thiết kế và bối cảnh nằm trong tài liệu ai cũng đọc được sau, để đội không phụ thuộc vào họp.',
  'Protect overlap hours for collaboration and rotate inconvenient meeting times fairly instead of always burdening one site.':
    'Bảo vệ các giờ trùng nhau để cộng tác và luân phiên giờ họp bất tiện một cách công bằng thay vì luôn đè lên một địa điểm.',
  'Make work visible with clear tickets, definitions of done and demos, and judge outcomes rather than online presence.':
    'Làm cho công việc nhìn thấy được bằng ticket rõ ràng, định nghĩa hoàn thành và demo, và đánh giá theo kết quả chứ không theo việc có online hay không.',
  'Invest in relationships: regular 1:1s, informal time, and occasional in-person meetups; trust does not build itself on video.':
    'Đầu tư vào các mối quan hệ: 1:1 đều đặn, thời gian thân mật và thỉnh thoảng gặp trực tiếp; sự tin cậy không tự hình thành qua video.',
  'Watch for isolation, burnout and unequal visibility for remote members, and make onboarding explicit.':
    'Để ý sự cô lập, kiệt sức và sự nổi bật không đồng đều của thành viên làm từ xa, và làm onboarding thật tường minh.',
  'Copying the office routine onto video calls with many daily meetings and expecting instant replies at any hour.':
    'Sao chép nếp sinh hoạt văn phòng lên các cuộc gọi video với nhiều cuộc họp mỗi ngày và mong phản hồi tức thì mọi giờ.',
  "Your team's project was cancelled after months of work and morale is low. How do you respond?":
    'Dự án của đội bị hủy sau nhiều tháng làm việc và tinh thần xuống thấp. Bạn ứng phó thế nào?',
  'Acknowledge the disappointment openly; do not pretend it is fine or spin it. Share the real reasons as far as you are allowed.':
    'Công nhận sự thất vọng một cách cởi mở; không giả vờ mọi thứ ổn hay tô vẽ. Chia sẻ lý do thật trong phạm vi được phép.',
  'Fight for what you can: salvage reusable work, recognise the effort and what the team learned, and make sure contributions are noticed by leadership.':
    'Đấu tranh cho điều có thể: tận dụng phần việc tái sử dụng được, ghi nhận nỗ lực và những gì đội đã học, và bảo đảm đóng góp được lãnh đạo nhìn thấy.',
  'Give people clarity quickly about what happens next, since uncertainty hurts more than bad news.':
    'Cho mọi người sự rõ ràng nhanh chóng về bước tiếp theo, vì sự bất định đau hơn tin xấu.',
  'Hold a retrospective on why it failed and what you would do differently, focused on process and decisions, not blame.':
    'Tổ chức một buổi retrospective về lý do thất bại và điều sẽ làm khác đi, tập trung vào quy trình và quyết định, không đổ lỗi.',
  'Check in individually; give a meaningful next challenge and give time to recover before the next sprint.':
    'Hỏi thăm từng người; giao một thử thách tiếp theo có ý nghĩa và cho thời gian hồi phục trước sprint kế tiếp.',
  'Announcing the new project in the same meeting with enthusiasm and never discussing what was lost.':
    'Công bố dự án mới ngay trong cùng buổi họp với sự hào hứng và không bao giờ nói đến những gì đã mất.',
  'In your team a dominant senior engineer talks most of the time and juniors stay silent. What do you do?':
    'Trong đội, một kỹ sư senior áp đảo nói phần lớn thời gian còn các bạn junior im lặng. Bạn làm gì?',
  'Name the pattern as a team-health problem: ideas not heard mean worse decisions and slower growth.':
    'Gọi tên hiện tượng như một vấn đề sức khỏe của đội: ý tưởng không được nghe đồng nghĩa với quyết định tệ hơn và phát triển chậm hơn.',
  'Coach the senior privately: ask them to speak last, ask questions instead of giving answers, and lead by drawing others out.':
    'Huấn luyện riêng người senior: đề nghị họ nói sau cùng, đặt câu hỏi thay vì đưa đáp án và dẫn dắt bằng cách gợi mở người khác.',
  'Change the format: written proposals before meetings, round-robin input, small-group discussion, anonymous polls.':
    'Đổi hình thức: đề xuất bằng văn bản trước buổi họp, lần lượt từng người góp ý, thảo luận nhóm nhỏ, khảo sát ẩn danh.',
  'Create safe moments for juniors: pair them on design, rotate who facilitates, and publicly credit good ideas.':
    'Tạo những khoảnh khắc an toàn cho junior: làm cặp ở khâu thiết kế, luân phiên người điều phối và ghi nhận công khai ý tưởng tốt.',
  'Respond well when someone is wrong: how you treat the first mistake decides whether people speak up again.':
    'Phản ứng tốt khi ai đó sai: cách bạn đối xử với lỗi đầu tiên quyết định người ta có dám lên tiếng lần nữa không.',
  'Telling juniors to "speak up more" without changing the conditions that make speaking up unsafe.':
    'Bảo các bạn junior "hãy phát biểu nhiều hơn" mà không đổi điều kiện khiến việc phát biểu không an toàn.',
  'You have just taken over a team. How do you spend your first 90 days?':
    'Bạn vừa nhận một đội. Bạn dùng 90 ngày đầu tiên như thế nào?',
  'First 30 days: listen. One-to-ones with everyone, key stakeholders and your own manager; learn the system, the history, the pain points and what is working.':
    '30 ngày đầu: lắng nghe. Gặp riêng từng người, các bên liên quan chính và quản lý của bạn; tìm hiểu hệ thống, lịch sử, các điểm đau và điều đang chạy tốt.',
  'Clarify expectations with your manager: what success looks like at 90 days and what is off-limits.':
    'Làm rõ kỳ vọng với quản lý của bạn: thành công ở 90 ngày trông ra sao và điều gì không được đụng tới.',
  'Secure an early, visible, small win that helps the team, and avoid big reorganisations before you understand the context.':
    'Tạo một thắng lợi nhỏ, sớm, dễ thấy giúp ích cho đội, và tránh tái cơ cấu lớn trước khi hiểu bối cảnh.',
  'Observe how decisions, delivery and incidents work, and what the team believes about previous managers.':
    'Quan sát cách ra quyết định, giao hàng và xử lý sự cố, và đội tin gì về các quản lý trước.',
  'By day 90, share your assessment and a short plan with the team and stakeholders, and set up your regular rhythm (1:1s, team meeting, planning).':
    'Đến ngày 90, chia sẻ đánh giá và kế hoạch ngắn với đội và các bên liên quan, và thiết lập nhịp làm việc đều đặn (1:1, họp đội, lập kế hoạch).',
  'Announcing sweeping changes in week two based on how things were done at the previous company.':
    'Công bố những thay đổi sâu rộng ở tuần thứ hai dựa trên cách làm ở công ty cũ.',
  'You were promoted to lead the team you used to work in as a peer. What is difficult and how do you handle it?':
    'Bạn được thăng chức để dẫn dắt chính đội mà bạn từng là đồng nghiệp. Khó khăn là gì và bạn xử lý thế nào?',
  'Acknowledge the change openly with each person: have the awkward conversation about the new relationship rather than avoiding it.':
    'Công khai thừa nhận sự thay đổi với từng người: nói chuyện về mối quan hệ mới thay vì né tránh.',
  'Reset boundaries: friendships can continue, but you now hold accountability, information and decisions that others do not.':
    'Đặt lại ranh giới: tình bạn có thể tiếp tục, nhưng bạn giờ chịu trách nhiệm, nắm thông tin và quyết định mà người khác không có.',
  'Ask for their expectations and what they need from you; some colleagues may have wanted the job and need to be heard.':
    'Hỏi kỳ vọng của họ và điều họ cần ở bạn; một số đồng nghiệp có thể từng muốn vị trí này và cần được lắng nghe.',
  'Stop doing the old job: delegate, avoid being the best coder in the team by default, and take on new priorities such as 1:1s and clarity.':
    'Thôi làm công việc cũ: giao việc, không mặc định là người code giỏi nhất đội, và nhận các ưu tiên mới như 1:1 và sự rõ ràng.',
  'Be consistent and fair, make confidentiality limits clear, and find a mentor or peer manager to learn from.':
    'Nhất quán và công bằng, nói rõ giới hạn bảo mật, và tìm một người cố vấn hoặc quản lý đồng cấp để học hỏi.',
  'Acting as if nothing changed, or overcorrecting by suddenly becoming distant and bossy to prove authority.':
    'Cư xử như thể không có gì thay đổi, hoặc phản ứng quá đà bằng cách bỗng trở nên xa cách và hách dịch để chứng tỏ quyền lực.',
  'Everything is "urgent" and the team cannot do it all. How do you prioritise?':
    'Mọi thứ đều "khẩn cấp" và đội không thể làm hết. Bạn ưu tiên thế nào?',
  'Get the full list visible in one place with rough effort, then ask the business to rank by value and by cost of delay, not by who shouts loudest.':
    'Đưa toàn bộ danh sách lên một chỗ với ước lượng công sức sơ bộ, rồi nhờ phía kinh doanh xếp hạng theo giá trị và chi phí của sự chậm trễ, không theo ai la to nhất.',
  'Use a simple, shared framework (impact versus effort, or weighted shortest job first) so the logic is transparent.':
    'Dùng một khung đơn giản, dùng chung (tác động so với công sức, hoặc việc ngắn nhất có trọng số trước) để logic minh bạch.',
  'Limit work in progress: finishing three things beats starting ten, and context switching quietly destroys throughput.':
    'Giới hạn công việc đang làm dở: hoàn thành ba việc hơn bắt đầu mười việc, và chuyển ngữ cảnh âm thầm phá hủy năng suất.',
  'Make trade-offs explicit: "If we take this, this other thing slips to next month. Do you agree?"':
    'Làm cho đánh đổi tường minh: "Nếu nhận việc này, việc kia sẽ trượt sang tháng sau. Anh chị đồng ý không?"',
  'Reserve some capacity for urgent and unplanned work so it does not wreck the plan, and re-prioritise regularly.':
    'Dành một phần năng lực cho việc khẩn và việc ngoài kế hoạch để chúng không phá hỏng kế hoạch, và xếp lại ưu tiên định kỳ.',
  'Saying yes to everyone and letting the team absorb the gap through overtime until quality or people break.':
    'Nói đồng ý với mọi người và để đội gánh phần chênh bằng tăng ca cho đến khi chất lượng hoặc con người gục ngã.',
  'Two directors each claim their project is the top priority. How do you resolve it?':
    'Hai giám đốc đều nói dự án của mình là ưu tiên số một. Bạn giải quyết thế nào?',
  'You are given a deadline that you believe is unrealistic. What do you do?':
    'Bạn được giao một hạn chót mà bạn tin là không thực tế. Bạn làm gì?',
  'Understand why the date matters: is it a hard external commitment, a marketing wish, or a guess?':
    'Hiểu vì sao ngày đó quan trọng: là cam kết bên ngoài cứng, mong muốn của marketing, hay chỉ là phỏng đoán?',
  'Bring evidence, not feelings: a breakdown, estimates with ranges, similar past projects and known risks.':
    'Đưa bằng chứng, không phải cảm giác: bảng phân rã công việc, ước lượng theo khoảng, các dự án tương tự trước đây và rủi ro đã biết.',
  'Offer options on the scope, time, resources and quality triangle: cut scope, move the date, add people (with caution), or phase the delivery.':
    'Đưa các phương án trên tam giác phạm vi, thời gian, nguồn lực và chất lượng: cắt phạm vi, dời ngày, thêm người (thận trọng), hoặc chia giai đoạn bàn giao.',
  'Do not silently compromise quality or burn the team; agree on the real risk and who accepts it.':
    'Không âm thầm hy sinh chất lượng hay vắt kiệt đội; thống nhất rủi ro thật và ai chấp nhận nó.',
  'If the date stays, plan a delivery with early milestones, weekly progress that shows risk, and a clear point to re-plan.':
    'Nếu ngày giữ nguyên, lên kế hoạch bàn giao với các mốc sớm, tiến độ hằng tuần cho thấy rủi ro và một thời điểm rõ ràng để lập lại kế hoạch.',
  'Either agreeing with a smile and then missing it, or refusing flatly without alternatives.':
    'Hoặc cười đồng ý rồi trễ hạn, hoặc từ chối thẳng thừng mà không đưa phương án.',
  'How do you cut scope without damaging the product?':
    'Làm sao bạn cắt phạm vi mà không làm hỏng sản phẩm?',
  'Start from the outcome the release must achieve, then separate must-have from nice-to-have against that outcome.':
    'Bắt đầu từ kết quả mà bản phát hành phải đạt, rồi tách điều bắt buộc khỏi điều nên có dựa trên kết quả đó.',
  'Slice vertically: deliver a thin end-to-end version of the feature first, rather than finishing one layer and having nothing usable.':
    'Cắt theo chiều dọc: giao trước một phiên bản mỏng chạy từ đầu đến cuối của tính năng, thay vì hoàn thiện một tầng rồi không có gì dùng được.',
  'Cut breadth before depth or quality: fewer features done well, not all features done badly; do not skip tests, security or data integrity.':
    'Cắt bề rộng trước chiều sâu hoặc chất lượng: ít tính năng làm tốt, không phải tất cả tính năng làm dở; không bỏ qua kiểm thử, bảo mật hay toàn vẹn dữ liệu.',
  'Involve the product owner and show the options with cost and value, so the decision is theirs and informed.':
    'Mời product owner tham gia và trình bày các phương án kèm chi phí và giá trị, để quyết định là của họ và có cơ sở.',
  'Record what was deferred in the backlog with the reason, so cuts are not forgotten and debt is not hidden.':
    'Ghi những gì bị hoãn vào backlog cùng lý do, để phần bị cắt không bị lãng quên và nợ không bị giấu.',
  'Cutting testing, monitoring or error handling first because they are "invisible", and paying for it in production.':
    'Cắt kiểm thử, giám sát hoặc xử lý lỗi trước tiên vì chúng "vô hình", rồi trả giá ở production.',
  'How do you balance technical debt against delivering new features?':
    'Bạn cân bằng nợ kỹ thuật với việc giao tính năng mới như thế nào?',
  'Make debt visible and concrete: a list with the cost it imposes (slower delivery, incidents, onboarding time) rather than vague complaints.':
    'Làm nợ trở nên nhìn thấy được và cụ thể: một danh sách kèm chi phí nó gây ra (giao chậm, sự cố, thời gian làm quen) thay vì phàn nàn mơ hồ.',
  'Prioritise debt that blocks upcoming work or causes frequent incidents; ignore debt in code nobody touches.':
    'Ưu tiên nợ chặn công việc sắp tới hoặc gây sự cố thường xuyên; bỏ qua nợ ở mã không ai đụng tới.',
  'Allocate a standing share of capacity (for example 15 to 20 percent) and fold small cleanups into feature work, instead of begging for a big refactor sprint.':
    'Dành một phần năng lực cố định (ví dụ 15 đến 20 phần trăm) và lồng các dọn dẹp nhỏ vào công việc tính năng, thay vì xin cả một sprint refactor lớn.',
  'Speak in business terms with stakeholders: "this change will cut delivery time for checkout work by a third".':
    'Nói bằng ngôn ngữ kinh doanh với các bên liên quan: "thay đổi này sẽ giảm một phần ba thời gian giao các công việc về thanh toán".',
  'Distinguish deliberate debt (a conscious, tracked shortcut) from reckless debt, and stop making the second kind.':
    'Phân biệt nợ có chủ đích (đường tắt có ý thức và được theo dõi) với nợ cẩu thả, và ngừng tạo ra loại thứ hai.',
  'Either refusing all feature work for a "big rewrite" or never allowing any time for cleanup until the codebase stalls.':
    'Hoặc từ chối mọi việc tính năng để "viết lại lớn", hoặc không bao giờ cho thời gian dọn dẹp cho tới khi codebase đình trệ.',
  'Your product manager says debt work "has no business value". What do you say?':
    'Product manager của bạn nói việc xử lý nợ "không có giá trị kinh doanh". Bạn đáp thế nào?',
  "How do you make your team's estimates and forecasts more reliable?":
    'Làm sao bạn làm cho ước lượng và dự báo của đội đáng tin hơn?',
  'Accept that estimates are uncertain: give ranges or confidence levels, not single numbers presented as promises.':
    'Chấp nhận rằng ước lượng có bất định: đưa khoảng hoặc mức tin cậy, không phải một con số được nói như lời hứa.',
  'Break work into small slices (days, not weeks); small items have less error and show progress sooner.':
    'Chia công việc thành các lát nhỏ (tính bằng ngày, không phải tuần); mục nhỏ ít sai số hơn và cho thấy tiến độ sớm hơn.',
  "Forecast with the team's real throughput (cycle time or completed items per week) rather than optimistic guesses; track it over time.":
    'Dự báo bằng năng suất thực của đội (cycle time hoặc số mục hoàn thành mỗi tuần) thay vì phỏng đoán lạc quan; theo dõi theo thời gian.',
  'Name the unknowns and risks, spike the riskiest assumptions early, and add explicit buffer for dependencies and unplanned work.':
    'Gọi tên các ẩn số và rủi ro, làm spike sớm cho những giả định rủi ro nhất, và thêm khoảng đệm rõ ràng cho phụ thuộc và việc ngoài kế hoạch.',
  'Re-forecast as you learn, communicate changes early, and never turn an estimate into a commitment without the team agreeing.':
    'Dự báo lại khi bạn học thêm, thông báo thay đổi sớm và không bao giờ biến ước lượng thành cam kết khi đội chưa đồng ý.',
  'Treating the first estimate as a contract and pressuring the team to hit it, which teaches them to pad estimates.':
    'Coi ước lượng đầu tiên là hợp đồng và gây áp lực để đội đạt được, khiến họ học cách thổi phồng ước lượng.',
  "Your team's delivery speed has dropped over the last few months. How do you find out why?":
    'Tốc độ giao hàng của đội giảm trong vài tháng qua. Làm sao bạn tìm ra nguyên nhân?',
  'Check the data first: lead time, cycle time, deployment frequency and where work waits, rather than relying on impressions.':
    'Xem dữ liệu trước: lead time, cycle time, tần suất triển khai và nơi công việc phải chờ, thay vì dựa vào cảm nhận.',
  'Look for common causes: growing technical debt, long reviews, flaky tests and slow builds, unclear requirements, many interrupts, people leaving.':
    'Tìm các nguyên nhân phổ biến: nợ kỹ thuật tăng, review lâu, test chập chờn và build chậm, yêu cầu không rõ, nhiều gián đoạn, người nghỉ việc.',
  'Ask the team in a retrospective or anonymously what slows them down; they usually know, and often have not been asked.':
    'Hỏi đội trong buổi retrospective hoặc ẩn danh điều gì làm họ chậm; họ thường biết, và thường chưa từng được hỏi.',
  'Check team health: morale, burnout, unclear priorities, too many parallel projects, or a recent change in composition.':
    'Kiểm tra sức khỏe đội: tinh thần, kiệt sức, ưu tiên không rõ, quá nhiều dự án song song hoặc thay đổi thành phần gần đây.',
  'Pick one or two fixes with the highest leverage, run them as an experiment, and measure the effect before moving on.':
    'Chọn một hai cách sửa có đòn bẩy cao nhất, chạy như một thử nghiệm và đo hiệu quả trước khi chuyển sang việc khác.',
  'Pushing the team to work harder or adding a new tracking tool without understanding the cause.':
    'Thúc đội làm chăm chỉ hơn hoặc thêm công cụ theo dõi mới mà không hiểu nguyên nhân.',
  'The team is constantly interrupted by urgent requests and support work. How do you protect focus?':
    'Đội liên tục bị ngắt quãng bởi các yêu cầu khẩn và việc hỗ trợ. Bạn bảo vệ sự tập trung như thế nào?',
  'Measure first: log interrupts for a couple of weeks to see how many, from whom and how much time they take.':
    'Đo trước: ghi lại các lần ngắt trong vài tuần để biết bao nhiêu, từ ai và tốn bao nhiêu thời gian.',
  'Create a single intake route (a queue or form) with a rotating "interrupt shield" person, so only one engineer is disturbed at a time.':
    'Tạo một đường tiếp nhận duy nhất (hàng đợi hoặc biểu mẫu) với một người luân phiên làm "lá chắn", để mỗi lúc chỉ một kỹ sư bị làm phiền.',
  'Define what is truly urgent (production impact, safety, legal) and push everything else into the normal priority queue.':
    'Định nghĩa điều gì thực sự khẩn (ảnh hưởng production, an toàn, pháp lý) và đẩy mọi thứ khác vào hàng đợi ưu tiên thông thường.',
  'Plan capacity for it: assume a fixed share goes to support and do not plan the team at 100 percent.':
    'Lập kế hoạch năng lực cho nó: giả định một phần cố định dành cho hỗ trợ và không lập kế hoạch đội ở mức 100 phần trăm.',
  'Attack repeat causes: automate or document recurring requests and fix the root cause of recurring incidents.':
    'Xử lý nguyên nhân lặp lại: tự động hóa hoặc viết tài liệu cho các yêu cầu hay gặp và sửa gốc rễ của các sự cố tái diễn.',
  'Letting everyone message engineers directly and expecting them to plan and focus anyway.':
    'Để mọi người nhắn trực tiếp cho kỹ sư và vẫn mong họ lên kế hoạch và tập trung.',
  'A stakeholder pushes back hard on your timeline and wants it halved. How do you respond?':
    'Một bên liên quan phản đối mạnh mẽ mốc thời gian của bạn và muốn rút một nửa. Bạn phản hồi thế nào?',
  'Listen first and find the real need behind the demand: a customer promise, a competitor, a budget cycle, or pressure from above.':
    'Lắng nghe trước và tìm nhu cầu thật đằng sau yêu cầu: lời hứa với khách hàng, đối thủ, chu kỳ ngân sách, hay áp lực từ cấp trên.',
  'Show how you got the estimate and what it includes (testing, deployment, risk), so the discussion is about the plan, not about trust.':
    'Cho thấy bạn tính ước lượng thế nào và nó gồm gì (kiểm thử, triển khai, rủi ro), để cuộc thảo luận xoay quanh kế hoạch, không phải niềm tin.',
  'Offer alternatives rather than a flat no: a smaller first release, phased delivery, extra people with realistic expectations, or less scope.':
    'Đưa phương án thay vì từ chối thẳng: bản phát hành đầu nhỏ hơn, giao theo giai đoạn, thêm người với kỳ vọng thực tế, hoặc bớt phạm vi.',
  'Be clear about the risk of the shorter date in terms they care about: quality, outage, cost of rework.':
    'Nói rõ rủi ro của ngày rút ngắn bằng những thuật ngữ họ quan tâm: chất lượng, sự cố, chi phí làm lại.',
  'Agree the decision and who owns the risk, and send a written summary afterwards.':
    'Thống nhất quyết định và ai chịu rủi ro, rồi gửi bản tóm tắt bằng văn bản sau đó.',
  'Caving in to end the argument and then telling the team to "make it work".':
    'Nhượng bộ để kết thúc tranh cãi rồi bảo đội "cố làm cho được".',
  'A senior leader asks for something that you believe is a mistake. How do you say no?':
    'Một lãnh đạo cấp cao yêu cầu một việc mà bạn tin là sai lầm. Bạn nói không thế nào?',
  'Understand the goal behind the request first, and check that your own view is based on facts and not on a single perspective.':
    'Hiểu mục tiêu đằng sau yêu cầu trước, và kiểm tra quan điểm của bạn dựa trên sự kiện chứ không phải một góc nhìn.',
  'Say it privately before any public meeting, respectfully, with data and impact: cost, risk, opportunity cost and a better route to the same goal.':
    'Nói riêng trước mọi cuộc họp công khai, tôn trọng, kèm dữ liệu và tác động: chi phí, rủi ro, chi phí cơ hội và con đường tốt hơn tới cùng mục tiêu.',
  'Say no to the approach, not the person or the goal: "I support the goal; here is why this route worries me, and here is an alternative."':
    'Nói không với cách làm, không phải với con người hay mục tiêu: "Tôi ủng hộ mục tiêu; đây là lý do cách này khiến tôi lo, và đây là một phương án khác."',
  'Offer to test the concern cheaply (a spike, a pilot) so the decision becomes evidence-based.':
    'Đề nghị kiểm chứng mối lo một cách rẻ (spike, thử nghiệm) để quyết định dựa trên bằng chứng.',
  'If they still decide to proceed, disagree and commit, document the risk you raised and then execute well.':
    'Nếu họ vẫn quyết định tiến hành, bất đồng nhưng cam kết, ghi lại rủi ro bạn đã nêu rồi thực thi thật tốt.',
  'Either saying yes to everything senior people ask, or opposing them loudly in front of their peers.':
    'Hoặc đồng ý với mọi điều cấp cao yêu cầu, hoặc phản đối to tiếng trước mặt đồng nghiệp của họ.',
  'How would you handle it if they ask you to take the risk off the record?':
    'Bạn sẽ xử lý thế nào nếu họ yêu cầu bạn nhận rủi ro mà không ghi nhận chính thức?',
  'Product and engineering disagree on what to build next. How do you resolve it?':
    'Bộ phận sản phẩm và kỹ thuật bất đồng về việc nên làm gì tiếp theo. Bạn giải quyết thế nào?',
  'Go back to shared goals and metrics: which customer or business outcome are we trying to move, and by how much?':
    'Quay lại mục tiêu và chỉ số chung: chúng ta đang cố thay đổi kết quả kinh doanh hay khách hàng nào, và bao nhiêu?',
  "Make both sides' assumptions explicit and test the riskiest ones cheaply (user research, a prototype, data).":
    'Làm rõ giả định của cả hai bên và kiểm chứng rẻ những giả định rủi ro nhất (nghiên cứu người dùng, prototype, dữ liệu).',
  'Bring engineering costs and options to the table: sometimes a smaller or different solution delivers most of the value.':
    'Đưa chi phí kỹ thuật và các lựa chọn lên bàn: đôi khi một giải pháp nhỏ hơn hoặc khác đã mang lại phần lớn giá trị.',
  'Agree who decides what: product owns the what and why, engineering owns the how and the estimate; escalate only when stuck.':
    'Thống nhất ai quyết định điều gì: sản phẩm sở hữu cái gì và vì sao, kỹ thuật sở hữu làm thế nào và ước lượng; chỉ leo thang khi bế tắc.',
  'Capture the decision and revisit it after a short time with real results.':
    'Ghi lại quyết định và xem lại sau một thời gian ngắn với kết quả thực.',
  'Treating it as a contest where one side wins, or letting the loudest voice decide.':
    'Coi đó là cuộc thi có bên thắng, hoặc để giọng to nhất quyết định.',
  'A project is going to be late. How and when do you tell your stakeholders?':
    'Một dự án sắp trễ hạn. Bạn báo cho các bên liên quan như thế nào và khi nào?',
  'Tell them as soon as you have credible evidence, not at the deadline: early bad news gives options, late bad news gives only damage.':
    'Báo ngay khi có bằng chứng đáng tin, không chờ đến hạn chót: tin xấu báo sớm cho nhiều lựa chọn, tin xấu báo muộn chỉ gây thiệt hại.',
  'Be factual: what changed, the new realistic range, the impact on the business, and what you have already done about it.':
    'Nói đúng sự thật: điều gì đã thay đổi, khoảng thời gian thực tế mới, tác động tới doanh nghiệp và việc bạn đã làm.',
  'Bring options, not just the problem: reduce scope, add resources, move the date, accept risk; and make a recommendation.':
    'Mang theo phương án, không chỉ vấn đề: giảm phạm vi, thêm nguồn lực, dời ngày, chấp nhận rủi ro; và đưa ra khuyến nghị.',
  'Own it without blame, and without hiding behind the team or the technology.':
    'Nhận trách nhiệm mà không đổ lỗi, và không nấp sau đội hay công nghệ.',
  'Follow up with a short written update and regular progress notes until the new plan is on track.':
    'Theo sau bằng một bản cập nhật ngắn bằng văn bản và ghi chú tiến độ định kỳ cho tới khi kế hoạch mới vào đúng quỹ đạo.',
  'Hoping to catch up quietly and reporting "green" until the week of the deadline.':
    'Hy vọng lặng lẽ bắt kịp và báo "xanh" cho tới tuần trước hạn chót.',
  'You need two more engineers but the budget is frozen. How do you make the case?':
    'Bạn cần thêm hai kỹ sư nhưng ngân sách đang bị đóng băng. Bạn trình bày đề xuất thế nào?',
  'Tie the request to business outcomes and risk: revenue at stake, delayed commitments, incident or turnover risk, not "we are busy".':
    'Gắn đề xuất với kết quả kinh doanh và rủi ro: doanh thu đang có nguy cơ, cam kết bị trễ, rủi ro sự cố hay nghỉ việc, không phải "chúng tôi bận".',
  'Use data: roadmap versus capacity, cycle times, overtime, the backlog of customer commitments, and what will not be delivered without headcount.':
    'Dùng dữ liệu: lộ trình so với năng lực, cycle time, giờ tăng ca, tồn đọng cam kết với khách hàng và điều sẽ không giao được nếu không có thêm người.',
  'Show you have tried alternatives: reprioritisation, cutting scope, automation, process fixes, so the ask is credible.':
    'Cho thấy bạn đã thử các phương án khác: xếp lại ưu tiên, cắt phạm vi, tự động hóa, sửa quy trình, để đề xuất đáng tin.',
  'Present options with costs: hire two, hire one plus contractors, or keep the headcount and cut named items.':
    'Trình bày các phương án kèm chi phí: tuyển hai người, tuyển một người cùng nhân sự thuê ngoài, hoặc giữ nguyên số người và cắt những mục cụ thể.',
  'Make the decision easy and explicit: if the budget stays frozen, here is exactly what slips and when.':
    'Làm cho quyết định dễ và rõ ràng: nếu ngân sách vẫn đóng băng, đây chính xác là cái gì sẽ trượt và khi nào.',
  'Asking for more people because the team feels overworked, with no link to outcomes or alternatives.':
    'Xin thêm người vì đội thấy quá tải, mà không gắn với kết quả hay phương án thay thế.',
  'Another team that you depend on keeps missing their commitments to you. What do you do?':
    'Một đội khác mà bạn phụ thuộc liên tục trễ cam kết với bạn. Bạn làm gì?',
  'Understand their constraints first: their priorities, capacity and what they were told; the problem is often priorities, not people.':
    'Hiểu ràng buộc của họ trước: ưu tiên, năng lực và những gì họ được giao; vấn đề thường là ưu tiên chứ không phải con người.',
  'Make the dependency explicit and visible: a clear request, an owner, a date, and a shared tracker both teams look at.':
    'Làm cho sự phụ thuộc tường minh và nhìn thấy được: yêu cầu rõ, người chịu trách nhiệm, ngày hạn và một bảng theo dõi chung cả hai đội cùng xem.',
  "Build a relationship with the other team's lead and agree on a regular sync, rather than escalating by default.":
    'Xây quan hệ với trưởng nhóm của đội kia và thống nhất buổi đồng bộ định kỳ, thay vì mặc định leo thang.',
  'Reduce the dependency: contribute the change yourself, use an interface or a stub, or build around the gap.':
    'Giảm sự phụ thuộc: tự đóng góp thay đổi, dùng interface hoặc stub, hoặc xây vòng quanh khoảng trống.',
  'If it still fails, escalate with facts and the business impact, jointly where possible, and ask for a decision on priority.':
    'Nếu vẫn thất bại, leo thang với sự kiện và tác động kinh doanh, cùng nhau nếu có thể, và xin quyết định về ưu tiên.',
  'Sending an angry message to their manager first, or planning your schedule as if the dependency will arrive on time.':
    'Gửi tin nhắn giận dữ cho quản lý của họ trước, hoặc lập lịch như thể sự phụ thuộc sẽ đến đúng hạn.',
  'How do you run effective one-to-one meetings?': 'Bạn tổ chức các buổi 1:1 hiệu quả như thế nào?',
  "Hold them regularly (weekly or fortnightly), keep the slot even when busy, and treat it as the report's meeting, not the manager's status update.":
    'Tổ chức đều đặn (hằng tuần hoặc hai tuần một lần), giữ lịch kể cả khi bận, và coi đó là buổi của người báo cáo, không phải buổi cập nhật trạng thái của quản lý.',
  'Let them set the agenda and talk most of the time; ask open questions about blockers, energy, workload and what they want to learn.':
    'Để họ đặt chương trình và nói phần lớn thời gian; hỏi câu hỏi mở về vướng mắc, năng lượng, khối lượng việc và điều họ muốn học.',
  'Cover three layers over time: current work, feedback in both directions, and long-term career growth.':
    'Bao quát ba tầng theo thời gian: công việc hiện tại, phản hồi hai chiều và phát triển nghề nghiệp dài hạn.',
  'Keep shared notes and follow through on actions; broken follow-ups destroy trust faster than skipped meetings.':
    'Giữ ghi chú chung và làm đến nơi các việc đã hẹn; hứa mà không làm phá hủy niềm tin nhanh hơn việc bỏ buổi họp.',
  'Use the time to notice early signs of burnout, conflict or disengagement, and ask what you could do better as a manager.':
    'Dùng thời gian này để nhận ra sớm dấu hiệu kiệt sức, xung đột hoặc mất gắn kết, và hỏi bạn có thể làm tốt hơn điều gì với tư cách quản lý.',
  'Turning the 1:1 into a status report, or cancelling it whenever a deadline is near.':
    'Biến buổi 1:1 thành báo cáo trạng thái, hoặc hủy nó mỗi khi gần hạn chót.',
  'How do you motivate people on your team when you cannot give raises or promotions?':
    'Làm sao bạn tạo động lực cho đội khi bạn không thể tăng lương hay thăng chức?',
  'Learn what motivates each person: some want mastery, some autonomy, some impact, some stability; ask rather than assume.':
    'Tìm hiểu điều thúc đẩy từng người: người muốn làm chủ chuyên môn, người muốn tự chủ, người muốn tạo tác động, người muốn ổn định; hãy hỏi thay vì giả định.',
  'Give meaningful work: a clear purpose, connection to customers, and ownership of a problem rather than a list of tickets.':
    'Giao công việc có ý nghĩa: mục đích rõ ràng, kết nối với khách hàng và quyền làm chủ một vấn đề thay vì một danh sách ticket.',
  'Grow people through stretch assignments, learning time, conference or course budgets, and chances to lead or mentor.':
    'Phát triển con người qua các nhiệm vụ thử thách, thời gian học, ngân sách hội thảo hoặc khóa học và cơ hội dẫn dắt hay kèm cặp.',
  'Recognise specific contributions promptly and publicly, in a sincere way that names the impact.':
    'Ghi nhận các đóng góp cụ thể kịp thời và công khai, một cách chân thành và nêu rõ tác động.',
  'Remove demotivators: unclear priorities, constant rework, bureaucracy and unfair treatment.':
    'Loại bỏ các yếu tố làm nản chí: ưu tiên không rõ, làm lại liên tục, thủ tục rườm rà và đối xử không công bằng.',
  'Believing a pizza party or a thank-you email can replace fair pay, clear priorities and real growth.':
    'Tin rằng một bữa pizza hay email cảm ơn có thể thay thế lương công bằng, ưu tiên rõ ràng và sự phát triển thật sự.',
  'How do you decide who gets promoted, and how do you handle someone who is not promoted?':
    'Bạn quyết định ai được thăng chức như thế nào, và xử lý người không được thăng chức ra sao?',
  'Base promotion on sustained performance at the next level, shown over time, against a written career ladder, not on tenure or potential alone.':
    'Dựa việc thăng chức vào hiệu quả bền vững ở cấp tiếp theo được thể hiện theo thời gian, đối chiếu với khung nghề nghiệp bằng văn bản, không chỉ dựa vào thâm niên hay tiềm năng.',
  'Gather evidence of scope, impact and behaviours, and calibrate with other managers so standards are consistent across teams.':
    'Thu thập bằng chứng về phạm vi, tác động và hành vi, và hiệu chỉnh với các quản lý khác để tiêu chuẩn nhất quán giữa các đội.',
  'Talk about growth long before the cycle: tell people what the next level needs and give them opportunities to demonstrate it.':
    'Nói về sự phát triển từ rất sớm trước kỳ xét: cho mọi người biết cấp tiếp theo cần gì và tạo cơ hội để họ chứng minh.',
  'When someone is not promoted, deliver the decision personally and soon, with specific reasons, a concrete plan and timeline, and your support.':
    'Khi ai đó không được thăng chức, đích thân thông báo sớm, kèm lý do cụ thể, kế hoạch và mốc thời gian rõ ràng, cùng sự hỗ trợ của bạn.',
  'Never let it come as a surprise, and follow through on the plan; if the person is ready and the company is blocking, be honest about that too.':
    'Đừng để nó thành bất ngờ, và thực hiện đúng kế hoạch; nếu người đó đã sẵn sàng mà công ty cản trở thì cũng hãy trung thực về điều đó.',
  'Promoting the person who asks the loudest, or telling someone "maybe next year" with no specifics.':
    'Thăng chức cho người đòi to nhất, hoặc nói "có lẽ năm sau" với ai đó mà không có chi tiết cụ thể.',
  'A strong senior engineer wants to grow but does not want to become a manager. What do you offer?':
    'Một kỹ sư senior giỏi muốn phát triển nhưng không muốn làm quản lý. Bạn đề xuất gì?',
  'Make the individual contributor path real: staff or principal levels with comparable pay and status, not a consolation prize.':
    'Làm cho con đường chuyên môn trở nên thật: các cấp staff hoặc principal với lương và vị thế tương đương, không phải phần thưởng an ủi.',
  'Define what growth looks like at that level: scope across teams, technical direction, mentoring, and influence rather than only more code.':
    'Định nghĩa phát triển ở cấp đó trông ra sao: phạm vi xuyên các đội, định hướng kỹ thuật, kèm cặp và ảnh hưởng, không chỉ viết nhiều mã hơn.',
  'Give real opportunities: lead a cross-team technical initiative, own an architecture area, write design docs, represent engineering to partners.':
    'Cho cơ hội thật: dẫn một sáng kiến kỹ thuật liên đội, sở hữu một mảng kiến trúc, viết design doc, đại diện kỹ thuật làm việc với đối tác.',
  'Let them try leadership without commitment (tech lead for a project, mentoring) so they can learn what they like.':
    'Cho họ thử vai trò dẫn dắt mà không ràng buộc (tech lead cho một dự án, kèm cặp) để họ biết mình thích điều gì.',
  'Watch for the trap of rewarding them with ever more firefighting; protect time for growth and set goals together.':
    'Tránh cái bẫy thưởng cho họ bằng ngày càng nhiều việc chữa cháy; bảo vệ thời gian cho phát triển và đặt mục tiêu cùng nhau.',
  "Saying the only way up is management, or leaving them as the team's permanent problem-solver without growth.":
    'Nói con đường duy nhất đi lên là quản lý, hoặc để họ làm người giải quyết sự cố vĩnh viễn của đội mà không có phát triển.',
  'How do you delegate without micromanaging, and without dumping?':
    'Làm sao bạn giao việc mà không kiểm soát vi mô, và cũng không "ném" việc?',
  "Match the task to the person's skill and growth goals, and be explicit about the desired outcome, constraints, deadline and level of authority.":
    'Khớp công việc với kỹ năng và mục tiêu phát triển của người đó, và nói rõ kết quả mong muốn, ràng buộc, hạn chót và mức quyền hạn.',
  'Delegate the problem, not the method: agree on what good looks like and let them choose how.':
    'Giao vấn đề chứ không giao phương pháp: thống nhất thế nào là tốt và để họ chọn cách làm.',
  'Agree on check-in points and signals up front (a design review, a half-way demo) rather than hovering.':
    'Thống nhất trước các điểm kiểm tra và tín hiệu (review thiết kế, demo giữa chặng) thay vì lảng vảng bên cạnh.',
  'Stay available and accountable: they own the work, you own the outcome, so give support and context when they ask.':
    'Luôn sẵn sàng và có trách nhiệm: họ sở hữu công việc, bạn sở hữu kết quả, nên hỗ trợ và cung cấp bối cảnh khi họ cần.',
  'Accept a different way of doing it, give feedback afterwards, and credit them publicly for the result.':
    'Chấp nhận cách làm khác, góp ý sau đó và ghi nhận công khai thành quả của họ.',
  'Handing over the task with no context and then taking it back at the first sign of a mistake.':
    'Giao việc mà không có bối cảnh rồi giành lại ngay khi thấy dấu hiệu sai sót đầu tiên.',
  'How do you onboard a new engineer so they are productive and feel welcome?':
    'Làm sao bạn đưa một kỹ sư mới vào làm việc để họ hiệu quả và cảm thấy được chào đón?',
  'Prepare before day one: laptop, accounts, access, a buddy, and a written plan for the first 30, 60 and 90 days.':
    'Chuẩn bị trước ngày đầu: laptop, tài khoản, quyền truy cập, một người đồng hành và kế hoạch bằng văn bản cho 30, 60 và 90 ngày đầu.',
  'Make the first week about context: the product, customers, architecture overview, team norms, and who to ask for what.':
    'Dành tuần đầu cho bối cảnh: sản phẩm, khách hàng, tổng quan kiến trúc, quy tắc của đội và hỏi ai về việc gì.',
  'Get a real change into production in the first week or two (a small, safe task) to build confidence and exercise the whole pipeline.':
    'Đưa một thay đổi thật lên production trong tuần hoặc hai tuần đầu (việc nhỏ, an toàn) để xây dựng sự tự tin và chạy thử toàn bộ pipeline.',
  'Keep onboarding documentation alive: ask each newcomer to fix whatever was wrong or missing.':
    'Giữ tài liệu onboarding luôn mới: nhờ mỗi người mới sửa những gì sai hoặc thiếu.',
  'Check in often: weekly 1:1s, a 30-60-90 review, and ask what was confusing, so you improve the process.':
    'Hỏi thăm thường xuyên: 1:1 hằng tuần, buổi xem lại 30-60-90 và hỏi điều gì gây bối rối, để cải thiện quy trình.',
  'Pointing them to a repository and a wiki page from two years ago, then leaving them alone for a week.':
    'Chỉ cho họ một repository và một trang wiki từ hai năm trước rồi để họ một mình cả tuần.',
  'A serious production incident is in progress. What is your role as the engineering manager?':
    'Một sự cố production nghiêm trọng đang diễn ra. Vai trò của bạn với tư cách quản lý kỹ thuật là gì?',
  'Make sure there is an incident commander and clear roles (lead, communicator, scribe); usually you take the communication or coordination role, not the keyboard.':
    'Bảo đảm có một incident commander và các vai trò rõ ràng (người dẫn, người truyền thông, người ghi chép); thường bạn giữ vai trò truyền thông hoặc điều phối, không phải người gõ lệnh.',
  'Protect the responders from noise: be the single channel to executives and customers, and keep the technical thread focused.':
    'Bảo vệ người xử lý khỏi nhiễu: là kênh duy nhất tới lãnh đạo và khách hàng, và giữ cho luồng kỹ thuật tập trung.',
  'Prioritise restoring service over finding the root cause: roll back, fail over or disable a feature first, investigate afterwards.':
    'Ưu tiên khôi phục dịch vụ hơn tìm nguyên nhân gốc: rollback, failover hoặc tắt tính năng trước, điều tra sau.',
  'Communicate on a regular rhythm with what is known, what is not, and when the next update comes, even if there is no news.':
    'Truyền thông theo nhịp đều đặn với điều đã biết, điều chưa biết và khi nào có cập nhật tiếp theo, kể cả khi chưa có tin.',
  'Look after people: rotate tired responders, keep a calm tone, and follow up with a blameless post-mortem.':
    'Chăm sóc con người: luân phiên người mệt, giữ giọng điệu bình tĩnh và tiếp nối bằng một post-mortem không đổ lỗi.',
  'Jumping into the terminal to debug, or demanding updates every five minutes from the people trying to fix it.':
    'Lao vào terminal để gỡ lỗi, hoặc đòi cập nhật mỗi năm phút từ những người đang cố sửa.',
  'How do you run a blameless post-mortem that leads to real improvement?':
    'Làm sao bạn tổ chức một post-mortem không đổ lỗi dẫn tới cải thiện thật sự?',
  'Set the tone: the goal is learning how the system allowed the failure, not finding who to punish; people did what made sense at the time.':
    'Đặt tông: mục tiêu là học xem hệ thống đã cho phép lỗi xảy ra thế nào, không phải tìm người để phạt; mọi người đã làm điều hợp lý tại thời điểm đó.',
  'Build a factual timeline first (detection, response, mitigation), using logs and chat history.':
    'Dựng trước dòng thời gian khách quan (phát hiện, phản ứng, giảm thiểu), dùng log và lịch sử trò chuyện.',
  'Ask "how" and "why" several levels deep, looking at contributing factors (process, tooling, alerts, assumptions), not a single root cause or a person.':
    'Hỏi "như thế nào" và "vì sao" nhiều tầng, nhìn vào các yếu tố góp phần (quy trình, công cụ, cảnh báo, giả định), không phải một nguyên nhân gốc duy nhất hay một con người.',
  'End with a few concrete actions, each with an owner and a date, ranked by impact and tracked until done.':
    'Kết thúc bằng vài hành động cụ thể, mỗi hành động có người phụ trách và ngày hạn, xếp theo tác động và được theo dõi tới khi xong.',
  'Share the write-up widely, so other teams learn, and review the action items in later meetings.':
    'Chia sẻ bản ghi rộng rãi để các đội khác cùng học, và xem lại các hành động ở các buổi họp sau.',
  'Concluding "human error" and retraining the engineer, with no changes to the system that made the mistake easy.':
    'Kết luận "lỗi con người" và đào tạo lại kỹ sư, mà không thay đổi hệ thống khiến sai sót dễ xảy ra.',
  'The same kind of incident happens twice. What does that tell you about your process?':
    'Cùng một loại sự cố xảy ra hai lần. Điều đó nói gì về quy trình của bạn?',
  'Your team keeps shipping bugs to production. How do you improve quality?':
    'Đội của bạn liên tục đưa lỗi lên production. Bạn cải thiện chất lượng như thế nào?',
  'Find out where bugs come from using data: classify recent defects by cause (requirements, logic, regression, integration, config).':
    'Tìm xem lỗi đến từ đâu bằng dữ liệu: phân loại các lỗi gần đây theo nguyên nhân (yêu cầu, logic, hồi quy, tích hợp, cấu hình).',
  'Strengthen the safety net: automated tests at the right levels, code review standards, CI that blocks failing builds.':
    'Củng cố lưới an toàn: test tự động ở đúng tầng, chuẩn review mã, CI chặn bản build lỗi.',
  'Shorten the feedback loop and the blast radius: small changes, feature flags, canary releases, quick rollback, good monitoring.':
    'Rút ngắn vòng phản hồi và phạm vi ảnh hưởng: thay đổi nhỏ, feature flag, phát hành canary, rollback nhanh, giám sát tốt.',
  'Address pressure: quality drops when people are rushed, so protect time for testing and agree on a definition of done.':
    'Giải quyết áp lực: chất lượng giảm khi mọi người bị hối, nên bảo vệ thời gian kiểm thử và thống nhất định nghĩa hoàn thành.',
  "Make quality the team's habit, not a QA gate: track escaped defects and change failure rate, and celebrate improvement.":
    'Biến chất lượng thành thói quen của cả đội, không phải cổng QA: theo dõi lỗi lọt và tỷ lệ thay đổi gây lỗi, và ăn mừng sự cải thiện.',
  'Adding a manual sign-off step for every release, which slows delivery but does not stop the bugs.':
    'Thêm bước duyệt thủ công cho mọi lần phát hành, làm chậm giao hàng mà không ngăn được lỗi.',
  'The on-call rotation is burning people out. What do you change?':
    'Lịch trực on-call đang làm mọi người kiệt sức. Bạn thay đổi gì?',
  'Measure the load: pages per shift, night-time pages, time to resolve, and which alerts repeat.':
    'Đo gánh nặng: số cảnh báo mỗi ca, cảnh báo ban đêm, thời gian xử lý và những cảnh báo lặp lại.',
  'Reduce noise: delete or fix alerts that are not actionable, and page only on user impact.':
    'Giảm nhiễu: xóa hoặc sửa các cảnh báo không hành động được, và chỉ gọi người khi có ảnh hưởng tới người dùng.',
  'Fix the sources: recurring incidents get engineering time ahead of new features; add runbooks and automation for common fixes.':
    'Sửa tận nguồn: các sự cố tái diễn được ưu tiên thời gian kỹ thuật trước tính năng mới; thêm runbook và tự động hóa cho các cách sửa phổ biến.',
  'Make the rotation fair and sustainable: enough people, follow-the-sun if possible, compensation or time off after bad nights, clear escalation.':
    'Làm lịch trực công bằng và bền vững: đủ người, theo mặt trời nếu có thể, bù lương hoặc nghỉ sau đêm tồi tệ, đường leo thang rõ ràng.',
  'Share the load with the people who build the code (you build it, you run it), with support from a platform team where needed.':
    'Chia sẻ gánh nặng với những người viết mã (ai xây thì ai vận hành), kèm hỗ trợ từ đội nền tảng khi cần.',
  'Telling the team that on-call is part of the job and burnout is a personal resilience issue.':
    'Nói với đội rằng trực on-call là một phần công việc và kiệt sức là vấn đề sức bền cá nhân.',
  'A release has a serious bug right after deployment. Do you roll back or fix forward, and how do you decide?':
    'Một bản phát hành có lỗi nghiêm trọng ngay sau khi triển khai. Bạn rollback hay sửa tiếp (fix forward), và quyết định thế nào?',
  'Default to the fastest safe way to stop the harm: if rollback is quick and safe, do it first and investigate calmly.':
    'Mặc định chọn cách an toàn nhanh nhất để chặn thiệt hại: nếu rollback nhanh và an toàn, làm trước rồi điều tra bình tĩnh.',
  'Check what blocks rollback: a database migration already applied, a data format change, or messages already published.':
    'Kiểm tra điều gì chặn rollback: migration cơ sở dữ liệu đã áp dụng, thay đổi định dạng dữ liệu hoặc tin nhắn đã phát.',
  'Fix forward only when the fix is small, well understood and quicker than rollback, and the change cannot be undone safely.':
    'Chỉ sửa tiếp khi bản sửa nhỏ, hiểu rõ và nhanh hơn rollback, và thay đổi không thể hoàn tác an toàn.',
  'Use a feature flag when available: turning the flag off is the fastest rollback.':
    'Dùng feature flag khi có: tắt flag là cách rollback nhanh nhất.',
  'Afterwards, make future releases easier to reverse: backward-compatible migrations, canary deploys and tested rollback.':
    'Sau đó, làm cho các bản phát hành sau dễ đảo ngược hơn: migration tương thích ngược, triển khai canary và rollback đã được kiểm thử.',
  'Debugging live in production for two hours while customers are affected, because rolling back feels like admitting failure.':
    'Gỡ lỗi trực tiếp trên production suốt hai giờ khi khách hàng đang bị ảnh hưởng, vì rollback có cảm giác như thừa nhận thất bại.',
  'How do you build a team culture of ownership and learning?':
    'Làm sao bạn xây dựng văn hóa làm chủ và học hỏi trong đội?',
  'Model it yourself: admit your own mistakes, say "I do not know", ask for feedback, and show how you learn.':
    'Làm gương trước: nhận sai sót của mình, nói "tôi không biết", xin phản hồi và cho thấy bạn học thế nào.',
  'Build psychological safety: respond to bad news with curiosity, thank people for raising problems, never punish honesty.':
    'Xây dựng an toàn tâm lý: đón tin xấu bằng sự tò mò, cảm ơn người nêu vấn đề, không bao giờ phạt sự trung thực.',
  'Give ownership with context: teams own outcomes (a service, a metric), with the authority to decide how.':
    'Giao quyền làm chủ cùng bối cảnh: đội sở hữu kết quả (một dịch vụ, một chỉ số), với quyền quyết định cách làm.',
  'Make learning routine: blameless post-mortems, retrospectives that produce actions, demos, reading groups and time for experiments.':
    'Biến việc học thành thói quen: post-mortem không đổ lỗi, retrospective tạo ra hành động, demo, nhóm đọc và thời gian cho thử nghiệm.',
  'Reinforce through what you reward, promote and tolerate; values written on the wall mean little if behaviour contradicts them.':
    'Củng cố qua điều bạn thưởng, thăng chức và dung thứ; giá trị viết trên tường chẳng có nghĩa nếu hành vi mâu thuẫn với chúng.',
  'Listing values on a slide and expecting culture to follow, while punishing anyone who reports a mistake.':
    'Liệt kê giá trị trên một slide và mong văn hóa tự theo, trong khi phạt bất kỳ ai báo cáo sai sót.',
  'Your team has grown from 6 to 14 people and communication is breaking down. How do you restructure it?':
    'Đội của bạn tăng từ 6 lên 14 người và giao tiếp đang đổ vỡ. Bạn tái cấu trúc thế nào?',
  'Diagnose first: where is the friction (stand-ups too long, unclear ownership, merge conflicts, many dependencies, the manager as a bottleneck)?':
    'Chẩn đoán trước: ma sát nằm ở đâu (stand-up quá dài, quyền sở hữu không rõ, xung đột merge, nhiều phụ thuộc, quản lý là điểm nghẽn)?',
  'Split into smaller stream-aligned teams of roughly five to nine, each owning a clear slice of the product or system end to end.':
    'Tách thành các đội nhỏ hơn theo luồng giá trị, khoảng năm đến chín người, mỗi đội sở hữu một phần rõ ràng của sản phẩm hoặc hệ thống từ đầu đến cuối.',
  'Split along business domains and architecture seams, not by technical layer, so each team can deliver without waiting for others.':
    'Tách theo miền nghiệp vụ và đường ranh kiến trúc, không theo tầng kỹ thuật, để mỗi đội giao hàng mà không phải chờ đội khác.',
  'Name a clear lead for each team, and agree on interfaces: APIs, working agreements, shared practices, and a place for cross-team decisions.':
    'Chỉ định trưởng nhóm rõ ràng cho mỗi đội và thống nhất giao diện làm việc: API, thỏa thuận làm việc, thực hành chung và nơi ra quyết định liên đội.',
  'Involve the team in the design, explain the why, and review after a quarter; people accept structure they helped shape.':
    'Cho đội tham gia thiết kế, giải thích lý do và xem lại sau một quý; người ta chấp nhận cấu trúc mà họ góp phần tạo nên.',
  'Splitting by technical layer (front end team, back end team, database team), so every feature needs three teams.':
    'Tách theo tầng kỹ thuật (đội front end, đội back end, đội cơ sở dữ liệu), khiến mỗi tính năng cần ba đội.',
  'What changes when you move from tech lead to engineering manager?':
    'Điều gì thay đổi khi bạn chuyển từ tech lead sang quản lý kỹ thuật?',
  'Your output changes from your own code to the output of the team: success means they succeed, not that you write the best code.':
    'Sản phẩm của bạn chuyển từ mã của chính bạn sang kết quả của cả đội: thành công nghĩa là họ thành công, không phải bạn viết mã giỏi nhất.',
  'Your time goes to people (1:1s, feedback, hiring, growth), clarity (priorities, context) and removing obstacles, with little or no time for deep coding.':
    'Thời gian của bạn dành cho con người (1:1, phản hồi, tuyển dụng, phát triển), sự rõ ràng (ưu tiên, bối cảnh) và gỡ vướng mắc, với rất ít hoặc không còn thời gian code sâu.',
  'Feedback loops are slower and fuzzier: you will not get the quick satisfaction of green tests, so you need new ways of measuring progress.':
    'Vòng phản hồi chậm và mờ hơn: bạn sẽ không có niềm vui nhanh của test xanh, nên cần cách đo tiến triển mới.',
  'You must have hard conversations about performance, pay and priorities, and hold confidential information without sharing it.':
    'Bạn phải có những cuộc trò chuyện khó về hiệu suất, lương và ưu tiên, và giữ thông tin mật mà không chia sẻ.',
  'It is a career change, not a promotion: try it with a reversible trial, find a mentor, and remember going back to an engineering path is legitimate.':
    'Đó là chuyển đổi nghề nghiệp, không chỉ là thăng chức: hãy thử với giai đoạn có thể đảo ngược, tìm người cố vấn, và nhớ rằng quay lại con đường kỹ thuật là hoàn toàn chính đáng.',
  'Continuing to be the best coder and the main code reviewer, becoming a bottleneck, and neglecting the people side.':
    'Tiếp tục là người code giỏi nhất và là reviewer chính, trở thành điểm nghẽn, và bỏ bê khía cạnh con người.',
  'You want to introduce a new process (for example code review rules or on-call) and the team resists. What do you do?':
    'Bạn muốn áp dụng một quy trình mới (ví dụ quy tắc review mã hoặc trực on-call) và đội phản đối. Bạn làm gì?',
  'Listen to the resistance: it often contains real information about past failures, extra workload or lack of trust.':
    'Lắng nghe sự phản đối: nó thường chứa thông tin thật về những thất bại trước đây, khối lượng việc tăng thêm hoặc thiếu tin tưởng.',
  'Explain the problem and the why before the solution, and show evidence (incidents, cycle times) that the problem is real.':
    'Giải thích vấn đề và lý do trước giải pháp, và cho thấy bằng chứng (sự cố, cycle time) rằng vấn đề có thật.',
  'Co-design the details with the people affected, and start small: a time-boxed pilot with clear success criteria.':
    'Cùng thiết kế chi tiết với những người bị ảnh hưởng và bắt đầu nhỏ: thử nghiệm có thời hạn với tiêu chí thành công rõ ràng.',
  'Review honestly after the pilot: keep what helps, drop what does not, and say so publicly.':
    'Xem lại trung thực sau thử nghiệm: giữ cái có ích, bỏ cái không, và nói công khai điều đó.',
  'Keep the cost low (tools, templates, automation), and lead by example by following the process yourself.':
    'Giữ chi phí thấp (công cụ, mẫu, tự động hóa) và làm gương bằng cách tự mình tuân theo quy trình.',
  'Announcing the new rules by email as a mandate and treating objections as lack of discipline.':
    'Công bố quy tắc mới qua email như một mệnh lệnh và coi phản đối là thiếu kỷ luật.',
  'Tell me about a time you failed.': 'Hãy kể về một lần bạn thất bại.',
  'Choose a real failure with genuine stakes, not a disguised strength such as "I work too hard".':
    'Chọn một thất bại thật có hậu quả thật, không phải điểm mạnh trá hình như "tôi làm việc quá chăm".',
  'Set the scene briefly (situation, your role, the goal), then say clearly what you did wrong, with "I", not "we" or "the process".':
    'Dựng bối cảnh ngắn gọn (tình huống, vai trò của bạn, mục tiêu), rồi nói rõ bạn đã làm sai gì, dùng "tôi", không phải "chúng tôi" hay "quy trình".',
  'Describe the consequence honestly and what you did right away to limit the damage and inform people.':
    'Mô tả hậu quả một cách trung thực và việc bạn đã làm ngay để hạn chế thiệt hại và thông báo cho mọi người.',
  'Spend the most time on what you learned and the concrete habit or system you changed afterwards.':
    'Dành nhiều thời gian nhất cho điều bạn đã học và thói quen hay hệ thống cụ thể bạn đã thay đổi sau đó.',
  'Show a later situation where you applied the lesson and it made a difference.':
    'Cho thấy một tình huống sau đó bạn áp dụng bài học và nó tạo ra khác biệt.',
  'Blaming other people or circumstances, or telling a trivial failure with no real learning.':
    'Đổ lỗi cho người khác hoặc hoàn cảnh, hoặc kể một thất bại tầm thường không có bài học thật.',
  'What would you do differently if the same situation came up tomorrow?':
    'Nếu tình huống đó xảy ra lại vào ngày mai, bạn sẽ làm khác điều gì?',
  'Tell me about a mistake of yours that reached production. How did you handle it?':
    'Hãy kể về một sai sót của bạn đã lọt lên production. Bạn xử lý thế nào?',
  'Show speed and ownership in the first minutes: you reported it yourself and did not wait to be discovered.':
    'Cho thấy tốc độ và tinh thần chịu trách nhiệm trong những phút đầu: bạn tự báo cáo, không chờ bị phát hiện.',
  'Describe the order of actions: stop the harm (roll back or disable), communicate to affected people, then diagnose.':
    'Mô tả thứ tự hành động: chặn thiệt hại (rollback hoặc tắt), thông báo cho người bị ảnh hưởng, rồi mới chẩn đoán.',
  'Quantify the impact (users affected, duration, cost) so the story has real scale.':
    'Định lượng tác động (số người dùng bị ảnh hưởng, thời lượng, chi phí) để câu chuyện có quy mô thật.',
  'Explain the root cause in terms of both your mistake and the gap in the system that let it through (missing test, no alert).':
    'Giải thích nguyên nhân gốc ở cả sai sót của bạn lẫn kẽ hở của hệ thống để nó lọt qua (thiếu test, không có cảnh báo).',
  'Finish with the lasting fix you drove, such as a new test, a safer deploy step or a runbook.':
    'Kết thúc bằng bản sửa lâu dài bạn đã thúc đẩy, như test mới, bước triển khai an toàn hơn hoặc runbook.',
  "Describing the incident as bad luck or someone else's review failure, and focusing only on the technical details.":
    'Mô tả sự cố như xui rủi hoặc do review của người khác bỏ sót, và chỉ tập trung vào chi tiết kỹ thuật.',
  'Tell me about a project that did not go as planned.':
    'Hãy kể về một dự án không diễn ra như kế hoạch.',
  'State the original goal and plan, then when and how you first noticed it going off track.':
    'Nêu mục tiêu và kế hoạch ban đầu, rồi khi nào và bằng cách nào bạn lần đầu nhận thấy nó lệch hướng.',
  'Be clear about your own part: what you overestimated, assumed or did not raise early enough.':
    'Nói rõ phần của chính bạn: điều bạn đã đánh giá quá cao, giả định hay không nêu ra đủ sớm.',
  'Show what you did once you saw the problem: raised it, re-planned, cut scope, asked for help.':
    'Cho thấy bạn đã làm gì khi thấy vấn đề: nêu ra, lập lại kế hoạch, cắt phạm vi, xin giúp đỡ.',
  'Give the real outcome, even if partial or negative, and what the team or business got from it anyway.':
    'Nêu kết quả thật, kể cả khi chỉ một phần hoặc tiêu cực, và điều đội hay doanh nghiệp vẫn nhận được từ đó.',
  'Name a specific practice you now use because of it, such as early risk spikes or regular checkpoints.':
    'Nêu một thực hành cụ thể bạn dùng từ đó, như spike rủi ro sớm hoặc các điểm kiểm tra định kỳ.',
  'Telling a story where everything failed because of management, requirements or other teams.':
    'Kể một câu chuyện trong đó mọi thứ thất bại vì ban quản lý, yêu cầu hay các đội khác.',
  'Tell me about feedback that was hard to hear. What did you do with it?':
    'Hãy kể về một lời phản hồi khó nghe. Bạn đã làm gì với nó?',
  'Pick feedback that was actually critical and relevant, and say honestly that your first reaction was uncomfortable.':
    'Chọn phản hồi thực sự mang tính phê bình và liên quan, và thành thật nói rằng phản ứng đầu tiên của bạn là khó chịu.',
  'Show how you managed that reaction: you listened, asked for examples, and thanked the person.':
    'Cho thấy bạn đã xử lý phản ứng đó thế nào: bạn lắng nghe, xin ví dụ và cảm ơn người góp ý.',
  'Explain how you checked whether it was true by looking for evidence and asking others.':
    'Giải thích bạn kiểm tra xem nó có đúng không như thế nào bằng cách tìm bằng chứng và hỏi người khác.',
  'Describe a concrete change you made with a timeline, and how you followed up with the person.':
    'Mô tả một thay đổi cụ thể bạn đã thực hiện cùng mốc thời gian, và cách bạn theo dõi lại với người đó.',
  'Close with the visible result, such as better reviews or a smoother relationship with that colleague.':
    'Kết thúc bằng kết quả nhìn thấy được, như review tốt hơn hoặc quan hệ êm hơn với đồng nghiệp đó.',
  'Giving feedback that was really praise ("they said I care too much") or arguing why the feedback was wrong.':
    'Kể phản hồi thực chất là lời khen ("họ nói tôi quan tâm quá nhiều") hoặc tranh luận rằng phản hồi đó sai.',
  'Tell me about a disagreement with a teammate and how you resolved it.':
    'Hãy kể về một lần bất đồng với đồng nghiệp và bạn giải quyết thế nào.',
  "Describe the disagreement fairly, including the other person's reasoning, in a way they would recognise.":
    'Mô tả bất đồng một cách công bằng, gồm cả lập luận của người kia, theo cách chính họ cũng nhận ra.',
  'Show you went to the person directly and early, not around them to a manager or to the team chat.':
    'Cho thấy bạn đến gặp trực tiếp và sớm, không đi vòng qua họ tới quản lý hay nhóm chat.',
  'Describe how you moved from positions to interests: what each of you was trying to protect or achieve.':
    'Mô tả cách bạn chuyển từ lập trường sang lợi ích: mỗi người đang cố bảo vệ hay đạt được điều gì.',
  'Explain how it was resolved: data, a small experiment, a compromise, or agreeing who decides.':
    'Giải thích nó được giải quyết ra sao: dữ liệu, một thử nghiệm nhỏ, thỏa hiệp, hoặc thống nhất ai quyết định.',
  'Mention the relationship afterwards; resolving a conflict well should leave trust intact or better.':
    'Nhắc đến mối quan hệ sau đó; giải quyết xung đột tốt nên để lại sự tin tưởng nguyên vẹn hoặc tốt hơn.',
  'Presenting a story where you were simply right and the other person was unreasonable and eventually gave in.':
    'Kể một câu chuyện trong đó bạn đơn giản là đúng còn người kia vô lý và cuối cùng phải nhượng bộ.',
  'What if the other person had refused to discuss it?': 'Nếu người kia từ chối bàn bạc thì sao?',
  "Tell me about a time you disagreed with your manager's decision.":
    'Hãy kể về một lần bạn không đồng ý với quyết định của quản lý.',
  'Show you raised the concern privately, respectfully and with evidence, not in front of the team.':
    'Cho thấy bạn nêu mối lo một cách riêng tư, tôn trọng và có bằng chứng, không phải trước mặt cả đội.',
  'Explain that you first tried to understand their context: what they knew that you did not.':
    'Giải thích rằng trước hết bạn cố hiểu bối cảnh của họ: điều họ biết mà bạn không biết.',
  'Describe your proposal and the trade-offs you showed, and be honest about whether you changed their mind.':
    'Mô tả đề xuất của bạn và các đánh đổi bạn đã trình bày, và trung thực về việc bạn có đổi được ý họ hay không.',
  'If the decision stood, show you committed fully and did not undermine it, while recording your concern.':
    'Nếu quyết định vẫn giữ nguyên, cho thấy bạn đã cam kết trọn vẹn và không phá ngầm, đồng thời ghi lại mối lo của mình.',
  'Say what the outcome showed, and what you learned about influencing upward.':
    'Nói kết quả cho thấy điều gì, và bạn học được gì về cách gây ảnh hưởng lên cấp trên.',
  'Saying you never disagree with your manager, or describing complaining to colleagues rather than raising it with the manager.':
    'Nói rằng bạn không bao giờ bất đồng với quản lý, hoặc kể việc phàn nàn với đồng nghiệp thay vì nêu với quản lý.',
  'Tell me about a time you worked with a difficult stakeholder.':
    'Hãy kể về một lần bạn làm việc với một bên liên quan khó tính.',
  'Describe the behaviour and the impact without labelling the person as "difficult" or "toxic".':
    'Mô tả hành vi và tác động mà không gán nhãn người đó là "khó tính" hay "độc hại".',
  'Show curiosity about their pressures and goals: what were they accountable for, and what were they afraid of?':
    'Cho thấy sự tò mò về áp lực và mục tiêu của họ: họ chịu trách nhiệm điều gì và sợ điều gì?',
  'Explain the specific steps you took to build trust: shorter updates, early previews, agreed success criteria.':
    'Giải thích các bước cụ thể bạn đã làm để xây tin tưởng: cập nhật ngắn hơn, xem trước sớm, tiêu chí thành công đã thống nhất.',
  "Show you kept your boundaries and your team's interests while staying professional.":
    'Cho thấy bạn giữ ranh giới và lợi ích của đội mình trong khi vẫn chuyên nghiệp.',
  'Give a measurable outcome, such as fewer escalations or the project delivered, and what you would repeat.':
    'Nêu kết quả đo được, như ít leo thang hơn hoặc dự án được giao, và điều bạn sẽ lặp lại.',
  'Venting about the stakeholder and describing their flaws, with no actions you took.':
    'Xả bực về bên liên quan và kể khuyết điểm của họ, mà không có hành động nào bạn đã làm.',
  'Tell me about a time you had to deliver bad news.': 'Hãy kể về một lần bạn phải báo tin xấu.',
  'Show the news was delivered early and directly, to the right person, not buried in a status report.':
    'Cho thấy tin được báo sớm và trực tiếp, tới đúng người, không bị chôn trong báo cáo trạng thái.',
  'Describe how you prepared: the facts, the impact, what you had already tried, and options with a recommendation.':
    'Mô tả cách bạn chuẩn bị: sự kiện, tác động, những gì đã thử và các phương án kèm khuyến nghị.',
  'Explain how you handled their reaction, including frustration, calmly and without defensiveness.':
    'Giải thích cách bạn xử lý phản ứng của họ, kể cả sự bực bội, một cách bình tĩnh và không phòng thủ.',
  'Be clear about who owned which part, including your own, without throwing colleagues under the bus.':
    'Nói rõ ai chịu phần nào, gồm cả phần của bạn, mà không đẩy đồng nghiệp ra làm bia đỡ đạn.',
  'End with what happened next and what you changed so that news of that kind comes earlier next time.':
    'Kết thúc bằng điều xảy ra sau đó và điều bạn thay đổi để tin loại đó đến sớm hơn lần sau.',
  'Describing a case where you softened the message so much that the listener did not realise how serious it was.':
    'Kể một trường hợp bạn làm nhẹ thông điệp đến mức người nghe không nhận ra mức độ nghiêm trọng.',
  'Tell me about a time you influenced a decision without having authority over the people involved.':
    'Hãy kể về một lần bạn tác động tới một quyết định mà không có quyền lực đối với những người liên quan.',
  'Define the outcome you wanted and who had the real decision power; map stakeholders and what each cared about.':
    'Xác định kết quả bạn muốn và ai thực sự có quyền quyết định; vẽ bản đồ các bên liên quan và điều mỗi người quan tâm.',
  'Show you built credibility first: helped them with something, did the homework, and used data or a prototype.':
    'Cho thấy bạn xây uy tín trước: giúp họ một việc, làm bài tập về nhà kỹ, dùng dữ liệu hoặc một prototype.',
  'Describe how you framed the proposal in terms of their goals, not yours, and found allies early.':
    'Mô tả cách bạn trình bày đề xuất theo mục tiêu của họ, không phải của bạn, và tìm đồng minh sớm.',
  'Be honest about resistance and how you handled objections, including what you changed in the proposal.':
    'Trung thực về sự phản đối và cách bạn xử lý các ý kiến phản bác, gồm cả điều bạn đã thay đổi trong đề xuất.',
  'Quantify the result, and give credit to the people who made it happen.':
    'Định lượng kết quả, và ghi công cho những người đã làm nó thành hiện thực.',
  'Describing how you escalated to a senior person who ordered the others, which is authority, not influence.':
    'Mô tả việc bạn leo thang lên người cấp cao ra lệnh cho những người khác, đó là quyền lực chứ không phải ảnh hưởng.',
  'What did you do when a key person kept saying no?':
    'Bạn làm gì khi một người then chốt cứ nói không?',
  'Tell me about a time you convinced your team to adopt a new technology or practice.':
    'Hãy kể về một lần bạn thuyết phục đội áp dụng một công nghệ hoặc thực hành mới.',
  'Start with the problem the team felt (slow builds, frequent incidents), not with the technology you liked.':
    'Bắt đầu từ vấn đề đội đang cảm nhận (build chậm, sự cố thường xuyên), không phải công nghệ bạn thích.',
  'Show you evaluated alternatives fairly and measured the cost of adoption, including training and migration.':
    'Cho thấy bạn đánh giá các phương án một cách công bằng và đo chi phí áp dụng, gồm đào tạo và di chuyển.',
  'Explain how you proved value cheaply: a time-boxed pilot with a clear metric on a low-risk project.':
    'Giải thích cách bạn chứng minh giá trị rẻ: thử nghiệm có hạn định thời gian với chỉ số rõ ràng trên dự án rủi ro thấp.',
  'Describe how you listened to sceptics and adapted, rather than pushing through.':
    'Mô tả cách bạn lắng nghe người hoài nghi và điều chỉnh, thay vì ép tiến hành.',
  'Report the adoption outcome honestly, including what did not work and what you would do differently.':
    'Báo cáo kết quả áp dụng một cách trung thực, gồm cả điều không hiệu quả và điều bạn sẽ làm khác.',
  'Saying you chose a technology because it was modern, and the team adopted it because you insisted.':
    'Nói bạn chọn công nghệ vì nó hiện đại, và đội áp dụng vì bạn khăng khăng.',
  'Tell me about a time you led a team or project through significant ambiguity or change.':
    'Hãy kể về một lần bạn dẫn dắt đội hoặc dự án vượt qua sự mơ hồ hoặc thay đổi lớn.',
  'Describe what was ambiguous or changing (direction, requirements, org structure) and why it mattered.':
    'Mô tả điều gì mơ hồ hoặc thay đổi (định hướng, yêu cầu, cơ cấu tổ chức) và vì sao nó quan trọng.',
  'Show you created clarity where you could: a written goal, a list of known and unknown items, and short planning horizons.':
    'Cho thấy bạn tạo sự rõ ràng ở chỗ có thể: mục tiêu bằng văn bản, danh sách điều đã biết và chưa biết, và các chân trời lập kế hoạch ngắn.',
  'Explain how you reduced risk by learning fast: experiments, spikes, early feedback from users.':
    'Giải thích cách bạn giảm rủi ro bằng cách học nhanh: thử nghiệm, spike, phản hồi sớm từ người dùng.',
  'Describe how you kept people informed and steady: frequent honest updates, including "we do not know yet".':
    'Mô tả cách bạn giữ cho mọi người được thông tin và vững tâm: cập nhật trung thực thường xuyên, gồm cả "chúng ta chưa biết".',
  'Give the result and what it taught you about operating without a full plan.':
    'Nêu kết quả và điều nó dạy bạn về việc vận hành khi không có kế hoạch đầy đủ.',
  'Waiting for the ambiguity to be resolved by someone else, or pretending to a certainty you did not have.':
    'Chờ người khác giải quyết sự mơ hồ, hoặc giả vờ có sự chắc chắn mà bạn không có.',
  'Tell me about an initiative you drove beyond your job description.':
    'Hãy kể về một sáng kiến bạn thúc đẩy vượt ra ngoài phạm vi công việc của mình.',
  'Show how you spotted the problem and why it mattered to the business, not only to you.':
    'Cho thấy bạn phát hiện vấn đề thế nào và vì sao nó quan trọng với doanh nghiệp, không chỉ với bạn.',
  'Explain how you got buy-in and time: a short proposal, a sponsor, and agreement on what you would not do.':
    'Giải thích cách bạn có được sự đồng thuận và thời gian: đề xuất ngắn, người bảo trợ và thống nhất điều bạn sẽ không làm.',
  'Describe how you balanced it with your main duties and brought others in rather than doing it all yourself.':
    'Mô tả cách bạn cân bằng với nhiệm vụ chính và lôi kéo người khác thay vì tự làm hết.',
  'Give measurable impact (time saved, incidents reduced, adoption) and whether it outlived your involvement.':
    'Nêu tác động đo được (thời gian tiết kiệm, sự cố giảm, mức áp dụng) và liệu nó còn tồn tại khi bạn rút ra.',
  'Describing a side project that only you cared about and that nobody used afterwards.':
    'Mô tả một dự án phụ chỉ mình bạn quan tâm và sau đó không ai dùng.',
  'Tell me about a time you had to deliver under a very tight deadline.':
    'Hãy kể về một lần bạn phải giao hàng với hạn chót rất gấp.',
  'Set the scene with the real constraint: why the date was fixed and what was at stake.':
    'Dựng bối cảnh với ràng buộc thật: vì sao ngày đó cố định và điều gì đang bị đe dọa.',
  'Show how you prioritised: what you cut or deferred, and how you agreed that with the people affected.':
    'Cho thấy bạn đã ưu tiên thế nào: điều gì bị cắt hoặc hoãn, và bạn thống nhất điều đó với những người bị ảnh hưởng ra sao.',
  'Explain how you kept quality where it mattered most (tests on the critical path, a rollback plan).':
    'Giải thích cách bạn giữ chất lượng ở nơi quan trọng nhất (test trên đường tới hạn, kế hoạch rollback).',
  'Describe how you communicated progress and risk while working, so there were no surprises.':
    'Mô tả cách bạn thông báo tiến độ và rủi ro trong lúc làm, để không có bất ngờ.',
  'Be honest about the cost (overtime, shortcuts) and what you did afterwards to repay it.':
    'Trung thực về cái giá (tăng ca, đường tắt) và việc bạn làm sau đó để trả nợ.',
  'Telling a hero story of working every night, which suggests poor planning and unhealthy habits.':
    'Kể câu chuyện anh hùng làm việc mỗi đêm, gợi ý lập kế hoạch kém và thói quen không lành mạnh.',
  'Tell me about a time you had several competing priorities. How did you decide what to do first?':
    'Hãy kể về một lần bạn có nhiều ưu tiên cạnh tranh nhau. Bạn quyết định làm việc nào trước ra sao?',
  'List the competing demands and who was asking for each, with the real deadline and impact of each.':
    'Liệt kê các yêu cầu cạnh tranh và ai đang đòi từng cái, cùng hạn chót và tác động thật của từng cái.',
  'Describe your decision criteria (customer impact, risk, dependency, cost of delay), not "what felt urgent".':
    'Mô tả tiêu chí quyết định của bạn (tác động tới khách hàng, rủi ro, phụ thuộc, chi phí trì hoãn), không phải "cái có vẻ khẩn".',
  'Show you checked your priorities with the people affected and told those who would wait.':
    'Cho thấy bạn kiểm tra thứ tự ưu tiên với những người bị ảnh hưởng và báo cho những ai phải chờ.',
  'Explain how you protected focus, for example by blocking time or limiting work in progress.':
    'Giải thích cách bạn bảo vệ sự tập trung, ví dụ bằng cách khóa thời gian hoặc giới hạn công việc đang làm.',
  'Close with the outcome of each priority and what you would do differently.':
    'Kết thúc bằng kết quả của từng ưu tiên và điều bạn sẽ làm khác đi.',
  'Saying you simply worked harder and did everything, with no prioritisation or conversation.':
    'Nói rằng bạn chỉ làm chăm hơn và làm hết, không có ưu tiên hay trao đổi.',
  'Tell me about a time you pushed back on a request or on scope.':
    'Hãy kể về một lần bạn phản đối một yêu cầu hoặc phạm vi công việc.',
  'Describe the request and why you believed it was unwise, with facts rather than a feeling.':
    'Mô tả yêu cầu và vì sao bạn tin nó không khôn ngoan, bằng sự kiện chứ không phải cảm giác.',
  'Show you understood the goal behind the request and proposed an alternative that served it.':
    'Cho thấy bạn hiểu mục tiêu đằng sau yêu cầu và đề xuất một phương án khác phục vụ mục tiêu đó.',
  'Explain how you communicated: respectfully, in the right setting, and with the cost of the options.':
    'Giải thích cách bạn truyền đạt: tôn trọng, đúng hoàn cảnh và kèm chi phí của các phương án.',
  'Be honest about the outcome, including a case where you did not win and still committed.':
    'Trung thực về kết quả, gồm cả trường hợp bạn không thắng mà vẫn cam kết.',
  'A story where you refused flatly, with no alternative and no effort to understand the other side.':
    'Câu chuyện trong đó bạn từ chối thẳng thừng, không có phương án thay thế và không cố hiểu phía bên kia.',
  'Tell me about the biggest technical decision you have made and how you made it.':
    'Hãy kể về quyết định kỹ thuật lớn nhất bạn từng đưa ra và bạn đã quyết định như thế nào.',
  'Explain the context and constraints: scale, team, deadline, existing systems, and the cost of getting it wrong.':
    'Giải thích bối cảnh và ràng buộc: quy mô, đội, hạn chót, hệ thống hiện có và cái giá nếu sai.',
  'Show you considered real alternatives (at least two) and the criteria used to compare them.':
    'Cho thấy bạn đã xét các phương án thật (ít nhất hai) và tiêu chí dùng để so sánh.',
  'Describe how you gathered input and evidence: peers, a prototype, benchmarks, an ADR for the record.':
    'Mô tả cách bạn thu thập ý kiến và bằng chứng: đồng nghiệp, prototype, benchmark, ADR để ghi lại.',
  'Be clear about the risks you accepted and how you planned to detect and reverse a wrong decision.':
    'Nói rõ các rủi ro bạn chấp nhận và cách bạn lên kế hoạch phát hiện và đảo ngược một quyết định sai.',
  'Give the results over time, with an honest look back at what you would decide differently now.':
    'Nêu kết quả theo thời gian, kèm cái nhìn lại trung thực về điều bạn sẽ quyết định khác bây giờ.',
  'Describing a technology choice made alone by preference, with no alternatives or measured outcome.':
    'Mô tả một lựa chọn công nghệ do một mình quyết theo sở thích, không có phương án thay thế hay kết quả đo được.',
  'How did you know it was the right decision?': 'Làm sao bạn biết đó là quyết định đúng?',
  'Tell me about a decision you had to make with incomplete information.':
    'Hãy kể về một quyết định bạn phải đưa ra khi thiếu thông tin.',
  'State what you knew, what you did not, and what the cost of waiting for more information would have been.':
    'Nêu điều bạn biết, điều bạn không biết và cái giá của việc chờ thêm thông tin.',
  'Show how you reduced uncertainty quickly: a spike, asking an expert, a small experiment.':
    'Cho thấy bạn giảm bất định nhanh thế nào: spike, hỏi chuyên gia, thử nghiệm nhỏ.',
  'Describe how you chose a reversible option, or built in a checkpoint to revisit the decision.':
    'Mô tả cách bạn chọn phương án có thể đảo ngược, hoặc đặt một điểm kiểm tra để xem lại quyết định.',
  'Explain how you communicated your assumptions so others could challenge them.':
    'Giải thích cách bạn truyền đạt các giả định để người khác có thể chất vấn.',
  'Be honest about what turned out right or wrong and how you adjusted.':
    'Trung thực về điều hóa ra đúng hay sai và cách bạn điều chỉnh.',
  'Saying you waited until all data was available, or that you went with your gut with no safeguards.':
    'Nói rằng bạn chờ có đủ dữ liệu, hoặc bạn chạy theo trực giác mà không có biện pháp bảo vệ.',
  'Tell me about a time you were wrong about a technical decision.':
    'Hãy kể về một lần bạn sai trong một quyết định kỹ thuật.',
  'Describe your original position and why it seemed reasonable at the time.':
    'Mô tả quan điểm ban đầu của bạn và vì sao lúc đó nó có vẻ hợp lý.',
  "Explain how you found out: data, an incident, or a colleague's challenge, and how you reacted to it.":
    'Giải thích bạn phát hiện thế nào: dữ liệu, một sự cố, hoặc lời phản biện của đồng nghiệp, và bạn phản ứng ra sao.',
  'Show you said so openly and changed course quickly rather than defending the sunk cost.':
    'Cho thấy bạn nói công khai và đổi hướng nhanh thay vì bảo vệ chi phí đã bỏ ra.',
  'Describe how you limited the damage and how you rebuilt trust with those who followed your lead.':
    'Mô tả cách bạn hạn chế thiệt hại và xây lại niềm tin với những người đã theo bạn.',
  'State the lasting lesson, such as a new habit of validating assumptions earlier.':
    'Nêu bài học lâu dài, như thói quen mới kiểm chứng giả định sớm hơn.',
  "Choosing an example where you were only partly wrong, or where the wrong decision was really someone else's.":
    'Chọn ví dụ mà bạn chỉ sai một phần, hoặc quyết định sai thực ra là của người khác.',
  'Tell me about a time you improved a system or reduced technical debt in a way that mattered to the business.':
    'Hãy kể về một lần bạn cải thiện hệ thống hoặc giảm nợ kỹ thuật theo cách có ý nghĩa với doanh nghiệp.',
  'Show how you found the problem and measured its cost, such as slow deploys, incidents or developer time lost.':
    'Cho thấy bạn tìm ra vấn đề và đo chi phí của nó thế nào, như triển khai chậm, sự cố hoặc thời gian lập trình viên bị mất.',
  'Explain how you made the case and got time on the roadmap, in business terms.':
    'Giải thích cách bạn thuyết phục và có thời gian trong lộ trình, bằng ngôn ngữ kinh doanh.',
  'Describe an incremental approach that delivered value early and avoided a big-bang rewrite.':
    'Mô tả cách tiếp cận từng bước mang lại giá trị sớm và tránh viết lại toàn bộ một lần.',
  'Give before-and-after numbers: deploy time, error rate, cost, lead time.':
    'Nêu số liệu trước và sau: thời gian triển khai, tỷ lệ lỗi, chi phí, lead time.',
  'Talking about elegant code and technology with no measurable benefit for users or the business.':
    'Nói về mã nguồn thanh lịch và công nghệ mà không có lợi ích đo được cho người dùng hay doanh nghiệp.',
  'Tell me about someone you mentored. What did you do and what happened?':
    'Hãy kể về một người bạn đã kèm cặp. Bạn đã làm gì và điều gì xảy ra?',
  "Describe the person's starting point and goal, and how you agreed on what they wanted to learn.":
    'Mô tả điểm xuất phát và mục tiêu của người đó, và cách bạn thống nhất điều họ muốn học.',
  'Show specific methods: pairing, code reviews that teach, stretch tasks with a safety net, regular check-ins.':
    'Cho thấy các phương pháp cụ thể: làm cặp, review mã mang tính dạy học, nhiệm vụ thử thách có lưới an toàn, hỏi thăm định kỳ.',
  'Explain how you adapted to how they learn, and let them struggle productively instead of giving answers.':
    'Giải thích cách bạn thích ứng với cách họ học, và để họ vật lộn có hiệu quả thay vì đưa ngay đáp án.',
  'Give evidence of growth in them (a feature they led, a promotion, more independence), not only of your effort.':
    'Nêu bằng chứng về sự trưởng thành của họ (một tính năng họ dẫn dắt, thăng chức, độc lập hơn), không chỉ nỗ lực của bạn.',
  'Say what you learned about teaching or leading from the experience.':
    'Nói điều bạn học được về việc dạy hoặc dẫn dắt từ trải nghiệm đó.',
  'Describing it as telling the junior what to do or doing their work for them.':
    'Mô tả nó như bảo bạn junior phải làm gì hoặc làm thay phần việc của họ.',
  'Tell me about a time you had to learn a new technology quickly.':
    'Hãy kể về một lần bạn phải học nhanh một công nghệ mới.',
  'Explain why it was needed and the deadline, so the interviewer sees the pressure.':
    'Giải thích vì sao cần và hạn chót, để người phỏng vấn thấy áp lực.',
  'Show your learning method: official documentation, a small prototype, asking an experienced colleague, reading real code.':
    'Cho thấy phương pháp học của bạn: tài liệu chính thức, prototype nhỏ, hỏi đồng nghiệp có kinh nghiệm, đọc mã thực tế.',
  'Describe how you checked your understanding, such as tests, a review from an expert or teaching it back.':
    'Mô tả cách bạn kiểm tra mức hiểu của mình, như test, nhờ chuyên gia xem lại hoặc dạy lại cho người khác.',
  'Give the result and how you shared what you learned with the team.':
    'Nêu kết quả và cách bạn chia sẻ điều đã học với đội.',
  'Saying you learn quickly with no example, or describing watching tutorials with nothing shipped.':
    'Nói rằng bạn học nhanh mà không có ví dụ, hoặc mô tả việc xem hướng dẫn mà không giao được gì.',
  'Tell me about a time you helped a struggling teammate.':
    'Hãy kể về một lần bạn giúp một đồng nghiệp đang gặp khó khăn.',
  'Describe how you noticed (missed deadlines, quiet in meetings) and approached them privately and kindly.':
    'Mô tả bạn nhận ra thế nào (trễ hạn, im lặng trong họp) và tiếp cận họ riêng tư, nhẹ nhàng.',
  'Show you asked what was going on before offering solutions, since the cause may not be technical.':
    'Cho thấy bạn hỏi chuyện gì đang xảy ra trước khi đưa giải pháp, vì nguyên nhân có thể không phải kỹ thuật.',
  'Explain the concrete help: pairing, breaking down the task, sharing context, or involving the manager appropriately.':
    'Giải thích sự giúp đỡ cụ thể: làm cặp, chia nhỏ nhiệm vụ, chia sẻ bối cảnh, hoặc báo quản lý một cách thích hợp.',
  "Show respect for the person's dignity and the limits of your role, while keeping the team's work on track.":
    'Cho thấy sự tôn trọng phẩm giá của người đó và giới hạn vai trò của bạn, đồng thời giữ công việc của đội đi đúng hướng.',
  'Close with the outcome for them and the team, and what you learned.':
    'Kết thúc bằng kết quả cho họ và đội, và điều bạn học được.',
  'Telling a story where you took over their tasks silently, or reported them to the manager without talking to them.':
    'Kể một câu chuyện trong đó bạn lặng lẽ làm thay việc của họ, hoặc báo quản lý mà không nói chuyện với họ.',
  'Tell me about a time you took ownership of something that was not strictly your job.':
    'Hãy kể về một lần bạn nhận trách nhiệm về việc không hẳn thuộc phạm vi công việc của bạn.',
  'Explain what you noticed that nobody owned, such as flaky tests, missing documentation or a repeated manual task.':
    'Giải thích điều bạn thấy không ai phụ trách, như test chập chờn, thiếu tài liệu hoặc một việc thủ công lặp lại.',
  'Show you checked with your manager or the right owner before acting, and kept your main work on track.':
    'Cho thấy bạn hỏi quản lý hoặc người phụ trách đúng trước khi làm, và vẫn giữ công việc chính đúng tiến độ.',
  'Describe what you did end to end, including follow-through to make it stick.':
    'Mô tả việc bạn làm từ đầu đến cuối, gồm cả việc theo đến cùng để nó duy trì được.',
  'Give a measurable benefit, such as time saved for the team or fewer failures.':
    'Nêu một lợi ích đo được, như thời gian tiết kiệm cho đội hoặc ít lỗi hơn.',
  'Describing a heroic fix nobody asked for that left the real owner unaware and unsupported.':
    'Mô tả một bản sửa anh hùng không ai yêu cầu khiến người phụ trách thật không hay biết và không được hỗ trợ.',
  'Tell me about a time you had to start work with vague or changing requirements.':
    'Hãy kể về một lần bạn phải bắt đầu làm khi yêu cầu mơ hồ hoặc thay đổi liên tục.',
  'Describe how you identified who could clarify, and what questions you asked to find the real goal.':
    'Mô tả cách bạn xác định ai có thể làm rõ, và các câu hỏi bạn đặt để tìm mục tiêu thật.',
  'Show how you wrote down assumptions and confirmed them before building too much.':
    'Cho thấy bạn ghi lại các giả định và xác nhận chúng thế nào trước khi xây quá nhiều.',
  'Explain how you delivered in small increments and showed early demos to get feedback and steer.':
    'Giải thích cách bạn giao từng phần nhỏ và demo sớm để lấy phản hồi và điều chỉnh hướng đi.',
  'Describe how you made the design flexible where change was likely, without over-engineering.':
    'Mô tả cách bạn làm thiết kế linh hoạt ở nơi dễ thay đổi, mà không over-engineering.',
  'Give the final result and what the experience taught you about managing ambiguity.':
    'Nêu kết quả cuối cùng và điều trải nghiệm dạy bạn về việc xử lý sự mơ hồ.',
  'Waiting weeks for a perfect specification, or building a full solution on a guess nobody validated.':
    'Chờ nhiều tuần cho đặc tả hoàn hảo, hoặc xây trọn giải pháp dựa trên một phỏng đoán chưa ai xác nhận.',
  'What is the achievement you are proudest of, and what was your specific contribution?':
    'Thành tựu nào bạn tự hào nhất, và đóng góp cụ thể của riêng bạn là gì?',
  'Choose something with clear business or user impact, and open with the result in numbers, then explain how it happened.':
    'Chọn việc có tác động rõ ràng tới doanh nghiệp hoặc người dùng, và mở đầu bằng kết quả bằng con số, rồi giải thích nó diễn ra thế nào.',
  'Separate what the team did from what you did: the decisions you made, the obstacles you removed, the skills you applied.':
    'Tách việc cả đội làm khỏi việc bạn làm: các quyết định bạn đưa ra, trở ngại bạn gỡ, kỹ năng bạn vận dụng.',
  'Show difficulty: what was at risk, what almost went wrong and how you handled it.':
    'Cho thấy độ khó: điều gì có nguy cơ, điều gì suýt hỏng và bạn xử lý ra sao.',
  'Give credit to others generously, which shows leadership rather than weakening your story.':
    'Ghi công cho người khác một cách rộng rãi, điều này cho thấy khả năng lãnh đạo chứ không làm yếu câu chuyện của bạn.',
  'Explain what it changed afterwards: for the team, for customers and for how you work.':
    'Giải thích nó đã thay đổi gì sau đó: với đội, với khách hàng và với cách bạn làm việc.',
  'Using "we" for everything so the interviewer cannot tell what you personally did, or listing responsibilities instead of a result.':
    'Dùng "chúng tôi" cho mọi thứ khiến người phỏng vấn không biết cá nhân bạn đã làm gì, hoặc liệt kê trách nhiệm thay vì kết quả.',
  'What would you do differently if you ran the same project again?':
    'Bạn sẽ làm khác điều gì nếu chạy lại dự án đó?',
  'System design': 'Thiết kế hệ thống',
  'Data and storage': 'Dữ liệu và lưu trữ',
  'Architecture styles': 'Kiểu kiến trúc',
  'Integration and messaging': 'Tích hợp và nhắn tin',
  'Caching and performance': 'Cache và hiệu năng',
  'Resilience and operations': 'Khả năng chịu lỗi và vận hành',
  'Cloud and cost': 'Cloud và chi phí',
  Security: 'Bảo mật',
  'Communication and influence': 'Giao tiếp và tầm ảnh hưởng',
  Hiring: 'Tuyển dụng',
  'Performance and feedback': 'Hiệu suất và phản hồi',
  'Team dynamics': 'Động lực đội nhóm',
  'Delivery and prioritisation': 'Giao hàng và ưu tiên',
  Stakeholders: 'Các bên liên quan',
  'People development': 'Phát triển con người',
  'Incidents and quality': 'Sự cố và chất lượng',
  'Culture and organisation': 'Văn hóa và tổ chức',
  'Failure and learning': 'Thất bại và học hỏi',
  Conflict: 'Xung đột',
  'Influence and leadership': 'Ảnh hưởng và lãnh đạo',
  'Pressure and deadlines': 'Áp lực và hạn chót',
  'Technical decisions': 'Quyết định kỹ thuật',
  'Mentoring and growth': 'Kèm cặp và phát triển',
  'Ownership and initiative': 'Làm chủ và chủ động',
  'Solution architect': 'Kiến trúc sư giải pháp',
  'Engineering management': 'Quản lý kỹ thuật',
  Behavioural: 'Câu hỏi hành vi',
  'System design, trade-offs, data, resilience, security and how you communicate a design.':
    'Thiết kế hệ thống, đánh đổi, dữ liệu, khả năng chịu lỗi, bảo mật và cách trình bày một thiết kế.',
  'Hiring, feedback, delivery, stakeholders and running a healthy team.':
    'Tuyển dụng, phản hồi, giao hàng, các bên liên quan và vận hành một đội khỏe mạnh.',
  'Story questions about failure, conflict, influence and ownership, answered in the STAR shape.':
    'Câu hỏi kể chuyện về thất bại, xung đột, ảnh hưởng và tinh thần làm chủ, trả lời theo khung STAR.',
  'Choose a track': 'Chọn một nhóm câu hỏi',
  Junior: 'Junior',
  'Mid-level': 'Mid-level',
  Senior: 'Senior',
  Topic: 'Chủ đề',
  'Showing {n} of {total} questions': 'Hiển thị {n} trên {total} câu hỏi',
  'No questions match these filters.': 'Không có câu hỏi nào khớp với bộ lọc này.',
  'Show what a strong answer covers': 'Xem một câu trả lời tốt cần có những gì',
  'A strong answer covers': 'Một câu trả lời tốt cần có',
  'Typical weak answer': 'Câu trả lời yếu thường gặp',
  'Follow-up to expect': 'Câu hỏi đào sâu có thể gặp',
  'Mark as practised': 'Đánh dấu đã luyện',
  Practised: 'Đã luyện',
  'Random question': 'Câu hỏi ngẫu nhiên',
  '{done} of {total} practised': 'Đã luyện {done}/{total}',
  'That was the last question in this list.': 'Đây là câu hỏi cuối cùng trong danh sách.',
  'You have been through every question in this run.': 'Bạn đã đi qua mọi câu hỏi trong lượt này.',
  'Random run: question {n} of {total}': 'Lượt ngẫu nhiên: câu {n}/{total}',
  'Think about your own answer first, then check it.':
    'Hãy tự nghĩ câu trả lời của bạn trước, rồi đối chiếu.',
};
