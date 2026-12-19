// Ảnh minh hoạ theo bài. type: "shot" = tự chụp màn hình; "ai" = sơ đồ có thể tạo bằng ChatGPT
window.SHOTS = {
"xcode-1":[
 {id:"xcode-target-general",type:"shot",title:"Project navigator + tab General của target",where:"Xcode → bấm tên project ở cột trái → chọn Target → tab General",blur:"Team, Bundle ID (nếu là app của công ty)"},
 {id:"xcode-scheme",type:"shot",title:"Scheme: chọn Debug/Release",where:"Product → Scheme → Edit Scheme… → Run → Build Configuration",blur:"Không có gì nhạy cảm"}],
"xcode-2":[
 {id:"xcode-signing",type:"shot",title:"Tab Signing & Capabilities",where:"Target → Signing & Capabilities",blur:"Team, Provisioning Profile, Signing Certificate (chứa tên + Team ID)"},
 {id:"iphone-developer-mode",type:"shot",title:"Bật Developer Mode trên iPhone",where:"iPhone: Settings → Privacy & Security → Developer Mode (chụp: nút sườn + tăng âm lượng)",blur:"Không"}],
"xcode-3":[
 {id:"xcode-breakpoint-lldb",type:"shot",title:"Dừng ở breakpoint, gõ po trong console",where:"Đặt breakpoint, chạy app, gõ po <biến> ở console phía dưới",blur:"Dữ liệu thật của người dùng, API key nếu hiện trong code"},
 {id:"xcode-exception-breakpoint",type:"shot",title:"Thêm Exception Breakpoint",where:"Breakpoint navigator (⌘8) → nút + góc dưới → Exception Breakpoint",blur:"Không"}],
"sr-1":[
 {id:"ai-struct-vs-class",type:"ai",title:"Sơ đồ struct (copy) và class (tham chiếu)",prompt:"Vẽ sơ đồ minh hoạ đơn giản, nền trắng, phong cách flat: bên trái là 'struct' – hai hộp a và b, mỗi hộp có bản copy riêng của x; bên phải là 'class' – hai biến c và d cùng mũi tên trỏ vào một object duy nhất trong bộ nhớ. Chữ tiếng Anh ngắn gọn, đúng chính tả: struct, class, copy, reference."}],
"ar-2":[
 {id:"ai-mvc-mvp-mvvm",type:"ai",title:"Sơ đồ so sánh MVC – MVP – MVVM",prompt:"Vẽ infographic 3 cột so sánh kiến trúc MVC, MVP, MVVM cho iOS, nền trắng, flat. MVC: View ↔ Controller ↔ Model. MVP: View (passive) → Presenter → Model, Presenter gọi ngược View qua protocol. MVVM: View quan sát (binding) ViewModel, ViewModel → Model, ViewModel không biết View. Dùng mũi tên rõ ràng, chữ tiếng Anh đúng chính tả."}],
"me-1":[
 {id:"ai-retain-cycle",type:"ai",title:"Sơ đồ retain cycle và cách phá bằng weak",prompt:"Vẽ sơ đồ 2 phần: trên là retain cycle – ViewController giữ strong closure, closure giữ strong self (ViewController), mũi tên đỏ tạo vòng tròn; dưới là cách sửa – closure dùng [weak self], mũi tên nét đứt màu xanh. Nền trắng, flat, chữ tiếng Anh: strong, weak, retain cycle."}],
"me-2":[
 {id:"xcode-memory-graph",type:"shot",title:"Debug Memory Graph",where:"Chạy app → nút Debug Memory Graph (biểu tượng 3 vòng tròn) trên thanh debug",blur:"Tên class nội bộ nếu là dự án công ty"},
 {id:"instruments-leaks",type:"shot",title:"Instruments – Leaks / Allocations",where:"Product → Profile (⌘I) → chọn Leaks",blur:"Tên app/dự án công ty nếu cần"}],
"me-3":[
 {id:"instruments-time-profiler",type:"shot",title:"Instruments – Time Profiler",where:"Product → Profile → Time Profiler → Record",blur:"Tên hàm/dự án công ty nếu cần"}],
"as-3":[
 {id:"ai-callback-vs-async",type:"ai",title:"Sơ đồ callback lồng nhau và async/await",prompt:"Vẽ so sánh 2 cột: trái 'Callback (old)' – các khối code lồng nhau hình bậc thang (callback hell) với DispatchQueue.main; phải 'async/await (new)' – các dòng await thẳng hàng từ trên xuống. Nền trắng, flat, chữ tiếng Anh đúng chính tả."}],
"nw-1":[
 {id:"ai-http-request",type:"ai",title:"Sơ đồ request – response",prompt:"Vẽ sơ đồ iPhone app gửi HTTP request (method GET, URL, header Authorization: Bearer token) tới server, server trả response (status 200, JSON body). Ghi chú 2xx success, 4xx client error (401 Unauthorized), 5xx server error. Nền trắng, flat, chữ tiếng Anh đúng chính tả."}],
"da-3":[
 {id:"xcode-infoplist-permissions",type:"shot",title:"Lý do xin quyền trong Info.plist",where:"Target → Info → các dòng Privacy – Camera/Location… Usage Description",blur:"Không (trừ khi có key nội bộ)"}],
"fa-1":[
 {id:"firebase-remote-config",type:"shot",title:"Firebase Console – Remote Config",where:"console.firebase.google.com → dự án → Remote Config",blur:"Project ID, tên dự án công ty, email tài khoản, giá trị cấu hình nhạy cảm"}],
"fa-3":[
 {id:"xcode-storekit-config",type:"shot",title:"File .storekit để test mua hàng",where:"File → New → File → StoreKit Configuration File; Scheme → Options → StoreKit Configuration",blur:"Product ID của app công ty (nếu cần)"}],
"re-1":[
 {id:"ai-release-flow",type:"ai",title:"Sơ đồ quy trình phát hành",prompt:"Vẽ sơ đồ quy trình ngang 7 bước phát hành app iOS: Apple Developer account → Bundle ID & Signing → App Store Connect (New App) → Archive & Upload → TestFlight → Submit for Review → Release. Mỗi bước một icon đơn giản, nền trắng, flat, chữ tiếng Anh đúng chính tả."},
 {id:"developer-membership",type:"shot",title:"Trang Membership của Apple Developer",where:"developer.apple.com/account → Membership details",blur:"Tên, email, Team ID, địa chỉ, số điện thoại"}],
"re-2":[
 {id:"asc-new-app",type:"shot",title:"Hộp thoại New App",where:"App Store Connect → Apps → + → New App",blur:"SKU, Bundle ID của công ty, danh sách app khác"},
 {id:"asc-app-privacy",type:"shot",title:"Mục App Privacy",where:"App Store Connect → app → App Privacy",blur:"Tên app chưa phát hành, URL nội bộ"}],
"re-3":[
 {id:"xcode-archive-organizer",type:"shot",title:"Organizer sau khi Archive",where:"Product → Archive → cửa sổ Organizer → Distribute App",blur:"Team, tên app công ty nếu cần"},
 {id:"testflight-testers",type:"shot",title:"TestFlight – nhóm tester",where:"App Store Connect → app → TestFlight",blur:"Email và tên tester"}],
"re-4":[
 {id:"asc-version-submit",type:"shot",title:"Trang phiên bản trước khi gửi duyệt",where:"App Store Connect → app → phiên bản iOS → Add for Review",blur:"Tài khoản demo, ghi chú nội bộ, Apple ID"},
 {id:"asc-resolution",type:"shot",title:"Tin nhắn reject trong App Review",where:"App Store Connect → app → App Review (Resolution Center)",blur:"Tên app, Submission ID, tên người"}],
};
