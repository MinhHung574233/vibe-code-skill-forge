/** Vietnamese strings: englishWordsA (Cloud and Testing words). Key = the exact English source string. */
export const englishWordsA: Record<string, string> = {
  'A small, independent service that does one job and talks to other services over a network.':
    'Một dịch vụ nhỏ, độc lập, làm một việc và giao tiếp với các dịch vụ khác qua mạng.',
  'We split the billing module into its own microservice so it can be deployed on its own.':
    'Chúng tôi tách module thanh toán thành một microservice riêng để có thể triển khai độc lập.',
  'Describes a way of running code where the cloud provider manages the servers and you pay only when the code runs.':
    'Mô tả cách chạy mã mà nhà cung cấp đám mây quản lý máy chủ và bạn chỉ trả tiền khi mã chạy.',
  'The image resizer is serverless, so we pay nothing while nobody uploads photos.':
    'Trình đổi kích thước ảnh chạy theo mô hình serverless, nên chúng tôi không tốn tiền khi không có ai tải ảnh lên.',
  'A software copy of a computer that runs its own operating system on shared hardware.':
    'Một bản sao phần mềm của máy tính, chạy hệ điều hành riêng trên phần cứng dùng chung.',
  'Each build runs inside a fresh virtual machine, so one job cannot affect another.':
    'Mỗi lần build chạy trong một máy ảo (virtual machine) mới, nên công việc này không ảnh hưởng đến công việc khác.',
  'An open-source system that starts, scales and repairs containers across many machines.':
    'Một hệ thống mã nguồn mở có nhiệm vụ khởi chạy, mở rộng và sửa chữa các container trên nhiều máy.',
  'Our team moved the API from a single server to a Kubernetes cluster last quarter.':
    'Quý trước, nhóm chúng tôi đã chuyển API từ một máy chủ đơn lẻ sang một cụm Kubernetes.',
  'A popular tool for packaging an application and its dependencies into a container image.':
    'Một công cụ phổ biến để đóng gói ứng dụng cùng các thư viện phụ thuộc thành một container image.',
  'Install Docker first, then run the compose file to start the database locally.':
    'Hãy cài Docker trước, rồi chạy tệp compose để khởi động cơ sở dữ liệu trên máy.',
  'A geographic area where a cloud provider runs its data centres.':
    'Một khu vực địa lý nơi nhà cung cấp đám mây vận hành các trung tâm dữ liệu của mình.',
  'We host the app in the Singapore region to keep latency low for our users in Asia.':
    'Chúng tôi đặt ứng dụng ở vùng (region) Singapore để độ trễ thấp cho người dùng ở châu Á.',
  'One isolated data centre inside a cloud region, with its own power and network.':
    'Một trung tâm dữ liệu biệt lập trong một vùng đám mây, có nguồn điện và mạng riêng.',
  'Spread the instances across three availability zones so one power cut cannot stop us.':
    'Hãy rải các instance trên ba vùng khả dụng (availability zone) để một lần mất điện không làm chúng ta ngừng hoạt động.',
  'Handling more load by adding more machines instead of making one machine bigger.':
    'Xử lý nhiều tải hơn bằng cách thêm máy thay vì làm một máy mạnh hơn.',
  'Horizontal scaling works well here because each request is independent of the others.':
    'Mở rộng theo chiều ngang (horizontal scaling) phù hợp ở đây vì mỗi yêu cầu độc lập với các yêu cầu khác.',
  'Handling more load by giving one machine more CPU or memory.':
    'Xử lý nhiều tải hơn bằng cách cấp thêm CPU hoặc bộ nhớ cho một máy.',
  'Vertical scaling bought us a week, but the database server has reached its size limit.':
    'Mở rộng theo chiều dọc (vertical scaling) giúp chúng tôi cầm cự một tuần, nhưng máy chủ cơ sở dữ liệu đã chạm giới hạn kích thước.',
  'A service that stores messages in order until another program is ready to process them.':
    'Một dịch vụ lưu các thông điệp theo thứ tự cho đến khi một chương trình khác sẵn sàng xử lý chúng.',
  'The order service puts each purchase on a message queue and the email worker reads it later.':
    'Dịch vụ đơn hàng đưa mỗi giao dịch mua vào một message queue và worker gửi email sẽ đọc nó sau.',
  'A cloud service that stores files as objects with an id and metadata, not in folders on a disk.':
    'Một dịch vụ đám mây lưu tệp dưới dạng các đối tượng có id và siêu dữ liệu, không phải thư mục trên ổ đĩa.',
  'User uploads go to object storage, and the database only keeps the file links.':
    'Các tệp người dùng tải lên được đưa vào object storage, còn cơ sở dữ liệu chỉ giữ liên kết tới tệp.',
  'A single entry point that receives all API calls and routes them to the right service.':
    'Một điểm vào duy nhất nhận mọi lệnh gọi API và định tuyến chúng tới đúng dịch vụ.',
  'The API gateway checks the token before it forwards the request to the backend.':
    'API gateway kiểm tra token trước khi chuyển tiếp yêu cầu tới backend.',
  'A layer of proxies that manages traffic, security and monitoring between services.':
    'Một lớp các proxy quản lý lưu lượng, bảo mật và giám sát giữa các dịch vụ.',
  'With a service mesh we get encrypted traffic between services without changing any code.':
    'Nhờ service mesh, lưu lượng giữa các dịch vụ được mã hoá mà không cần sửa mã nào.',
  'The practice of describing servers and networks in files so they can be created automatically.':
    'Cách làm mô tả máy chủ và mạng trong các tệp để chúng có thể được tạo tự động.',
  'With infrastructure as code, rebuilding the test environment takes ten minutes, not two days.':
    'Với infrastructure as code, dựng lại môi trường kiểm thử chỉ mất mười phút thay vì hai ngày.',
  'A tool that creates and changes cloud resources from configuration files.':
    'Một công cụ tạo và thay đổi các tài nguyên đám mây từ các tệp cấu hình.',
  'Run terraform plan first and read the output before you apply any change.':
    'Hãy chạy terraform plan trước và đọc kết quả trước khi áp dụng bất kỳ thay đổi nào.',
  'How well you can understand what is happening inside a system from its logs, metrics and traces.':
    'Mức độ bạn có thể hiểu điều đang diễn ra bên trong một hệ thống từ nhật ký, số liệu và dấu vết của nó.',
  'Poor observability meant we spent three hours guessing where the errors came from.':
    'Khả năng quan sát (observability) kém khiến chúng tôi mất ba giờ đoán xem lỗi đến từ đâu.',
  'A way to follow one request as it passes through many services and see where time is spent.':
    'Một cách theo dõi một yêu cầu khi nó đi qua nhiều dịch vụ để thấy thời gian bị tốn ở đâu.',
  'Distributed tracing showed that the slow checkout came from the tax service, not the database.':
    'Distributed tracing cho thấy bước thanh toán chậm là do dịch vụ thuế chứ không phải cơ sở dữ liệu.',
  'A design that keeps a system running even when some parts fail.':
    'Một thiết kế giữ cho hệ thống tiếp tục chạy ngay cả khi một số thành phần bị hỏng.',
  'The contract requires high availability, so we run every component in at least two zones.':
    'Hợp đồng yêu cầu tính sẵn sàng cao (high availability), nên chúng tôi chạy mọi thành phần ở ít nhất hai vùng.',
  'The ability of a system to keep working correctly when a part of it breaks.':
    'Khả năng của một hệ thống tiếp tục hoạt động đúng khi một phần của nó bị hỏng.',
  'Fault tolerance means a crashed worker is replaced and the job continues without user impact.':
    'Khả năng chịu lỗi (fault tolerance) nghĩa là một worker bị sập sẽ được thay thế và công việc vẫn tiếp tục mà người dùng không bị ảnh hưởng.',
  'The plan and tools for restoring a system after a major failure, such as losing a whole data centre.':
    'Kế hoạch và công cụ để khôi phục hệ thống sau một sự cố lớn, như mất cả một trung tâm dữ liệu.',
  'Our disaster recovery plan says we can restore service within four hours in another region.':
    'Kế hoạch disaster recovery của chúng tôi nói rằng ta có thể khôi phục dịch vụ trong vòng bốn giờ ở một vùng khác.',
  'Keeping extra copies of a component so the system survives if one copy fails.':
    'Giữ thêm các bản sao của một thành phần để hệ thống vẫn sống sót nếu một bản bị hỏng.',
  'Redundancy in the network layer saved us when one provider lost connection.':
    'Tính dự phòng (redundancy) ở tầng mạng đã cứu chúng tôi khi một nhà cung cấp mất kết nối.',
  'One component that, if it breaks, stops the whole system.':
    'Một thành phần mà nếu hỏng sẽ làm dừng cả hệ thống.',
  'The one shared database is a single point of failure for all five services.':
    'Cơ sở dữ liệu dùng chung duy nhất là một single point of failure của cả năm dịch vụ.',
  'A pattern that stops calls to a failing service for a while so the failure does not spread.':
    'Một mẫu thiết kế tạm ngừng gọi tới một dịch vụ đang lỗi để sự cố không lan rộng.',
  'A circuit breaker opens after five failed calls and gives the payment service time to recover.':
    'Circuit breaker mở ra sau năm lần gọi thất bại và cho dịch vụ thanh toán thời gian để hồi phục.',
  'A design where services react to events that other services publish, instead of calling each other directly.':
    'Một thiết kế trong đó các dịch vụ phản ứng với những sự kiện mà dịch vụ khác phát ra, thay vì gọi trực tiếp nhau.',
  'An event-driven architecture lets the shipping service react to orders without the shop knowing about it.':
    'Một event-driven architecture cho phép dịch vụ vận chuyển phản ứng với các đơn hàng mà cửa hàng không cần biết.',
  'A messaging style where senders publish messages to a topic and every subscriber receives a copy.':
    'Một kiểu nhắn tin trong đó bên gửi đăng thông điệp lên một chủ đề và mọi bên đăng ký đều nhận một bản sao.',
  'We use a publish-subscribe model, so the audit service and the mailer both get each new event.':
    'Chúng tôi dùng mô hình publish-subscribe, nên cả dịch vụ kiểm toán và dịch vụ gửi thư đều nhận mỗi sự kiện mới.',
  'An application built as one large unit that is deployed all at once.':
    'Một ứng dụng được xây dựng như một khối lớn và được triển khai cùng một lúc.',
  'The old monolith takes forty minutes to deploy, and one bug can take down everything.':
    'Ứng dụng monolith cũ mất bốn mươi phút để triển khai, và một lỗi có thể làm sập tất cả.',
  'Describes software where one running copy serves many customers while keeping their data separate.':
    'Mô tả phần mềm mà một bản đang chạy phục vụ nhiều khách hàng nhưng giữ dữ liệu của họ tách biệt.',
  "Our multi-tenant platform keeps each customer's data apart with a tenant id.":
    'Nền tảng multi-tenant của chúng tôi giữ dữ liệu của từng khách hàng riêng biệt bằng một tenant id.',
  'The extra delay when a serverless function or new instance must start up before it can handle a request.':
    'Độ trễ thêm khi một hàm serverless hoặc instance mới phải khởi động trước khi xử lý được yêu cầu.',
  'The first call after a quiet night suffers a cold start of about two seconds.':
    'Lần gọi đầu tiên sau một đêm yên tĩnh bị cold start khoảng hai giây.',
  'The ability of a system to grow and shrink its resources automatically as demand changes.':
    'Khả năng của một hệ thống tự động tăng và giảm tài nguyên khi nhu cầu thay đổi.',
  'Elasticity lets us handle the Friday sale without paying for the same servers all month.':
    'Tính co giãn (elasticity) cho phép chúng tôi xử lý đợt giảm giá thứ Sáu mà không phải trả tiền cho cùng số máy chủ cả tháng.',
  'A company that rents computing, storage and network services over the internet.':
    'Một công ty cho thuê dịch vụ tính toán, lưu trữ và mạng qua internet.',
  'Every cloud provider offers a free tier, but the limits are different.':
    'Mỗi cloud provider đều có gói miễn phí, nhưng giới hạn khác nhau.',
  'A cloud service where the provider handles setup, updates and backups for you.':
    'Một dịch vụ đám mây mà nhà cung cấp lo việc cài đặt, cập nhật và sao lưu cho bạn.',
  'We chose a managed service for the database because nobody on the team wants to patch it.':
    'Chúng tôi chọn một managed service cho cơ sở dữ liệu vì không ai trong nhóm muốn tự vá lỗi cho nó.',
  'A situation where moving away from a provider is so costly or hard that you are stuck with it.':
    'Tình huống chuyển khỏi một nhà cung cấp quá tốn kém hoặc khó khăn đến mức bạn bị kẹt với họ.',
  'Using their special database creates vendor lock-in, so switching later would mean a rewrite.':
    'Dùng cơ sở dữ liệu đặc thù của họ tạo ra vendor lock-in, nên chuyển đi sau này sẽ phải viết lại.',
  "A charge for data that leaves a cloud provider's network.":
    'Khoản phí cho dữ liệu rời khỏi mạng của nhà cung cấp đám mây.',
  'Copying the archive to another provider will cost us a large egress fee.':
    'Sao chép kho lưu trữ sang nhà cung cấp khác sẽ khiến chúng tôi mất một khoản egress fee lớn.',
  'A virtual server you commit to using for one or more years in return for a lower price.':
    'Một máy chủ ảo mà bạn cam kết dùng trong một hoặc nhiều năm để đổi lấy giá thấp hơn.',
  'Buying a reserved instance for the always-on database cut that bill by forty percent.':
    'Mua một reserved instance cho cơ sở dữ liệu luôn bật đã cắt giảm hoá đơn đó bốn mươi phần trăm.',
  'A cheap virtual server that the provider can take back at short notice.':
    'Một máy chủ ảo giá rẻ mà nhà cung cấp có thể thu hồi lại với thông báo ngắn.',
  'We run the nightly batch jobs on a spot instance because they can safely restart.':
    'Chúng tôi chạy các tác vụ hàng loạt ban đêm trên một spot instance vì chúng có thể khởi động lại an toàn.',
  'The work of lowering cloud spending without hurting performance or reliability.':
    'Công việc giảm chi tiêu đám mây mà không làm hại hiệu năng hay độ tin cậy.',
  'Cost optimization this month started with deleting forty unused disks.':
    'Việc tối ưu chi phí (cost optimization) tháng này bắt đầu bằng cách xoá bốn mươi ổ đĩa không dùng.',
  'A setup that combines your own servers with public cloud services.':
    'Một mô hình kết hợp máy chủ của chính bạn với các dịch vụ đám mây công cộng.',
  'A hybrid cloud lets us keep patient data on site and run the website in the cloud.':
    'Một hybrid cloud cho phép chúng tôi giữ dữ liệu bệnh nhân tại chỗ và chạy trang web trên đám mây.',
  'Using services from more than one cloud provider at the same time.':
    'Dùng dịch vụ của nhiều hơn một nhà cung cấp đám mây cùng lúc.',
  'The company wants a multi-cloud strategy so a single provider outage cannot stop sales.':
    'Công ty muốn có chiến lược multi-cloud để một sự cố của một nhà cung cấp không thể làm dừng việc bán hàng.',
  'Describes software or hardware that runs in your own building instead of in the cloud.':
    'Mô tả phần mềm hoặc phần cứng chạy trong toà nhà của chính bạn thay vì trên đám mây.',
  'The legacy ERP is still on-premises, so we reach it through a VPN.':
    'Hệ thống ERP cũ vẫn chạy on-premises, nên chúng tôi truy cập nó qua VPN.',
  'A private, isolated network that you define inside a public cloud.':
    'Một mạng riêng, biệt lập mà bạn định nghĩa bên trong một đám mây công cộng.',
  'Put the database in a virtual private cloud so it has no public address.':
    'Hãy đặt cơ sở dữ liệu trong một virtual private cloud để nó không có địa chỉ công khai.',
  'A smaller section of a network with its own range of addresses.':
    'Một phần nhỏ hơn của mạng với dải địa chỉ riêng.',
  'The web servers sit in a public subnet and the database in a private one.':
    'Các máy chủ web nằm trong một subnet công khai còn cơ sở dữ liệu nằm trong một subnet riêng.',
  'A server that receives requests from clients and passes them on to backend servers.':
    'Một máy chủ nhận yêu cầu từ máy khách và chuyển chúng đến các máy chủ phía sau.',
  'Nginx works as a reverse proxy and also handles our TLS certificates.':
    'Nginx hoạt động như một reverse proxy và cũng xử lý các chứng chỉ TLS của chúng tôi.',
  'A small automatic request that tests whether a service is alive and ready for traffic.':
    'Một yêu cầu nhỏ tự động để kiểm tra một dịch vụ còn sống và sẵn sàng nhận lưu lượng hay không.',
  'The load balancer removes any server that fails its health check twice in a row.':
    'Bộ cân bằng tải loại bỏ mọi máy chủ không qua được health check hai lần liên tiếp.',
  'A way to release a new version by replacing instances a few at a time, so the service stays up.':
    'Một cách phát hành phiên bản mới bằng việc thay từng ít instance một, để dịch vụ vẫn hoạt động.',
  'The rolling update replaced the pods one by one, and users saw no downtime.':
    'Rolling update đã thay các pod từng cái một, và người dùng không thấy gián đoạn nào.',
  'A copy of a database that only answers read queries, to take load off the main one.':
    'Một bản sao của cơ sở dữ liệu chỉ trả lời các truy vấn đọc, để giảm tải cho bản chính.',
  'Reports now run on a read replica, so they no longer slow down checkout.':
    'Các báo cáo giờ chạy trên một read replica, nên chúng không còn làm chậm bước thanh toán.',
  'A queue that keeps messages that could not be processed so you can inspect them later.':
    'Một hàng đợi giữ các thông điệp không xử lý được để bạn có thể kiểm tra sau.',
  'Messages that fail three times are moved to the dead letter queue for review.':
    'Các thông điệp thất bại ba lần sẽ được chuyển sang dead letter queue để xem xét.',
  'A way for a slow consumer to tell a fast producer to slow down so it is not overwhelmed.':
    'Một cách để bên tiêu thụ chậm báo cho bên sản xuất nhanh giảm tốc để không bị quá tải.',
  'Without backpressure, the importer floods the queue faster than the workers can read it.':
    'Nếu không có backpressure, trình nhập dữ liệu sẽ tràn hàng đợi nhanh hơn tốc độ worker đọc.',
  'Describes a service that keeps no data between requests, so any instance can handle any request.':
    'Mô tả một dịch vụ không giữ dữ liệu giữa các yêu cầu, nên instance nào cũng xử lý được mọi yêu cầu.',
  'Keep the API stateless and store sessions in Redis, so we can add instances freely.':
    'Hãy giữ API ở dạng stateless và lưu phiên trong Redis, để chúng ta thêm instance thoải mái.',
  "A way for services to find each other's network addresses automatically.":
    'Một cách để các dịch vụ tự động tìm ra địa chỉ mạng của nhau.',
  'Service discovery updates the address list whenever a new instance starts.':
    'Service discovery cập nhật danh sách địa chỉ mỗi khi một instance mới khởi động.',
  'A helper container that runs next to the main application container and adds a feature such as logging or a proxy.':
    'Một container hỗ trợ chạy cạnh container ứng dụng chính và bổ sung tính năng như ghi nhật ký hay proxy.',
  'A sidecar ships the logs to our central store, so the app needs no logging code.':
    'Một sidecar đẩy nhật ký tới kho trung tâm của chúng tôi, nên ứng dụng không cần mã ghi nhật ký.',
  'A rule or need to keep data stored in a particular country or region.':
    'Một quy định hoặc nhu cầu giữ dữ liệu được lưu ở một quốc gia hoặc khu vực cụ thể.',
  'Data residency laws require us to store customer records in the EU.':
    'Luật về data residency yêu cầu chúng tôi lưu hồ sơ khách hàng ở EU.',
  'Deliberately slowing or limiting requests so a system is not overloaded.':
    'Chủ động làm chậm hoặc giới hạn các yêu cầu để hệ thống không bị quá tải.',
  'Throttling kicks in at one hundred calls a minute and returns a polite error.':
    'Throttling bắt đầu khi đạt một trăm lệnh gọi mỗi phút và trả về một lỗi lịch sự.',
  'Keeping the main features working, in a reduced form, when part of a system fails.':
    'Giữ các tính năng chính hoạt động, ở dạng thu gọn, khi một phần của hệ thống bị lỗi.',
  'Graceful degradation means the shop still sells items when the recommendation service is down.':
    'Graceful degradation nghĩa là cửa hàng vẫn bán được hàng khi dịch vụ gợi ý bị ngừng.',
  'A way of designing software around the real business areas and their language.':
    'Một cách thiết kế phần mềm xoay quanh các mảng nghiệp vụ thực tế và ngôn ngữ của chúng.',
  'Domain-driven design helped us draw the service boundaries around billing and shipping.':
    'Domain-driven design giúp chúng tôi vạch ranh giới dịch vụ quanh thanh toán và vận chuyển.',
  'Storing every change to the state as an event, then rebuilding the current state by replaying them.':
    'Lưu mọi thay đổi trạng thái dưới dạng sự kiện, rồi dựng lại trạng thái hiện tại bằng cách phát lại chúng.',
  "With event sourcing we can replay last month's events to find out how the balance went wrong.":
    'Với event sourcing, chúng ta có thể phát lại các sự kiện tháng trước để tìm ra số dư đã sai ở đâu.',
  'A way to complete a task across several services by a chain of steps, each with an undo action.':
    'Một cách hoàn thành một tác vụ qua nhiều dịch vụ bằng chuỗi các bước, mỗi bước có hành động hoàn tác.',
  'We use the saga pattern to cancel the payment when the stock reservation fails.':
    'Chúng tôi dùng saga pattern để huỷ khoản thanh toán khi việc giữ hàng trong kho thất bại.',
  'A way to replace an old system step by step by building new parts around it until it can be removed.':
    'Một cách thay thế hệ thống cũ từng bước bằng cách xây các phần mới quanh nó cho đến khi gỡ bỏ được nó.',
  'The strangler pattern let us move one route at a time from the old app to the new one.':
    'Strangler pattern cho phép chúng tôi chuyển từng route một từ ứng dụng cũ sang ứng dụng mới.',
  'A system whose parts run on different computers and work together through the network.':
    'Một hệ thống mà các phần của nó chạy trên các máy tính khác nhau và phối hợp với nhau qua mạng.',
  'In a distributed system, a network call can fail at any moment, so design for that.':
    'Trong một hệ thống phân tán (distributed system), lệnh gọi mạng có thể thất bại bất cứ lúc nào, nên hãy thiết kế cho điều đó.',
  'A target for how reliable a service should be, such as 99.9 percent of requests succeeding.':
    'Một mục tiêu cho mức độ tin cậy mà dịch vụ cần đạt, như 99,9 phần trăm yêu cầu thành công.',
  'Our service level objective for the API is that 99.9 percent of requests succeed each month.':
    'Service level objective của chúng tôi cho API là 99,9 phần trăm yêu cầu thành công mỗi tháng.',
  'The amount of failure a service is allowed in a period before reliability work takes priority.':
    'Lượng lỗi mà một dịch vụ được phép có trong một khoảng thời gian trước khi việc cải thiện độ tin cậy phải được ưu tiên.',
  'We have used up our error budget, so new features wait until the service is stable.':
    'Chúng tôi đã dùng hết error budget, nên các tính năng mới phải chờ đến khi dịch vụ ổn định.',
  'Estimating how much computing power you will need so you can add it before demand arrives.':
    'Ước tính bạn sẽ cần bao nhiêu sức mạnh tính toán để thêm nó vào trước khi nhu cầu xuất hiện.',
  'Capacity planning for the product launch showed we need twice as many database nodes.':
    'Việc capacity planning cho đợt ra mắt sản phẩm cho thấy chúng ta cần gấp đôi số node cơ sở dữ liệu.',
  'Describes an application designed from the start to run on cloud platforms using containers and automation.':
    'Mô tả một ứng dụng được thiết kế ngay từ đầu để chạy trên các nền tảng đám mây bằng container và tự động hoá.',
  'A cloud-native app should start fast, stay stateless and tolerate losing any instance.':
    'Một ứng dụng cloud-native nên khởi động nhanh, giữ ở dạng stateless và chịu được việc mất bất kỳ instance nào.',
  'Moving an existing application to the cloud with almost no changes to it.':
    'Chuyển một ứng dụng hiện có lên đám mây với hầu như không thay đổi gì.',
  'The first phase is a lift and shift, and we will redesign the parts later.':
    'Giai đoạn đầu là lift and shift, và chúng ta sẽ thiết kế lại các phần đó sau.',
  'A practice where servers are never changed after they are created, only replaced with new ones.':
    'Một cách làm mà máy chủ không bao giờ bị thay đổi sau khi tạo ra, chỉ được thay bằng máy mới.',
  'Immutable infrastructure means we replace a server with a fresh image instead of patching it.':
    'Immutable infrastructure nghĩa là chúng ta thay một máy chủ bằng một image mới thay vì vá nó.',
  'A single check with defined steps, inputs and the result you expect.':
    'Một lần kiểm tra đơn lẻ với các bước, đầu vào và kết quả mong đợi đã được xác định.',
  'Add a test case for a user who enters an empty password.':
    'Hãy thêm một test case cho người dùng nhập mật khẩu rỗng.',
  'A group of tests that are run together.': 'Một nhóm các bài kiểm thử được chạy cùng nhau.',
  'The whole test suite finishes in under three minutes on the build server.':
    'Toàn bộ test suite chạy xong trong chưa đầy ba phút trên máy chủ build.',
  'A statement in a test that checks a result and fails the test if it is wrong.':
    'Một câu lệnh trong bài kiểm thử kiểm tra một kết quả và làm bài kiểm thử thất bại nếu kết quả sai.',
  'The assertion fails because the function returns null instead of an empty list.':
    'Assertion thất bại vì hàm trả về null thay vì một danh sách rỗng.',
  'Fixed data or setup that a test needs before it runs.':
    'Dữ liệu hoặc phần chuẩn bị cố định mà một bài kiểm thử cần trước khi chạy.',
  'Put the sample orders in a shared fixture so every test starts from the same data.':
    'Hãy đặt các đơn hàng mẫu vào một fixture dùng chung để mọi bài kiểm thử bắt đầu từ cùng dữ liệu.',
  'A simple fake part that returns fixed answers so a test does not need the real thing.':
    'Một thành phần giả đơn giản trả về các câu trả lời cố định để bài kiểm thử không cần đến thứ thật.',
  'We replaced the payment gateway with a stub that always approves the charge.':
    'Chúng tôi thay cổng thanh toán bằng một stub luôn chấp nhận khoản thu.',
  'A test tool that records how a function was called, such as how often and with which arguments.':
    'Một công cụ kiểm thử ghi lại cách một hàm được gọi, như số lần và các đối số đã dùng.',
  'Use a spy to check that the email function was called exactly once.':
    'Hãy dùng một spy để kiểm tra hàm gửi email được gọi đúng một lần.',
  'A way of working where you write a failing test first and then write the code to make it pass.':
    'Một cách làm việc trong đó bạn viết trước một bài kiểm thử thất bại rồi viết mã để làm nó đạt.',
  'Test-driven development felt slow at first, but it caught three design mistakes early.':
    'Test-driven development lúc đầu có vẻ chậm, nhưng nó đã bắt được ba lỗi thiết kế từ sớm.',
  'A way of working where you describe features as examples in plain language that also act as tests.':
    'Một cách làm việc trong đó bạn mô tả tính năng bằng các ví dụ bằng ngôn ngữ thường, đồng thời đóng vai trò bài kiểm thử.',
  'Behaviour-driven development gave the product owner and the testers one shared language.':
    'Behaviour-driven development mang lại cho product owner và các tester một ngôn ngữ chung.',
  'A quick, basic check that the most important functions work after a new build or deployment.':
    'Một lần kiểm tra nhanh, cơ bản xem các chức năng quan trọng nhất còn chạy sau một bản build hoặc lần triển khai mới.',
  'Run the smoke test right after deployment to confirm that login and checkout still work.':
    'Hãy chạy smoke test ngay sau khi triển khai để xác nhận đăng nhập và thanh toán vẫn hoạt động.',
  'A quick look to make sure a result or change is reasonable and not obviously wrong.':
    'Một lần xem nhanh để chắc rằng kết quả hoặc thay đổi là hợp lý và không sai rõ ràng.',
  'Do a quick sanity check on the totals before you send the report.':
    'Hãy làm một sanity check nhanh cho các tổng số trước khi gửi báo cáo.',
  'A test that sends many requests to see how a system behaves under expected heavy use.':
    'Một bài kiểm thử gửi nhiều yêu cầu để xem hệ thống hoạt động ra sao khi dùng nhiều như dự kiến.',
  'The load test showed that the API slows down once it passes two thousand users.':
    'Load test cho thấy API chậm đi khi vượt quá hai nghìn người dùng.',
  'A test that pushes a system beyond its normal limits to see when and how it breaks.':
    'Một bài kiểm thử đẩy hệ thống vượt quá giới hạn bình thường để xem nó hỏng khi nào và như thế nào.',
  'In the stress test the service crashed at ten times normal traffic, but it recovered by itself.':
    'Trong stress test, dịch vụ sập khi lưu lượng gấp mười lần bình thường, nhưng nó tự hồi phục.',
  'A standard test that measures how fast a piece of code or a system runs.':
    'Một bài kiểm thử chuẩn đo mức độ nhanh của một đoạn mã hoặc một hệ thống.',
  'The new parser is twice as fast in our benchmark, so we will keep it.':
    'Bộ phân tích mới nhanh gấp đôi trong benchmark của chúng ta, nên chúng ta sẽ giữ nó.',
  'Measuring where a program spends its time or memory so you can find what to improve.':
    'Đo xem một chương trình tốn thời gian hoặc bộ nhớ ở đâu để tìm ra thứ cần cải thiện.',
  'Profiling showed that most of the time went into one JSON conversion.':
    'Profiling cho thấy phần lớn thời gian nằm ở một lần chuyển đổi JSON.',
  'A tool that scans code and warns about mistakes and style problems.':
    'Một công cụ quét mã và cảnh báo về các lỗi và vấn đề về phong cách.',
  'The linter flagged an unused import and a missing semicolon.':
    'Linter đã đánh dấu một import không dùng và một dấu chấm phẩy bị thiếu.',
  'Checking code for bugs and risks without running it.':
    'Kiểm tra mã để tìm lỗi và rủi ro mà không cần chạy nó.',
  'Static analysis found a possible null reference in the checkout code.':
    'Static analysis tìm thấy một tham chiếu null có thể xảy ra trong mã thanh toán.',
  'A sign in the code that may point to a deeper design problem, even though it still works.':
    'Một dấu hiệu trong mã có thể chỉ ra vấn đề thiết kế sâu hơn, dù mã vẫn chạy.',
  "A function with ten parameters is a code smell, so let's group them into an object.":
    'Một hàm có mười tham số là một code smell, nên hãy gom chúng vào một đối tượng.',
  'Code that is never run or whose result is never used.':
    'Mã không bao giờ được chạy hoặc có kết quả không bao giờ được dùng.',
  'We removed two hundred lines of dead code left from the old checkout.':
    'Chúng tôi đã xoá hai trăm dòng dead code còn sót lại từ luồng thanh toán cũ.',
  'Code with a tangled structure that is very hard to follow or change.':
    'Mã có cấu trúc rối rắm, rất khó theo dõi hoặc thay đổi.',
  'Nobody dares to touch that spaghetti code because every change breaks something else.':
    'Không ai dám đụng vào đống spaghetti code đó vì mỗi thay đổi đều làm hỏng thứ khác.',
  'A number written directly in the code with no name to explain what it means.':
    'Một con số viết thẳng trong mã mà không có tên nào giải thích ý nghĩa của nó.',
  'Replace the magic number 86400 with a constant called SECONDS_PER_DAY.':
    'Hãy thay magic number 86400 bằng một hằng số tên là SECONDS_PER_DAY.',
  'The same or very similar code appearing in several places.':
    'Cùng một đoạn mã hoặc rất giống nhau xuất hiện ở nhiều nơi.',
  'Code duplication in the three report pages made every fix take three times as long.':
    'Code duplication trong ba trang báo cáo khiến mỗi lần sửa mất gấp ba thời gian.',
  'A number that shows how many different paths there are through a piece of code.':
    'Một con số cho biết có bao nhiêu đường đi khác nhau qua một đoạn mã.',
  'The cyclomatic complexity of this function is 25, so we should split it.':
    'Cyclomatic complexity của hàm này là 25, nên chúng ta cần tách nó ra.',
  'How easy it is to understand, fix and extend a piece of software.':
    'Mức độ dễ dàng để hiểu, sửa và mở rộng một phần mềm.',
  'Maintainability matters more than a small speed gain in code that many people will edit.':
    'Khả năng bảo trì (maintainability) quan trọng hơn một chút tăng tốc trong mã mà nhiều người sẽ sửa.',
  'How easy it is for another person to read and understand the code.':
    'Mức độ dễ để người khác đọc và hiểu mã.',
  'I prefer clear names over clever tricks because readability helps the whole team.':
    'Tôi thích tên rõ ràng hơn những mẹo thông minh vì tính dễ đọc (readability) giúp cả nhóm.',
  'How easy it is to check a piece of code with automated tests.':
    'Mức độ dễ dàng để kiểm tra một đoạn mã bằng các bài kiểm thử tự động.',
  'Passing the clock in as a parameter improves the testability of this class.':
    'Truyền đồng hồ vào làm tham số giúp cải thiện tính dễ kiểm thử (testability) của lớp này.',
  'The activities that make sure a product meets the required standard before and during release.':
    'Các hoạt động bảo đảm sản phẩm đạt tiêu chuẩn yêu cầu trước và trong lúc phát hành.',
  'Quality assurance reviews every release before it goes to customers.':
    'Bộ phận quality assurance xem xét mọi bản phát hành trước khi nó đến tay khách hàng.',
  'A set of conditions, such as passing tests and coverage, that code must meet before it can move on.':
    'Một tập các điều kiện, như vượt qua kiểm thử và độ bao phủ, mà mã phải đạt trước khi đi tiếp.',
  'The quality gate blocks the merge if coverage drops below eighty percent.':
    'Quality gate chặn việc merge nếu độ bao phủ giảm xuống dưới tám mươi phần trăm.',
  'Checking software by hand, as a user would, without automated scripts.':
    'Kiểm tra phần mềm bằng tay, như một người dùng, mà không dùng các tập lệnh tự động.',
  'Manual testing found a layout problem that no automated test could notice.':
    'Manual testing đã tìm ra một lỗi bố cục mà không bài kiểm thử tự động nào nhận ra.',
  'Using scripts and tools to run tests without a person doing the steps.':
    'Dùng các tập lệnh và công cụ để chạy kiểm thử mà không cần người làm từng bước.',
  'Automated testing runs on every commit, so mistakes show up within minutes.':
    'Automated testing chạy trên mỗi commit, nên lỗi hiện ra trong vài phút.',
  'Testing where the tester freely explores the software and designs tests as they learn.':
    'Kiểm thử trong đó người kiểm thử tự do khám phá phần mềm và thiết kế bài kiểm tra khi họ học được điều mới.',
  'Exploratory testing on the new editor turned up several strange bugs.':
    'Exploratory testing trên trình soạn thảo mới đã phát hiện ra vài lỗi kỳ lạ.',
  'Final testing by the customer or business users to confirm the software does what they need.':
    'Lần kiểm thử cuối do khách hàng hoặc người dùng nghiệp vụ thực hiện để xác nhận phần mềm đáp ứng nhu cầu của họ.',
  'User acceptance testing starts Monday, and the client will sign off on Friday.':
    'User acceptance testing bắt đầu vào thứ Hai, và khách hàng sẽ ký duyệt vào thứ Sáu.',
  'A guide that says you should have many fast unit tests, fewer integration tests and very few end-to-end tests.':
    'Một nguyên tắc nói rằng bạn nên có nhiều unit test nhanh, ít integration test hơn và rất ít end-to-end test.',
  'Our test pyramid is upside down, with too many slow UI tests and few unit tests.':
    'Test pyramid của chúng ta bị lộn ngược, với quá nhiều bài kiểm thử giao diện chậm và ít unit test.',
  'A test that compares the current output with a saved copy and fails if they differ.':
    'Một bài kiểm thử so sánh kết quả hiện tại với một bản đã lưu và thất bại nếu chúng khác nhau.',
  'The snapshot test fails whenever someone changes the button markup by accident.':
    'Snapshot test thất bại mỗi khi ai đó vô tình thay đổi mã của nút bấm.',
  'A test that checks two services still agree on the format of the messages they exchange.':
    'Một bài kiểm thử xem hai dịch vụ còn thống nhất về định dạng các thông điệp mà chúng trao đổi hay không.',
  'A contract test caught the missing field before the mobile app broke.':
    'Một contract test đã bắt được trường bị thiếu trước khi ứng dụng di động hỏng.',
  'An unwanted change in how a page looks after a code change, found by comparing screenshots.':
    'Một thay đổi không mong muốn về cách một trang trông sau khi sửa mã, được tìm bằng cách so sánh ảnh chụp màn hình.',
  'The visual regression tool highlighted a button that moved ten pixels to the left.':
    'Công cụ visual regression đã tô sáng một nút bị dịch sang trái mười pixel.',
  'A technique that makes small changes to the code to check whether your tests notice them.':
    'Một kỹ thuật thực hiện các thay đổi nhỏ trong mã để xem các bài kiểm thử của bạn có nhận ra chúng không.',
  'Mutation testing showed that half of our tests would still pass with broken code.':
    'Mutation testing cho thấy một nửa số bài kiểm thử vẫn đạt dù mã đã bị hỏng.',
  'A program that finds your tests, runs them and reports the results.':
    'Một chương trình tìm các bài kiểm thử của bạn, chạy chúng và báo cáo kết quả.',
  'Start the test runner in watch mode and it will rerun the tests when you save.':
    'Hãy bật test runner ở chế độ theo dõi và nó sẽ chạy lại các bài kiểm thử khi bạn lưu.',
  'A separate setup, like production but safe to break, where software is tested.':
    'Một hệ thống riêng, giống môi trường thật nhưng có thể làm hỏng an toàn, nơi phần mềm được kiểm thử.',
  'Please do not run the data import in the test environment during the demo.':
    'Xin đừng chạy việc nhập dữ liệu trong test environment trong lúc demo.',
  'Sample information created or chosen to be used when running tests.':
    'Thông tin mẫu được tạo ra hoặc chọn để dùng khi chạy các bài kiểm thử.',
  'Never copy real customer records into the test data.':
    'Đừng bao giờ sao chép hồ sơ khách hàng thật vào test data.',
  'A document that says what will be tested, how, by whom and when.':
    'Một tài liệu nêu những gì sẽ được kiểm thử, bằng cách nào, bởi ai và khi nào.',
  'The test plan lists the features, the devices we support and who runs each check.':
    'Test plan liệt kê các tính năng, các thiết bị chúng ta hỗ trợ và ai chạy từng bước kiểm tra.',
  'The normal route through a feature where the user does everything right and nothing goes wrong.':
    'Đường đi bình thường qua một tính năng khi người dùng làm đúng mọi thứ và không có gì sai.',
  'The happy path works, but the form crashes if the user leaves a field empty.':
    'Happy path chạy tốt, nhưng biểu mẫu bị sập nếu người dùng để trống một trường.',
  'An input at the edge of what is allowed, where bugs often hide.':
    'Một đầu vào nằm ở rìa của những gì được phép, nơi lỗi thường ẩn náu.',
  'Test the boundary values zero, one and the maximum of one hundred.':
    'Hãy kiểm thử các giá trị biên (boundary value) là không, một và mức tối đa một trăm.',
  'A test that checks the software handles wrong or unexpected input correctly.':
    'Một bài kiểm thử xem phần mềm có xử lý đúng đầu vào sai hoặc bất ngờ hay không.',
  'Our negative test sends a negative quantity and expects a clear error message.':
    'Negative test của chúng ta gửi một số lượng âm và mong đợi một thông báo lỗi rõ ràng.',
  'A result that wrongly reports a problem when there is none.':
    'Một kết quả báo sai là có vấn đề trong khi thực tế không có.',
  'The scanner reported a false positive, so we marked the warning as safe to ignore.':
    'Trình quét báo một false positive, nên chúng tôi đánh dấu cảnh báo là có thể bỏ qua.',
  'A result that wrongly reports no problem when there is one.':
    'Một kết quả báo sai là không có vấn đề trong khi thực tế có.',
  'A false negative is dangerous because the test passes while the bug is still there.':
    'False negative nguy hiểm vì bài kiểm thử đạt trong khi lỗi vẫn còn đó.',
  'A written description of a defect, including the steps to reproduce it and what went wrong.':
    'Một mô tả bằng văn bản về một lỗi, gồm các bước tái hiện và điều đã sai.',
  'A good bug report includes the steps, the expected result and a screenshot.':
    'Một bug report tốt gồm các bước, kết quả mong đợi và một ảnh chụp màn hình.',
  'A tool where a team records, assigns and follows the progress of bugs.':
    'Một công cụ nơi nhóm ghi nhận, giao và theo dõi tiến độ xử lý các lỗi.',
  'Please log the crash in the bug tracker and assign it to the mobile team.':
    'Vui lòng ghi sự cố sập này vào bug tracker và giao cho nhóm di động.',
  'A flaw in software that makes it behave differently from what was intended.':
    'Một sai sót trong phần mềm khiến nó hoạt động khác với ý định.',
  'The reviewer found a defect in the discount calculation before release.':
    'Người review đã tìm ra một defect trong phép tính giảm giá trước khi phát hành.',
  'To make a bug happen again by following the same steps.':
    'Làm cho một lỗi xảy ra lại bằng cách làm theo cùng các bước.',
  'I cannot reproduce the crash on my laptop, so can you send the exact steps?':
    'Tôi không thể tái hiện (reproduce) sự cố sập trên laptop của mình, bạn gửi các bước chính xác được không?',
  'How seriously a bug harms the software or its users.':
    'Mức độ một lỗi gây hại nghiêm trọng cho phần mềm hoặc người dùng của nó.',
  'The data loss bug has the highest severity, so the team fixes it first.':
    'Lỗi mất dữ liệu có mức nghiêm trọng (severity) cao nhất, nên nhóm sửa nó đầu tiên.',
  'A bug that the team already knows about and has not yet fixed.':
    'Một lỗi mà nhóm đã biết đến và chưa sửa.',
  'The report-export crash is listed as a known issue in the release notes.':
    'Sự cố sập khi xuất báo cáo được liệt kê là known issue trong ghi chú phát hành.',
  'To test something again, usually to confirm that a bug is really fixed.':
    'Kiểm thử lại một thứ, thường để xác nhận một lỗi đã thực sự được sửa.',
  'Please retest the login page now that the fix is in the staging build.':
    'Vui lòng retest trang đăng nhập bây giờ khi bản sửa đã nằm trong bản build staging.',
  'Checking that the software is built correctly and does what the specification says.':
    'Kiểm tra rằng phần mềm được xây dựng đúng và làm đúng điều đặc tả nêu.',
  'Verification showed that all twelve fields match the specification.':
    'Bước xác minh (verification) cho thấy cả mười hai trường khớp với đặc tả.',
  'A version that could be released if testing finds no serious problems.':
    'Một phiên bản có thể được phát hành nếu kiểm thử không tìm thấy vấn đề nghiêm trọng.',
  'We built a release candidate on Tuesday and QA is now testing it.':
    'Chúng tôi đã dựng một release candidate vào thứ Ba và QA đang kiểm thử nó.',
  'A period before a release when no new changes may be added except urgent fixes.':
    'Một giai đoạn trước khi phát hành khi không được thêm thay đổi mới ngoại trừ các bản sửa khẩn cấp.',
  'The code freeze starts on Thursday, so merge your pull requests today.':
    'Code freeze bắt đầu vào thứ Năm, nên hãy merge các pull request của bạn hôm nay.',
  'A build that is made automatically every night from the latest code.':
    'Một bản build được tạo tự động mỗi đêm từ mã mới nhất.',
  'The nightly build failed at three in the morning because of a missing dependency.':
    'Nightly build thất bại lúc ba giờ sáng vì thiếu một thư viện phụ thuộc.',
  'A part of the code that no test checks.': 'Một phần của mã mà không bài kiểm thử nào kiểm tra.',
  'The report shows a coverage gap in the refund logic, so we will add tests there.':
    'Báo cáo cho thấy một coverage gap trong logic hoàn tiền, nên chúng tôi sẽ thêm kiểm thử ở đó.',
  'A measured starting point that you compare later results against.':
    'Một điểm xuất phát đã được đo mà bạn dùng để so sánh các kết quả sau này.',
  'Record a baseline before the optimization so you can prove it helped.':
    'Hãy ghi lại một baseline trước khi tối ưu để bạn chứng minh được nó có tác dụng.',
  'Written directly into the code instead of being read from settings or data.':
    'Được viết thẳng vào mã thay vì được đọc từ cấu hình hoặc dữ liệu.',
  'The API URL is hard-coded, so the test environment cannot use a different server.':
    'URL của API bị viết cứng (hard-coded), nên môi trường kiểm thử không thể dùng máy chủ khác.',
  'A script that runs automatically before each commit and can stop it if checks fail.':
    'Một tập lệnh tự động chạy trước mỗi commit và có thể chặn nó nếu việc kiểm tra thất bại.',
  'A pre-commit hook runs the linter, so style errors never reach the repository.':
    'Một pre-commit hook chạy linter, nên các lỗi phong cách không bao giờ vào kho mã.',
  'A web browser that runs without a visible window, often used for automated tests.':
    'Một trình duyệt web chạy mà không có cửa sổ hiển thị, thường dùng cho kiểm thử tự động.',
  'The end-to-end tests use a headless browser, so they can run on the build server.':
    'Các bài end-to-end dùng một headless browser, nên chúng chạy được trên máy chủ build.',
  'A class that knows and does too much and has too many responsibilities.':
    'Một lớp biết và làm quá nhiều và có quá nhiều trách nhiệm.',
  'The OrderManager is a god class with four thousand lines, so we should split it.':
    'OrderManager là một god class bốn nghìn dòng, nên chúng ta cần tách nó ra.',
  'A set of agreed rules for how code should be written in a project.':
    'Một tập các quy tắc đã thống nhất về cách viết mã trong một dự án.',
  'Our coding standard says that every public function needs a short comment.':
    'Coding standard của chúng tôi quy định mọi hàm công khai cần một ghi chú ngắn.',
  'The source you use to decide what the correct result of a test should be.':
    'Nguồn bạn dùng để quyết định kết quả đúng của một bài kiểm thử phải là gì.',
  'The old system acts as the test oracle for the migrated reports.':
    'Hệ thống cũ đóng vai trò test oracle cho các báo cáo đã được di chuyển.',
};
