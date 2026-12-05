/** Vietnamese strings: growthKB (glossary). Key = the exact English source string. */
export const growthKB: Record<string, string> = {
  'Architecture & design': 'Kiến trúc & thiết kế',
  'An application built and deployed as one single unit, so every feature shares the same codebase and process.':
    'Một ứng dụng được xây dựng và triển khai như một khối duy nhất, nên mọi tính năng dùng chung mã nguồn và tiến trình.',
  'We kept the monolith for the first two years because one small team could ship it quickly.':
    'Chúng tôi giữ kiến trúc monolith trong hai năm đầu vì một nhóm nhỏ có thể phát hành nó rất nhanh.',
  'A small service that owns one business capability and can be built, deployed and scaled independently of the others.':
    'Một dịch vụ nhỏ phụ trách một năng lực nghiệp vụ và có thể được xây dựng, triển khai, mở rộng độc lập với các dịch vụ khác.',
  'Each microservice has its own database, so a schema change never breaks another team.':
    'Mỗi microservice có cơ sở dữ liệu riêng, nên thay đổi schema không bao giờ làm hỏng việc của nhóm khác.',
  'A single deployable application whose code is split into modules with strict boundaries, giving most of the order of microservices without the network cost.':
    'Một ứng dụng triển khai thành một khối nhưng mã được chia thành các mô-đun có ranh giới chặt chẽ, giữ được phần lớn sự gọn gàng của microservice mà không tốn chi phí mạng.',
  "Before we split anything, we made it a modular monolith and banned modules from reading each other's tables.":
    'Trước khi tách bất cứ thứ gì, chúng tôi biến nó thành một modular monolith và cấm các mô-đun đọc bảng của nhau.',
  'A way of storing data where you keep every change as an immutable event and rebuild the current state by replaying those events.':
    'Cách lưu dữ liệu trong đó bạn giữ mọi thay đổi dưới dạng sự kiện bất biến và dựng lại trạng thái hiện tại bằng cách phát lại các sự kiện đó.',
  'With event sourcing, auditors can see exactly how an account balance reached its current value.':
    'Nhờ event sourcing, kiểm toán viên thấy chính xác số dư tài khoản đã đạt giá trị hiện tại như thế nào.',
  'Command Query Responsibility Segregation: using separate models for changing data (commands) and reading data (queries).':
    'Command Query Responsibility Segregation: dùng các mô hình riêng cho việc thay đổi dữ liệu (lệnh) và việc đọc dữ liệu (truy vấn).',
  'We applied CQRS so the reporting screens read from a fast, denormalised model while writes stay strict.':
    'Chúng tôi áp dụng CQRS để các màn hình báo cáo đọc từ mô hình phi chuẩn hoá nhanh, còn việc ghi vẫn chặt chẽ.',
  'A style that puts business logic in the centre and connects it to databases, UIs and other systems through replaceable ports and adapters.':
    'Một phong cách đặt logic nghiệp vụ ở trung tâm và nối nó với cơ sở dữ liệu, giao diện và hệ thống khác qua các cổng và bộ chuyển đổi có thể thay thế.',
  'Thanks to hexagonal architecture, we swapped the payment provider without touching the domain code.':
    'Nhờ kiến trúc hexagonal, chúng tôi đổi nhà cung cấp thanh toán mà không phải sửa mã miền nghiệp vụ.',
  'A boundary inside which a domain model and its words have one clear meaning, so the same word may mean different things in different contexts.':
    'Một ranh giới trong đó mô hình nghiệp vụ và các từ ngữ của nó có một nghĩa rõ ràng, nên cùng một từ có thể mang nghĩa khác nhau ở ngữ cảnh khác.',
  'In the Sales bounded context a customer is a buyer, but in Support it is a ticket owner.':
    'Trong bounded context Bán hàng, khách hàng là người mua, còn trong Hỗ trợ đó là người sở hữu ticket.',
  'A single entry point that receives client requests and routes them to the right backend services, often adding authentication and rate limits on the way.':
    'Một điểm vào duy nhất nhận yêu cầu từ client và chuyển đến đúng dịch vụ phía sau, thường kèm xác thực và giới hạn tần suất.',
  'The mobile app only knows the API gateway, so we can move services around without a new release.':
    'Ứng dụng di động chỉ biết API gateway, nên chúng tôi dời các dịch vụ mà không cần phát hành bản mới.',
  'An infrastructure layer of lightweight proxies that handles service-to-service traffic, security and observability without changing application code.':
    'Một lớp hạ tầng gồm các proxy nhẹ xử lý lưu lượng giữa các dịch vụ, bảo mật và quan sát mà không phải sửa mã ứng dụng.',
  'The service mesh gives us encrypted traffic between all pods without a single code change.':
    'Service mesh mang lại lưu lượng được mã hoá giữa mọi pod mà không cần sửa dòng mã nào.',
  'The property that doing an operation several times has the same result as doing it once, which makes retries safe.':
    'Tính chất mà thực hiện một thao tác nhiều lần cho cùng kết quả như thực hiện một lần, giúp việc thử lại an toàn.',
  'We added an idempotency key so a customer is never charged twice when the network drops.':
    'Chúng tôi thêm khoá idempotency để khách hàng không bao giờ bị trừ tiền hai lần khi mạng chập chờn.',
  'A guarantee that all copies of the data will agree after some time if no new updates arrive, though they may differ briefly.':
    'Một cam kết rằng mọi bản sao dữ liệu sẽ khớp nhau sau một thời gian nếu không có cập nhật mới, dù chúng có thể lệch nhau trong chốc lát.',
  'Search results use eventual consistency, so a new product may appear a few seconds after saving.':
    'Kết quả tìm kiếm dùng eventual consistency, nên sản phẩm mới có thể hiện ra vài giây sau khi lưu.',
  'A rule saying a distributed data store can fully provide only two of three things at once: consistency, availability and partition tolerance.':
    'Một quy tắc cho rằng kho dữ liệu phân tán chỉ có thể đảm bảo trọn vẹn hai trong ba thứ cùng lúc: nhất quán, sẵn sàng và chịu được phân mảnh mạng.',
  'During a network split, the CAP theorem forces us to choose between rejecting writes and serving stale data.':
    'Khi mạng bị chia cắt, định lý CAP buộc chúng ta chọn giữa từ chối ghi và trả dữ liệu cũ.',
  'Splitting a large database into smaller parts, called shards, that are spread over several servers by a key such as customer id.':
    'Chia một cơ sở dữ liệu lớn thành các phần nhỏ hơn gọi là shard, rải trên nhiều máy chủ theo một khoá như mã khách hàng.',
  'We started sharding the orders table by tenant when one server could no longer hold it.':
    'Chúng tôi bắt đầu sharding bảng đơn hàng theo tenant khi một máy chủ không còn chứa nổi nó.',
  'A way for a slow consumer to signal a fast producer to slow down, so queues do not grow without limit.':
    'Cách để bên tiêu thụ chậm báo cho bên sản xuất nhanh giảm tốc, để hàng đợi không phình ra vô hạn.',
  'Without back-pressure, the importer flooded the database and the whole system slowed down.':
    'Không có back-pressure, tiến trình nhập dữ liệu làm ngập cơ sở dữ liệu và cả hệ thống chậm đi.',
  'A pattern that stops calls to a failing dependency for a while, so the caller fails fast and the dependency can recover.':
    'Một mẫu thiết kế tạm ngừng gọi đến một phụ thuộc đang lỗi, để bên gọi thất bại nhanh và phụ thuộc đó kịp hồi phục.',
  'The circuit breaker opened after five timeouts, and the checkout page fell back to a cached price.':
    'Circuit breaker mở sau năm lần quá thời gian chờ, và trang thanh toán chuyển sang dùng giá đã lưu đệm.',
  'A way to keep data correct across several services by running a series of local transactions, each with a compensating action to undo it.':
    'Cách giữ dữ liệu đúng đắn giữa nhiều dịch vụ bằng một chuỗi giao dịch cục bộ, mỗi giao dịch có hành động bù trừ để hoàn tác.',
  'If the payment step fails, the saga cancels the seat reservation as a compensating action.':
    'Nếu bước thanh toán thất bại, saga huỷ việc giữ chỗ như một hành động bù trừ.',
  'A migration approach where you build new functionality around an old system and route traffic to it piece by piece until the old system can be switched off.':
    'Cách di trú trong đó bạn xây chức năng mới quanh hệ thống cũ và chuyển dần lưu lượng sang từng phần cho đến khi tắt được hệ thống cũ.',
  'We used a strangler fig approach and moved one URL at a time from the legacy app to the new one.':
    'Chúng tôi dùng cách strangler fig và chuyển từng URL một từ ứng dụng cũ sang ứng dụng mới.',
  'A set of twelve guidelines for building apps that run well in the cloud, such as keeping configuration in the environment and logs as streams.':
    'Bộ mười hai nguyên tắc để xây dựng ứng dụng chạy tốt trên đám mây, ví dụ để cấu hình trong môi trường và coi nhật ký là luồng.',
  'Reading the twelve-factor app rules helped us stop hard-coding settings in the container image.':
    'Đọc các quy tắc twelve-factor app giúp chúng tôi thôi nhúng cứng cấu hình vào container image.',
  'Service Level Agreement: a contract that promises a customer a certain level of service and states what happens if you miss it.':
    'Service Level Agreement: hợp đồng cam kết với khách hàng một mức dịch vụ nhất định và nêu rõ hậu quả nếu không đạt.',
  'Our SLA promises 99.9 percent monthly uptime, with credits if we fall short.':
    'SLA của chúng tôi cam kết thời gian hoạt động 99,9 phần trăm mỗi tháng, kèm hoàn tín dụng nếu không đạt.',
  'Service Level Objective: an internal target for how well a service should perform, usually stricter than the promise made in the SLA.':
    'Service Level Objective: mục tiêu nội bộ về mức hoạt động của dịch vụ, thường chặt hơn cam kết trong SLA.',
  'Our SLO says 99 percent of search requests must finish in under 300 milliseconds.':
    'SLO của chúng tôi quy định 99 phần trăm yêu cầu tìm kiếm phải xong dưới 300 mili giây.',
  'Service Level Indicator: the actual measurement, such as success rate or latency, that you compare against an SLO.':
    'Service Level Indicator: số đo thực tế, như tỷ lệ thành công hoặc độ trễ, dùng để so với SLO.',
  'The main SLI for the API is the share of requests that return without a server error.':
    'SLI chính của API là tỷ lệ yêu cầu trả về mà không có lỗi máy chủ.',
  'Recovery Time Objective: the longest time a system may stay down after a disaster before the business is badly hurt.':
    'Recovery Time Objective: khoảng thời gian dài nhất hệ thống được phép ngừng sau thảm hoạ trước khi doanh nghiệp bị thiệt hại nặng.',
  'The business set an RTO of one hour, so we need automated failover to the second region.':
    'Doanh nghiệp đặt RTO là một giờ, nên chúng ta cần chuyển đổi dự phòng tự động sang vùng thứ hai.',
  'Recovery Point Objective: the largest amount of data, measured in time, that you can afford to lose in a disaster.':
    'Recovery Point Objective: lượng dữ liệu lớn nhất, tính bằng thời gian, mà bạn chấp nhận mất khi có thảm hoạ.',
  'An RPO of five minutes means we must replicate the database at least every five minutes.':
    'RPO năm phút nghĩa là chúng ta phải sao chép cơ sở dữ liệu ít nhất mỗi năm phút.',
  'How strongly one part of a system depends on the internals of another, so that changing one forces a change in the other.':
    'Mức độ một phần của hệ thống phụ thuộc vào phần bên trong của phần khác, khiến đổi bên này buộc phải đổi bên kia.',
  'Sharing one database table between two services creates tight coupling that slows both teams.':
    'Dùng chung một bảng cơ sở dữ liệu giữa hai dịch vụ tạo ra coupling chặt làm chậm cả hai nhóm.',
  'How closely the responsibilities inside one module belong together; high cohesion means a module does one focused job.':
    'Mức độ các trách nhiệm trong một mô-đun thuộc về nhau; gắn kết cao nghĩa là mô-đun làm một việc tập trung.',
  'The Utils package has low cohesion because it mixes date helpers, file code and security checks.':
    'Gói Utils có cohesion thấp vì nó trộn lẫn hàm xử lý ngày, mã tệp và kiểm tra bảo mật.',
  'A component whose failure stops the whole system because nothing can take over its job.':
    'Một thành phần mà khi hỏng sẽ làm cả hệ thống dừng vì không có gì thay thế được nhiệm vụ của nó.',
  'The one license server was a single point of failure, so we added a standby copy.':
    'Máy chủ giấy phép duy nhất là một single point of failure, nên chúng tôi thêm một bản dự phòng.',
  'Architecture Decision Record: a short document that records one important design decision, its context, the options considered and the consequences.':
    'Architecture Decision Record: tài liệu ngắn ghi lại một quyết định thiết kế quan trọng, bối cảnh, các phương án đã cân nhắc và hệ quả.',
  'We wrote an ADR explaining why we chose Kafka over RabbitMQ, so new joiners can read the reasoning.':
    'Chúng tôi viết một ADR giải thích vì sao chọn Kafka thay vì RabbitMQ, để người mới đọc được lý do.',
  'A way to draw software architecture at four zoom levels: system context, containers, components and code.':
    'Cách vẽ kiến trúc phần mềm ở bốn mức thu phóng: ngữ cảnh hệ thống, container, thành phần và mã.',
  'I used the C4 model to show the board a simple context diagram before the detailed ones.':
    'Tôi dùng mô hình C4 để cho ban giám đốc xem sơ đồ ngữ cảnh đơn giản trước các sơ đồ chi tiết.',
  'A measurable property of a system, such as performance, security or maintainability, that shapes the architecture beyond what it does.':
    'Một đặc tính đo được của hệ thống, như hiệu năng, bảo mật hay khả năng bảo trì, định hình kiến trúc ngoài việc hệ thống làm gì.',
  'Each quality attribute needs a number, for example response time under 200 milliseconds.':
    'Mỗi quality attribute cần một con số, ví dụ thời gian phản hồi dưới 200 mili giây.',
  'A requirement about how well the system works, such as speed, availability or security, rather than which features it has.':
    'Yêu cầu về việc hệ thống hoạt động tốt đến đâu, như tốc độ, độ sẵn sàng hay bảo mật, chứ không phải có những tính năng nào.',
  'The client forgot to state a non-functional requirement for peak load, so we asked them in the workshop.':
    'Khách hàng quên nêu yêu cầu phi chức năng về tải cao điểm, nên chúng tôi hỏi lại trong buổi workshop.',
  'An automated check that tells you whether the architecture still meets an important goal, such as no circular dependencies between modules.':
    'Một phép kiểm tra tự động cho biết kiến trúc còn đạt một mục tiêu quan trọng hay không, ví dụ không có phụ thuộc vòng giữa các mô-đun.',
  'The build fails when the fitness function finds the domain layer importing from the web layer.':
    'Bản build thất bại khi fitness function phát hiện tầng domain nhập mã từ tầng web.',
  'A translation layer that stops the model of an old or external system from leaking into your own clean domain model.':
    'Một lớp chuyển đổi ngăn mô hình của hệ thống cũ hoặc bên ngoài lan vào mô hình nghiệp vụ sạch của bạn.',
  "An anti-corruption layer converts the mainframe's cryptic codes into our own order statuses.":
    'Một anti-corruption layer chuyển các mã khó hiểu của mainframe thành trạng thái đơn hàng của chúng ta.',
  'A design that isolates resources, such as thread pools, per dependency so that one failing part cannot sink the whole system.':
    'Thiết kế cô lập tài nguyên, như nhóm luồng, theo từng phụ thuộc để một phần hỏng không làm chìm cả hệ thống.',
  'We gave the reporting calls their own bulkhead so slow reports cannot block the login service.':
    'Chúng tôi cho các lời gọi báo cáo một bulkhead riêng để báo cáo chậm không chặn được dịch vụ đăng nhập.',
  'A technique where an event is saved in the same database transaction as the business change, then published to the broker by a separate process.':
    'Kỹ thuật lưu sự kiện trong cùng giao dịch cơ sở dữ liệu với thay đổi nghiệp vụ, rồi một tiến trình riêng đăng nó lên broker.',
  'The outbox pattern guarantees we never save an order without also sending its event.':
    'Outbox pattern đảm bảo chúng ta không bao giờ lưu đơn hàng mà không gửi kèm sự kiện của nó.',
  'A layered style in which source code dependencies point inwards, so business rules never depend on frameworks, databases or the UI.':
    'Phong cách phân lớp trong đó phụ thuộc mã nguồn hướng vào trong, nên quy tắc nghiệp vụ không bao giờ phụ thuộc framework, cơ sở dữ liệu hay giao diện.',
  'With clean architecture, we could test the pricing rules without starting Spring or a database.':
    'Nhờ clean architecture, chúng tôi kiểm thử được quy tắc tính giá mà không cần chạy Spring hay cơ sở dữ liệu.',
  'A record that something meaningful has happened in the business, named in the past tense, such as OrderPlaced.':
    'Một bản ghi cho biết điều có ý nghĩa đã xảy ra trong nghiệp vụ, đặt tên ở thì quá khứ, như OrderPlaced.',
  'The billing service listens for the OrderPlaced domain event and creates the invoice.':
    'Dịch vụ thanh toán lắng nghe domain event OrderPlaced và tạo hoá đơn.',
  'The one entity that controls access to a cluster of related objects and keeps them consistent as a unit.':
    'Thực thể duy nhất kiểm soát truy cập tới một cụm đối tượng liên quan và giữ chúng nhất quán như một đơn vị.',
  'Other code may only change order lines through the Order aggregate root.':
    'Mã khác chỉ được thay đổi các dòng đơn hàng thông qua aggregate root Order.',
  'A shared vocabulary used by developers and business experts alike, and used in the code itself.':
    'Bộ từ vựng chung mà lập trình viên và chuyên gia nghiệp vụ cùng dùng, và được dùng ngay trong mã.',
  'Once we agreed on a ubiquitous language, the word Policy meant the same thing in meetings and in the code.':
    'Khi đã thống nhất một ubiquitous language, từ Policy mang cùng một nghĩa trong cuộc họp lẫn trong mã.',
  'A diagram that shows the bounded contexts of a system and how the teams and models relate to each other.':
    'Sơ đồ cho thấy các bounded context của hệ thống và cách các nhóm cùng mô hình liên hệ với nhau.',
  'The context map showed that three teams depended on one badly maintained shared model.':
    'Context map cho thấy ba nhóm phụ thuộc vào một mô hình dùng chung được bảo trì kém.',
  'A pattern where each type of client, such as mobile or web, gets its own small backend that shapes data for that client.':
    'Mẫu trong đó mỗi loại client, như di động hoặc web, có một backend nhỏ riêng định dạng dữ liệu cho client đó.',
  'A backend for frontend lets the mobile team ask for smaller payloads than the web team.':
    'Một backend for frontend cho phép nhóm di động yêu cầu dữ liệu nhẹ hơn nhóm web.',
  'A caching pattern where the application checks the cache first and, on a miss, reads from the database and fills the cache.':
    'Mẫu lưu đệm trong đó ứng dụng kiểm tra bộ đệm trước, và khi không có thì đọc từ cơ sở dữ liệu rồi nạp vào bộ đệm.',
  'We use cache-aside for product pages, with a five-minute expiry to limit stale data.':
    'Chúng tôi dùng cache-aside cho trang sản phẩm, với thời hạn năm phút để hạn chế dữ liệu cũ.',
  'Sending one message or request to many receivers at the same time.':
    'Gửi một thông điệp hoặc yêu cầu đến nhiều bên nhận cùng một lúc.',
  'The fan-out to ten thousand subscribers overloaded the notification service at noon.':
    'Đợt fan-out tới mười nghìn người đăng ký làm quá tải dịch vụ thông báo vào buổi trưa.',
  'A process by which the nodes of a cluster agree on which one is in charge, and choose a new one if it fails.':
    'Quy trình các nút trong cụm thống nhất nút nào đứng đầu, và chọn nút mới nếu nút đó hỏng.',
  'After the primary crashed, leader election promoted a replica within seconds.':
    'Sau khi nút chính sập, leader election đã đưa một bản sao lên thay trong vài giây.',
  'A protocol that makes several databases either all commit or all roll back a transaction, at the cost of blocking and lower speed.':
    'Giao thức khiến nhiều cơ sở dữ liệu hoặc cùng cam kết hoặc cùng hoàn tác một giao dịch, đổi lại bị chặn chờ và chậm hơn.',
  'We avoided two-phase commit across services and used a saga instead.':
    'Chúng tôi tránh two-phase commit giữa các dịch vụ và dùng saga thay thế.',
  'A hashing technique that spreads keys over servers so that adding or removing a server moves only a small share of the keys.':
    'Kỹ thuật băm rải các khoá lên máy chủ sao cho thêm hoặc bớt một máy chủ chỉ làm di chuyển một phần nhỏ khoá.',
  'Consistent hashing let us add cache nodes without emptying the whole cache.':
    'Consistent hashing cho phép chúng tôi thêm nút cache mà không làm rỗng toàn bộ bộ đệm.',
  'A proven template that shows the recommended structure, technologies and rules for a certain kind of system.':
    'Một mẫu đã được kiểm chứng cho thấy cấu trúc, công nghệ và quy tắc nên dùng cho một loại hệ thống nhất định.',
  'Our reference architecture for web APIs saves each new team weeks of design work.':
    'Reference architecture của chúng tôi cho API web giúp mỗi nhóm mới tiết kiệm nhiều tuần thiết kế.',
  'An approach that designs a system so it can change safely over time, guided by automated checks of important qualities.':
    'Cách thiết kế hệ thống để nó có thể thay đổi an toàn theo thời gian, được dẫn dắt bởi các kiểm tra tự động về những chất lượng quan trọng.',
  "Evolutionary architecture accepts that we cannot predict next year's needs and keeps options open.":
    'Evolutionary architecture chấp nhận rằng ta không đoán được nhu cầu năm sau và giữ các lựa chọn mở.',
  'A system with no clear structure, where everything depends on everything else and every change is risky.':
    'Một hệ thống không có cấu trúc rõ ràng, mọi thứ phụ thuộc vào mọi thứ và mỗi thay đổi đều rủi ro.',
  'Nobody dared to touch the billing code because it had become a big ball of mud.':
    'Không ai dám đụng vào mã thanh toán vì nó đã thành một big ball of mud.',
  "You Aren't Gonna Need It: a reminder not to build features or flexibility until there is a real need for them.":
    "You Aren't Gonna Need It: lời nhắc đừng xây tính năng hay sự linh hoạt cho đến khi thật sự có nhu cầu.",
  'I invoked YAGNI and we dropped the plug-in system nobody had asked for.':
    'Tôi viện dẫn YAGNI và chúng tôi bỏ hệ thống plug-in mà chẳng ai yêu cầu.',
  'The principle of splitting a program into parts that each deal with one concern, such as data access or presentation.':
    'Nguyên tắc chia chương trình thành các phần, mỗi phần lo một mối quan tâm, như truy cập dữ liệu hay trình bày.',
  'Separation of concerns means the controller does not contain any SQL.':
    'Separation of concerns nghĩa là controller không chứa bất kỳ câu SQL nào.',
  'Cloud & infrastructure': 'Đám mây & hạ tầng',
  'A separate geographic area where a cloud provider runs data centres, such as Singapore or Frankfurt.':
    'Một khu vực địa lý riêng nơi nhà cung cấp đám mây vận hành các trung tâm dữ liệu, như Singapore hay Frankfurt.',
  'We host the app in the Singapore region to keep latency low for Vietnamese users.':
    'Chúng tôi đặt ứng dụng ở region Singapore để độ trễ thấp cho người dùng Việt Nam.',
  'One isolated data centre, or group of them, inside a region with its own power and network, used to survive local failures.':
    'Một trung tâm dữ liệu cô lập, hoặc một nhóm trung tâm, bên trong một region có điện và mạng riêng, dùng để chịu được sự cố cục bộ.',
  'Spreading the database replicas over three availability zones means one fire cannot take us offline.':
    'Rải các bản sao cơ sở dữ liệu qua ba availability zone nghĩa là một vụ cháy không thể làm chúng tôi ngừng hoạt động.',
  'Infrastructure as Code: describing servers, networks and other cloud resources in files that are versioned and applied automatically.':
    'Infrastructure as Code: mô tả máy chủ, mạng và tài nguyên đám mây khác trong các tệp được quản lý phiên bản và áp dụng tự động.',
  'With IaC in Git, we can rebuild the whole staging environment in twenty minutes.':
    'Nhờ IaC lưu trong Git, chúng tôi dựng lại cả môi trường staging trong hai mươi phút.',
  'The smallest unit you can deploy in Kubernetes: one or more containers that share a network address and storage.':
    'Đơn vị nhỏ nhất bạn có thể triển khai trong Kubernetes: một hoặc nhiều container dùng chung địa chỉ mạng và ổ lưu trữ.',
  'When a Kubernetes pod crashes, the cluster starts a new one automatically.':
    'Khi một Kubernetes pod bị sập, cụm tự động khởi động pod mới.',
  'A named partition inside a cluster that groups resources and lets teams or environments share the cluster without clashing.':
    'Một phân vùng có tên trong cụm gom các tài nguyên lại và cho phép các nhóm hoặc môi trường dùng chung cụm mà không đụng nhau.',
  'Each team gets its own namespace with a CPU quota, so one team cannot starve the others.':
    'Mỗi nhóm có một namespace riêng với hạn mức CPU, để một nhóm không làm cạn tài nguyên của nhóm khác.',
  'A Kubernetes resource that defines how outside HTTP traffic is routed to services inside the cluster.':
    'Một tài nguyên Kubernetes định nghĩa cách lưu lượng HTTP từ bên ngoài được chuyển đến các dịch vụ bên trong cụm.',
  'The ingress sends /api to the backend and everything else to the web front end.':
    'Ingress chuyển /api đến backend và mọi thứ khác đến giao diện web.',
  'Automatically adding or removing computing capacity as the load changes, so you pay for what you need.':
    'Tự động thêm hoặc bớt năng lực tính toán khi tải thay đổi, để bạn chỉ trả tiền cho những gì cần.',
  'Autoscaling doubled our web servers during the sale and removed them again at midnight.':
    'Autoscaling nhân đôi số máy chủ web trong đợt giảm giá và gỡ bớt khi nửa đêm.',
  'Content Delivery Network: a worldwide set of servers that keep copies of your files close to users so pages load faster.':
    'Content Delivery Network: mạng máy chủ toàn cầu lưu bản sao tệp của bạn gần người dùng để trang tải nhanh hơn.',
  'Putting images behind a CDN cut the page load time for users in Da Nang by half.':
    'Đặt hình ảnh sau CDN làm giảm một nửa thời gian tải trang cho người dùng ở Đà Nẵng.',
  'A component that spreads incoming requests across several servers and stops sending traffic to unhealthy ones.':
    'Thành phần phân phối các yêu cầu đến cho nhiều máy chủ và ngừng gửi lưu lượng đến máy chủ không khoẻ.',
  'The load balancer removed the broken instance from rotation before users noticed.':
    'Load balancer đã loại phiên bản hỏng khỏi vòng xoay trước khi người dùng kịp nhận ra.',
  'A release method that keeps two identical environments and switches traffic from the old one to the new one in one step.':
    'Cách phát hành giữ hai môi trường giống hệt nhau và chuyển lưu lượng từ môi trường cũ sang mới chỉ trong một bước.',
  'Our blue-green deployment lets us roll back in seconds by pointing traffic at the old environment.':
    'Blue-green deployment của chúng tôi cho phép quay lui trong vài giây bằng cách trỏ lưu lượng về môi trường cũ.',
  'A release method that sends a small share of real traffic to the new version first and widens it only if the metrics stay healthy.':
    'Cách phát hành gửi trước một phần nhỏ lưu lượng thật tới phiên bản mới và chỉ mở rộng nếu các chỉ số vẫn tốt.',
  'A canary deployment to five percent of users caught the memory leak before it hurt everyone.':
    'Một canary deployment cho năm phần trăm người dùng đã bắt được lỗi rò rỉ bộ nhớ trước khi nó ảnh hưởng mọi người.',
  'A model where the cloud provider runs your code on demand and handles servers and scaling, and you pay per execution.':
    'Mô hình mà nhà cung cấp đám mây chạy mã của bạn theo nhu cầu, lo máy chủ và việc co giãn, còn bạn trả tiền theo lượt chạy.',
  'We chose serverless functions for the nightly export because it runs only ten minutes a day.':
    'Chúng tôi chọn hàm serverless cho việc xuất dữ liệu hằng đêm vì nó chỉ chạy mười phút mỗi ngày.',
  'A practice that brings engineers, finance and business together to understand cloud costs and spend wisely.':
    'Một thực hành đưa kỹ sư, tài chính và kinh doanh lại với nhau để hiểu chi phí đám mây và chi tiêu hợp lý.',
  'Our FinOps review found three idle databases that cost two thousand dollars a month.':
    'Buổi rà soát FinOps của chúng tôi tìm ra ba cơ sở dữ liệu nhàn rỗi tốn hai nghìn đô la mỗi tháng.',
  'Virtual Private Cloud: a private, isolated network that you define inside a public cloud, with your own address ranges and rules.':
    'Virtual Private Cloud: mạng riêng, cô lập mà bạn tự định nghĩa trong đám mây công cộng, với dải địa chỉ và quy tắc riêng.',
  'The databases sit in private subnets of the VPC and have no public address.':
    'Các cơ sở dữ liệu nằm trong subnet riêng của VPC và không có địa chỉ công khai.',
  'Identity and Access Management: the system that controls who or what can do which action on which cloud resource.':
    'Identity and Access Management: hệ thống kiểm soát ai hoặc cái gì được thực hiện hành động nào trên tài nguyên đám mây nào.',
  'We tightened the IAM policy so the build job can only write to one storage bucket.':
    'Chúng tôi siết chính sách IAM để tác vụ build chỉ ghi được vào một bucket lưu trữ.',
  'A cheap, almost unlimited storage service that keeps files as objects with metadata and addresses them by key, such as Amazon S3.':
    'Dịch vụ lưu trữ rẻ, gần như không giới hạn, giữ tệp dưới dạng đối tượng kèm siêu dữ liệu và truy cập bằng khoá, như Amazon S3.',
  'User uploads go to object storage, and only the link is saved in the database.':
    'Tệp người dùng tải lên được đưa vào object storage, và chỉ đường dẫn được lưu trong cơ sở dữ liệu.',
  'A cloud service where the provider operates, patches and backs up the software for you, such as a hosted database.':
    'Dịch vụ đám mây mà nhà cung cấp vận hành, vá lỗi và sao lưu phần mềm giúp bạn, như cơ sở dữ liệu được lưu trữ sẵn.',
  'Using a managed service for PostgreSQL saved us from hiring a full-time database administrator.':
    'Dùng managed service cho PostgreSQL giúp chúng tôi khỏi phải thuê quản trị cơ sở dữ liệu toàn thời gian.',
  'An approach where one running instance of the software serves many customers while keeping their data separate.':
    'Cách tiếp cận trong đó một phiên bản phần mềm đang chạy phục vụ nhiều khách hàng nhưng vẫn giữ dữ liệu của họ tách biệt.',
  "Multi-tenancy keeps our hosting cost low, but we must test hard that one tenant never sees another's data.":
    'Multi-tenancy giữ chi phí lưu trữ thấp, nhưng chúng ta phải kiểm thử kỹ để tenant này không bao giờ thấy dữ liệu tenant khác.',
  'A server that stores and distributes container images, so clusters can pull the exact version they need.':
    'Máy chủ lưu và phân phối container image, để các cụm kéo về đúng phiên bản chúng cần.',
  'The pipeline pushes every build to the private container registry with the commit hash as its tag.':
    'Pipeline đẩy mỗi bản build lên container registry riêng với mã commit làm thẻ.',
  'A package of templates and default settings that describes how to install an application on Kubernetes.':
    'Một gói gồm các mẫu và cấu hình mặc định mô tả cách cài một ứng dụng lên Kubernetes.',
  'Installing the monitoring stack took one command because a Helm chart already existed.':
    'Cài bộ giám sát chỉ cần một lệnh vì đã có sẵn một Helm chart.',
  'A way of running infrastructure where Git holds the desired state and an automated agent keeps the live system equal to it.':
    'Cách vận hành hạ tầng trong đó Git giữ trạng thái mong muốn và một tác nhân tự động giữ hệ thống thật khớp với nó.',
  'With GitOps, every production change is a reviewed pull request, not a manual command.':
    'Với GitOps, mỗi thay đổi trên production là một pull request đã được xem xét, không phải lệnh gõ tay.',
  'The part of a platform that makes decisions and manages the system, as opposed to the data plane that carries the actual traffic.':
    'Phần của nền tảng đưa ra quyết định và quản lý hệ thống, khác với data plane là phần mang lưu lượng thực tế.',
  'The managed control plane is patched by the provider, so we only look after the worker nodes.':
    'Control plane được quản lý do nhà cung cấp vá lỗi, nên chúng tôi chỉ chăm sóc các worker node.',
  'Running code close to the users or devices that produce data, instead of in a distant central data centre.':
    'Chạy mã gần người dùng hoặc thiết bị tạo ra dữ liệu, thay vì ở một trung tâm dữ liệu trung tâm ở xa.',
  'Edge computing lets the shop camera detect queues locally and send only a summary to the cloud.':
    'Edge computing cho phép camera cửa hàng phát hiện hàng đợi tại chỗ và chỉ gửi bản tóm tắt lên đám mây.',
  'A pre-configured, secure cloud environment with accounts, networking and guardrails, ready for teams to start building in.':
    'Một môi trường đám mây được cấu hình sẵn và an toàn với tài khoản, mạng và hàng rào kiểm soát, sẵn sàng cho các nhóm bắt đầu xây dựng.',
  'A proper landing zone gave each new project the same logging and security rules from day one.':
    'Một landing zone chuẩn cho mỗi dự án mới cùng quy tắc ghi nhật ký và bảo mật ngay từ ngày đầu.',
  'The rule that the cloud provider secures the underlying cloud, while the customer secures what they put in it, such as data and access.':
    'Quy tắc nhà cung cấp bảo vệ nền tảng đám mây bên dưới, còn khách hàng bảo vệ những gì họ đặt vào đó, như dữ liệu và quyền truy cập.',
  "Under the shared responsibility model, a public storage bucket is our mistake, not the provider's.":
    'Theo shared responsibility model, một bucket lưu trữ để công khai là lỗi của chúng ta, không phải của nhà cung cấp.',
  'Running a system in more than one cloud region so it survives the loss of a whole region and serves users nearby.':
    'Chạy hệ thống ở nhiều hơn một region đám mây để chịu được việc mất cả region và phục vụ người dùng ở gần.',
  'A multi-region setup doubled our infrastructure bill, so we asked whether the business really needs it.':
    'Cấu hình multi-region làm gấp đôi hoá đơn hạ tầng, nên chúng tôi hỏi liệu doanh nghiệp có thật sự cần.',
  'A setup where two or more sites all serve live traffic at the same time, so losing one only reduces capacity.':
    'Cấu hình trong đó hai hoặc nhiều địa điểm cùng phục vụ lưu lượng thật một lúc, nên mất một nơi chỉ làm giảm năng lực.',
  'An active-active design is hard because both regions accept writes and must stay in sync.':
    'Thiết kế active-active khó vì cả hai vùng đều nhận ghi và phải luôn đồng bộ.',
  'A setup where one site handles all traffic and a second, idle site waits to take over if the first fails.':
    'Cấu hình trong đó một địa điểm xử lý toàn bộ lưu lượng còn địa điểm thứ hai nhàn rỗi chờ tiếp quản nếu địa điểm đầu hỏng.',
  'The old system runs active-passive, and the switch to the standby takes about ten minutes.':
    'Hệ thống cũ chạy active-passive, và việc chuyển sang bản dự phòng mất khoảng mười phút.',
  'A disaster recovery option where a smaller copy of the system is always running and can be scaled up quickly when needed.':
    'Phương án khôi phục thảm hoạ trong đó một bản sao nhỏ hơn của hệ thống luôn chạy và có thể được mở rộng nhanh khi cần.',
  'A warm standby costs a fraction of a full copy and still recovers within half an hour.':
    'Warm standby chỉ tốn một phần nhỏ so với bản sao đầy đủ mà vẫn khôi phục trong nửa giờ.',
  'A disaster recovery option that keeps only the most essential parts, such as the data, running and builds the rest when a disaster happens.':
    'Phương án khôi phục thảm hoạ chỉ giữ chạy những phần thiết yếu nhất, như dữ liệu, và dựng phần còn lại khi thảm hoạ xảy ra.',
  'For the internal tool we picked a pilot light strategy because four hours of downtime is acceptable.':
    'Cho công cụ nội bộ, chúng tôi chọn chiến lược pilot light vì bốn giờ ngừng hoạt động là chấp nhận được.',
  'A service that lets machines in a private network reach the internet without being reachable from it.':
    'Dịch vụ cho phép các máy trong mạng riêng ra được internet mà không bị truy cập ngược từ bên ngoài.',
  'The private servers download updates through a NAT gateway, which charges by the gigabyte.':
    'Các máy chủ riêng tải bản cập nhật qua một NAT gateway, tính phí theo gigabyte.',
  'A hardened server that is the only way to reach machines in a private network, so access is controlled and logged in one place.':
    'Một máy chủ được gia cố là con đường duy nhất để vào các máy trong mạng riêng, nên việc truy cập được kiểm soát và ghi lại ở một chỗ.',
  'Engineers connect to the database only through the bastion host, and every session is recorded.':
    'Các kỹ sư chỉ kết nối tới cơ sở dữ liệu qua bastion host, và mọi phiên đều được ghi lại.',
  'Matching the size of cloud resources to what a workload really uses, so you stop paying for unused capacity.':
    'Điều chỉnh kích cỡ tài nguyên đám mây cho khớp với mức workload thật sự dùng, để thôi trả tiền cho phần không dùng.',
  'Rightsizing the test servers from large to small saved about forty percent of the bill.':
    'Rightsizing các máy chủ kiểm thử từ cỡ lớn xuống cỡ nhỏ tiết kiệm khoảng bốn mươi phần trăm hoá đơn.',
  'A company rule for labelling cloud resources with tags such as team, project and environment, so costs and owners can be found.':
    'Quy tắc của công ty về gắn nhãn cho tài nguyên đám mây bằng các thẻ như nhóm, dự án và môi trường, để biết chi phí và người sở hữu.',
  'Without a tagging strategy, nobody could say which team owned the expensive cluster.':
    'Không có tagging strategy, chẳng ai nói được nhóm nào sở hữu cụm tốn kém đó.',
  'Billing each team or department for the real cloud costs it causes.':
    'Tính cho từng nhóm hoặc phòng ban chi phí đám mây thực tế mà họ gây ra.',
  'After we introduced chargeback, teams suddenly cared about the unused test environments.':
    'Sau khi áp dụng chargeback, các nhóm đột nhiên quan tâm đến những môi trường kiểm thử không dùng.',
  'Showing each team the cloud costs it causes without actually billing it, to raise awareness first.':
    'Cho từng nhóm thấy chi phí đám mây họ gây ra mà không thực sự tính tiền, để nâng nhận thức trước.',
  'We started with showback reports in the monthly review before moving to chargeback.':
    'Chúng tôi bắt đầu bằng báo cáo showback trong buổi rà soát hằng tháng trước khi chuyển sang chargeback.',
  'How much of the system or how many users are affected when a change or component fails.':
    'Mức độ hệ thống hoặc số người dùng bị ảnh hưởng khi một thay đổi hoặc thành phần gặp lỗi.',
  'Deploying region by region keeps the blast radius of a bad release small.':
    'Triển khai từng region một giữ blast radius của một bản phát hành lỗi ở mức nhỏ.',
  'Disk-like storage that you attach to a virtual machine and format with a file system, offering fast, low-latency access.':
    'Lưu trữ giống ổ đĩa mà bạn gắn vào máy ảo và định dạng bằng hệ thống tệp, cho truy cập nhanh và độ trễ thấp.',
  'The database runs on fast block storage, while old backups sit in cheaper object storage.':
    'Cơ sở dữ liệu chạy trên block storage nhanh, còn các bản sao lưu cũ nằm trong object storage rẻ hơn.',
  'Very cheap storage for data you rarely read, where getting the data back is slow or costs extra.':
    'Lưu trữ rất rẻ cho dữ liệu hiếm khi đọc, nơi lấy lại dữ liệu chậm hoặc tốn thêm phí.',
  'Logs older than ninety days move to cold storage, because the auditors rarely ask for them.':
    'Nhật ký cũ hơn chín mươi ngày được chuyển sang cold storage, vì kiểm toán viên hiếm khi hỏi đến.',
  'A limit that the cloud provider sets on how many resources of a type you may create in an account or region.':
    'Giới hạn nhà cung cấp đám mây đặt ra cho số tài nguyên mỗi loại bạn được tạo trong một tài khoản hoặc region.',
  'The launch almost failed because we hit a service quota on the number of public IP addresses.':
    'Đợt ra mắt suýt thất bại vì chúng tôi chạm service quota về số địa chỉ IP công khai.',
  'Security & compliance': 'Bảo mật & tuân thủ',
  "A standard that lets an app get limited access to a user's data on another service through tokens, without ever seeing the user's password.":
    'Một chuẩn cho phép ứng dụng được truy cập giới hạn vào dữ liệu của người dùng trên dịch vụ khác qua token, mà không thấy mật khẩu của họ.',
  'Our mobile app uses OAuth 2.0 with the authorization code flow to call the partner API.':
    'Ứng dụng di động của chúng tôi dùng OAuth 2.0 với luồng authorization code để gọi API của đối tác.',
  'A thin layer on top of OAuth 2.0 that adds login: it tells the app who the user is through an ID token.':
    'Một lớp mỏng chạy trên OAuth 2.0 để bổ sung đăng nhập: nó cho ứng dụng biết người dùng là ai qua ID token.',
  'We moved employee login to OpenID Connect so everyone signs in with the company account.':
    'Chúng tôi chuyển việc đăng nhập của nhân viên sang OpenID Connect để mọi người dùng tài khoản công ty.',
  'JSON Web Token: a signed, compact string that carries claims about a user, so a server can trust it without asking a database.':
    'JSON Web Token: chuỗi nhỏ gọn có chữ ký mang các thông tin về người dùng, để máy chủ tin được mà không cần hỏi cơ sở dữ liệu.',
  'The gateway checks the JWT signature and its expiry time before it forwards the request.':
    'Gateway kiểm tra chữ ký và thời hạn của JWT trước khi chuyển tiếp yêu cầu.',
  'Role-Based Access Control: giving permissions to roles, such as editor or admin, and then assigning people to those roles.':
    'Role-Based Access Control: gán quyền cho các vai trò, như biên tập viên hay quản trị, rồi gán người dùng vào các vai trò đó.',
  'With RBAC, a new support agent gets the right access in one click by receiving the Support role.':
    'Với RBAC, nhân viên hỗ trợ mới có đúng quyền truy cập chỉ bằng một cú nhấp khi được gán vai trò Support.',
  'Attribute-Based Access Control: deciding access from attributes of the user, the resource and the situation, such as department, data type and time.':
    'Attribute-Based Access Control: quyết định quyền truy cập dựa trên thuộc tính của người dùng, tài nguyên và hoàn cảnh, như phòng ban, loại dữ liệu và thời gian.',
  'ABAC lets us say that only managers in the same country may open a salary record.':
    'ABAC cho phép chúng tôi quy định chỉ quản lý cùng quốc gia mới được mở hồ sơ lương.',
  'A security approach that trusts no user or device by default, even inside the company network, and checks every request.':
    'Cách tiếp cận bảo mật không mặc định tin bất kỳ người dùng hay thiết bị nào, kể cả trong mạng công ty, và kiểm tra mọi yêu cầu.',
  'Under our zero trust model, being on the office network gives you no extra access.':
    'Theo mô hình zero trust của chúng tôi, ở trong mạng văn phòng không mang lại thêm quyền truy cập nào.',
  "A structured exercise to find what could go wrong with a design from an attacker's point of view, and to decide how to prevent it.":
    'Bài tập có cấu trúc để tìm điều gì có thể sai với một thiết kế từ góc nhìn kẻ tấn công, và quyết định cách phòng ngừa.',
  'Threat modelling on the whiteboard found an open admin endpoint before we wrote any code.':
    'Threat modelling trên bảng trắng đã tìm ra một endpoint quản trị bị bỏ ngỏ trước khi viết dòng mã nào.',
  'A checklist of six threat types used in threat modelling: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.':
    'Danh sách kiểm tra sáu loại đe doạ dùng khi mô hình hoá mối đe doạ: giả mạo, can thiệp, chối bỏ, lộ thông tin, từ chối dịch vụ và leo thang đặc quyền.',
  'We walked through each component with STRIDE and wrote down one risk per letter.':
    'Chúng tôi đi qua từng thành phần với STRIDE và ghi một rủi ro cho mỗi chữ cái.',
  'A widely used list, updated regularly, of the ten most serious security risks for web applications.':
    'Danh sách được dùng rộng rãi, cập nhật định kỳ, về mười rủi ro bảo mật nghiêm trọng nhất đối với ứng dụng web.',
  'The code review checklist is based on the OWASP Top 10, so injection and broken access control come first.':
    'Danh sách kiểm tra khi review mã dựa trên OWASP Top 10, nên injection và lỗi kiểm soát truy cập đứng đầu.',
  'Storing and handing out passwords, API keys and certificates through a secure tool, rather than in code or config files.':
    'Lưu trữ và cấp phát mật khẩu, khoá API và chứng chỉ qua một công cụ an toàn, thay vì để trong mã hay tệp cấu hình.',
  'Our secrets management tool rotates the database password every thirty days.':
    'Công cụ secrets management của chúng tôi tự đổi mật khẩu cơ sở dữ liệu mỗi ba mươi ngày.',
  'Encrypting data where it is stored, such as on disks and backups, so stolen storage is useless without the key.':
    'Mã hoá dữ liệu tại nơi lưu, như trên ổ đĩa và bản sao lưu, để thiết bị lưu trữ bị đánh cắp vô dụng nếu thiếu khoá.',
  'Encryption at rest is switched on for every database volume by default.':
    'Encryption at rest được bật mặc định cho mọi ổ đĩa cơ sở dữ liệu.',
  'Encrypting data while it moves across a network, usually with TLS, so nobody on the path can read or change it.':
    'Mã hoá dữ liệu khi nó di chuyển qua mạng, thường bằng TLS, để không ai trên đường đi đọc hay sửa được.',
  'Encryption in transit also covers traffic between our own services, not only the public website.':
    'Encryption in transit còn bao gồm lưu lượng giữa các dịch vụ của chính chúng tôi, không chỉ trang web công khai.',
  "The European Union's data protection law, which gives people rights over their personal data and fines companies that misuse it.":
    'Luật bảo vệ dữ liệu của Liên minh châu Âu, trao cho mọi người quyền đối với dữ liệu cá nhân và phạt các công ty lạm dụng nó.',
  'Because we have customers in Europe, GDPR requires us to delete their data on request.':
    'Vì có khách hàng ở châu Âu, GDPR yêu cầu chúng tôi xoá dữ liệu của họ khi được đề nghị.',
  'An audit report in which an independent firm confirms that a service company protects customer data according to set criteria.':
    'Báo cáo kiểm toán trong đó một công ty độc lập xác nhận công ty dịch vụ bảo vệ dữ liệu khách hàng theo các tiêu chí đã định.',
  'Several enterprise customers will not sign until we can show our SOC 2 report.':
    'Một số khách hàng doanh nghiệp sẽ không ký cho đến khi chúng tôi đưa ra được báo cáo SOC 2.',
  'The principle of giving every person and program only the access it needs for its job, and nothing more.':
    'Nguyên tắc chỉ cấp cho mỗi người và chương trình đúng quyền truy cập cần cho công việc, không hơn.',
  'Following least privilege, the reporting job has read-only access to one schema.':
    'Theo nguyên tắc least privilege, tác vụ báo cáo chỉ có quyền chỉ đọc trên một schema.',
  'An international standard for running an information security management system, which companies can be certified against.':
    'Chuẩn quốc tế về vận hành hệ thống quản lý an toàn thông tin, mà các công ty có thể được chứng nhận.',
  'The bank asked whether our hosting provider holds an ISO 27001 certificate.':
    'Ngân hàng hỏi nhà cung cấp lưu trữ của chúng tôi có chứng chỉ ISO 27001 hay không.',
  'Payment Card Industry Data Security Standard: the rules every company must follow if it stores, processes or sends card data.':
    'Payment Card Industry Data Security Standard: các quy tắc mọi công ty phải tuân theo nếu lưu, xử lý hoặc gửi dữ liệu thẻ.',
  'We use a hosted payment form so card numbers never touch our servers and PCI DSS scope stays small.':
    'Chúng tôi dùng biểu mẫu thanh toán lưu trữ ngoài để số thẻ không bao giờ chạm máy chủ của mình và phạm vi PCI DSS nhỏ.',
  'Protecting a system with several independent layers of security, so one failure does not mean a breach.':
    'Bảo vệ hệ thống bằng nhiều lớp an ninh độc lập, để một lỗ hổng không đồng nghĩa với việc bị xâm nhập.',
  'Defence in depth means that even if the firewall fails, the data is still encrypted and access is still checked.':
    'Defence in depth nghĩa là dù tường lửa hỏng, dữ liệu vẫn được mã hoá và quyền truy cập vẫn được kiểm tra.',
  'An older XML-based standard that lets a company login system sign users in to many other applications, common in large enterprises.':
    'Chuẩn cũ dựa trên XML cho phép hệ thống đăng nhập của công ty đăng nhập người dùng vào nhiều ứng dụng khác, phổ biến ở doanh nghiệp lớn.',
  "The customer's IT team asked for SAML single sign-on, so we added it to the enterprise plan.":
    'Đội IT của khách hàng yêu cầu đăng nhập một lần bằng SAML, nên chúng tôi thêm vào gói doanh nghiệp.',
  'Mutual TLS: both the client and the server show certificates, so each side proves who it is before they talk.':
    'Mutual TLS: cả client lẫn máy chủ đều xuất trình chứng chỉ, nên mỗi bên chứng minh mình là ai trước khi trao đổi.',
  'Inside the cluster, every service call is protected by mTLS issued by the mesh.':
    'Bên trong cụm, mọi lời gọi giữa các dịch vụ đều được bảo vệ bằng mTLS do service mesh cấp.',
  'Public Key Infrastructure: the people, rules and software that create, distribute and revoke digital certificates.':
    'Public Key Infrastructure: con người, quy tắc và phần mềm tạo, phân phối và thu hồi chứng chỉ số.',
  'Running our own PKI is a lot of work, so we bought certificates from a managed authority.':
    'Tự vận hành PKI tốn nhiều công sức, nên chúng tôi mua chứng chỉ từ một tổ chức cấp chứng chỉ được quản lý.',
  'Replacing encryption keys or credentials with new ones on a schedule, to limit the damage if one is leaked.':
    'Thay các khoá mã hoá hoặc thông tin xác thực bằng bản mới theo lịch, để hạn chế thiệt hại nếu một khoá bị lộ.',
  'Automatic key rotation every ninety days removed a risky manual task from the checklist.':
    'Key rotation tự động mỗi chín mươi ngày đã bỏ đi một việc thủ công rủi ro khỏi danh sách kiểm tra.',
  'Key Management Service: a managed service that creates, stores and controls the use of encryption keys.':
    'Key Management Service: dịch vụ được quản lý để tạo, lưu và kiểm soát việc sử dụng các khoá mã hoá.',
  'Our application never sees the master key; it asks the KMS to encrypt and decrypt for it.':
    'Ứng dụng của chúng tôi không bao giờ thấy khoá chính; nó nhờ KMS mã hoá và giải mã giúp.',
  'Static Application Security Testing: scanning the source code for security flaws without running the program.':
    'Static Application Security Testing: quét mã nguồn để tìm lỗi bảo mật mà không chạy chương trình.',
  'SAST runs on every pull request and blocks the merge when it finds a hard-coded password.':
    'SAST chạy ở mọi pull request và chặn việc gộp khi tìm thấy mật khẩu viết cứng.',
  'Dynamic Application Security Testing: attacking a running application from outside to find flaws that only appear at runtime.':
    'Dynamic Application Security Testing: tấn công ứng dụng đang chạy từ bên ngoài để tìm lỗi chỉ xuất hiện khi chạy.',
  'A nightly DAST scan against staging found a missing security header.':
    'Một lần quét DAST hằng đêm trên staging tìm ra một header bảo mật còn thiếu.',
  'Scanning the third-party libraries in a project to list them and find known vulnerabilities and licence problems.':
    'Quét các thư viện bên thứ ba trong dự án để liệt kê chúng và tìm lỗ hổng đã biết cùng vấn đề giấy phép.',
  'Software composition analysis warned us that an old logging library had a critical flaw.':
    'Software composition analysis cảnh báo chúng tôi rằng một thư viện ghi nhật ký cũ có lỗ hổng nghiêm trọng.',
  'Software Bill of Materials: a complete list of the components and libraries inside a piece of software.':
    'Software Bill of Materials: danh sách đầy đủ các thành phần và thư viện bên trong một phần mềm.',
  'When the new vulnerability was announced, our SBOM told us in minutes which services used the library.':
    'Khi lỗ hổng mới được công bố, SBOM cho chúng tôi biết trong vài phút dịch vụ nào dùng thư viện đó.',
  'An attack that compromises a trusted supplier, such as a library or build tool, in order to reach its many users.':
    'Cuộc tấn công xâm nhập một nhà cung cấp đáng tin, như thư viện hay công cụ build, để tiếp cận nhiều người dùng của nó.',
  'A poisoned package was a classic supply chain attack, and it reached us through a transitive dependency.':
    'Một gói bị nhiễm độc là kiểu supply chain attack điển hình, và nó đến với chúng tôi qua một phụ thuộc gián tiếp.',
  'Common Vulnerability Scoring System: a standard score from 0 to 10 that shows how severe a security vulnerability is.':
    'Common Vulnerability Scoring System: thang điểm chuẩn từ 0 đến 10 cho biết một lỗ hổng bảo mật nghiêm trọng đến mức nào.',
  'We patch anything with a CVSS score above nine within 48 hours.':
    'Chúng tôi vá mọi thứ có điểm CVSS trên chín trong vòng 48 giờ.',
  'A programme in which a company pays outside researchers for finding and responsibly reporting security flaws.':
    'Chương trình trong đó công ty trả tiền cho các nhà nghiên cứu bên ngoài khi họ tìm và báo cáo có trách nhiệm các lỗi bảo mật.',
  'Our bug bounty paid a researcher for finding an exposed test endpoint.':
    'Bug bounty của chúng tôi đã trả tiền cho một nhà nghiên cứu vì tìm ra endpoint kiểm thử bị lộ.',
  'Sorting data into levels such as public, internal, confidential and restricted, so each level gets the right protection.':
    'Xếp dữ liệu vào các mức như công khai, nội bộ, mật và hạn chế, để mỗi mức được bảo vệ đúng cách.',
  'Data classification tells us that customer ID photos need the strictest storage rules.':
    'Data classification cho biết ảnh giấy tờ tuỳ thân của khách hàng cần quy tắc lưu trữ nghiêm ngặt nhất.',
  'Personally Identifiable Information: any data that can identify a real person, such as a name, phone number or ID card number.':
    'Personally Identifiable Information: mọi dữ liệu có thể xác định một người thật, như họ tên, số điện thoại hay số căn cước.',
  'We never write PII such as email addresses to the application logs.':
    'Chúng tôi không bao giờ ghi PII như địa chỉ email vào nhật ký ứng dụng.',
  'Hiding or replacing sensitive values with realistic fake ones, so people can work with the data safely.':
    'Ẩn hoặc thay giá trị nhạy cảm bằng giá trị giả trông thật, để mọi người làm việc với dữ liệu an toàn.',
  'The test database is a copy of production with data masking applied to names and phone numbers.':
    'Cơ sở dữ liệu kiểm thử là bản sao của production đã áp dụng data masking cho tên và số điện thoại.',
  'Web Application Firewall: a filter in front of a website that blocks common attacks such as SQL injection and cross-site scripting.':
    'Web Application Firewall: bộ lọc đặt trước website chặn các cuộc tấn công phổ biến như SQL injection và cross-site scripting.',
  'The WAF blocked thousands of automated login attempts during the weekend.':
    'WAF đã chặn hàng nghìn lần thử đăng nhập tự động trong cuối tuần.',
  'A browser rule, set by a response header, that limits which scripts and resources a page may load, reducing the damage from XSS.':
    'Quy tắc của trình duyệt, đặt qua header phản hồi, giới hạn các script và tài nguyên mà trang được tải, giảm thiệt hại từ XSS.',
  'A strict content security policy stopped the injected script from sending data to another site.':
    'Một content security policy chặt đã ngăn script bị chèn gửi dữ liệu sang trang khác.',
  'Multi-Factor Authentication: proving who you are with two or more kinds of evidence, such as a password and a code from your phone.':
    'Multi-Factor Authentication: chứng minh bạn là ai bằng hai hay nhiều loại bằng chứng, như mật khẩu và mã từ điện thoại.',
  'MFA is now mandatory for everyone who can reach production systems.':
    'MFA nay là bắt buộc với tất cả những ai truy cập được hệ thống production.',
  'A passwordless login method that uses a cryptographic key stored on your device and unlocked by a fingerprint, face or PIN.':
    'Cách đăng nhập không mật khẩu dùng khoá mật mã lưu trên thiết bị của bạn và mở bằng vân tay, khuôn mặt hoặc mã PIN.',
  'Customers can now sign in with a passkey instead of remembering another password.':
    'Khách hàng giờ có thể đăng nhập bằng passkey thay vì nhớ thêm một mật khẩu.',
  'Moving security checks earlier in development, such as design and coding, instead of leaving them to the end.':
    'Đưa các bước kiểm tra bảo mật lên sớm hơn trong quá trình phát triển, như thiết kế và viết mã, thay vì để đến cuối.',
  'Shift-left security means developers see scan results in the pull request, not in a report weeks later.':
    'Shift-left security nghĩa là lập trình viên thấy kết quả quét ngay trong pull request, không phải trong báo cáo vài tuần sau.',
  'A culture and set of practices that build security into every step of development and operations, shared by all teams.':
    'Một văn hoá và bộ thực hành tích hợp bảo mật vào mọi bước phát triển và vận hành, do mọi nhóm cùng chịu trách nhiệm.',
  'Adopting DevSecOps moved dependency scanning from the security team into the build pipeline.':
    'Áp dụng DevSecOps chuyển việc quét phụ thuộc từ nhóm bảo mật vào pipeline build.',
  'A secure, time-ordered record of who did what and when in a system, used to investigate problems and prove compliance.':
    'Bản ghi an toàn, theo thứ tự thời gian, về việc ai đã làm gì và khi nào trong hệ thống, dùng để điều tra sự cố và chứng minh tuân thủ.',
  'The audit trail showed that the price change came from an admin account at 2 a.m.':
    'Audit trail cho thấy thay đổi giá đến từ một tài khoản quản trị lúc 2 giờ sáng.',
  'A control that splits a sensitive task between two people, so no single person can complete a risky action alone.':
    'Biện pháp kiểm soát chia một nhiệm vụ nhạy cảm cho hai người, để không ai tự mình hoàn tất được một hành động rủi ro.',
  'Separation of duties means the developer who writes a change cannot also approve its production release.':
    'Separation of duties nghĩa là lập trình viên viết thay đổi không thể đồng thời phê duyệt việc phát hành lên production.',
  'Data & integration': 'Dữ liệu & tích hợp',
  'Online Transaction Processing: a workload of many small, fast reads and writes, such as placing orders or updating accounts.':
    'Online Transaction Processing: khối lượng công việc gồm nhiều thao tác đọc ghi nhỏ và nhanh, như đặt hàng hay cập nhật tài khoản.',
  'The checkout database is an OLTP system, so we keep it away from heavy reports.':
    'Cơ sở dữ liệu thanh toán là hệ thống OLTP, nên chúng tôi giữ nó tránh xa các báo cáo nặng.',
  'Online Analytical Processing: a workload of large, complex queries that summarise lots of historical data for analysis.':
    'Online Analytical Processing: khối lượng công việc gồm các truy vấn lớn và phức tạp tổng hợp nhiều dữ liệu lịch sử để phân tích.',
  'Analysts run their OLAP queries on the warehouse, never on the live order database.':
    'Các nhà phân tích chạy truy vấn OLAP trên kho dữ liệu, không bao giờ trên cơ sở dữ liệu đơn hàng đang chạy.',
  'A large store that keeps raw data in its original form, structured or not, until someone needs to analyse it.':
    'Một kho lớn giữ dữ liệu thô ở dạng gốc, có cấu trúc hay không, cho đến khi ai đó cần phân tích.',
  'We dump clickstream files into the data lake first and decide how to model them later.':
    'Chúng tôi đổ các tệp clickstream vào data lake trước và quyết định cách mô hình hoá sau.',
  'A platform that combines the cheap, flexible storage of a data lake with the tables and fast queries of a data warehouse.':
    'Nền tảng kết hợp lưu trữ rẻ và linh hoạt của data lake với các bảng và truy vấn nhanh của kho dữ liệu.',
  'The data lakehouse lets data scientists and finance analysts read the same tables.':
    'Data lakehouse cho phép nhà khoa học dữ liệu và nhà phân tích tài chính đọc cùng các bảng.',
  'A smaller, focused part of a data warehouse built for one team or subject, such as sales or marketing.':
    'Phần nhỏ, tập trung của kho dữ liệu được xây cho một nhóm hoặc một chủ đề, như bán hàng hay tiếp thị.',
  'Marketing has its own data mart with campaign and web visit tables.':
    'Bộ phận tiếp thị có data mart riêng với các bảng chiến dịch và lượt truy cập web.',
  'Extract, Transform, Load: a process that copies data from sources, cleans and reshapes it, and then loads it into a target such as a warehouse.':
    'Extract, Transform, Load: quy trình sao chép dữ liệu từ nguồn, làm sạch và định dạng lại, rồi nạp vào đích như kho dữ liệu.',
  'The nightly ETL job takes three hours because it cleans every record before loading.':
    'Tác vụ ETL hằng đêm mất ba giờ vì nó làm sạch từng bản ghi trước khi nạp.',
  "Extract, Load, Transform: loading raw data into the warehouse first and transforming it there, using the warehouse's own power.":
    'Extract, Load, Transform: nạp dữ liệu thô vào kho trước rồi biến đổi ngay trong đó, tận dụng sức mạnh của kho.',
  'We moved from ETL to ELT, so analysts can rebuild the models with SQL whenever the rules change.':
    'Chúng tôi chuyển từ ETL sang ELT, nên các nhà phân tích dựng lại mô hình bằng SQL mỗi khi quy tắc đổi.',
  'Change Data Capture: detecting inserts, updates and deletes in a database, usually from its log, and sending them on as events.':
    'Change Data Capture: phát hiện các thao tác thêm, sửa, xoá trong cơ sở dữ liệu, thường từ nhật ký của nó, và gửi đi dưới dạng sự kiện.',
  'CDC streams every row change from PostgreSQL into Kafka without touching the application code.':
    'CDC đẩy mọi thay đổi dòng từ PostgreSQL vào Kafka mà không đụng đến mã ứng dụng.',
  'Software that receives messages from senders, stores them safely and delivers them to the right receivers, such as RabbitMQ or Kafka.':
    'Phần mềm nhận thông điệp từ bên gửi, lưu an toàn và chuyển đến đúng bên nhận, như RabbitMQ hay Kafka.',
  'The message broker lets the order service keep working even when the email service is down.':
    'Message broker cho phép dịch vụ đơn hàng tiếp tục chạy ngay cả khi dịch vụ email ngừng.',
  'A named stream of records in Kafka that producers write to and consumers read from.':
    'Một luồng bản ghi có tên trong Kafka mà bên sản xuất ghi vào và bên tiêu thụ đọc từ đó.',
  'Every payment event goes to one Kafka topic that three services subscribe to.':
    'Mọi sự kiện thanh toán đi vào một Kafka topic mà ba dịch vụ đăng ký theo dõi.',
  'One ordered slice of a Kafka topic; partitions let a topic be spread over brokers and read in parallel.':
    'Một lát có thứ tự của một Kafka topic; các partition cho phép topic được rải trên nhiều broker và đọc song song.',
  "We chose the customer id as the key, so each customer's events stay in one Kafka partition and in order.":
    'Chúng tôi chọn mã khách hàng làm khoá, nên sự kiện của mỗi khách nằm trong một Kafka partition và đúng thứ tự.',
  'A set of consumers that share the work of reading a topic, so each message is processed by only one member of the group.':
    'Tập hợp các bên tiêu thụ chia nhau việc đọc một topic, để mỗi thông điệp chỉ được một thành viên trong nhóm xử lý.',
  'Adding two more instances to the consumer group cleared the backlog in an hour.':
    'Thêm hai phiên bản nữa vào consumer group đã xử lý hết tồn đọng trong một giờ.',
  'A queue that collects messages that could not be processed after several tries, so they can be inspected without blocking the rest.':
    'Hàng đợi gom các thông điệp không xử lý được sau nhiều lần thử, để kiểm tra chúng mà không chặn phần còn lại.',
  'Malformed invoices end up in the dead-letter queue, and an alert tells the team to look at them.':
    'Các hoá đơn sai định dạng rơi vào dead-letter queue, và một cảnh báo nhắc nhóm xem xét chúng.',
  'A central service that stores the versions of message formats and checks that producers and consumers stay compatible.':
    'Dịch vụ trung tâm lưu các phiên bản định dạng thông điệp và kiểm tra bên sản xuất và bên tiêu thụ vẫn tương thích.',
  'The schema registry rejected the change because it removed a field that consumers still read.':
    'Schema registry từ chối thay đổi vì nó xoá một trường mà bên tiêu thụ vẫn đọc.',
  'An HTTP callback: a URL you give to another system so that it calls you when an event happens.':
    'Một lời gọi HTTP ngược: URL bạn đưa cho hệ thống khác để nó gọi lại bạn khi có sự kiện xảy ra.',
  'The payment provider sends a webhook to our server as soon as a payment succeeds.':
    'Nhà cung cấp thanh toán gửi một webhook đến máy chủ của chúng tôi ngay khi thanh toán thành công.',
  'Releasing changes to an API under a new version, such as /v2, so existing clients keep working while others move over.':
    'Phát hành các thay đổi của API dưới một phiên bản mới, như /v2, để client hiện tại vẫn chạy trong khi các nơi khác chuyển dần.',
  'Our API versioning policy promises that a version stays supported for twelve months after its replacement.':
    'Chính sách API versioning của chúng tôi cam kết mỗi phiên bản được hỗ trợ mười hai tháng sau khi có bản thay thế.',
  'Restricting how many requests a client may send in a period of time, to protect the service from overload and abuse.':
    'Hạn chế số yêu cầu một client được gửi trong một khoảng thời gian, để bảo vệ dịch vụ khỏi quá tải và lạm dụng.',
  'Rate limiting returns a 429 status when a client sends more than 100 requests per minute.':
    'Rate limiting trả về mã 429 khi một client gửi hơn 100 yêu cầu mỗi phút.',
  'Using different kinds of databases in one system, each chosen for the kind of data and queries it handles best.':
    'Dùng nhiều loại cơ sở dữ liệu khác nhau trong một hệ thống, mỗi loại chọn cho kiểu dữ liệu và truy vấn nó xử lý tốt nhất.',
  'Our polyglot persistence setup uses PostgreSQL for orders, Redis for sessions and Elasticsearch for search.':
    'Mô hình polyglot persistence của chúng tôi dùng PostgreSQL cho đơn hàng, Redis cho phiên và Elasticsearch cho tìm kiếm.',
  'An organisational approach where each business domain owns and publishes its own data as a product, instead of one central data team.':
    'Cách tổ chức trong đó mỗi miền nghiệp vụ tự sở hữu và công bố dữ liệu của mình như một sản phẩm, thay vì một nhóm dữ liệu trung tâm.',
  'The data mesh idea appealed to us because the central data team had become a bottleneck.':
    'Ý tưởng data mesh hấp dẫn chúng tôi vì nhóm dữ liệu trung tâm đã trở thành điểm nghẽn.',
  'A dataset that is managed like a product, with an owner, documentation, quality promises and a clear way for others to use it.':
    'Tập dữ liệu được quản lý như một sản phẩm, có người sở hữu, tài liệu, cam kết chất lượng và cách dùng rõ ràng cho người khác.',
  'The customer 360 table became a data product with a named owner and a freshness guarantee.':
    'Bảng customer 360 trở thành một data product với người sở hữu rõ ràng và cam kết về độ mới của dữ liệu.',
  'The record of where data comes from and which steps and systems it passes through on the way to a report.':
    'Bản ghi về nguồn gốc của dữ liệu và các bước, hệ thống mà nó đi qua để đến một báo cáo.',
  'Data lineage showed us that the wrong revenue figure came from a broken currency conversion step.':
    'Data lineage cho thấy con số doanh thu sai đến từ một bước quy đổi tiền tệ bị lỗi.',
  "A searchable inventory of an organisation's datasets, with descriptions, owners and quality information.":
    'Danh mục có thể tìm kiếm các tập dữ liệu của một tổ chức, kèm mô tả, người sở hữu và thông tin chất lượng.',
  'Before building a new table, search the data catalog, because someone may already have built it.':
    'Trước khi tạo bảng mới, hãy tìm trong data catalog, vì có thể ai đó đã làm rồi.',
  'The practice of keeping one trusted, consistent version of key business data, such as customers and products, across all systems.':
    'Thực hành giữ một phiên bản đáng tin và nhất quán của dữ liệu kinh doanh quan trọng, như khách hàng và sản phẩm, trên mọi hệ thống.',
  'Master data management ended the situation where the same customer had three different addresses.':
    'Master data management chấm dứt tình trạng cùng một khách hàng có ba địa chỉ khác nhau.',
  'Handling a large amount of data in one scheduled run, instead of processing each item as it arrives.':
    'Xử lý một lượng lớn dữ liệu trong một lần chạy theo lịch, thay vì xử lý từng mục khi nó đến.',
  'Salary calculation is batch processing that runs once a month on the last working day.':
    'Tính lương là batch processing chạy mỗi tháng một lần vào ngày làm việc cuối cùng.',
  'Handling data continuously, event by event, within seconds of its arrival, for example to detect fraud as payments happen.':
    'Xử lý dữ liệu liên tục, từng sự kiện một, trong vài giây sau khi đến, ví dụ phát hiện gian lận ngay khi thanh toán xảy ra.',
  'We use stream processing to block suspicious card payments before they are confirmed.':
    'Chúng tôi dùng stream processing để chặn các thanh toán thẻ đáng ngờ trước khi chúng được xác nhận.',
  'A promise that a message will be delivered one or more times, so it is never lost but may arrive as a duplicate.':
    'Cam kết thông điệp sẽ được giao một lần hoặc nhiều lần, nên không bao giờ mất nhưng có thể đến dưới dạng bản trùng.',
  'Because of at-least-once delivery, our consumers must be idempotent.':
    'Vì có at-least-once delivery, các bên tiêu thụ của chúng tôi phải có tính lũy đẳng.',
  'A guarantee that the effect of each message is applied once, no more and no less, which is hard and costly to achieve across systems.':
    'Cam kết tác động của mỗi thông điệp được áp dụng đúng một lần, không hơn không kém, điều khó và tốn kém khi thực hiện giữa nhiều hệ thống.',
  'Exactly-once semantics inside Kafka does not remove the need to handle duplicates when writing to an outside database.':
    'Exactly-once semantics bên trong Kafka không loại bỏ nhu cầu xử lý bản trùng khi ghi vào cơ sở dữ liệu bên ngoài.',
  "A number that marks a consumer's position in a partition, so it can continue where it stopped after a restart.":
    'Con số đánh dấu vị trí của bên tiêu thụ trong một partition, để nó tiếp tục từ chỗ đã dừng sau khi khởi động lại.',
  'We reset the consumer offset to yesterday morning to replay the lost events.':
    'Chúng tôi đặt lại offset của consumer về sáng hôm qua để phát lại các sự kiện bị mất.',
  'An API style where the client sends a query that names exactly the fields it wants, and the server returns only those.':
    'Kiểu API trong đó client gửi truy vấn nêu chính xác các trường nó muốn, và máy chủ chỉ trả về những trường đó.',
  'The mobile team prefers GraphQL because one request can fetch the order and its customer together.':
    'Nhóm di động thích GraphQL vì một yêu cầu có thể lấy cả đơn hàng lẫn khách hàng của nó.',
  'A fast remote procedure call framework that uses Protocol Buffers and HTTP/2, popular for service-to-service communication.':
    'Framework gọi thủ tục từ xa nhanh, dùng Protocol Buffers và HTTP/2, phổ biến cho giao tiếp giữa các dịch vụ.',
  'Internal calls between services use gRPC, while the public API stays REST.':
    'Các lời gọi nội bộ giữa dịch vụ dùng gRPC, còn API công khai vẫn là REST.',
  'A standard, machine-readable format for describing a REST API, from which documentation and client code can be generated.':
    'Định dạng chuẩn mà máy đọc được để mô tả một REST API, từ đó có thể sinh tài liệu và mã client.',
  'We publish the OpenAPI file so partners can generate their own clients.':
    'Chúng tôi công bố tệp OpenAPI để các đối tác tự sinh client của họ.',
  'A test approach where each API consumer writes down what it expects, and the provider must pass all those expectations before release.':
    'Cách kiểm thử trong đó mỗi bên dùng API ghi lại điều nó mong đợi, và bên cung cấp phải đạt mọi kỳ vọng đó trước khi phát hành.',
  'A consumer-driven contract caught the renamed field before it broke the mobile app.':
    'Một consumer-driven contract đã bắt được trường bị đổi tên trước khi nó làm hỏng ứng dụng di động.',
  'The property that a new version still works with clients or data made for the older version.':
    'Tính chất phiên bản mới vẫn chạy được với client hoặc dữ liệu được tạo cho phiên bản cũ.',
  'Adding an optional field keeps backward compatibility, but renaming a field breaks it.':
    'Thêm một trường tuỳ chọn giữ được backward compatibility, nhưng đổi tên trường thì phá vỡ nó.',
  'Changing the structure of data over time, such as adding fields, while old and new readers and writers keep working.':
    'Thay đổi cấu trúc dữ liệu theo thời gian, như thêm trường, trong khi các bên đọc và ghi cũ lẫn mới vẫn hoạt động.',
  'Avro supports schema evolution, so we added a currency field without a coordinated release.':
    'Avro hỗ trợ schema evolution, nên chúng tôi thêm trường tiền tệ mà không cần phát hành phối hợp.',
  'A way to page through results by passing a marker for the last item seen, which stays fast and stable on large, changing lists.':
    'Cách duyệt kết quả theo trang bằng cách gửi dấu cho mục cuối đã thấy, luôn nhanh và ổn định trên danh sách lớn và thay đổi liên tục.',
  'We replaced page numbers with cursor pagination because deep pages were slow and showed duplicates.':
    'Chúng tôi thay số trang bằng cursor pagination vì các trang sâu chậm và hiển thị bản trùng.',
  'A central integration layer, popular in older enterprises, that routes and transforms messages between many applications.':
    'Một lớp tích hợp trung tâm, phổ biến ở các doanh nghiệp cũ, định tuyến và biến đổi thông điệp giữa nhiều ứng dụng.',
  'The old enterprise service bus has become a bottleneck that every team is afraid to change.':
    'Enterprise service bus cũ đã trở thành điểm nghẽn mà nhóm nào cũng ngại thay đổi.',
  'One shared, neutral format for key business data that every system converts to and from, instead of mapping each pair directly.':
    'Một định dạng chung, trung lập cho dữ liệu nghiệp vụ chính mà mọi hệ thống chuyển đổi qua lại, thay vì ánh xạ trực tiếp từng cặp.',
  'A canonical data model means each new system needs only one mapping instead of ten.':
    'Canonical data model nghĩa là mỗi hệ thống mới chỉ cần một ánh xạ thay vì mười.',
  'Two ways to coordinate services: orchestration uses one central controller, while choreography lets each service react to events on its own.':
    'Hai cách điều phối các dịch vụ: orchestration dùng một bộ điều khiển trung tâm, còn choreography để mỗi dịch vụ tự phản ứng với sự kiện.',
  'Our debate on orchestration versus choreography ended when we saw how hard it was to follow a flow with no central owner.':
    'Cuộc tranh luận về orchestration versus choreography kết thúc khi chúng tôi thấy khó theo dõi một luồng nếu không có người điều khiển trung tâm.',
  'A saved result of a query that the database stores and refreshes, so heavy queries can be answered quickly.':
    'Kết quả đã lưu của một truy vấn mà cơ sở dữ liệu giữ và làm mới, để trả lời nhanh các truy vấn nặng.',
  'The dashboard reads a materialized view that is refreshed every five minutes.':
    'Dashboard đọc một materialized view được làm mới mỗi năm phút.',
  'A file where a database first records every change before applying it, so it can recover and replicate after a crash.':
    'Tệp mà cơ sở dữ liệu ghi mọi thay đổi vào trước khi áp dụng, để có thể khôi phục và sao chép sau sự cố.',
  'The write-ahead log is what lets the replica copy changes and what CDC tools read.':
    'Write-ahead log là thứ cho phép bản sao chép các thay đổi và là thứ mà công cụ CDC đọc.',
  'The delay between a change on the primary database and the moment it appears on a replica.':
    'Khoảng trễ giữa một thay đổi trên cơ sở dữ liệu chính và lúc nó xuất hiện trên bản sao.',
  'Users saw old profile data because of a replication lag of several seconds.':
    'Người dùng thấy dữ liệu hồ sơ cũ do replication lag kéo dài vài giây.',
  'One partition or shard that receives much more traffic than the others, so it becomes the limit of the whole system.':
    'Một partition hoặc shard nhận nhiều lưu lượng hơn hẳn các phần khác, nên nó trở thành giới hạn của cả hệ thống.',
  'A very large customer created a hot partition because all its events used one key.':
    'Một khách hàng rất lớn tạo ra hot partition vì mọi sự kiện của họ dùng cùng một khoá.',
  'Management & leadership': 'Quản lý & lãnh đạo',
  'A regular private conversation between a manager and one team member about their work, growth and concerns, led mostly by the team member.':
    'Cuộc trò chuyện riêng định kỳ giữa quản lý và một thành viên về công việc, sự phát triển và những băn khoăn của họ, phần lớn do thành viên dẫn dắt.',
  'I never cancel a 1:1 meeting, because it is the one time people can speak openly.':
    'Tôi không bao giờ huỷ một buổi 1:1 meeting, vì đó là lúc duy nhất mọi người có thể nói thẳng.',
  'Giving someone else the responsibility and authority for a task, while you stay accountable for the result.':
    'Giao cho người khác trách nhiệm và quyền hạn cho một nhiệm vụ, trong khi bạn vẫn chịu trách nhiệm về kết quả.',
  'Good delegation means explaining the goal and the limits, not telling people how to do every step.':
    'Delegation tốt nghĩa là giải thích mục tiêu và giới hạn, không phải bảo người ta làm từng bước.',
  'The number of people who report directly to one manager.':
    'Số người báo cáo trực tiếp cho một quản lý.',
  'With a span of control of twelve, she had no time for proper coaching.':
    'Với span of control là mười hai người, cô ấy không có thời gian để kèm cặp đúng mức.',
  'A meeting between a manager and the people who report to their direct reports, to hear what happens lower in the organisation.':
    'Cuộc họp giữa một quản lý và những người báo cáo cho cấp dưới trực tiếp của họ, để nghe điều đang diễn ra ở tầng thấp hơn trong tổ chức.',
  'In my skip-level meeting I learned that the team found the release process painful.':
    'Trong buổi skip-level meeting, tôi biết nhóm thấy quy trình phát hành rất đau đầu.',
  'A team climate in which people feel safe to ask questions, admit mistakes and disagree without fear of being punished or laughed at.':
    'Bầu không khí trong nhóm mà mọi người thấy an toàn khi đặt câu hỏi, nhận lỗi và bất đồng mà không sợ bị phạt hay chê cười.',
  'Psychological safety is why a junior engineer told us about the bug before the release.':
    'Psychological safety là lý do một kỹ sư mới vào báo cho chúng tôi biết lỗi trước khi phát hành.',
  'A way of reviewing failures that looks for causes in the system and process, not for a person to blame.':
    'Cách xem xét thất bại tìm nguyên nhân ở hệ thống và quy trình, chứ không tìm một người để đổ lỗi.',
  'A blameless culture lets the engineer who ran the wrong command explain what happened.':
    'Blameless culture cho phép kỹ sư gõ nhầm lệnh giải thích chuyện đã xảy ra.',
  'A style in which a leader sees their main job as removing obstacles and helping the team succeed, rather than giving orders.':
    'Phong cách trong đó người lãnh đạo coi việc chính của mình là gỡ trở ngại và giúp nhóm thành công, thay vì ra lệnh.',
  'Servant leadership means I spend my days unblocking people, not approving every decision.':
    'Servant leadership nghĩa là tôi dành thời gian gỡ vướng cho mọi người, không phải duyệt mọi quyết định.',
  'A model that says a leader should change their style, from directing to delegating, depending on the skill and confidence of each person for a task.':
    'Mô hình cho rằng người lãnh đạo nên đổi phong cách, từ chỉ đạo đến uỷ quyền, tuỳ theo kỹ năng và sự tự tin của từng người với một nhiệm vụ.',
  'Using situational leadership, I gave the newcomer clear steps and let the senior owner decide alone.':
    'Dùng situational leadership, tôi cho người mới các bước rõ ràng và để người kỳ cựu tự quyết định.',
  'A feedback method with three parts: the Situation, the observed Behaviour and its Impact, which keeps feedback specific and fair.':
    'Phương pháp phản hồi gồm ba phần: Tình huống, Hành vi quan sát được và Tác động của nó, giúp phản hồi cụ thể và công bằng.',
  "I prepared my feedback with the SBI model: in Monday's demo, you interrupted two people, and they stopped sharing ideas.":
    'Tôi chuẩn bị phản hồi bằng SBI model: trong buổi demo hôm thứ Hai, bạn ngắt lời hai người, và họ thôi chia sẻ ý tưởng.',
  'A way of giving feedback that combines caring personally about people with challenging them directly.':
    'Cách đưa phản hồi kết hợp việc quan tâm đến con người với việc thẳng thắn thử thách họ.',
  'Radical candor means telling her the report is unclear, and also that you want her to succeed.':
    'Radical candor nghĩa là nói với cô ấy rằng báo cáo chưa rõ, đồng thời cho biết bạn muốn cô ấy thành công.',
  'A formal, time-limited plan that sets clear goals and support for an employee whose work is below expectations.':
    'Kế hoạch chính thức, có thời hạn, đặt mục tiêu rõ ràng và hỗ trợ cho nhân viên có kết quả công việc dưới kỳ vọng.',
  'A performance improvement plan should never be a surprise, so we talked about the gap for months first.':
    'Một performance improvement plan không bao giờ nên là điều bất ngờ, nên chúng tôi đã nói về khoảng cách này nhiều tháng trước.',
  'A plan that identifies and prepares people to take over key roles when someone leaves or moves up.':
    'Kế hoạch xác định và chuẩn bị người sẽ đảm nhận các vị trí quan trọng khi ai đó nghỉ hoặc thăng tiến.',
  'We have no succession plan for our only database expert, which worries me.':
    'Chúng tôi không có succession plan cho chuyên gia cơ sở dữ liệu duy nhất, điều này làm tôi lo.',
  'The smallest number of people who would have to disappear, for example by being hit by a bus, to stop a project because only they know something critical.':
    'Số người ít nhất mà nếu biến mất, ví dụ bị xe buýt đâm, sẽ làm dự án đình trệ vì chỉ họ biết điều quan trọng.',
  'Our bus factor on the payment module is one, so we started pair programming with a second person.':
    'Bus factor của mô-đun thanh toán là một, nên chúng tôi bắt đầu lập trình cặp với người thứ hai.',
  'The observation that organisations build systems that copy their own communication structure.':
    'Nhận xét rằng các tổ chức xây dựng hệ thống sao chép chính cấu trúc giao tiếp của mình.',
  "Conway's law explains why our three teams produced a three-part system with awkward seams.":
    "Conway's law giải thích vì sao ba nhóm của chúng tôi tạo ra hệ thống ba phần với những chỗ nối vụng về.",
  'The idea that people can keep stable relationships with only about 150 others, often used to explain why companies need new structure as they grow.':
    'Ý tưởng rằng con người chỉ giữ được mối quan hệ ổn định với khoảng 150 người, thường dùng để giải thích vì sao công ty cần cấu trúc mới khi lớn lên.',
  "When we passed Dunbar's number, people stopped knowing each other, and we added department meetings.":
    "Khi vượt qua Dunbar's number, mọi người không còn biết nhau, và chúng tôi thêm các buổi họp phòng ban.",
  'A chart that shows for each task who is Responsible, Accountable, Consulted and Informed, so roles are clear.':
    'Biểu đồ cho biết với mỗi nhiệm vụ ai Thực hiện, ai Chịu trách nhiệm, ai Được hỏi ý kiến và ai Được thông báo, để vai trò rõ ràng.',
  'A short RACI chart ended the argument about who signs off the release.':
    'Một bảng RACI ngắn đã chấm dứt cuộc tranh cãi về việc ai ký duyệt bản phát hành.',
  'Listing the people affected by or able to influence a project and placing them by their power and interest, to plan how to engage each one.':
    'Liệt kê những người bị ảnh hưởng hoặc có thể tác động đến dự án và xếp họ theo quyền lực và mức quan tâm, để lên kế hoạch làm việc với từng người.',
  'Stakeholder mapping showed that the finance director had high power and we had not spoken to her.':
    'Stakeholder mapping cho thấy giám đốc tài chính có quyền lực cao mà chúng tôi chưa hề nói chuyện với bà.',
  'Objectives and Key Results: a goal-setting method with an inspiring objective and a few measurable results that show progress.':
    'Objectives and Key Results: phương pháp đặt mục tiêu với một mục tiêu truyền cảm hứng và vài kết quả đo được cho thấy tiến độ.',
  'Our OKR for this quarter is a faster checkout, measured by conversion and page speed.':
    'OKR quý này của chúng tôi là thanh toán nhanh hơn, đo bằng tỷ lệ chuyển đổi và tốc độ trang.',
  'Key Performance Indicator: a number a team tracks regularly to see whether it is doing well on something important.':
    'Key Performance Indicator: con số mà nhóm theo dõi đều đặn để biết mình có làm tốt điều quan trọng hay không.',
  'Customer response time is our main KPI, and it is shown on the wall dashboard.':
    'Thời gian phản hồi khách hàng là KPI chính của chúng tôi, và nó được hiển thị trên dashboard ở tường.',
  'A high-level plan that shows the direction and the main goals of a product or team over the coming months.':
    'Kế hoạch tổng quan cho thấy hướng đi và các mục tiêu chính của một sản phẩm hoặc nhóm trong những tháng tới.',
  'I presented the platform roadmap to the leadership team and explained why we put security first.':
    'Tôi trình bày roadmap của nền tảng cho ban lãnh đạo và giải thích vì sao chúng tôi đặt bảo mật lên đầu.',
  'Minimum Viable Product: the simplest version of a product that real users can use and that lets the team learn what works.':
    'Minimum Viable Product: phiên bản đơn giản nhất của sản phẩm mà người dùng thật dùng được và giúp nhóm học được điều gì hiệu quả.',
  'The MVP only had sign-up and one report, but it taught us what customers wanted next.':
    'MVP chỉ có đăng ký và một báo cáo, nhưng nó dạy chúng tôi điều khách hàng muốn tiếp theo.',
  'The amount of work, usually in story points, that a team finishes in one sprint, used to forecast future sprints.':
    'Lượng công việc, thường tính bằng story point, mà nhóm hoàn thành trong một sprint, dùng để dự báo các sprint sau.',
  'Our velocity is about thirty points, so we should not commit to fifty.':
    'Velocity của chúng tôi khoảng ba mươi điểm, nên không nên cam kết năm mươi.',
  'A rule that caps the number of tasks allowed in one stage of a board at the same time, to finish work faster.':
    'Quy tắc đặt trần số nhiệm vụ được phép ở một cột của bảng cùng lúc, để hoàn thành công việc nhanh hơn.',
  'After we set a WIP limit of three, cards stopped sitting in review for days.':
    'Sau khi đặt WIP limit là ba, các thẻ không còn nằm chờ review nhiều ngày.',
  'A model saying that teams go through forming, storming, norming and performing as they grow.':
    'Mô hình cho rằng các nhóm trải qua hình thành, xung đột, chuẩn hoá và hiệu quả khi lớn lên.',
  "Tuckman's stages reminded me that the arguments in week three meant the team was normal, not broken.":
    "Tuckman's stages nhắc tôi rằng những cuộc tranh cãi ở tuần thứ ba cho thấy nhóm bình thường, không hỏng.",
  'A way of organising engineering teams into four types, stream-aligned, platform, enabling and complicated-subsystem, with clear ways of working together.':
    'Cách tổ chức các nhóm kỹ thuật thành bốn loại, theo dòng giá trị, nền tảng, hỗ trợ và hệ thống con phức tạp, với cách phối hợp rõ ràng.',
  'We used Team Topologies to redraw the org chart around the flow of work.':
    'Chúng tôi dùng Team Topologies để vẽ lại sơ đồ tổ chức xoay quanh dòng chảy công việc.',
  'A team that owns a whole flow of customer value from idea to production, such as the checkout experience.':
    'Nhóm sở hữu trọn một dòng giá trị cho khách hàng từ ý tưởng đến production, như trải nghiệm thanh toán.',
  'Each stream-aligned team can release without waiting for a separate operations group.':
    'Mỗi stream-aligned team có thể phát hành mà không phải chờ một nhóm vận hành riêng.',
  'A team that builds internal tools and services as a product, so other engineering teams can deliver faster.':
    'Nhóm xây dựng công cụ và dịch vụ nội bộ như một sản phẩm, để các nhóm kỹ thuật khác giao hàng nhanh hơn.',
  'The platform team gave us a template, so a new service now reaches production in a day.':
    'Platform team cho chúng tôi một mẫu, nên một dịch vụ mới nay lên production chỉ trong một ngày.',
  'The amount of information and complexity a person or team must keep in mind to do their work.':
    'Lượng thông tin và độ phức tạp mà một người hoặc nhóm phải ghi nhớ để làm việc.',
  'Owning eleven services gave the team too much cognitive load, so quality dropped.':
    'Sở hữu mười một dịch vụ khiến nhóm có quá nhiều cognitive load, nên chất lượng giảm.',
  'A team small enough to be fed with two pizzas, usually fewer than ten people, so communication stays simple.':
    'Nhóm đủ nhỏ để hai chiếc pizza đủ ăn, thường dưới mười người, để giao tiếp luôn đơn giản.',
  'We split the group into two two-pizza teams once meetings became too long.':
    'Chúng tôi chia nhóm thành hai two-pizza team khi các cuộc họp trở nên quá dài.',
  'A structure in which people report to a functional manager and also work for a project or product leader.':
    'Cấu trúc trong đó mọi người báo cáo cho một quản lý chức năng và đồng thời làm việc cho người lãnh đạo dự án hoặc sản phẩm.',
  'In a matrix organisation you must agree priorities with two bosses, which takes careful communication.':
    'Trong matrix organisation bạn phải thống nhất ưu tiên với hai sếp, điều này cần giao tiếp cẩn thận.',
  'A tool that places employees on a grid of performance and potential, to support talent and succession discussions.':
    'Công cụ xếp nhân viên lên lưới hiệu suất và tiềm năng, để hỗ trợ thảo luận về nhân tài và kế nhiệm.',
  'The 9-box grid helped us see who was ready for a bigger role next year.':
    '9-box grid giúp chúng tôi thấy ai sẵn sàng cho vai trò lớn hơn vào năm sau.',
  'A written list of levels in a profession, such as junior, senior and staff, that describes what is expected at each one.':
    'Danh sách bằng văn bản các cấp bậc trong một nghề, như junior, senior và staff, mô tả điều được kỳ vọng ở mỗi cấp.',
  'The career ladder made it easier to explain why she was not yet ready for promotion.':
    'Career ladder giúp dễ giải thích vì sao cô ấy chưa sẵn sàng để thăng cấp.',
  'A table that lists skills and shows the level expected at each role, used to find gaps and plan learning.':
    'Bảng liệt kê các kỹ năng và cho thấy mức kỳ vọng ở từng vai trò, dùng để tìm khoảng trống và lên kế hoạch học.',
  'We used the competency matrix to choose which skill each person should grow this half-year.':
    'Chúng tôi dùng competency matrix để chọn kỹ năng mỗi người nên phát triển trong nửa năm này.',
  'A plan for a new role that sets goals for the first thirty, sixty and ninety days: learn, contribute, then lead.':
    'Kế hoạch cho một vai trò mới đặt mục tiêu cho ba mươi, sáu mươi và chín mươi ngày đầu: học, đóng góp, rồi dẫn dắt.',
  'In the interview I shared a 30-60-90 day plan that started with listening to every team.':
    'Trong buổi phỏng vấn tôi chia sẻ một 30-60-90 day plan bắt đầu bằng việc lắng nghe từng nhóm.',
  'A meeting in which managers compare their performance ratings to make sure they are fair and consistent across teams.':
    'Cuộc họp trong đó các quản lý so sánh điểm đánh giá hiệu suất để đảm bảo công bằng và nhất quán giữa các nhóm.',
  'In calibration, we found that one team rated everyone as outstanding, so we reviewed the evidence.':
    'Trong calibration, chúng tôi thấy một nhóm đánh giá mọi người xuất sắc, nên chúng tôi xem lại bằng chứng.',
  'A hiring interview in which every candidate gets the same questions and is scored on the same criteria, to reduce bias.':
    'Buổi phỏng vấn tuyển dụng trong đó mọi ứng viên nhận cùng câu hỏi và được chấm theo cùng tiêu chí, để giảm thiên kiến.',
  'Switching to a structured interview made our hiring decisions easier to defend.':
    'Chuyển sang structured interview giúp các quyết định tuyển dụng của chúng tôi dễ bảo vệ hơn.',
  'The minimum standard a candidate must reach to be hired, which a team should keep high and consistent.':
    'Tiêu chuẩn tối thiểu một ứng viên phải đạt để được tuyển, mà một nhóm nên giữ cao và nhất quán.',
  'We lowered the hiring bar under time pressure and paid for it with six months of slow delivery.':
    'Chúng tôi hạ hiring bar vì áp lực thời gian và phải trả giá bằng sáu tháng giao hàng chậm.',
  "Controlling the small details of other people's work instead of trusting them with the result.":
    'Kiểm soát các chi tiết nhỏ trong công việc của người khác thay vì tin tưởng giao kết quả cho họ.',
  'Asking for hourly updates is micromanagement, and good engineers leave because of it.':
    'Đòi báo cáo mỗi giờ là micromanagement, và các kỹ sư giỏi rời đi vì điều đó.',
  'Helping a person find their own answers by asking good questions, rather than giving them the solution.':
    'Giúp một người tự tìm ra câu trả lời bằng cách đặt câu hỏi hay, thay vì đưa cho họ lời giải.',
  'In coaching, I ask what she has already tried before I offer any advice.':
    'Khi coaching, tôi hỏi cô ấy đã thử những gì trước khi đưa ra lời khuyên.',
  'An engineer who guides the technical direction of a team and still writes code, but is not the people manager.':
    'Kỹ sư dẫn dắt hướng kỹ thuật của một nhóm và vẫn viết mã, nhưng không phải người quản lý nhân sự.',
  'As tech lead, she reviews every design, but her manager handles pay and promotion.':
    'Là tech lead, cô ấy xem xét mọi thiết kế, nhưng quản lý của cô lo lương và thăng chức.',
  'A decision that is hard or impossible to reverse, so it deserves careful thought, unlike a two-way door decision that can be undone easily.':
    'Quyết định khó hoặc không thể đảo ngược, nên đáng được cân nhắc kỹ, khác với quyết định cánh cửa hai chiều có thể hoàn tác dễ dàng.',
  'Choosing our main database is a one-way door decision, but picking a logging library is not.':
    'Chọn cơ sở dữ liệu chính là one-way door decision, còn chọn thư viện ghi nhật ký thì không.',
  'A decision framework that names a Driver, an Approver, the Contributors and the people Informed, so everyone knows who decides.':
    'Khung ra quyết định chỉ rõ Người điều phối, Người phê duyệt, những Người đóng góp và những người Được thông báo, để ai cũng biết ai quyết định.',
  'We used DACI for the vendor choice, and the approver was named on day one.':
    'Chúng tôi dùng DACI cho việc chọn nhà cung cấp, và người phê duyệt được nêu tên ngay từ ngày đầu.',
  'A principle that lets people argue openly before a decision and then fully support it once it is made, even if they disagreed.':
    'Nguyên tắc cho phép mọi người tranh luận công khai trước khi quyết định rồi ủng hộ hết mình khi đã quyết, dù họ từng bất đồng.',
  'I still think option B was better, but I will disagree and commit and help it succeed.':
    'Tôi vẫn nghĩ phương án B tốt hơn, nhưng tôi sẽ disagree and commit và giúp phương án đã chọn thành công.',
  'A short list of rules a team writes together about how it works, such as meeting times, code review speed and communication channels.':
    'Danh sách ngắn các quy tắc mà nhóm cùng viết ra về cách làm việc, như giờ họp, tốc độ review mã và kênh giao tiếp.',
  'Our working agreement says every pull request gets a first review within four hours.':
    'Working agreement của chúng tôi quy định mọi pull request được review lần đầu trong bốn giờ.',
  "Paul Graham's idea that managers work in hourly slots, while makers such as programmers need long, uninterrupted blocks of time.":
    'Ý tưởng của Paul Graham rằng người quản lý làm việc theo từng khung một giờ, còn người làm ra sản phẩm như lập trình viên cần những khoảng thời gian dài không bị ngắt quãng.',
  "I moved all meetings to the afternoon, because of the manager's schedule versus maker's schedule problem.":
    "Tôi dồn mọi cuộc họp vào buổi chiều, vì vấn đề manager's schedule versus maker's schedule.",
  'The observation that adding people to a late software project usually makes it later, because of training and communication costs.':
    'Nhận xét rằng thêm người vào một dự án phần mềm đang trễ thường làm nó trễ hơn, vì chi phí đào tạo và giao tiếp.',
  "Brooks's law warned us that hiring five more developers would not rescue the deadline.":
    "Brooks's law cảnh báo chúng tôi rằng tuyển thêm năm lập trình viên sẽ không cứu được hạn chót.",
  'The idea that people are promoted for doing well until they reach a role they cannot do well, and then they stay there.':
    'Ý tưởng rằng người ta được thăng chức vì làm tốt cho đến khi đến một vị trí họ làm không tốt, rồi ở lại đó.',
  'The Peter principle is a reason to test whether a great engineer really wants to manage people.':
    'Peter principle là lý do để kiểm tra xem một kỹ sư giỏi có thật sự muốn quản lý con người hay không.',
  'The saying that work expands to fill the time available for its completion.':
    'Câu nói rằng công việc giãn ra để lấp đầy thời gian có sẵn để hoàn thành nó.',
  "Parkinson's law is why a two-day task given two weeks took the full two weeks.":
    "Parkinson's law là lý do một việc hai ngày được cho hai tuần lại tốn đủ hai tuần.",
  'A manager who is responsible for the people, delivery and health of an engineering team, rather than for writing most of the code.':
    'Người quản lý chịu trách nhiệm về con người, việc giao hàng và sức khoẻ của một nhóm kỹ thuật, thay vì viết phần lớn mã.',
  "As an engineering manager, my output is the team's results, not my own commits.":
    'Là engineering manager, thành quả của tôi là kết quả của nhóm, không phải các commit của riêng tôi.',
  'A leader whose direct reports are themselves managers, so they lead through other leaders instead of leading individuals directly.':
    'Người lãnh đạo có cấp dưới trực tiếp cũng là quản lý, nên họ dẫn dắt qua các lãnh đạo khác thay vì dẫn dắt từng cá nhân.',
  'Becoming a manager of managers meant I had to let go of the daily technical details.':
    'Trở thành manager of managers nghĩa là tôi phải buông các chi tiết kỹ thuật hằng ngày.',
  'Delivery & engineering practice': 'Triển khai & thực hành kỹ thuật',
  'Four measures of software delivery performance: deployment frequency, lead time for changes, change failure rate and time to restore service.':
    'Bốn thước đo hiệu quả giao phần mềm: tần suất triển khai, thời gian dẫn cho thay đổi, tỷ lệ thay đổi thất bại và thời gian khôi phục dịch vụ.',
  'We review the DORA metrics every month to see whether our delivery is getting faster and safer.':
    'Chúng tôi xem lại các DORA metrics mỗi tháng để biết việc giao hàng có nhanh và an toàn hơn không.',
  'How often a team successfully releases changes to production, one of the four DORA metrics.':
    'Mức độ thường xuyên một nhóm phát hành thành công thay đổi lên production, một trong bốn chỉ số DORA.',
  'Our deployment frequency rose from once a month to several times a day after we automated the pipeline.':
    'Deployment frequency của chúng tôi tăng từ mỗi tháng một lần lên nhiều lần mỗi ngày sau khi tự động hoá pipeline.',
  'The percentage of releases that cause a problem in production and need a fix, a rollback or a hotfix.':
    'Phần trăm các bản phát hành gây sự cố trên production và cần sửa, quay lui hoặc vá nóng.',
  'A change failure rate of fifteen percent told us our testing before release was too weak.':
    'Change failure rate mười lăm phần trăm cho thấy việc kiểm thử trước khi phát hành của chúng tôi còn yếu.',
  'The time from a developer committing code until that code is running in production.':
    'Thời gian từ lúc lập trình viên commit mã đến khi mã đó chạy trên production.',
  'Our lead time for changes is two days, mostly spent waiting for a manual approval.':
    'Lead time for changes của chúng tôi là hai ngày, phần lớn dành cho việc chờ phê duyệt thủ công.',
  'Mean Time To Restore (or Recover): the average time it takes to get a service working again after a failure.':
    'Mean Time To Restore (hoặc Recover): thời gian trung bình để dịch vụ hoạt động trở lại sau một sự cố.',
  'Better alerts and a clear runbook brought our MTTR down from three hours to forty minutes.':
    'Cảnh báo tốt hơn và runbook rõ ràng đã đưa MTTR của chúng tôi từ ba giờ xuống bốn mươi phút.',
  'Mean Time Between Failures: the average time a system runs before it fails again, a measure of reliability.':
    'Mean Time Between Failures: thời gian trung bình hệ thống chạy trước khi hỏng lần nữa, một thước đo độ tin cậy.',
  'The new storage hardware has a much longer MTBF, so we replace fewer disks.':
    'Phần cứng lưu trữ mới có MTBF dài hơn nhiều, nên chúng tôi thay ít ổ đĩa hơn.',
  'A way of working in which everyone merges small changes into one main branch at least daily, instead of keeping long-lived branches.':
    'Cách làm việc trong đó mọi người gộp các thay đổi nhỏ vào một nhánh chính ít nhất mỗi ngày, thay vì giữ các nhánh sống lâu.',
  'Trunk-based development ended our painful merge weeks before each release.':
    'Trunk-based development chấm dứt những tuần gộp nhánh đau đầu trước mỗi lần phát hành.',
  'A switch in the code or configuration that turns a feature on or off without a new deployment.':
    'Công tắc trong mã hoặc cấu hình bật tắt một tính năng mà không cần triển khai lại.',
  'Behind a feature toggle, the new checkout was live in production but visible only to staff.':
    'Sau một feature toggle, trang thanh toán mới đã chạy trên production nhưng chỉ nhân viên nhìn thấy.',
  'A control that lets you switch a risky feature or integration off immediately in an emergency.':
    'Cơ chế cho phép tắt ngay một tính năng hoặc tích hợp rủi ro trong tình huống khẩn cấp.',
  'When the recommendation engine slowed the site, we flipped the kill switch and the pages recovered.':
    'Khi công cụ gợi ý làm trang chậm, chúng tôi bật kill switch và các trang phục hồi.',
  'Releasing a feature to production without showing it to users, to test it with real traffic and data first.':
    'Phát hành một tính năng lên production mà không cho người dùng thấy, để thử nó với lưu lượng và dữ liệu thật trước.',
  'A dark launch of the new search let us compare its answers with the old ones for a week.':
    'Một dark launch của công cụ tìm kiếm mới cho phép chúng tôi so sánh kết quả với bản cũ trong một tuần.',
  'Releasing changes to growing groups of users step by step, using feature flags and metrics to decide whether to continue.':
    'Phát hành thay đổi cho các nhóm người dùng tăng dần từng bước, dùng feature flag và số liệu để quyết định có tiếp tục không.',
  'Progressive delivery means staff see the change first, then one percent of customers, then everyone.':
    'Progressive delivery nghĩa là nhân viên thấy thay đổi trước, rồi một phần trăm khách hàng, rồi tất cả.',
  'A practice where every change is automatically built and tested so it is always ready to be released, with the release itself being a business decision.':
    'Thực hành trong đó mọi thay đổi được tự động build và kiểm thử để luôn sẵn sàng phát hành, còn việc phát hành là quyết định kinh doanh.',
  'With continuous delivery, the product owner chooses the release date, not the pipeline.':
    'Với continuous delivery, product owner chọn ngày phát hành, không phải pipeline.',
  'A practice where every change that passes the automated checks goes to production automatically, with no manual step.':
    'Thực hành trong đó mọi thay đổi vượt qua kiểm tra tự động đều được đưa lên production tự động, không có bước thủ công.',
  'Continuous deployment only works for us because our test suite and monitoring are strong.':
    'Continuous deployment chỉ hiệu quả với chúng tôi vì bộ kiểm thử và hệ thống giám sát mạnh.',
  'A thin, working slice of the real system that goes through all layers, built early to prove the approach before filling in details.':
    'Một lát mỏng nhưng chạy được của hệ thống thật đi qua mọi tầng, xây sớm để chứng minh hướng đi trước khi bổ sung chi tiết.',
  'We built a tracer bullet from the button to the database in two days to test the architecture.':
    'Chúng tôi xây một tracer bullet từ nút bấm đến cơ sở dữ liệu trong hai ngày để thử kiến trúc.',
  'Site Reliability Engineering: an approach, started at Google, that uses software engineering to run reliable systems, based on targets and error budgets.':
    'Site Reliability Engineering: cách tiếp cận, khởi đầu ở Google, dùng kỹ thuật phần mềm để vận hành hệ thống đáng tin cậy, dựa trên mục tiêu và ngân sách lỗi.',
  'The SRE team wrote tools that automate recovery, instead of fixing each outage by hand.':
    'Nhóm SRE viết công cụ tự động khôi phục, thay vì sửa từng sự cố bằng tay.',
  'Manual, repetitive operational work that grows with the size of the service and brings no lasting value.':
    'Công việc vận hành thủ công, lặp đi lặp lại, tăng theo quy mô dịch vụ và không mang lại giá trị lâu dài.',
  'Resetting passwords by hand was pure toil, so we built a self-service page.':
    'Đặt lại mật khẩu bằng tay là toil thuần tuý, nên chúng tôi làm một trang tự phục vụ.',
  'An agreed rule that says what the team does, such as pausing new features, when a service has used up its allowed amount of failure.':
    'Quy tắc đã thống nhất nêu nhóm làm gì, như tạm dừng tính năng mới, khi dịch vụ đã dùng hết mức lỗi cho phép.',
  'Our error budget policy froze releases for a week after the long outage in March.':
    'Error budget policy của chúng tôi đã đóng băng việc phát hành một tuần sau sự cố dài hồi tháng Ba.',
  'The person who leads the response during a major incident, coordinates the others and makes the decisions, but does not fix the problem personally.':
    'Người dẫn dắt việc ứng phó khi có sự cố lớn, điều phối những người khác và ra quyết định, nhưng không trực tiếp sửa lỗi.',
  'The incident commander asked for updates every fifteen minutes and kept the chat calm.':
    'Incident commander yêu cầu cập nhật mỗi mười lăm phút và giữ cho kênh chat bình tĩnh.',
  'A schedule in which engineers take turns being the person who responds first to alerts outside normal hours.':
    'Lịch trong đó các kỹ sư thay phiên làm người phản ứng đầu tiên với cảnh báo ngoài giờ làm việc thông thường.',
  'A fair on-call rotation gives each of the six engineers one week every six weeks.':
    'Một on-call rotation công bằng cho mỗi trong sáu kỹ sư một tuần trực mỗi sáu tuần.',
  'A planned exercise in which a team deliberately creates failures to practise its response and find weaknesses.':
    'Buổi diễn tập có kế hoạch trong đó nhóm cố ý tạo ra sự cố để luyện cách ứng phó và tìm điểm yếu.',
  'During the game day we shut down one database replica and the alerts did not fire.':
    'Trong game day chúng tôi tắt một bản sao cơ sở dữ liệu và các cảnh báo không kêu.',
  'Running controlled experiments that inject failures into a system to prove it can survive them.':
    'Chạy các thí nghiệm có kiểm soát đưa lỗi vào hệ thống để chứng minh nó chịu đựng được.',
  'Chaos engineering showed that our service did not recover when a single pod was killed.':
    'Chaos engineering cho thấy dịch vụ của chúng tôi không tự hồi phục khi một pod bị kill.',
  'A fixed, regular release schedule, such as every two weeks, that changes either catch or wait for the next one.':
    'Lịch phát hành cố định và đều đặn, như hai tuần một lần, mà các thay đổi hoặc kịp hoặc chờ chuyến sau.',
  'The next release train leaves on Thursday, so merge your pull request before then.':
    'Release train tiếp theo khởi hành vào thứ Năm, nên hãy gộp pull request của bạn trước đó.',
  'Defining the build and deployment pipeline in a file stored with the source code, so it is versioned and reviewed like any other change.':
    'Định nghĩa pipeline build và triển khai trong một tệp lưu cùng mã nguồn, để nó được quản lý phiên bản và review như mọi thay đổi khác.',
  'With pipeline as code, adding a security scan step is a normal pull request.':
    'Với pipeline as code, thêm bước quét bảo mật chỉ là một pull request bình thường.',
  'Moving testing earlier in the process, so that problems are found while the code is being written rather than just before release.':
    'Đưa việc kiểm thử lên sớm hơn trong quy trình, để tìm lỗi khi đang viết mã thay vì ngay trước lúc phát hành.',
  'Shift-left testing meant testers joined the design meetings and wrote test ideas with the story.':
    'Shift-left testing nghĩa là tester tham gia các buổi thiết kế và viết ý tưởng kiểm thử cùng với story.',
  'A file in a repository that names the people or teams who must review changes to certain paths.':
    'Một tệp trong repository nêu tên những người hoặc nhóm phải review các thay đổi ở một số đường dẫn nhất định.',
  'The CODEOWNERS file makes sure the security team sees any change to the login code.':
    'Tệp CODEOWNERS bảo đảm nhóm bảo mật thấy mọi thay đổi trong mã đăng nhập.',
  "Using open-source habits, such as public repositories and pull requests, inside a company so teams can contribute to each other's code.":
    'Áp dụng thói quen nguồn mở, như repository công khai và pull request, trong công ty để các nhóm đóng góp vào mã của nhau.',
  'Inner source let the mobile team fix a bug in the shared library without waiting for the platform team.':
    'Inner source cho phép nhóm di động sửa lỗi trong thư viện dùng chung mà không phải chờ nhóm nền tảng.',
  'A single repository that holds the code of many projects or services, which makes shared changes easy but needs good tooling.':
    'Một repository duy nhất chứa mã của nhiều dự án hoặc dịch vụ, giúp thay đổi dùng chung dễ dàng nhưng cần công cụ tốt.',
  'Moving to a monorepo let one pull request update the API and all its clients together.':
    'Chuyển sang monorepo cho phép một pull request cập nhật cả API và mọi client của nó cùng lúc.',
  'A supported, well-documented way to build and run a typical service, which makes the easy choice also the recommended one.':
    'Cách xây dựng và vận hành một dịch vụ điển hình được hỗ trợ và có tài liệu đầy đủ, khiến lựa chọn dễ nhất cũng là lựa chọn được khuyến nghị.',
  'New services follow the golden path, so they come with logging, alerts and a pipeline from day one.':
    'Các dịch vụ mới đi theo golden path, nên chúng có sẵn nhật ký, cảnh báo và pipeline ngay từ đầu.',
  'Building an internal platform of self-service tools and services that makes other developers more productive.':
    'Xây dựng nền tảng nội bộ gồm các công cụ và dịch vụ tự phục vụ để giúp các lập trình viên khác làm việc hiệu quả hơn.',
  'Platform engineering turned a three-day ticket for a new environment into a ten-minute click.':
    'Platform engineering biến một ticket ba ngày xin môi trường mới thành một cú nhấp mười phút.',
  'How easy, fast and pleasant it is for developers to do their work, including tools, builds, documentation and processes.':
    'Mức độ dễ dàng, nhanh chóng và dễ chịu khi lập trình viên làm việc, gồm công cụ, build, tài liệu và quy trình.',
  'Good developer experience means a new hire can run the whole system on day one.':
    'Developer experience tốt nghĩa là nhân viên mới chạy được cả hệ thống ngay ngày đầu.',
  'A model that measures developer productivity from five sides: Satisfaction, Performance, Activity, Communication and Efficiency.':
    'Mô hình đo năng suất của lập trình viên từ năm phía: Sự hài lòng, Hiệu quả, Hoạt động, Giao tiếp và Hiệu suất.',
  'The SPACE framework reminded us that counting commits alone says little about productivity.':
    'SPACE framework nhắc chúng tôi rằng chỉ đếm số commit nói rất ít về năng suất.',
  'The share of the total time a work item spends being actively worked on, rather than waiting.':
    'Phần trăm tổng thời gian một mục công việc được làm thật sự, thay vì nằm chờ.',
  'Our flow efficiency was only fifteen percent, because tickets waited days for review and testing.':
    'Flow efficiency của chúng tôi chỉ mười lăm phần trăm, vì ticket chờ review và kiểm thử nhiều ngày.',
  'Drawing every step from idea to customer, with the time each takes and the waiting between steps, to find waste.':
    'Vẽ mọi bước từ ý tưởng đến khách hàng, kèm thời gian mỗi bước và thời gian chờ giữa các bước, để tìm lãng phí.',
  'Value stream mapping revealed that approvals, not coding, caused most of the delay.':
    'Value stream mapping cho thấy các khâu phê duyệt, không phải viết mã, gây ra phần lớn sự chậm trễ.',
  'The money or value lost for every week that a feature or project is late, used to decide what to do first.':
    'Số tiền hoặc giá trị mất đi cho mỗi tuần một tính năng hay dự án bị trễ, dùng để quyết định việc nào làm trước.',
  'The cost of delay for the tax feature was huge, so it jumped to the top of the list.':
    'Cost of delay của tính năng thuế rất lớn, nên nó nhảy lên đầu danh sách.',
  'Weighted Shortest Job First: a way to rank work by dividing its cost of delay by its size, so valuable small jobs come first.':
    'Weighted Shortest Job First: cách xếp hạng công việc bằng cách lấy chi phí trì hoãn chia cho kích thước, để việc nhỏ mà giá trị cao đứng đầu.',
  'We scored every epic with WSJF and discovered that a small fix beat the big rewrite.':
    'Chúng tôi chấm mọi epic bằng WSJF và phát hiện một bản sửa nhỏ thắng được đợt viết lại lớn.',
  'A technique for replacing a component gradually behind an interface, while the old and new versions live side by side in the main branch.':
    'Kỹ thuật thay thế một thành phần dần dần phía sau một giao diện, trong khi bản cũ và mới cùng tồn tại trong nhánh chính.',
  'We used branch by abstraction to move from the old payment library to the new one over three sprints.':
    'Chúng tôi dùng branch by abstraction để chuyển từ thư viện thanh toán cũ sang thư viện mới trong ba sprint.',
  'A safe way to change a database or API in steps: add the new structure, move users over, and only then remove the old one.':
    'Cách an toàn để thay đổi cơ sở dữ liệu hoặc API theo từng bước: thêm cấu trúc mới, chuyển người dùng sang, và chỉ sau đó mới bỏ cấu trúc cũ.',
  'We renamed the column with expand and contract, so deployment needed no downtime.':
    'Chúng tôi đổi tên cột bằng expand and contract, nên việc triển khai không cần ngừng hệ thống.',
  'A meeting where one representative from each Scrum team shares progress and sorts out dependencies between the teams.':
    'Cuộc họp trong đó một đại diện từ mỗi nhóm Scrum chia sẻ tiến độ và gỡ các phụ thuộc giữa các nhóm.',
  'The scrum of scrums on Tuesday found that two teams were building the same API.':
    'Buổi scrum of scrums hôm thứ Ba phát hiện hai nhóm đang xây cùng một API.',
  'Career & soft skills': 'Nghề nghiệp & kỹ năng mềm',
  'A senior individual contributor who leads technical work across several teams through influence rather than management authority.':
    'Một cá nhân đóng góp cấp cao dẫn dắt công việc kỹ thuật xuyên nhiều nhóm bằng ảnh hưởng chứ không phải quyền quản lý.',
  'As a staff engineer, she spends more time writing design documents and aligning teams than writing code.':
    'Là staff engineer, cô ấy dành nhiều thời gian viết tài liệu thiết kế và thống nhất các nhóm hơn là viết mã.',
  'A very senior engineer who shapes the technical strategy of a whole organisation and is known as an expert outside the company too.':
    'Kỹ sư rất cấp cao định hình chiến lược kỹ thuật của cả tổ chức và cũng được biết đến như chuyên gia bên ngoài công ty.',
  'The principal engineer reviewed the three-year platform plan with the CTO.':
    'Principal engineer cùng CTO xem xét kế hoạch nền tảng ba năm.',
  'Deep expertise in one area, the vertical bar of the T, combined with a broad knowledge of many others, the horizontal bar.':
    'Chuyên môn sâu ở một lĩnh vực, nét dọc của chữ T, kết hợp với hiểu biết rộng về nhiều lĩnh vực khác, nét ngang.',
  'Architects need T-shaped skills: deep in backend design and wide enough to talk with security and data teams.':
    'Kiến trúc sư cần T-shaped skills: sâu về thiết kế backend và đủ rộng để trao đổi với nhóm bảo mật và dữ liệu.',
  'A feeling of being a fraud and expecting to be found out, even though your success is real and deserved.':
    'Cảm giác mình là kẻ giả mạo và sợ bị lộ, dù thành công của bạn là thật và xứng đáng.',
  'Many new tech leads have impostor syndrome, so I told her that doubting yourself at first is normal.':
    'Nhiều tech lead mới có impostor syndrome, nên tôi nói với cô ấy rằng ban đầu nghi ngờ bản thân là bình thường.',
  'Bottom Line Up Front: a writing style that puts the conclusion or request in the first line, followed by the details.':
    'Bottom Line Up Front: phong cách viết đặt kết luận hoặc yêu cầu ở dòng đầu, rồi mới đến chi tiết.',
  'I rewrote my email with BLUF, so the first sentence says exactly what decision I need.':
    'Tôi viết lại email theo BLUF, nên câu đầu tiên nói rõ tôi cần quyết định gì.',
  'A way of structuring communication that starts with the main answer, then groups the supporting arguments below it.':
    'Cách cấu trúc giao tiếp bắt đầu bằng câu trả lời chính, rồi gom các lập luận hỗ trợ bên dưới.',
  'Using the pyramid principle, I opened the presentation with our recommendation, then gave three reasons.':
    'Dùng pyramid principle, tôi mở bài thuyết trình bằng khuyến nghị của mình, rồi đưa ba lý do.',
  'The tendency of people with little skill in a topic to overestimate their ability, while real experts often underestimate theirs.':
    'Xu hướng người ít kỹ năng về một chủ đề đánh giá quá cao năng lực của mình, trong khi chuyên gia thật thường đánh giá thấp mình.',
  'The Dunning–Kruger effect warns us to be careful of confident opinions from people who have never run the system.':
    'Dunning–Kruger effect cảnh báo chúng ta thận trọng với ý kiến tự tin từ những người chưa từng vận hành hệ thống.',
  'The saying that when a measure becomes a target, it stops being a good measure, because people start to game it.':
    'Câu nói rằng khi một thước đo trở thành mục tiêu thì nó không còn là thước đo tốt, vì người ta bắt đầu lách nó.',
  "Goodhart's law explains why rewarding story points per sprint made estimates grow every month.":
    "Goodhart's law giải thích vì sao thưởng theo story point mỗi sprint khiến các ước lượng tăng mỗi tháng.",
  'The mistake of continuing something only because you have already spent a lot on it, instead of judging what is best from now on.':
    'Sai lầm tiếp tục một việc chỉ vì đã bỏ nhiều công sức vào đó, thay vì đánh giá điều gì tốt nhất từ bây giờ.',
  'Keeping the failing tool because we had paid for three years was the sunk cost fallacy.':
    'Giữ công cụ đang thất bại chỉ vì đã trả tiền ba năm là sunk cost fallacy.',
  'Spending too much time on small, easy topics, such as the colour of a bike shed, because everyone can have an opinion, while important topics get little attention.':
    'Dành quá nhiều thời gian cho các chủ đề nhỏ, dễ, như màu của nhà để xe đạp, vì ai cũng có ý kiến, trong khi chủ đề quan trọng ít được chú ý.',
  'We argued for an hour about variable names, which was classic bikeshedding, and skipped the database design.':
    'Chúng tôi tranh cãi một giờ về tên biến, đúng kiểu bikeshedding, và bỏ qua phần thiết kế cơ sở dữ liệu.',
  'A chain of small, unrelated tasks you must finish before you can do the thing you really wanted to do.':
    'Chuỗi các việc nhỏ không liên quan mà bạn phải hoàn thành trước khi làm được việc thật sự muốn làm.',
  'I wanted to fix one test, but upgrading the compiler turned it into a day of yak shaving.':
    'Tôi chỉ muốn sửa một bài test, nhưng nâng cấp trình biên dịch biến nó thành một ngày yak shaving.',
  'A running personal list of your accomplishments and their impact, kept to support reviews, promotions and job searches.':
    'Danh sách cá nhân được cập nhật liên tục về thành tích và tác động của chúng, giữ để phục vụ đánh giá, thăng chức và tìm việc.',
  'My brag document saved me when review season arrived and I could not remember last spring.':
    'Brag document cứu tôi khi mùa đánh giá đến và tôi không còn nhớ mùa xuân năm ngoái.',
  'A senior person who uses their influence to create opportunities for you and speaks up for you in rooms you are not in, unlike a mentor who mainly advises.':
    'Người cấp cao dùng ảnh hưởng của mình để tạo cơ hội cho bạn và lên tiếng ủng hộ bạn ở những phòng họp bạn không có mặt, khác với mentor chủ yếu đưa lời khuyên.',
  'A mentor gave me advice, but it was my sponsor who proposed me for the architecture lead role.':
    'Mentor cho tôi lời khuyên, nhưng chính sponsor đã đề cử tôi cho vai trò trưởng nhóm kiến trúc.',
  'Necessary work that holds a team together, such as onboarding, documentation and coordination, which is often unnoticed and unrewarded.':
    'Công việc cần thiết giữ nhóm gắn kết, như hướng dẫn người mới, viết tài liệu và điều phối, thường ít được để ý và không được ghi nhận.',
  'Most glue work was done by one person, and her promotion case did not mention it.':
    'Phần lớn glue work do một người làm, và hồ sơ thăng chức của cô không nhắc đến nó.',
  'A person or practice that makes everyone around them more effective, so their impact is larger than their own output.':
    'Người hoặc thực hành giúp mọi người xung quanh làm việc hiệu quả hơn, nên tác động của họ lớn hơn thành quả riêng.',
  'A good architect is a force multiplier: ten engineers move faster because of one clear design.':
    'Một kiến trúc sư giỏi là force multiplier: mười kỹ sư đi nhanh hơn nhờ một thiết kế rõ ràng.',
  'The range of people, teams and decisions you can affect, which is expected to grow as you become more senior.':
    'Phạm vi con người, nhóm và quyết định mà bạn có thể tác động, được kỳ vọng sẽ mở rộng khi bạn thâm niên hơn.',
  'To reach staff level, he had to widen his scope of influence from one team to the whole department.':
    'Để lên cấp staff, anh phải mở rộng scope of influence từ một nhóm ra cả phòng ban.',
  'A system with two equal paths of growth, one for people managers and one for individual experts, so great engineers need not manage to advance.':
    'Hệ thống có hai con đường thăng tiến ngang hàng, một cho quản lý nhân sự và một cho chuyên gia cá nhân, để kỹ sư giỏi không cần làm quản lý mới thăng tiến.',
  'Our dual career ladder lets a principal engineer earn as much as a director.':
    'Dual career ladder của chúng tôi cho phép principal engineer nhận mức lương ngang một giám đốc.',
  "Gregor Hohpe's image of an architect who rides between the boardroom and the engine room, connecting business strategy with technical detail.":
    'Hình ảnh của Gregor Hohpe về kiến trúc sư đi lại giữa phòng họp ban giám đốc và phòng máy, nối chiến lược kinh doanh với chi tiết kỹ thuật.',
  'Riding the architect elevator, I explained cloud costs to the board in the morning and reviewed code in the afternoon.':
    'Đi trong architect elevator, buổi sáng tôi giải thích chi phí đám mây cho ban giám đốc, buổi chiều tôi xem mã.',
  'Presenting the strongest possible version of an opposing argument before you answer it, the opposite of a straw man.':
    'Trình bày phiên bản mạnh nhất có thể của lập luận đối lập trước khi đáp lại, ngược lại với straw man.',
  'Before rejecting microservices, I tried to steel man the case for them in front of the team.':
    'Trước khi bác bỏ microservice, tôi cố steel man lập luận ủng hộ chúng trước cả nhóm.',
  'A habit of forming clear views and stating them boldly, while being ready to change them when better evidence appears.':
    'Thói quen hình thành quan điểm rõ ràng và nêu thẳng thắn, nhưng sẵn sàng đổi khi có bằng chứng tốt hơn.',
  'Her approach was strong opinions, weakly held, so she changed the design the moment the load test disagreed.':
    'Cách của cô là strong opinions, weakly held, nên cô đổi thiết kế ngay khi bài kiểm tra tải không ủng hộ.',
  'The rule that you should not remove a rule or a piece of code until you understand why it was put there.':
    'Quy tắc rằng bạn không nên bỏ một quy định hay đoạn mã cho đến khi hiểu vì sao nó được đặt ở đó.',
  "Chesterton's fence reminded me to read the old commit history before deleting that strange timeout.":
    "Chesterton's fence nhắc tôi đọc lịch sử commit cũ trước khi xoá cái timeout kỳ lạ đó.",
  'The advice not to assume bad intent when stupidity, or simply a mistake or a lack of information, explains the behaviour.':
    'Lời khuyên đừng cho là có ác ý khi sự vô ý, hay đơn giản là một sai sót hoặc thiếu thông tin, đã đủ giải thích hành vi.',
  "Hanlon's razor helped me assume the other team had missed my email, not that they ignored me on purpose.":
    "Hanlon's razor giúp tôi nghĩ rằng nhóm kia bỏ sót email của tôi, chứ không phải cố tình phớt lờ.",
  'Breaking a problem down to its basic facts and building up a solution from there, instead of copying how it has always been done.':
    'Phân rã vấn đề thành các sự thật cơ bản và xây giải pháp từ đó, thay vì bắt chước cách vẫn làm từ trước.',
  'Using first principles thinking, we asked what the customer really needed before choosing a technology.':
    'Dùng first principles thinking, chúng tôi hỏi khách hàng thật sự cần gì trước khi chọn công nghệ.',
  'The indirect, later results of a decision, which follow after the obvious first results.':
    'Những kết quả gián tiếp, đến sau của một quyết định, nối tiếp sau các kết quả hiển nhiên ban đầu.',
  'Faster releases were the goal, but one of the second-order effects was more on-call stress.':
    'Phát hành nhanh hơn là mục tiêu, nhưng một trong các second-order effects là áp lực trực ca tăng.',
  'The value of the best alternative you give up when you choose one option, such as what the team could have built instead.':
    'Giá trị của phương án thay thế tốt nhất mà bạn bỏ qua khi chọn một lựa chọn, như điều nhóm có thể đã xây thay vào đó.',
  'The rewrite looked cheap, but its opportunity cost was a whole quarter of customer features.':
    'Việc viết lại trông có vẻ rẻ, nhưng opportunity cost của nó là cả một quý tính năng cho khách hàng.',
  'The tendency to look for and believe information that supports what you already think, and to ignore the rest.':
    'Xu hướng tìm và tin thông tin ủng hộ điều bạn đã nghĩ, và bỏ qua phần còn lại.',
  'Confirmation bias made us read only the benchmarks that praised our favourite database.':
    'Confirmation bias khiến chúng tôi chỉ đọc các phép đo khen cơ sở dữ liệu mà mình thích.',
  'The mistake of studying only the successes that remain visible and forgetting the many failures that disappeared.':
    'Sai lầm chỉ nghiên cứu những thành công còn hiện hữu và quên đi nhiều thất bại đã biến mất.',
  'Copying a famous startup is survivorship bias, because we never hear about those with the same plan that failed.':
    'Bắt chước một startup nổi tiếng là survivorship bias, vì ta không bao giờ nghe về những nơi có cùng kế hoạch đã thất bại.',
  'The tendency to rely too heavily on the first number or idea you hear when making later judgments.':
    'Xu hướng dựa quá nhiều vào con số hoặc ý tưởng đầu tiên nghe được khi đưa ra các phán đoán sau.',
  'The first estimate of two weeks created an anchoring bias, and nobody wanted to say it needed six.':
    'Ước lượng đầu tiên hai tuần tạo ra anchoring bias, và không ai muốn nói rằng cần sáu tuần.',
  'The belief that abilities can be developed through effort, learning and feedback, so mistakes are chances to improve.':
    'Niềm tin rằng năng lực có thể được phát triển nhờ nỗ lực, học hỏi và phản hồi, nên sai lầm là cơ hội để tiến bộ.',
  'A growth mindset helped her treat the failed interview as practice for the next one.':
    'Growth mindset giúp cô coi buổi phỏng vấn thất bại là buổi luyện tập cho lần sau.',
  'Giving the speaker your full attention and showing you understand, for example by repeating key points and asking follow-up questions.':
    'Dành toàn bộ sự chú ý cho người nói và cho thấy mình hiểu, ví dụ nhắc lại ý chính và đặt câu hỏi tiếp theo.',
  'Active listening in the 1:1 helped me hear that the real problem was unclear priorities.':
    'Active listening trong buổi 1:1 giúp tôi nghe ra rằng vấn đề thật là ưu tiên chưa rõ.',
  'A short, clear summary of an idea or yourself that you could give in the time of an elevator ride, about thirty seconds.':
    'Bản tóm tắt ngắn và rõ ràng về một ý tưởng hoặc về bản thân mà bạn nói được trong một chuyến thang máy, khoảng ba mươi giây.',
  'I practised an elevator pitch for the migration project, in case I met the CFO in the lift.':
    'Tôi luyện một elevator pitch cho dự án di trú, phòng khi gặp giám đốc tài chính trong thang máy.',
  'A short section at the start of a document that gives senior readers the main points, the decision needed and the recommendation.':
    'Phần ngắn ở đầu tài liệu cung cấp cho người đọc cấp cao các ý chính, quyết định cần đưa ra và khuyến nghị.',
  'The executive summary fits on half a page, and the details are in the appendix.':
    'Executive summary vừa nửa trang, còn chi tiết nằm trong phụ lục.',
  'What other people think of when they hear your name, built by your work, writing and behaviour over time.':
    'Điều người khác nghĩ đến khi nghe tên bạn, được xây dựng theo thời gian bằng công việc, bài viết và cách ứng xử.',
  'Writing about migrations on my blog slowly built a personal brand as the person to ask about them.':
    'Viết blog về di trú dần dần xây nên personal brand của tôi như người để hỏi về chủ đề đó.',
  'Goals that are Specific, Measurable, Achievable, Relevant and Time-bound, which makes it clear when they are done.':
    'Các mục tiêu cụ thể, đo được, khả thi, phù hợp và có thời hạn, giúp rõ khi nào chúng hoàn thành.',
  'We turned the vague goal of learning cloud into SMART goals with a certification date.':
    'Chúng tôi biến mục tiêu mơ hồ học đám mây thành SMART goals có ngày thi chứng chỉ.',
  'The observation that roughly eighty percent of the results often come from twenty percent of the causes, also called the 80/20 rule.':
    'Quan sát rằng khoảng tám mươi phần trăm kết quả thường đến từ hai mươi phần trăm nguyên nhân, còn gọi là quy tắc 80/20.',
  'By the Pareto principle, most of our slow pages come from a few heavy queries.':
    'Theo Pareto principle, phần lớn các trang chậm của chúng tôi đến từ vài truy vấn nặng.',
  'A tool that sorts tasks into four boxes by urgency and importance, to decide what to do, plan, delegate or drop.':
    'Công cụ xếp công việc vào bốn ô theo mức khẩn cấp và quan trọng, để quyết định làm ngay, lên lịch, uỷ quyền hay bỏ.',
  'I use the Eisenhower matrix on Monday morning to protect time for the important, not urgent work.':
    'Tôi dùng Eisenhower matrix vào sáng thứ Hai để dành thời gian cho việc quan trọng nhưng không khẩn cấp.',
  "Cal Newport's term for long periods of focused work without distractions, on tasks that need real thinking.":
    'Thuật ngữ của Cal Newport chỉ những khoảng thời gian dài làm việc tập trung không bị xao nhãng, cho các việc cần suy nghĩ thật sự.',
  'I block two hours every morning for deep work, and I keep chat closed during that time.':
    'Mỗi sáng tôi dành hai giờ cho deep work, và tắt chat trong lúc đó.',
  'Sharing what you are learning, such as notes, small projects and questions, so others can help and you build credibility.':
    'Chia sẻ điều bạn đang học, như ghi chú, dự án nhỏ và câu hỏi, để người khác giúp đỡ và bạn xây dựng uy tín.',
  'Learning in public on my blog got me feedback from engineers I had never met.':
    'Learning in public trên blog giúp tôi nhận được phản hồi từ những kỹ sư tôi chưa từng gặp.',
  'Finding a bug by explaining your code, line by line, out loud to a rubber duck or any listener, which makes you notice the mistake yourself.':
    'Tìm ra lỗi bằng cách giải thích mã của bạn, từng dòng, thành tiếng cho một con vịt cao su hoặc bất kỳ người nghe nào, nhờ đó tự nhận ra sai sót.',
  'Rubber duck debugging solved it: halfway through my explanation I saw the wrong variable.':
    'Rubber duck debugging đã giải quyết được nó: giữa chừng lúc giải thích tôi thấy biến sai.',
  'Copying the visible practices of successful teams without understanding why they work, and so not getting the same results.':
    'Sao chép các thực hành bề ngoài của những nhóm thành công mà không hiểu vì sao chúng hiệu quả, nên không đạt kết quả tương tự.',
  'Holding daily stand-ups that nobody listens to is cargo cult agile.':
    'Họp stand-up hằng ngày mà không ai lắng nghe là cargo cult agile.',
  'A bias against using tools or ideas from outside the company, which leads people to rebuild what already exists.':
    'Định kiến chống lại việc dùng công cụ hay ý tưởng từ bên ngoài công ty, khiến người ta xây lại thứ đã có sẵn.',
  'Writing our own message queue was a case of not invented here, and it cost us a year.':
    'Tự viết hàng đợi thông điệp là một ca not invented here, và nó tốn của chúng tôi một năm.',
  'Being unable to decide or act because you keep analysing and comparing options for too long.':
    'Không thể quyết định hay hành động vì cứ phân tích và so sánh các phương án quá lâu.',
  'The team fell into analysis paralysis, so I set a Friday deadline to pick one framework.':
    'Nhóm rơi vào analysis paralysis, nên tôi đặt hạn thứ Sáu để chọn một framework.',
  '{n} terms': '{n} thuật ngữ',
  '{n} term': '{n} thuật ngữ',
  'Glossary groups': 'Nhóm thuật ngữ',
  'Show {n} more terms': 'Xem thêm {n} thuật ngữ',
  'No terms match your search.': 'Không có thuật ngữ nào khớp với tìm kiếm của bạn.',
  'Try a different word, or choose All.': 'Hãy thử từ khác, hoặc chọn Tất cả.',
  Definition: 'Định nghĩa',
  Example: 'Ví dụ',
  Vietnamese: 'Tiếng Việt',
  'In English': 'Bằng tiếng Anh',
};
