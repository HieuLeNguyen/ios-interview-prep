// Chủ đề → bài học. Mỗi bài: body (HTML), quiz (trắc nghiệm), practice (chỉ số câu hỏi tự giải thích trong QUESTIONS)
window.TOPICS = [
{id:"xcode",icon:"🛠️",color:"#16a34a",level:1,title:"Xcode & ứng dụng đầu tiên",desc:"Làm quen với dự án, chạy app trên Simulator và máy thật, tìm lỗi bằng Xcode.",lessons:[
 {id:"xcode-1",title:"Cấu trúc một dự án Xcode",body:`
<p>Khi tạo dự án mới (File → New → Project → App), Xcode sinh ra:</p>
<ul><li><b>Project</b> (.xcodeproj): chứa cấu hình chung, danh sách file.</li>
<li><b>Target</b>: một sản phẩm build ra (app chính, widget, test). Mỗi target có Bundle ID, Info.plist, tab <i>Signing & Capabilities</i> riêng.</li>
<li><b>Assets.xcassets</b>: icon app, ảnh, màu.</li>
<li><b>Info.plist</b>: cấu hình app, lý do xin quyền.</li>
<li><b>Scheme</b>: quyết định build target nào, cấu hình Debug hay Release khi bấm Run/Archive.</li></ul>
<div class="note">Ghi nhớ: <b>Project</b> chứa nhiều <b>Target</b>; <b>Scheme</b> chọn target + cấu hình để chạy.</div>
<h3>Debug và Release</h3>
<p>Debug: không tối ưu, build nhanh, dễ dò lỗi. Release: tối ưu tốc độ, dùng khi Archive. Dùng <code>#if DEBUG</code> để chỉ chạy code thử nghiệm ở Debug.</p>`,
 quiz:[
  {q:"Trong một Project có app chính và widget, đó là gì?",o:["2 project","2 target","2 scheme","2 bundle"],a:1,e:"Mỗi sản phẩm build ra (app, widget, test) là một target trong cùng project."},
  {q:"Khi Archive để lên App Store, Xcode mặc định dùng cấu hình nào?",o:["Debug","Release","Test","Profile"],a:1,e:"Archive dùng Release để có bản đã tối ưu."}],
 practice:[72]},
 {id:"xcode-2",title:"Chạy app: Simulator và máy thật",body:`
<ol><li>Chọn thiết bị trên thanh công cụ (Simulator hoặc iPhone đã cắm cáp / cùng Wi-Fi).</li>
<li>Bấm Run (⌘R). Lần đầu chạy trên máy thật cần:
<ul><li>Đăng nhập Apple ID trong Xcode → Settings → Accounts.</li>
<li>Chọn Team ở tab Signing & Capabilities, bật <i>Automatically manage signing</i>.</li>
<li>Bật <b>Developer Mode</b> trên iPhone (Settings → Privacy & Security, iOS 16+).</li>
<li>Tin cậy nhà phát triển trên máy nếu được hỏi.</li></ul></li>
<li>Apple ID miễn phí: app cài lên máy chỉ chạy khoảng 7 ngày; tài khoản Developer trả phí thì không bị giới hạn này.</li></ol>
<div class="note">Simulator không có camera thật, Face ID thật, một số cảm biến – tính năng camera/ARKit phải test trên máy thật.</div>`,
 quiz:[
  {q:"Tính năng ARKit / camera nên test ở đâu?",o:["Simulator","Máy thật","Preview SwiftUI","Không cần test"],a:1,e:"Simulator không có camera thật nên camera/AR phải chạy trên thiết bị."},
  {q:"Muốn chạy app lên iPhone iOS 17 lần đầu, cần bật gì trên máy?",o:["Airplane mode","Developer Mode","Low Power Mode","VPN"],a:1,e:"Từ iOS 16, phải bật Developer Mode để chạy app từ Xcode."}],
 practice:[]},
 {id:"xcode-3",title:"Tìm lỗi bằng Xcode",body:`
<ul><li><b>Breakpoint</b>: bấm vào số dòng. Khi dừng, xem biến ở Variables view.</li>
<li>LLDB trong console: <code>po user</code> (in object), <code>p count</code>, <code>expr count = 0</code>.</li>
<li><b>Exception Breakpoint</b> (Breakpoint navigator → +): dừng đúng dòng gây crash thay vì nhảy vào AppDelegate.</li>
<li><b>View Hierarchy Debugger</b>: xem view bị che, lệch, kích thước 0.</li>
<li><b>Memory Graph</b>: xem object nào còn sống và ai giữ nó (bài Bộ nhớ).</li>
<li>Đọc log lỗi: dòng “Thread 1: Fatal error: Unexpectedly found nil…” cho biết force unwrap nil.</li></ul>`,
 quiz:[
  {q:"Lệnh LLDB nào in mô tả của một object?",o:["print obj","po obj","log obj","show obj"],a:1,e:"po = print object."},
  {q:"App crash nhưng Xcode nhảy vào AppDelegate, không thấy dòng gây lỗi. Nên làm gì?",o:["Xoá AppDelegate","Thêm Exception Breakpoint","Chạy bản Release","Clean build folder"],a:1,e:"Exception Breakpoint dừng tại nơi ném lỗi."}],
 practice:[73,43]}
]},

{id:"swift-basic",icon:"🔤",color:"#d97706",level:1,title:"Swift cơ bản",desc:"Đọc và viết biến, Optional, hàm, closure, vòng lặp và collection.",lessons:[
 {id:"sb-1",title:"Swift và SwiftUI; biến và Optional",body:`
<div class="vs"><div><b>Swift</b><br>Ngôn ngữ lập trình. Dùng cho mọi thứ: logic, mạng, UIKit, server.</div><div><b>SwiftUI</b><br>Framework dựng giao diện, viết bằng Swift, kiểu declarative (iOS 13+).</div></div>
<h3>let / var</h3><pre>let name = "Hiếu"   // hằng, không gán lại
var count = 0       // biến</pre>
<h3>Optional</h3><p>Biến có thể không có giá trị (nil). Phải unwrap trước khi dùng:</p>
<pre>var email: String? = nil
if let email { print(email) }          // có thì dùng
guard let email else { return }        // không có thì thoát sớm
let shown = email ?? "Chưa có email"   // giá trị mặc định
user?.profile?.avatar                  // optional chaining</pre>
<div class="note">Tránh <code>email!</code> (force unwrap): nếu nil app sẽ crash.</div>`,
 quiz:[
  {q:"SwiftUI là gì?",o:["Một ngôn ngữ lập trình mới","Framework giao diện viết bằng Swift","Phiên bản mới của Xcode","Thư viện mạng"],a:1,e:"Swift là ngôn ngữ, SwiftUI là framework UI."},
  {q:"let x: Int? = nil; let y = x ?? 5 — y bằng bao nhiêu?",o:["nil","0","5","Crash"],a:2,e:"?? trả giá trị mặc định khi bên trái là nil."},
  {q:"guard let khác if let ở điểm nào?",o:["guard nhanh hơn","Biến unwrap bằng guard dùng được ở phần code phía dưới","guard không cần else","Không khác"],a:1,e:"guard buộc thoát scope khi nil, và biến dùng tiếp sau guard."}],
 practice:[0,3,4,5]},
 {id:"sb-2",title:"Hàm và closure",body:`
<pre>func greet(name: String, times: Int = 1) -> String {
    String(repeating: "Hi \\(name) ", count: times)
}
greet(name: "An")</pre>
<p><b>Closure</b> là hàm không tên, truyền như biến:</p>
<pre>let sorted = numbers.sorted { $0 > $1 }

func load(completion: @escaping (Result&lt;Data, Error&gt;) -> Void) { … }</pre>
<ul><li><b>Non-escaping</b> (mặc định): chạy xong trước khi hàm trả về.</li>
<li><b>@escaping</b>: được giữ lại gọi sau (callback mạng) → cẩn thận retain cycle, dùng <code>[weak self]</code>.</li></ul>`,
 quiz:[
  {q:"Khi nào closure cần @escaping?",o:["Khi có tham số","Khi được lưu lại hoặc gọi sau khi hàm trả về","Khi trả về Bool","Luôn luôn"],a:1,e:"Ví dụ completion handler của request mạng."},
  {q:"Vì sao hay viết [weak self] trong closure escaping?",o:["Cho code ngắn","Tránh retain cycle","Bắt buộc của compiler","Để chạy trên main thread"],a:1,e:"Closure giữ strong self, self giữ closure → vòng giữ nhau."}],
 practice:[8]},
 {id:"sb-3",title:"Điều kiện, vòng lặp, collection",body:`
<pre>for item in items where item.isActive { … }
switch status {
case .loading: showSpinner()
case .loaded(let list): show(list)
case .error(let msg): showError(msg)
}</pre>
<h3>Hàm bậc cao trên collection</h3>
<ul><li><code>map</code>: biến đổi từng phần tử – <code>prices.map { $0 * 2 }</code></li>
<li><code>compactMap</code>: biến đổi và bỏ nil – <code>["1","a"].compactMap { Int($0) }</code> → [1]</li>
<li><code>filter</code>: lọc. <code>reduce</code>: gộp về 1 giá trị – <code>reduce(0, +)</code></li>
<li><code>flatMap</code>: làm phẳng mảng lồng nhau.</li></ul>`,
 quiz:[
  {q:"[\"1\",\"x\",\"3\"].compactMap { Int($0) } trả về gì?",o:["[1, nil, 3]","[1, 3]","[\"1\",\"3\"]","Lỗi"],a:1,e:"compactMap bỏ các kết quả nil."},
  {q:"[1,2,3].reduce(0, +) bằng?",o:["0","3","6","[1,2,3]"],a:2,e:"Cộng dồn từ 0."}],
 practice:[10]}
]},

{id:"swift-real",icon:"🧩",color:"#dc2626",level:1,title:"Swift trong thực tế",desc:"struct/class, enum, protocol, generic, xử lý lỗi và Codable.",lessons:[
 {id:"sr-1",title:"struct, class và enum",body:`
<div class="vs"><div><b>struct</b> – value type<br>Gán/truyền là copy. Không kế thừa. Sửa trong method cần <code>mutating</code>. Mặc định nên dùng.</div><div><b>class</b> – reference type<br>Nhiều biến cùng trỏ 1 object. Có kế thừa, <code>deinit</code>, quản lý bằng ARC.</div></div>
<pre>struct Point { var x = 0 }
var a = Point(); var b = a; b.x = 5   // a.x vẫn 0

class Box { var x = 0 }
let c = Box(); let d = c; d.x = 5     // c.x cũng là 5</pre>
<p><b>enum</b> mô tả các trạng thái cố định, có thể kèm dữ liệu (associated value) – rất hợp làm state màn hình.</p>`,
 quiz:[
  {q:"var a = Point(x:0) (struct); var b = a; b.x = 5. a.x = ?",o:["5","0","nil","Lỗi compile"],a:1,e:"struct được copy, sửa b không ảnh hưởng a."},
  {q:"let c = Box() (class). Có sửa được c.x (var) không?",o:["Không, vì let","Có, vì c là tham chiếu","Chỉ trong init","Chỉ khi mutating"],a:1,e:"let khoá tham chiếu, không khoá nội dung object."}],
 practice:[2,6]},
 {id:"sr-2",title:"Protocol, extension, generic",body:`
<pre>protocol Describable { var title: String { get } }
extension Describable { func printTitle() { print(title) } } // default implementation

struct Product: Describable { let title: String }</pre>
<ul><li>Protocol = “hợp đồng”; một type conform nhiều protocol được.</li>
<li>Extension thêm chức năng cho type có sẵn (cả type của Apple).</li>
<li>Generic: <code>func first&lt;T&gt;(_ a: [T]) -> T?</code> dùng cho mọi kiểu.</li>
<li><code>some View</code> = một kiểu cụ thể (compiler biết). <code>any Shape</code> = hộp chứa kiểu bất kỳ.</li></ul>`,
 quiz:[
  {q:"Protocol extension dùng để làm gì?",o:["Tạo class mới","Viết default implementation cho các type conform","Kế thừa nhiều class","Khai báo biến toàn cục"],a:1,e:"Nhờ đó nhiều type dùng chung logic không cần kế thừa."},
  {q:"some View trong SwiftUI nghĩa là?",o:["Bất kỳ view nào, đổi lúc chạy","Một kiểu View cụ thể mà compiler biết","View optional","View rỗng"],a:1,e:"Opaque type: kiểu cụ thể nhưng được giấu tên."}],
 practice:[7,38,39]},
 {id:"sr-3",title:"Xử lý lỗi và Codable",body:`
<pre>enum APIError: Error { case badStatus, decodeFail }

do {
    let user = try JSONDecoder().decode(User.self, from: data)
} catch {
    print(error)
}

struct User: Codable {
    let id: Int
    let fullName: String
    enum CodingKeys: String, CodingKey { case id; case fullName = "full_name" }
}</pre>
<ul><li><code>try?</code> lỗi thì nil; <code>try!</code> lỗi thì crash.</li>
<li>Field có thể thiếu → khai báo optional.</li></ul>`,
 quiz:[
  {q:"JSON có key full_name, property là fullName. Cách xử lý?",o:["Đổi tên biến thành full_name bắt buộc","CodingKeys hoặc keyDecodingStrategy = .convertFromSnakeCase","Không thể decode","Dùng try!"],a:1,e:"Hai cách đều đúng."},
  {q:"try? trả về gì khi có lỗi?",o:["Crash","nil","Error","false"],a:1,e:"try? biến kết quả thành optional."}],
 practice:[11,12,9]}
]},

{id:"oop",icon:"🧱",color:"#7c3aed",level:2,title:"OOP và lập trình hướng protocol",desc:"4 tính chất OOP, Protocol-Oriented Programming, nguyên tắc SOLID.",lessons:[
 {id:"oop-1",title:"4 tính chất của OOP",body:`
<table><tr><th>Tính chất</th><th>Ý nghĩa</th><th>Trong Swift</th></tr>
<tr><td>Encapsulation (đóng gói)</td><td>Giấu dữ liệu, chỉ mở qua method</td><td><code>private var balance</code> + <code>func deposit()</code></td></tr>
<tr><td>Inheritance (kế thừa)</td><td>Dùng lại code lớp cha</td><td><code>class Dog: Animal</code></td></tr>
<tr><td>Polymorphism (đa hình)</td><td>Cùng lời gọi, hành vi khác</td><td><code>override func sound()</code>, protocol</td></tr>
<tr><td>Abstraction (trừu tượng)</td><td>Lộ “làm gì”, giấu “làm thế nào”</td><td><code>protocol PaymentService</code></td></tr></table>
<div class="note">Cách nhớ: <b>Đ-K-Đ-T</b> – Đóng gói, Kế thừa, Đa hình, Trừu tượng.</div>`,
 quiz:[
  {q:"private var balance + func deposit(_:) là ví dụ của tính chất nào?",o:["Kế thừa","Đóng gói","Đa hình","Trừu tượng"],a:1,e:"Giấu dữ liệu, chỉ thay đổi qua method."},
  {q:"Mảng [Shape] gọi shape.area() mà mỗi hình tính khác nhau là?",o:["Đóng gói","Đa hình","Kế thừa","Generic"],a:1,e:"Polymorphism."}],
 practice:[66]},
 {id:"oop-2",title:"Protocol-Oriented Programming",body:`
<p>Swift khuyến khích dùng <b>protocol + extension + struct</b> thay cho cây kế thừa class:</p>
<pre>protocol Loadable { var isLoading: Bool { get set } }
extension Loadable { mutating func start() { isLoading = true } }

protocol APIServiceProtocol { func fetch() async throws -> [Item] }
struct MockAPI: APIServiceProtocol { … }   // dùng khi test</pre>
<ul><li>Class chỉ kế thừa 1 cha; type conform nhiều protocol được.</li>
<li>Dùng được với struct/enum (value type).</li>
<li>Dễ thay thế bằng mock khi test.</li></ul>`,
 quiz:[
  {q:"Lợi ích chính của POP so với kế thừa class?",o:["Chạy nhanh hơn GPU","Một type conform nhiều protocol, dùng được cho struct, dễ mock","Không cần compiler","Tự quản lý bộ nhớ"],a:1,e:""}],
 practice:[76]},
 {id:"oop-3",title:"SOLID ngắn gọn",body:`
<ul><li><b>S</b> – Single responsibility: mỗi class một nhiệm vụ.</li>
<li><b>O</b> – Open/closed: thêm tính năng bằng cách mở rộng, không sửa code cũ.</li>
<li><b>L</b> – Liskov: lớp con thay được lớp cha mà không sai.</li>
<li><b>I</b> – Interface segregation: protocol nhỏ, đúng nhu cầu.</li>
<li><b>D</b> – Dependency inversion: phụ thuộc protocol, không phụ thuộc class cụ thể.</li></ul>
<div class="note">Phỏng vấn junior thường chỉ cần nói được ý nghĩa và 1 ví dụ: “ViewModel nhận <code>APIServiceProtocol</code> qua init (D), nhờ vậy test bằng mock.”</div>`,
 quiz:[
  {q:"ViewModel nhận APIServiceProtocol qua init thay vì tự tạo APIService() là áp dụng nguyên tắc nào?",o:["S","O","L","D"],a:3,e:"Dependency inversion (và Dependency Injection)."}],
 practice:[78,30]}
]},

{id:"swiftui",icon:"📱",color:"#2563eb",level:1,title:"SwiftUI",desc:"Dựng màn hình, quản lý trạng thái và điều hướng.",lessons:[
 {id:"su-1",title:"View, modifier và layout",body:`
<pre>struct ProfileView: View {
    var body: some View {
        VStack(spacing: 12) {
            Image(systemName: "person.circle").font(.largeTitle)
            Text("Hiếu").font(.headline)
        }
        .padding()
        .background(.blue.opacity(0.1))
    }
}</pre>
<ul><li>View là struct nhẹ; <code>body</code> mô tả giao diện theo dữ liệu hiện tại.</li>
<li>Modifier áp theo thứ tự: <code>.padding().background()</code> khác <code>.background().padding()</code>.</li>
<li>Layout: <code>VStack/HStack/ZStack</code>, <code>LazyVStack</code>, <code>List</code>, <code>LazyVGrid</code>, <code>ScrollView</code>.</li></ul>`,
 quiz:[
  {q:"Text(\"A\").padding().background(.red) – nền đỏ phủ đến đâu?",o:["Chỉ vùng chữ","Cả chữ và phần padding","Toàn màn hình","Không hiện"],a:1,e:"background áp sau padding nên phủ cả padding."}],
 practice:[1,18]},
 {id:"su-2",title:"Quản lý state",body:`
<table><tr><th>Wrapper</th><th>Dùng khi</th></tr>
<tr><td><code>@State</code></td><td>State riêng, đơn giản của view</td></tr>
<tr><td><code>@Binding</code></td><td>View con đọc/sửa state của cha</td></tr>
<tr><td><code>@StateObject</code></td><td>View tạo và sở hữu ObservableObject (iOS 14+)</td></tr>
<tr><td><code>@ObservedObject</code></td><td>Object truyền từ ngoài vào</td></tr>
<tr><td><code>@EnvironmentObject</code></td><td>Object dùng chung cho cả cây view</td></tr>
<tr><td><code>@Observable</code> + <code>@State</code>/<code>@Bindable</code></td><td>Cách mới iOS 17: chỉ view đọc property đổi mới vẽ lại</td></tr></table>
<div class="note">Lỗi hay gặp: tạo ViewModel bằng <code>@ObservedObject var vm = VM()</code> → vm bị tạo lại khi cha vẽ lại, mất dữ liệu. Phải dùng <code>@StateObject</code>.</div>`,
 quiz:[
  {q:"View tự tạo ViewModel (ObservableObject) của nó, nên dùng?",o:["@ObservedObject","@StateObject","@Binding","@State với struct"],a:1,e:"@StateObject giữ object qua các lần vẽ lại."},
  {q:"Toggle trong view con cần sửa biến isOn của view cha. Dùng?",o:["@State ở con","@Binding ở con, truyền $isOn","@EnvironmentObject","let"],a:1,e:""}],
 practice:[17,27]},
 {id:"su-3",title:"SwiftUI vẽ lại thế nào; danh sách và điều hướng",body:`
<ul><li>State mà <code>body</code> đọc thay đổi → body được gọi lại → SwiftUI so sánh và chỉ cập nhật phần khác.</li>
<li><b>Identity</b>: vị trí trong cây hoặc <code>.id()</code>. Đổi id = view mới, mất state.</li>
<li>Không làm việc nặng trong body; tách view nhỏ; dùng <code>Self._printChanges()</code> để biết vì sao vẽ lại.</li>
<li>Danh sách dài: <code>List</code>/<code>LazyVStack</code>, ID ổn định.</li>
<li>Điều hướng: <code>NavigationStack</code> + <code>navigationDestination</code> (iOS 16+), <code>.sheet</code>, <code>.fullScreenCover</code>.</li></ul>`,
 quiz:[
  {q:"Danh sách 5.000 dòng trong ScrollView bị chậm. Đổi gì trước?",o:["VStack → LazyVStack","Thêm .id(UUID()) cho mỗi dòng","Bỏ ScrollView","Dùng ZStack"],a:0,e:"Lazy chỉ tạo view khi sắp hiển thị. .id(UUID()) còn làm tệ hơn."}],
 practice:[28,56,57]}
]},

{id:"uikit",icon:"🖼️",color:"#7c3aed",level:2,title:"UIKit & vòng đời",desc:"Màn hình UIKit, ràng buộc bố cục, vòng đời màn hình và ứng dụng.",lessons:[
 {id:"uk-1",title:"Vòng đời ViewController và ứng dụng",body:`
<p><b>ViewController</b>: <code>viewDidLoad</code> (1 lần) → <code>viewWillAppear</code> → <code>viewDidLayoutSubviews</code> → <code>viewDidAppear</code> → <code>viewWillDisappear</code> → <code>viewDidDisappear</code> → <code>deinit</code>.</p>
<p><b>App</b>: Not running → Inactive → Active → Background → Suspended. UIKit dùng AppDelegate/SceneDelegate; SwiftUI dùng <code>scenePhase</code>.</p>
<div class="note">Bật camera ở <code>viewWillAppear</code>, tắt ở <code>viewWillDisappear</code>. Frame chính xác có từ <code>viewDidLayoutSubviews</code>.</div>`,
 quiz:[
  {q:"Hàm nào chỉ chạy 1 lần khi view được tải?",o:["viewWillAppear","viewDidLoad","viewDidAppear","viewDidLayoutSubviews"],a:1,e:""},
  {q:"Muốn dừng camera khi rời màn hình, đặt code ở đâu?",o:["viewDidLoad","viewWillDisappear","init","deinit của AppDelegate"],a:1,e:""}],
 practice:[13,14]},
 {id:"uk-2",title:"Auto Layout, frame và bounds",body:`
<ul><li><b>frame</b>: vị trí/kích thước theo superview. <b>bounds</b>: theo hệ toạ độ của chính nó.</li>
<li>Auto Layout: đặt constraint (top, leading, width…), tắt <code>translatesAutoresizingMaskIntoConstraints</code> khi tạo bằng code.</li>
<li><b>Hugging</b>: không muốn bị kéo to. <b>Compression resistance</b>: không muốn bị co nhỏ.</li></ul>
<pre>label.translatesAutoresizingMaskIntoConstraints = false
NSLayoutConstraint.activate([
  label.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 16),
  label.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor)
])</pre>`,
 quiz:[
  {q:"Tạo view bằng code mà constraint không có tác dụng. Hay quên gì?",o:["view.layoutIfNeeded()","translatesAutoresizingMaskIntoConstraints = false","view.backgroundColor","addSubview sau constraint"],a:1,e:"Cũng phải addSubview trước khi kích hoạt constraint."}],
 practice:[15,16]},
 {id:"uk-3",title:"TableView/CollectionView và kết hợp SwiftUI",body:`
<ul><li>Cell được <b>reuse</b> khi cuộn → reset ảnh/trạng thái trong <code>prepareForReuse</code>.</li>
<li><b>Diffable Data Source</b>: cập nhật bằng snapshot, tự animate, tránh crash sai index.</li>
<li>SwiftUI trong UIKit: <code>UIHostingController(rootView:)</code>.</li>
<li>UIKit trong SwiftUI: <code>UIViewRepresentable</code> (vd camera preview, MKMapView).</li></ul>`,
 quiz:[
  {q:"Cuộn nhanh thấy ảnh cũ hiện nhầm ở cell khác. Nguyên nhân?",o:["Ảnh quá lớn","Cell được tái sử dụng mà chưa reset/huỷ tải ảnh","Thiếu Auto Layout","Do Simulator"],a:1,e:""}],
 practice:[40]}
]},

{id:"network",icon:"🌐",color:"#16a34a",level:2,title:"Networking & API",desc:"HTTP, REST, gọi API với URLSession, đọc JSON, token và xử lý lỗi.",lessons:[
 {id:"nw-1",title:"HTTP và REST cơ bản",body:`
<ul><li>Request gồm: URL (endpoint), method, header (vd <code>Authorization: Bearer &lt;token&gt;</code>), body (JSON).</li>
<li>Method: GET lấy, POST tạo, PUT/PATCH sửa, DELETE xoá.</li>
<li>Status code: 2xx thành công, 4xx lỗi client (401 = token hết hạn/chưa đăng nhập), 5xx lỗi server.</li></ul>`,
 quiz:[
  {q:"Server trả 401. Ý nghĩa thường gặp?",o:["Server lỗi","Chưa xác thực / token hết hạn","Không tìm thấy","Thành công"],a:1,e:""},
  {q:"Tạo bài viết mới thường dùng method nào?",o:["GET","POST","DELETE","HEAD"],a:1,e:""}],
 practice:[69]},
 {id:"nw-2",title:"URLSession + Codable",body:`
<pre>struct APIClient {
  func get&lt;T: Decodable&gt;(_ url: URL) async throws -> T {
    var req = URLRequest(url: url)
    req.setValue("Bearer \\(token)", forHTTPHeaderField: "Authorization")
    let (data, resp) = try await URLSession.shared.data(for: req)
    guard let http = resp as? HTTPURLResponse, 200..&lt;300 ~= http.statusCode
    else { throw APIError.badStatus }
    return try JSONDecoder().decode(T.self, from: data)
  }
}</pre>
<p>Generic <code>T</code> giúp một hàm dùng cho mọi model.</p>`,
 quiz:[
  {q:"Vì sao kiểm tra statusCode dù request không ném lỗi?",o:["Không cần","URLSession không ném lỗi với 404/500, chỉ ném khi lỗi kết nối","Để chạy nhanh hơn","Để decode"],a:1,e:"404/500 vẫn là response hợp lệ về mặt kết nối."}],
 practice:[31]},
 {id:"nw-3",title:"Xử lý lỗi, token, retry",body:`
<ul><li>Phân loại lỗi: mất mạng, timeout, 401, lỗi server, decode lỗi → thông báo phù hợp cho người dùng.</li>
<li>401: gọi refresh token rồi thử lại request 1 lần; thất bại thì đăng xuất.</li>
<li>Retry có giới hạn và chờ tăng dần (backoff); không retry lỗi 4xx.</li>
<li>Huỷ request khi rời màn (huỷ Task).</li>
<li>Token lưu trong Keychain, không UserDefaults.</li></ul>`,
 quiz:[
  {q:"Token đăng nhập nên lưu ở đâu?",o:["UserDefaults","Keychain","File txt trong Documents","Biến global"],a:1,e:""}],
 practice:[53,55]}
]},

{id:"async",icon:"⏱️",color:"#d97706",level:2,title:"Xử lý bất đồng bộ: cũ và mới",desc:"Main thread, GCD, callback, OperationQueue và async/await, Task, actor.",lessons:[
 {id:"as-1",title:"Thread và main thread",body:`
<ul><li>Mỗi app có <b>main thread</b>: vẽ UI và nhận chạm. Chặn main thread (mạng, xử lý ảnh nặng) → app đơ.</li>
<li>Cập nhật UI chỉ được làm trên main thread (UIKit/SwiftUI không thread-safe). Xcode có Main Thread Checker cảnh báo.</li>
<li>Việc nặng → chạy ở thread nền, xong thì quay về main để cập nhật UI.</li></ul>`,
 quiz:[
  {q:"Tải ảnh xong ở background, gán imageView.image ở đâu?",o:["Ngay tại thread nền","Trên main thread","Thread nào cũng được","Trong deinit"],a:1,e:""}],
 practice:[77]},
 {id:"as-2",title:"Kiểu cũ: GCD, callback, OperationQueue",body:`
<pre>func loadUser(completion: @escaping (Result&lt;User, Error&gt;) -> Void) {
  DispatchQueue.global(qos: .userInitiated).async {
    let result = Result { try fetchUserSync() }
    DispatchQueue.main.async { completion(result) }
  }
}</pre>
<ul><li>Serial queue: lần lượt. Concurrent: song song. <code>async</code>: không chờ. <code>sync</code>: chờ.</li>
<li><b>Deadlock</b>: <code>DispatchQueue.main.sync</code> khi đang ở main.</li>
<li>Nhược điểm: lồng callback, quên gọi completion, gọi 2 lần, quên về main.</li>
<li>OperationQueue: có dependency, cancel, giới hạn số việc chạy đồng thời.</li></ul>`,
 quiz:[
  {q:"Gọi DispatchQueue.main.sync { } từ main thread gây ra?",o:["Chạy bình thường","Deadlock (treo app)","Chạy 2 lần","Chạy ở background"],a:1,e:""},
  {q:"Cần chuỗi việc: tải → nén → upload, có thể huỷ. Kiểu cũ nên dùng?",o:["DispatchQueue.main","OperationQueue với dependency","Timer","NotificationCenter"],a:1,e:""}],
 practice:[24,25]},
 {id:"as-3",title:"Kiểu mới: async/await, Task, actor",body:`
<pre>@MainActor
final class UserVM: ObservableObject {
  @Published var user: User?
  func load() async {
    do { user = try await api.fetchUser() }      // tự về main nhờ @MainActor
    catch { print(error) }
  }
}
// gọi từ SwiftUI
.task { await vm.load() }        // tự huỷ khi view biến mất

async let a = api.posts(); async let b = api.friends()
let (posts, friends) = try await (a, b)          // chạy song song

actor Cache { var dict: [String: Data] = [:] }   // chống data race</pre>
<h3>Chuyển API cũ sang mới</h3>
<pre>func loadUser() async throws -> User {
  try await withCheckedThrowingContinuation { cont in
    loadUser { cont.resume(with: $0) }           // resume đúng 1 lần
  }
}</pre>`,
 quiz:[
  {q:"Muốn 2 request chạy song song rồi chờ cả hai, dùng?",o:["2 lần await nối tiếp","async let hoặc TaskGroup","DispatchQueue.main.sync","Thread.sleep"],a:1,e:""},
  {q:"actor giải quyết vấn đề gì?",o:["Giao diện","Data race khi nhiều task cùng truy cập state","Bộ nhớ ảnh","Điều hướng"],a:1,e:""},
  {q:"Bọc hàm callback thành async dùng gì?",o:["withCheckedThrowingContinuation","DispatchGroup","@escaping","Task.sleep"],a:0,e:""}],
 practice:[26,70,49,48]}
]},

{id:"memory",icon:"📈",color:"#dc2626",level:2,title:"Bộ nhớ & đo lường hiệu năng",desc:"ARC, retain cycle, Instruments, đo FPS, giật lag và nóng máy.",lessons:[
 {id:"me-1",title:"ARC và retain cycle",body:`
<ul><li>ARC đếm strong reference; về 0 thì giải phóng (chạy <code>deinit</code>).</li>
<li><b>weak</b>: không giữ, tự về nil. <b>unowned</b>: không giữ, không optional, object chết mà dùng thì crash.</li></ul>
<pre>class VC { var onTap: (() -> Void)?
  func setup() { onTap = { [weak self] in self?.close() } } }   // tránh vòng giữ

protocol CellDelegate: AnyObject {}
weak var delegate: CellDelegate?                               // delegate luôn weak</pre>
<p>Nguồn leak hay gặp: closure, delegate strong, Timer, NotificationCenter, Combine sink.</p>`,
 quiz:[
  {q:"Vì sao delegate thường khai báo weak?",o:["Cho nhanh","Tránh retain cycle giữa 2 object","Bắt buộc của Swift","Để optional"],a:1,e:""},
  {q:"weak var x khi object bị giải phóng thì?",o:["Crash","x tự thành nil","Giữ object lại","Không đổi"],a:1,e:""}],
 practice:[21,22,50]},
 {id:"me-2",title:"Đo bộ nhớ và tìm leak",body:`
<ol><li>Đặt <code>print("deinit")</code> trong <code>deinit</code> của màn hình, mở rồi đóng màn → không in = leak.</li>
<li>Xcode → <b>Debug Memory Graph</b> (nút 3 vòng tròn): xem object còn sống, mũi tên cho biết ai giữ.</li>
<li><b>Instruments</b> (Product → Profile ⌘I) → <b>Leaks</b> và <b>Allocations</b>: mở/đóng màn nhiều lần, bộ nhớ tăng bậc thang = có vấn đề.</li>
<li>Debug navigator: biểu đồ Memory khi chạy app.</li></ol>`,
 quiz:[
  {q:"Mở/đóng 1 màn hình 10 lần, bộ nhớ tăng đều và không giảm. Nghi ngờ gì?",o:["Bình thường","Memory leak / retain cycle","Mạng chậm","Ảnh nhỏ"],a:1,e:""}],
 practice:[23]},
 {id:"me-3",title:"Đo hiệu năng: lag, FPS, nóng máy",body:`
<ul><li><b>Time Profiler</b>: hàm nào tốn CPU trên main thread.</li>
<li><b>Animation Hitches</b>: khung hình bị trễ khi cuộn/animation.</li>
<li>FPS: đo bằng <code>CADisplayLink</code> hoặc công cụ Metal (GPU frame time).</li>
<li>Nóng máy: theo dõi <code>ProcessInfo.processInfo.thermalState</code>; khi nóng thì giảm FPS/độ phân giải/xử lý.</li>
<li>Quy tắc: <b>đo trước – sửa – đo lại</b>, có số liệu trước/sau để kể trong phỏng vấn.</li></ul>`,
 quiz:[
  {q:"Công cụ nào cho biết hàm nào ngốn CPU?",o:["Leaks","Time Profiler","Network","Simulator"],a:1,e:""}],
 practice:[42,45]}
]},

{id:"data",icon:"🔐",color:"#7c3aed",level:2,title:"Dữ liệu & quyền riêng tư",desc:"Lưu dữ liệu đúng chỗ, Keychain, xin quyền truy cập camera, vị trí, ảnh.",lessons:[
 {id:"da-1",title:"Lưu dữ liệu: chọn đúng chỗ",body:`
<table><tr><th>Nơi lưu</th><th>Dùng cho</th></tr>
<tr><td>UserDefaults</td><td>Cài đặt nhỏ (theme, đã xem onboarding)</td></tr>
<tr><td>Keychain</td><td>Token, mật khẩu, dữ liệu bí mật</td></tr>
<tr><td>Core Data / SwiftData</td><td>Dữ liệu nhiều, có quan hệ</td></tr>
<tr><td>Realm</td><td>Database dễ dùng, nhanh</td></tr>
<tr><td>SQLite (GRDB)</td><td>Cần viết query trực tiếp</td></tr>
<tr><td>File (Codable JSON)</td><td>Dữ liệu đơn giản, ảnh, cache</td></tr></table>`,
 quiz:[
  {q:"Lưu cờ “đã xem onboarding” nên dùng?",o:["Keychain","UserDefaults","Core Data","Realm"],a:1,e:""}],
 practice:[32]},
 {id:"da-2",title:"Keychain",body:`
<pre>let query: [String: Any] = [
  kSecClass as String: kSecClassGenericPassword,
  kSecAttrAccount as String: "accessToken",
  kSecValueData as String: Data(token.utf8),
  kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlock
]
SecItemDelete(query as CFDictionary)      // xoá cái cũ nếu có
SecItemAdd(query as CFDictionary, nil)</pre>
<ul><li>Đọc: <code>SecItemCopyMatching</code>. Xoá: <code>SecItemDelete</code>.</li>
<li>Dữ liệu Keychain thường còn sau khi xoá app → xử lý ở lần chạy đầu sau khi cài lại.</li></ul>`,
 quiz:[
  {q:"Hàm nào đọc dữ liệu từ Keychain?",o:["SecItemAdd","SecItemCopyMatching","UserDefaults.get","FileManager.read"],a:1,e:""}],
 practice:[68]},
 {id:"da-3",title:"Xin quyền và quyền riêng tư",body:`
<ul><li>Khai báo lý do trong Info.plist: <code>NSCameraUsageDescription</code>, <code>NSPhotoLibraryUsageDescription</code>, <code>NSLocationWhenInUseUsageDescription</code>, <code>NSLocationAlwaysAndWhenInUseUsageDescription</code>, <code>NSUserTrackingUsageDescription</code>. Thiếu → crash khi xin quyền, và Apple có thể reject.</li>
<li>Xin đúng lúc cần, có màn giải thích trước.</li>
<li>Bị từ chối → nút mở Settings.</li>
<li>Vị trí “Always”: xin “When In Use” trước rồi mới nâng lên.</li>
<li><b>Privacy manifest</b> (<code>PrivacyInfo.xcprivacy</code>): khai báo dữ liệu thu thập và các API cần lý do (UserDefaults, thời gian khởi động…).</li>
<li>App Store Connect: điền <b>App Privacy</b> (nhãn dữ liệu) đúng với SDK đang dùng (Firebase, AdMob).</li></ul>`,
 quiz:[
  {q:"App xin quyền camera mà thiếu NSCameraUsageDescription thì?",o:["Không sao","App crash khi xin quyền","Tự xin quyền","Chỉ cảnh báo"],a:1,e:""}],
 practice:[71]}
]},

{id:"firebase-ads",icon:"🔥",color:"#d97706",level:2,title:"Firebase, quảng cáo & IAP",desc:"Analytics, Remote Config, Crashlytics, push; AdMob và mua hàng trong app.",lessons:[
 {id:"fa-1",title:"Firebase trong app",body:`
<ol><li>Thêm package Firebase (Swift Package Manager), kéo file <code>GoogleService-Info.plist</code> vào dự án.</li>
<li>Gọi <code>FirebaseApp.configure()</code> khi app khởi động.</li>
<li><b>Analytics</b>: <code>Analytics.logEvent("paywall_open", parameters: …)</code> để đo hành vi, tỉ lệ chuyển đổi.</li>
<li><b>Remote Config</b>: đặt giá trị mặc định, <code>fetchAndActivate()</code>, đọc giá trị để bật/tắt tính năng, A/B test.</li>
<li><b>Crashlytics</b>: báo crash, cần upload dSYM.</li>
<li><b>Cloud Messaging (FCM)</b>: push, cần APNs key trong cấu hình Firebase.</li></ol>`,
 quiz:[
  {q:"Muốn đổi tần suất quảng cáo mà không phát hành bản mới, dùng?",o:["Analytics","Remote Config","Crashlytics","UserDefaults"],a:1,e:""}],
 practice:[41,33]},
 {id:"fa-2",title:"AdMob",body:`
<ul><li>Loại: banner, interstitial, rewarded, app open, native.</li>
<li>Luồng: khởi tạo SDK → xin <b>consent</b> (UMP, cho người dùng EU) → <b>ATT</b> → load quảng cáo → hiển thị.</li>
<li>Khi phát triển dùng <b>ad unit ID test</b> – bấm quảng cáo thật của chính mình có thể bị khoá tài khoản.</li>
<li>Khai báo <code>GADApplicationIdentifier</code> và SKAdNetwork ID trong Info.plist, file <code>app-ads.txt</code> trên website.</li>
<li>Trải nghiệm: preload, giới hạn tần suất, không hiện interstitial khi người dùng đang thao tác/mua.</li></ul>`,
 quiz:[
  {q:"Khi đang phát triển, nên dùng loại ad unit ID nào?",o:["ID thật","ID test của Google","Không cần ID","ID của app khác"],a:1,e:""}],
 practice:[36]},
 {id:"fa-3",title:"In-App Purchase với StoreKit 2",body:`
<pre>let products = try await Product.products(for: ["pro.monthly"])
let result = try await products[0].purchase()
if case .success(let verification) = result,
   case .verified(let transaction) = verification {
    unlockPro()
    await transaction.finish()
}
// khi app chạy: lắng nghe Transaction.updates; kiểm tra Transaction.currentEntitlements</pre>
<ul><li>Bắt buộc có nút <b>Restore Purchases</b> (<code>AppStore.sync()</code>).</li>
<li>Test bằng file <code>.storekit</code> trong Xcode và tài khoản Sandbox.</li>
<li>Paywall phải ghi rõ giá, chu kỳ, điều khoản, link Privacy/Terms.</li></ul>`,
 quiz:[
  {q:"Quên lắng nghe Transaction.updates khi app khởi động sẽ bỏ lỡ gì?",o:["Không ảnh hưởng","Gia hạn/mua từ máy khác/Ask to Buy được duyệt sau","Quảng cáo","Push"],a:1,e:""}],
 practice:[35]}
]},

{id:"arch",icon:"🏛️",color:"#2563eb",level:3,title:"Kiến trúc: MVC, MVP, MVVM",desc:"Tách trách nhiệm, so sánh các mô hình kiến trúc, DI và test.",lessons:[
 {id:"ar-1",title:"MVC",body:`
<ul><li><b>Model</b>: dữ liệu + logic nghiệp vụ. <b>View</b>: hiển thị. <b>Controller</b>: nhận sự kiện, cập nhật model và view.</li>
<li>Trong UIKit, ViewController vừa là View vừa là Controller → dễ thành <b>Massive View Controller</b> (hàng nghìn dòng: gọi API, format dữ liệu, điều hướng…).</li></ul>`,
 quiz:[
  {q:"Vấn đề lớn nhất của MVC trong UIKit?",o:["Không chạy được trên iOS 17","ViewController phình to, khó test","Không hỗ trợ Swift","Không dùng được Auto Layout"],a:1,e:""}],
 practice:[29]},
 {id:"ar-2",title:"MVP và MVVM",body:`
<table><tr><th></th><th>MVP</th><th>MVVM</th></tr>
<tr><td>Lớp giữa</td><td>Presenter</td><td>ViewModel</td></tr>
<tr><td>Biết View?</td><td>Có, qua protocol (<code>weak var view: UserViewProtocol?</code>)</td><td>Không</td></tr>
<tr><td>Cập nhật UI</td><td>Presenter gọi <code>view.showUsers()</code></td><td>View quan sát state (binding) rồi tự vẽ</td></tr>
<tr><td>Hợp với</td><td>UIKit</td><td>SwiftUI, Combine</td></tr></table>
<pre>// MVVM + SwiftUI
@Observable final class UserListVM {
  var users: [User] = []
  private let api: APIServiceProtocol
  init(api: APIServiceProtocol) { self.api = api }
  func load() async { users = (try? await api.users()) ?? [] }
}</pre>`,
 quiz:[
  {q:"Trong mô hình nào lớp trung gian gọi trực tiếp view.showLoading()?",o:["MVVM","MVP","MVC","Cả ba"],a:1,e:""},
  {q:"ViewModel trong MVVM có giữ tham chiếu tới View không?",o:["Có","Không","Chỉ khi dùng UIKit","Tuỳ"],a:1,e:"View quan sát ViewModel, không ngược lại."}],
 practice:[67]},
 {id:"ar-3",title:"Coordinator, DI, module, test",body:`
<ul><li><b>Coordinator/Router</b>: tách việc điều hướng khỏi màn hình.</li>
<li><b>Dependency Injection</b>: truyền service qua init/protocol → thay bằng mock khi test.</li>
<li><b>Module</b> bằng Swift Package: Core, Networking, DesignSystem, Feature… build nhanh, team làm song song.</li>
<li><b>Unit test</b> ViewModel/Presenter bằng XCTest hoặc Swift Testing.</li></ul>`,
 quiz:[
  {q:"Muốn test ViewModel không gọi mạng thật, cần?",o:["Tắt Wi-Fi","Inject mock qua protocol","Dùng Simulator","Dùng Release build"],a:1,e:""}],
 practice:[30,51,52]}
]},

{id:"release",icon:"🚀",color:"#16a34a",level:3,title:"Phát hành App Store",desc:"Các bước đưa app lên Store từ đầu đến khi người dùng tải được, và cập nhật bản mới.",lessons:[
 {id:"re-1",title:"Chuẩn bị: tài khoản, Bundle ID, signing",body:`
<ol class="steps">
<li><b>Tài khoản Apple Developer Program</b> (99 USD/năm), cá nhân hoặc tổ chức.</li>
<li><b>Bundle ID</b> duy nhất (vd <code>com.yourcompany.gpsmaps</code>) – đặt trong target, không đổi sau khi phát hành.</li>
<li><b>Signing</b>: tab Signing & Capabilities → chọn Team → bật <i>Automatically manage signing</i>. Xcode tự tạo Certificate và Provisioning Profile.</li>
<li>Bật <b>Capabilities</b> cần dùng: Push Notifications, In-App Purchase, Background Modes, Associated Domains…</li>
<li><b>App icon</b> 1024×1024 trong Assets, <b>Display Name</b>, phiên bản tối thiểu iOS (Deployment Target).</li>
</ol>`,
 quiz:[
  {q:"Certificate + App ID + (danh sách máy) được gói trong?",o:["Info.plist","Provisioning Profile","Scheme","Bundle"],a:1,e:""},
  {q:"Có nên đổi Bundle ID sau khi app đã lên Store?",o:["Có, tuỳ ý","Không – đổi Bundle ID là thành app khác","Chỉ khi đổi tên app","Chỉ với bản TestFlight"],a:1,e:""}],
 practice:[75]},
 {id:"re-2",title:"Tạo app trên App Store Connect",body:`
<ol class="steps">
<li>appstoreconnect.apple.com → <b>Apps → + → New App</b>: chọn nền tảng, tên app (duy nhất trên Store), ngôn ngữ chính, Bundle ID, SKU.</li>
<li><b>App Information</b>: danh mục, phân loại tuổi (Age Rating), link <b>Privacy Policy</b>.</li>
<li><b>App Privacy</b>: khai báo dữ liệu thu thập (kể cả của Firebase, AdMob).</li>
<li><b>Pricing and Availability</b>: giá, quốc gia.</li>
<li>Nếu có IAP: tạo sản phẩm/subscription, điền giá, mô tả, ảnh review; ký <b>Paid Apps Agreement</b> và thông tin ngân hàng, thuế.</li>
</ol>`,
 quiz:[
  {q:"Muốn bán IAP, ngoài tạo sản phẩm còn phải?",o:["Không cần gì thêm","Ký Paid Apps Agreement + thông tin ngân hàng, thuế","Mua thêm tài khoản","Gửi email cho Apple"],a:1,e:""}],
 practice:[]},
 {id:"re-3",title:"Archive, upload và TestFlight",body:`
<ol class="steps">
<li>Tăng <b>Version</b> (vd 1.2.0 – người dùng thấy) và <b>Build</b> (vd 15 – mỗi lần upload phải khác/lớn hơn).</li>
<li>Chọn thiết bị <b>Any iOS Device (arm64)</b> → <b>Product → Archive</b>.</li>
<li>Organizer mở ra → <b>Distribute App → App Store Connect → Upload</b>. (Hoặc dùng app Transporter.)</li>
<li>Trả lời câu hỏi mã hoá (Export Compliance) – có thể khai báo sẵn <code>ITSAppUsesNonExemptEncryption = NO</code> trong Info.plist nếu chỉ dùng HTTPS thông thường.</li>
<li>Chờ build “Processing” xong (vài phút đến vài chục phút).</li>
<li><b>TestFlight</b>: thêm tester internal (≤100, không cần duyệt) hoặc external (≤10.000, build đầu cần Beta App Review). Test kỹ: mua hàng sandbox, quảng cáo, quyền, máy cũ.</li>
</ol>`,
 quiz:[
  {q:"Upload lại cùng Version 1.2.0 thì phải đổi gì?",o:["Bundle ID","Build number","Tên app","Không đổi gì"],a:1,e:"Mỗi lần upload cần build number mới."},
  {q:"Muốn 20 người ngoài công ty test thử, dùng?",o:["Internal tester","External tester trên TestFlight","Gửi file .ipa qua Zalo","Simulator"],a:1,e:""}],
 practice:[74]},
 {id:"re-4",title:"Gửi duyệt, xử lý reject, cập nhật",body:`
<ol class="steps">
<li>Tạo phiên bản trên App Store Connect: <b>screenshot</b> (iPhone màn lớn nhất, iPad nếu app hỗ trợ iPad), mô tả, từ khoá, URL hỗ trợ, “What's New”.</li>
<li>Chọn build đã upload, điền <b>App Review Information</b>: tài khoản demo nếu cần đăng nhập, ghi chú cho reviewer (vd cách test tính năng định vị nền).</li>
<li>Chọn cách phát hành: tự động sau khi duyệt, thủ công, hoặc theo lịch. Bản cập nhật có thể bật <b>phased release</b> (phát dần 7 ngày).</li>
<li><b>Add for Review → Submit</b>. Thường duyệt trong 24–48 giờ.</li>
<li>Bị <b>reject</b>: đọc mục guideline được nêu trong Resolution Center, sửa hoặc trả lời giải thích, gửi lại.</li>
<li>Sau phát hành: theo dõi crash (Crashlytics/Organizer), đánh giá người dùng, chuẩn bị bản tiếp theo (tăng version).</li>
</ol>
<div class="note"><b>Lý do reject hay gặp</b>: crash; thiếu Restore IAP; paywall không rõ giá/chu kỳ; thiếu lý do xin quyền hoặc xin quyền không cần thiết; app sơ sài / trùng lặp (4.3 spam – quan trọng với studio làm nhiều app giống nhau); ảnh, mô tả không đúng thực tế; thiếu Privacy Policy; dùng background location mà không giải thích.</div>
<h3>Checklist ghi nhớ</h3>
<ul class="check"><li>Version + build mới</li><li>Quảng cáo dùng ID thật, tắt log debug</li><li>Lý do quyền trong Info.plist + Privacy manifest</li><li>Nút Restore, link Privacy/Terms</li><li>Test TestFlight trên máy thật (cả máy cũ)</li><li>Screenshot + mô tả + What's New</li><li>Ghi chú/tài khoản demo cho reviewer</li><li>App Privacy khớp với SDK</li></ul>`,
 quiz:[
  {q:"Studio có nhiều app giống nhau dễ bị reject theo guideline nào?",o:["2.1 Crash","4.3 Spam","5.1 Privacy","3.1 Payments"],a:1,e:"4.3: app trùng lặp, quá giống nhau."},
  {q:"Phased release là gì?",o:["Phát hành bản cập nhật dần cho người dùng trong 7 ngày","Chia app thành nhiều phần","Bản beta","Hẹn giờ duyệt"],a:0,e:""}],
 practice:[37]}
]},

{id:"deep",icon:"🎥",color:"#dc2626",level:3,title:"Chuyên sâu theo CV",desc:"Camera, Metal, ARKit, định vị nền, realtime, streaming, bảo mật – những gì CV của bạn sẽ bị hỏi sâu.",lessons:[
 {id:"de-1",title:"Camera, Metal và ARKit",body:`
<ul><li>AVFoundation: <code>AVCaptureSession</code> → input camera → <code>AVCaptureVideoDataOutput</code> → frame trên queue riêng; <code>startRunning()</code> ở background.</li>
<li>Metal: frame → <code>CVMetalTextureCache</code> (không copy) → shader làm mịn/filter → <code>MTKView</code>.</li>
<li>ARKit face tracking: kiểm tra <code>isSupported</code> trên từng máy, có phương án dự phòng (vd Vision) khi không hỗ trợ.</li>
<li>Nóng máy: giảm việc mỗi frame, theo dõi <code>thermalState</code>, đo FPS trước/sau.</li></ul>
<div class="note">⚠ Phần này bạn ghi trong CV nên sẽ bị hỏi đào sâu. Ôn lại đúng những gì code của bạn đã làm và chuẩn bị số liệu thật.</div>`,
 quiz:[
  {q:"Gọi captureSession.startRunning() ở đâu?",o:["Main thread","Background queue","Trong body SwiftUI","Trong deinit"],a:1,e:"Hàm này chặn thread cho tới khi session chạy."}],
 practice:[44,45,46]},
 {id:"de-2",title:"Định vị nền và geofence",body:`
<ul><li>Region monitoring: tối đa 20 vùng/app; hoặc <code>CLMonitor</code> (iOS 17).</li>
<li>Chạy nền: quyền Always + Background Modes → Location updates.</li>
<li>Lọc nhiễu mép vùng: bỏ điểm sai số lớn, ngưỡng vào/ra khác nhau, xác nhận sau vài lần đọc.</li>
<li>Chỉ gửi server khi trạng thái vùng thật sự đổi → giảm tải server và pin.</li></ul>`,
 quiz:[
  {q:"Mỗi app được theo dõi tối đa bao nhiêu vùng CLCircularRegion cùng lúc?",o:["5","20","100","Không giới hạn"],a:1,e:""}],
 practice:[47,55]},
 {id:"de-3",title:"Streaming, bảo mật, đa thiết bị",body:`
<ul><li>HLS/AVPlayer: theo dõi trạng thái buffering, PiP, audio session, remote command.</li>
<li>Bảo mật: Keychain, HTTPS/ATS, SSL pinning, không hardcode secret, Face ID.</li>
<li>Đa thiết bị: size class, <code>NavigationSplitView</code>, chia code chung.</li></ul>`,
 quiz:[
  {q:"Cách an toàn nhất để giữ secret key của server?",o:["Hardcode trong app","Để ở server, app chỉ nhận token ngắn hạn","Lưu UserDefaults","Mã hoá base64 trong app"],a:1,e:"Base64 không phải mã hoá."}],
 practice:[54,53,57]}
]},

{id:"hr",icon:"🗣️",color:"#2563eb",level:1,title:"Phỏng vấn HR & quy trình",desc:"Giới thiệu bản thân, câu hỏi hành vi, Git, Jira/Scrum.",lessons:[
 {id:"hr-1",title:"Giới thiệu và câu hỏi hành vi",body:`
<ul><li>Giới thiệu 1 phút: ai – làm gì – thành tích nổi bật – vì sao ứng tuyển.</li>
<li>Câu hỏi hành vi dùng <b>STAR</b>: Situation – Task – Action – Result (có số liệu).</li>
<li>Không chê công ty cũ; điểm yếu là điểm thật và đang cải thiện.</li></ul>`,
 quiz:[],practice:[58,59,60,61,62,63,64,65]},
 {id:"hr-2",title:"Git, Jira và Scrum",body:`
<ul><li>Git: branch theo tính năng, commit nhỏ rõ nghĩa, Pull Request + review, merge/rebase.</li>
<li>Scrum: sprint 1–2 tuần, planning, daily standup, review, retro.</li>
<li>Jira: Epic → Story → Task, Bug; cột To Do → In Progress → Review → Done; story point.</li></ul>`,
 quiz:[
  {q:"Trong daily standup thường nói gì?",o:["Lương và thưởng","Hôm qua làm gì, hôm nay làm gì, vướng gì","Demo toàn bộ app","Kế hoạch cả năm"],a:1,e:""},
  {q:"Có nên rebase nhánh đã push mà người khác đang dùng chung?",o:["Nên","Không – rebase viết lại lịch sử","Bắt buộc","Tuỳ ý"],a:1,e:""}],
 practice:[19,20]}
]},
];
