// Phần thêm cho bài học: an = cách nhớ (ví dụ đời thường), real = ví dụ mô phỏng trong dự án, ex = bài thử code
// ex.kind: "predict" (đoán kết quả, chọn o[a]) | "fill" (chọn từ điền vào [[0]] trong code)
window.EXTRAS = {
"xcode-1":{an:"Project giống <b>một công ty</b>, mỗi Target là <b>một sản phẩm</b> công ty làm ra (app, widget). Scheme là <b>lệnh sản xuất</b>: làm sản phẩm nào, theo quy trình thử (Debug) hay hàng thật (Release).",
 real:"Project <b>GPS Maps</b> có 2 target: app chính và widget màn hình khoá. Bấm Run với scheme “GPS Maps” (Debug) để test; khi Archive, Xcode tự dùng Release.",
 ex:[{kind:"fill",title:"Chỉ in log khi đang debug",code:"#if [[0]]\nprint(\"API response:\", json)\n#endif",o:["DEBUG","RELEASE","TEST","XCODE"],a:0,out:"Bản Debug: in log ra console.\nBản Release (App Store): dòng print bị bỏ khỏi app.",e:"DEBUG là cờ có sẵn trong cấu hình Debug."}]},
"xcode-3":{an:"Breakpoint như <b>nút tạm dừng phim</b>: dừng đúng cảnh để xem từng nhân vật (biến) đang làm gì.",
 real:"App <b>AI Scanning</b> crash khi người dùng huỷ chọn ảnh: Exception Breakpoint dừng đúng dòng <code>selectedImage!</code> đang bị nil.",
 ex:[{kind:"predict",title:"Đọc thông báo lỗi",code:"let image: UIImage? = nil\nlet size = image!.size",q:"Chạy đoạn code này, Xcode báo gì?",o:["Không lỗi, size = 0","Fatal error: Unexpectedly found nil while unwrapping an Optional value","Lỗi compile","Warning nhưng vẫn chạy"],a:1,out:"Thread 1: Fatal error: Unexpectedly found nil while unwrapping an Optional value",e:"Force unwrap (!) một Optional đang nil → crash."}]},

"sb-1":{an:"Optional như <b>hộp quà</b>: có thể có quà hoặc rỗng. Phải <b>mở hộp</b> (unwrap) mới dùng được. Xé bừa bằng <code>!</code> mà hộp rỗng thì “nổ” (crash).",
 real:"<b>GPS Maps</b>: <code>var currentLocation: CLLocation?</code> – vừa mở app chưa có GPS nên là nil. Trước khi vẽ đường đi phải <code>guard let</code>.",
 ex:[
  {kind:"predict",title:"Giá trị mặc định",code:"let nickname: String? = nil\nprint(nickname ?? \"Khách\")",o:["nil","Khách","Optional(\"Khách\")","Crash"],a:1,out:"Khách",e:"?? lấy giá trị bên phải khi bên trái là nil."},
  {kind:"predict",title:"In thẳng một Optional",code:"var name: String? = \"Hiếu\"\nprint(name)",o:["Hiếu","Optional(\"Hiếu\")","nil","Lỗi compile"],a:1,out:"Optional(\"Hiếu\")",e:"In Optional chưa unwrap sẽ thấy chữ Optional(...) – dấu hiệu quên unwrap."},
  {kind:"fill",title:"Thoát sớm khi chưa có vị trí",code:"func showRoute(_ loc: CLLocation?) {\n    [[0]] let loc else { return }\n    drawRoute(from: loc)\n}",o:["guard","if","while","switch"],a:0,out:"loc = nil  → return, không vẽ.\nloc có giá trị → drawRoute chạy với loc đã unwrap.",e:"guard let ... else { return } cho phép dùng loc ở các dòng phía dưới."}]},
"sb-2":{an:"Closure như <b>tờ giấy nhắn “xong việc thì gọi anh”</b>. <code>@escaping</code>: người nhận <b>mang tờ giấy về</b>, làm xong mới gọi. Họ giữ số của bạn (self) – nếu giữ mãi thì bạn không “về” được (retain cycle) → dùng <code>[weak self]</code>.",
 real:"<b>AI Scanning</b>: gửi ảnh lên server OCR, 2 giây sau completion trả chữ về. Completion phải <code>@escaping</code> và trong ViewController dùng <code>[weak self]</code>.",
 ex:[
  {kind:"predict",title:"Closure bắt biến",code:"var counter = 0\nlet add = { counter += 1 }\nadd()\nadd()\nprint(counter)",o:["0","1","2","Lỗi compile"],a:2,out:"2",e:"Closure giữ tham chiếu tới biến counter bên ngoài, gọi 2 lần → 2."},
  {kind:"fill",title:"Completion được gọi sau",code:"func scan(_ image: UIImage,\n          completion: [[0]] (String) -> Void) {\n    api.upload(image) { text in completion(text) }\n}",o:["@escaping","@MainActor","async","weak"],a:0,out:"Biên dịch thành công: completion được giữ lại và gọi khi server trả về.",e:"Closure gọi sau khi hàm đã trả về phải đánh dấu @escaping."}]},
"sb-3":{an:"<b>map</b> = dây chuyền sơn lại từng sản phẩm. <b>filter</b> = cái rây, giữ lại cái đạt. <b>reduce</b> = dồn hết vào một bao (ra 1 kết quả).",
 real:"<b>Stepcheck</b>: mảng số bước 7 ngày → <code>reduce</code> ra tổng tuần, <code>filter</code> đếm ngày đạt 8.000 bước, <code>map</code> đổi bước ra km.",
 ex:[
  {kind:"predict",title:"Đếm ngày đạt mục tiêu",code:"let steps = [3000, 8000, 12000, 6000]\nlet good = steps.filter { $0 >= 8000 }.count\nprint(good)",o:["1","2","3","4"],a:1,out:"2",e:"8000 và 12000 thoả điều kiện."},
  {kind:"predict",title:"Tổng bước",code:"let steps = [3000, 8000, 12000, 6000]\nprint(steps.reduce(0, +))",o:["12000","29000","4","[3000, 8000, 12000, 6000]"],a:1,out:"29000",e:"Cộng dồn từ 0."},
  {kind:"fill",title:"Đổi bước ra km",code:"let km = steps.[[0]] { Double($0) * 0.0008 }\nprint(km)",o:["map","filter","reduce","sorted"],a:0,out:"[2.4, 6.4, 9.6, 4.8]",e:"map biến đổi từng phần tử, số lượng giữ nguyên."}]},

"sr-1":{an:"<b>struct</b> như <b>bản photo</b>: đưa bản photo cho bạn, bạn gạch xoá thì bản gốc vẫn nguyên. <b>class</b> như <b>link Google Docs chia sẻ</b>: ai sửa thì mọi người cùng thấy.",
 real:"Camera làm đẹp: <code>struct FilterSettings { var smooth: Double }</code> – mỗi ảnh preview giữ bản riêng. <code>final class CameraManager</code> – một đối tượng dùng chung quản lý AVCaptureSession.",
 ex:[
  {kind:"predict",title:"struct là bản copy",code:"struct Filter { var smooth = 0.5 }\nvar a = Filter()\nvar b = a\nb.smooth = 1.0\nprint(a.smooth)",o:["0.5","1.0","nil","Lỗi compile"],a:0,out:"0.5",e:"b là bản copy, sửa b không đổi a."},
  {kind:"predict",title:"class là tham chiếu",code:"class Filter { var smooth = 0.5 }\nlet a = Filter()\nlet b = a\nb.smooth = 1.0\nprint(a.smooth)",o:["0.5","1.0","nil","Lỗi compile vì let"],a:1,out:"1.0",e:"a và b cùng trỏ một object."},
  {kind:"fill",title:"Cho phép method sửa struct",code:"struct Counter {\n    var value = 0\n    [[0]] func increase() { value += 1 }\n}",o:["mutating","static","private","override"],a:0,out:"Biên dịch thành công.",e:"Method sửa property của struct phải có mutating."}]},
"sr-2":{an:"Protocol như <b>bản mô tả công việc (JD)</b>: “phải biết Swift, Git”. Ai đáp ứng (conform) thì được nhận. Extension của protocol như <b>khoá đào tạo chung</b>: ai vào cũng được học sẵn.",
 real:"Studio có nhiều app cùng gắn quảng cáo: <code>protocol AdProvider { func showInterstitial() }</code>. App thật dùng <code>AdMobProvider</code>, khi test dùng <code>MockAdProvider</code> – không hiện quảng cáo thật.",
 ex:[
  {kind:"predict",title:"Default implementation bị ghi đè",code:"protocol Greeter { func hi() -> String }\nextension Greeter { func hi() -> String { \"Hello\" } }\nstruct VN: Greeter { func hi() -> String { \"Xin chào\" } }\nprint(VN().hi())",o:["Hello","Xin chào","Lỗi compile","HelloXin chào"],a:1,out:"Xin chào",e:"Type tự cài đặt thì dùng bản của type, không dùng bản mặc định."},
  {kind:"fill",title:"Quảng cáo giả để test",code:"struct MockAds: [[0]] {\n    func showInterstitial() { print(\"[Ad giả]\") }\n}",o:["AdProvider","UIViewController","View","NSObject"],a:0,out:"[Ad giả]",e:"struct conform protocol AdProvider để thay bản thật khi test."}]},
"sr-3":{an:"Codable như <b>phiên dịch viên</b> giữa JSON (tiếng của server) và struct (tiếng Swift). CodingKeys là <b>bảng tra tên</b> khi hai bên gọi khác nhau.",
 real:"<b>Ink AI Tattoo</b>: server trả <code>{\"image_url\": \"...\", \"style\": \"minimal\"}</code> → <code>struct TattooResult</code> với property <code>imageUrl</code>, cần CodingKeys.",
 ex:[
  {kind:"predict",title:"try? khi có lỗi",code:"enum LoadError: Error { case fail }\nfunc load() throws -> Int { throw LoadError.fail }\nlet x = try? load()\nprint(x as Any)",o:["0","nil","fail","Crash"],a:1,out:"nil",e:"try? biến lỗi thành nil."},
  {kind:"fill",title:"Map key JSON",code:"struct TattooResult: Codable {\n    let imageUrl: String\n    enum CodingKeys: String, CodingKey {\n        case imageUrl = [[0]]\n    }\n}",o:["\"image_url\"","\"imageUrl\"","image_url","\"url\""],a:0,out:"Decode thành công: imageUrl = \"https://...\"",e:"Giá trị raw là tên key trong JSON, dạng chuỗi."}]},

"oop-1":{an:"<b>Đóng gói</b> = cái ví: người khác không tự thò tay lấy. <b>Kế thừa</b> = con nối nghề bố. <b>Đa hình</b> = cùng lệnh “kêu đi”, chó sủa mèo meo. <b>Trừu tượng</b> = lái xe chỉ cần vô lăng, không cần hiểu động cơ.",
 real:"<b>RemoteTV</b>: <code>class TVRemote { func powerOn() }</code>; <code>SamsungRemote</code>, <code>LGRemote</code> override để gửi lệnh riêng của từng hãng – màn hình chỉ gọi <code>remote.powerOn()</code>.",
 ex:[
  {kind:"predict",title:"Đa hình",code:"class Remote { func power() -> String { \"?\" } }\nclass Samsung: Remote {\n    override func power() -> String { \"Samsung ON\" }\n}\nlet r: Remote = Samsung()\nprint(r.power())",o:["?","Samsung ON","Lỗi compile","nil"],a:1,out:"Samsung ON",e:"Kiểu khai báo là Remote nhưng object thật là Samsung → chạy bản override."},
  {kind:"fill",title:"Đóng gói số dư",code:"class Wallet {\n    [[0]] var balance = 0\n    func deposit(_ x: Int) { if x > 0 { balance += x } }\n}",o:["private","public","open","static"],a:0,out:"wallet.balance = -100  → lỗi compile (không truy cập được)\nwallet.deposit(100)    → hợp lệ",e:"private giấu dữ liệu, chỉ sửa qua method có kiểm tra."}]},
"oop-2":{an:"Kế thừa class như <b>chỉ có một người thầy</b>; protocol như <b>học nhiều khoá ngắn</b> – ghép kỹ năng nào cần.",
 real:"Nhiều ViewModel trong các app cùng cần hiển thị loading và lỗi → <code>protocol LoadingState</code> + extension dùng chung, thay vì một BaseViewModel to đùng."},
"oop-3":{an:"SOLID như <b>quy tắc xây nhà</b>: mỗi phòng một công năng (S), muốn thêm phòng thì xây nối chứ không đập tường cũ (O)…",
 real:"ViewModel nhận <code>LocationServiceProtocol</code> qua init (D) → test được Family tracker mà không cần GPS thật."},

"su-1":{an:"Modifier như <b>mặc áo</b>: mặc áo len (padding) rồi khoác áo mưa (background) thì áo mưa phủ cả áo len. Đổi thứ tự → kết quả khác.",
 real:"<b>Cute Calendar</b>: ô ngày <code>Text(day).padding(8).background(.pink).clipShape(Circle())</code> – đổi thứ tự padding/background là hình tròn bị sai.",
 ex:[
  {kind:"predict",title:"Thứ tự modifier",code:"Text(\"Hi\")\n    .background(.red)\n    .padding()",o:["Nền đỏ phủ cả phần padding","Nền đỏ chỉ ôm sát chữ, padding trong suốt bên ngoài","Không có nền","Lỗi compile"],a:1,out:"[ Hi ] ← đỏ sát chữ, khoảng trống bên ngoài trong suốt",e:"background áp trước padding nên chỉ phủ vùng chữ."},
  {kind:"fill",title:"Icon và chữ nằm ngang",code:"[[0]] {\n    Image(systemName: \"crown.fill\")\n    Text(\"Pro\")\n}",o:["HStack","VStack","ZStack","List"],a:0,out:"👑 Pro",e:"HStack xếp ngang, VStack xếp dọc, ZStack chồng lên nhau."}]},
"su-2":{an:"<b>@State</b> = cuốn sổ riêng của view. <b>@Binding</b> = đưa cho view con chìa khoá mở đúng cuốn sổ đó. <b>@StateObject</b> = xe của mình, tự mua tự giữ. <b>@ObservedObject</b> = xe mượn, chủ có thể lấy lại.",
 real:"Paywall trong các app: <code>@State private var selectedPlan = 0</code>, thẻ gói con nhận <code>@Binding</code>. Màn camera: <code>@StateObject private var vm = CameraViewModel()</code>.",
 ex:[
  {kind:"predict",title:"Binding sửa state của cha",code:"struct Child: View {\n    @Binding var isOn: Bool\n    var body: some View { Toggle(\"Pro\", isOn: $isOn) }\n}\n// View cha: @State var pro = false ; Child(isOn: $pro)\n// Người dùng bật Toggle. pro ở view cha = ?",o:["false","true","nil","Không đổi được"],a:1,out:"pro = true",e:"Binding trỏ thẳng tới state của cha."},
  {kind:"fill",title:"View tự tạo ViewModel",code:"struct CameraScreen: View {\n    @[[0]] private var vm = CameraViewModel()\n    var body: some View { CameraPreview(session: vm.session) }\n}",o:["StateObject","ObservedObject","Binding","EnvironmentObject"],a:0,out:"vm được giữ nguyên khi view cha vẽ lại → camera không bị khởi động lại.",e:"View sở hữu object thì dùng @StateObject (hoặc @State với @Observable)."}]},
"su-3":{an:"Identity như <b>số căn cước</b>: SwiftUI nhận ra view qua id. Đổi id mỗi lần = người lạ → quên hết (mất state, animation).",
 real:"<b>AI Scanning</b>: lịch sử hàng nghìn lần quét → <code>LazyVStack</code> + <code>Identifiable</code> với id lấy từ database.",
 ex:[
  {kind:"predict",title:"id ngẫu nhiên",code:"Text(name)\n    .id(UUID())   // UUID mới mỗi lần body chạy",o:["Giữ nguyên view","Bị tạo lại từ đầu mỗi lần vẽ, mất state/animation","Crash","Chạy nhanh hơn"],a:1,out:"View bị huỷ và tạo mới ở mỗi lần cập nhật.",e:"id đổi → SwiftUI coi là view khác."},
  {kind:"fill",title:"Danh sách dài",code:"ScrollView {\n    [[0]] {\n        ForEach(history) { ScanRow(item: $0) }\n    }\n}",o:["LazyVStack","VStack","HStack","ZStack"],a:0,out:"Chỉ tạo các dòng sắp hiện trên màn hình → cuộn mượt.",e:""}]},

"uk-1":{an:"Vòng đời ViewController như <b>một buổi diễn</b>: viewDidLoad = dựng sân khấu (1 lần), viewWillAppear = sắp kéo màn, viewDidAppear = đang diễn, viewWillDisappear = sắp hạ màn, deinit = dỡ sân khấu.",
 real:"Camera làm đẹp: bật session ở <code>viewWillAppear</code>, tắt ở <code>viewWillDisappear</code> để không nóng máy, tốn pin khi người dùng sang màn khác.",
 ex:[
  {kind:"predict",title:"Thứ tự in khi mở màn lần đầu",code:"override func viewDidAppear(_ a: Bool)  { print(\"C\") }\noverride func viewDidLoad()             { print(\"A\") }\noverride func viewWillAppear(_ a: Bool) { print(\"B\") }",o:["A B C","B A C","C B A","A C B"],a:0,out:"A\nB\nC",e:"viewDidLoad → viewWillAppear → viewDidAppear, không phụ thuộc thứ tự viết."},
  {kind:"fill",title:"Tắt camera khi rời màn",code:"override func [[0]](_ animated: Bool) {\n    super.viewWillDisappear(animated)\n    camera.stopRunning()\n}",o:["viewWillDisappear","viewDidLoad","viewWillAppear","loadView"],a:0,out:"Rời màn → camera dừng, máy mát hơn.",e:""}]},
"uk-2":{an:"<b>frame</b> = địa chỉ căn nhà trên bản đồ thành phố (theo view cha). <b>bounds</b> = sơ đồ bên trong căn nhà (gốc toạ độ của chính nó).",
 ex:[{kind:"predict",title:"frame và bounds",code:"let v = UIView(frame: CGRect(x: 50, y: 100,\n                             width: 200, height: 80))\nprint(v.bounds.origin, v.bounds.size)",o:["(50, 100) (200, 80)","(0.0, 0.0) (200.0, 80.0)","(0, 0) (0, 0)","(50, 100) (0, 0)"],a:1,out:"(0.0, 0.0) (200.0, 80.0)",e:"bounds dùng hệ toạ độ của chính view, origin mặc định 0,0."}]},
"uk-3":{an:"Reuse cell như <b>ghế trong rạp phim</b>: khách cũ đi, khách mới ngồi vào. Không dọn ghế (prepareForReuse) thì khách mới ngồi lên bỏng của người cũ (ảnh cũ hiện nhầm).",
 real:"<b>GPS Maps</b>: danh sách địa điểm có ảnh thumbnail tải từ mạng – reset ảnh và huỷ tải ảnh cũ trong <code>prepareForReuse</code>."},

"nw-1":{an:"Gọi API như <b>gọi món ở nhà hàng</b>: request = phiếu gọi món (món gì = endpoint, cách làm = method, thẻ thành viên = token trong header). Response = món mang ra kèm mã: 200 có món, 401 chưa xuất trình thẻ, 404 không có món này, 500 bếp gặp sự cố.",
 real:"<b>AI Translate</b>: <code>POST /translate</code> với body <code>{\"text\":\"Xin chào\",\"to\":\"en\"}</code> → <code>200 {\"result\":\"Hello\"}</code>.",
 ex:[
  {kind:"predict",title:"Token hết hạn",code:"GET /v1/family/locations\nAuthorization: Bearer <token đã hết hạn>",q:"Server thường trả status nào?",o:["200","401","404","500"],a:1,out:"HTTP/1.1 401 Unauthorized",e:"401 = chưa xác thực hoặc token hết hạn → refresh token."},
  {kind:"fill",title:"Gửi văn bản cần dịch",code:"var req = URLRequest(url: translateURL)\nreq.httpMethod = \"[[0]]\"\nreq.httpBody = try JSONEncoder().encode(body)",o:["POST","GET","DELETE","HEAD"],a:0,out:"200 {\"result\": \"Hello\"}",e:"Gửi dữ liệu trong body để server xử lý → POST."}]},
"nw-2":{an:"URLSession là <b>người giao hàng</b>; JSONDecoder là <b>người mở hộp và xếp đồ vào đúng ngăn</b> (struct). Thiếu món nào đã ghi trong danh sách là trả cả hộp (lỗi decode).",
 real:"<b>Plant</b> (nhận diện cây): gửi ảnh, nhận JSON tên cây. Nếu server không trả <code>price</code> mà struct khai báo bắt buộc → decode lỗi.",
 ex:[
  {kind:"predict",title:"Thiếu key khi decode",code:"struct Plant: Codable { let id: Int; let name: String; let price: Double }\nlet json = #\"{\"id\": 1, \"name\": \"Rose\"}\"#.data(using: .utf8)!\nlet p = try? JSONDecoder().decode(Plant.self, from: json)\nprint(p == nil)",o:["true","false","Crash","0"],a:0,out:"true",e:"Thiếu key price → decode ném lỗi → try? trả nil. Sửa: let price: Double?"},
  {kind:"fill",title:"Gọi mạng kiểu mới",code:"let (data, response) = try [[0]] URLSession.shared.data(for: req)",o:["await","async","defer","catch"],a:0,out:"data: 512 bytes, status 200",e:"Hàm async được gọi bằng try await."}]},
"nw-3":{an:"Retry như <b>gọi điện không ai nghe máy</b>: gọi lại sau 1s, 2s, 4s chứ không gọi dồn dập. Gọi nhầm số (lỗi 4xx) thì gọi lại bao nhiêu lần cũng vô ích.",
 ex:[{kind:"predict",title:"Có nên retry?",code:"GET /v1/plants/99999  →  404 Not Found",q:"Có nên tự động thử lại request này?",o:["Có, thử lại 3 lần","Không – 404 là lỗi phía request, thử lại vẫn 404","Có, thử liên tục tới khi được","Chỉ khi có Wi-Fi"],a:1,out:"Hiện thông báo “Không tìm thấy”.",e:"Chỉ retry lỗi mạng/timeout/5xx."}]},

"as-1":{an:"Main thread là <b>thu ngân duy nhất</b> của cửa hàng. Bắt thu ngân đi kho lấy hàng (tải mạng, xử lý ảnh) thì cả hàng người đứng chờ (UI đơ). Việc nặng giao nhân viên kho (thread nền), xong đưa lại cho thu ngân báo khách (cập nhật UI).",
 real:"<b>Photo Beauty</b>: áp filter ảnh 12MP ở thread nền, xong mới gán ảnh lên màn hình ở main thread."},
"as-2":{an:"<b>Serial</b> = 1 quầy, khách lần lượt; <b>concurrent</b> = nhiều quầy cùng lúc. <b>sync</b> = đứng chờ tại quầy; <b>async</b> = để lại số điện thoại rồi đi. <b>Deadlock</b> = bạn đứng chờ… chính mình phục vụ mình.",
 real:"Code cũ của các app: tải ảnh bằng <code>DispatchQueue.global().async</code> rồi <code>DispatchQueue.main.async</code> để gán vào cell.",
 ex:[
  {kind:"predict",title:"Thứ tự in với async",code:"// đang chạy trên main thread\nprint(\"A\")\nDispatchQueue.main.async { print(\"B\") }\nprint(\"C\")",o:["A B C","A C B","B A C","A C (B không in)"],a:1,out:"A\nC\nB",e:"async xếp B vào hàng đợi main, chạy sau khi đoạn code hiện tại xong."},
  {kind:"predict",title:"sync gọi main từ main",code:"// đang chạy trên main thread\nDispatchQueue.main.sync { print(\"Hi\") }\nprint(\"Done\")",o:["Hi Done","Done Hi","Treo app (deadlock)","Chỉ in Done"],a:2,out:"(app đứng, không in gì – crash khi debug)",e:"Main chờ khối sync, khối sync chờ main rảnh → chờ nhau mãi."}]},
"as-3":{an:"<code>await</code> như đặt món ở quán có <b>thẻ rung</b>: bạn không đứng chặn quầy (không khoá thread), thẻ rung (có kết quả) thì quay lại lấy. <code>actor</code> như <b>phòng chỉ có một chìa khoá</b>: mỗi lúc chỉ một người vào sửa đồ.",
 real:"<b>Family tracker</b>: lấy vị trí của mình và của người thân song song bằng <code>async let</code>; ViewModel bản đồ đánh dấu <code>@MainActor</code>.",
 ex:[
  {kind:"predict",title:"async let chạy song song",code:"func a() async -> Int { try? await Task.sleep(for: .seconds(1)); return 1 }\nfunc b() async -> Int { try? await Task.sleep(for: .seconds(1)); return 2 }\n\nasync let x = a()\nasync let y = b()\nprint(await x + y)",q:"Mất khoảng bao lâu và in gì?",o:["~2 giây, in 3","~1 giây, in 3","~1 giây, in 12","Lỗi compile"],a:1,out:"(sau ~1 giây)\n3",e:"Hai việc chạy cùng lúc nên tổng thời gian ≈ việc lâu nhất."},
  {kind:"fill",title:"Cập nhật UI an toàn",code:"[[0]]\nfinal class FamilyMapVM: ObservableObject {\n    @Published var members: [Member] = []\n    func load() async { members = (try? await api.family()) ?? [] }\n}",o:["@MainActor","actor","@escaping","@Sendable"],a:0,out:"members luôn được gán trên main thread → không cảnh báo, UI cập nhật đúng.",e:""}]},

"me-1":{an:"Retain cycle như <b>hai người nắm chặt tay nhau giữa dòng nước</b>: không ai buông nên không ai lên bờ được. <code>weak</code> = nắm hờ, một bên rút tay ra được.",
 real:"Màn camera: <code>camera.onFrame = { self.render($0) }</code> → đóng màn mà ViewController không được giải phóng; mở/đóng 10 lần bộ nhớ tăng, máy nóng. Sửa bằng <code>[weak self]</code>.",
 ex:[
  {kind:"predict",title:"Hai object giữ nhau",code:"class A { var b: B?; deinit { print(\"A deinit\") } }\nclass B { var a: A?; deinit { print(\"B deinit\") } }\ndo {\n    let a = A(); let b = B()\n    a.b = b; b.a = a\n}\n// ra khỏi do in gì?",o:["A deinit, B deinit","Chỉ A deinit","Không in gì","Crash"],a:2,out:"(không in gì – 2 object bị leak)",e:"Hai object giữ strong nhau nên đếm không về 0."},
  {kind:"fill",title:"Phá vòng giữ",code:"class B {\n    [[0]] var a: A?\n    deinit { print(\"B deinit\") }\n}",o:["weak","strong","lazy","static"],a:0,out:"A deinit\nB deinit",e:"weak không tăng đếm tham chiếu."}]},
"me-2":{an:"Memory Graph như <b>bản đồ ai đang nắm tay ai</b>: tìm chỗ mũi tên quay vòng.",
 real:"Mở/đóng màn camera 5 lần rồi bấm Memory Graph: thấy 5 <code>CameraViewController</code> còn sống → có leak."},
"me-3":{an:"Time Profiler như <b>camera ghi lại thu ngân</b> dành thời gian vào việc gì – thấy ngay việc nào làm chậm cả hàng.",
 real:"Camera làm đẹp: đo FPS trước/sau khi chuyển sang ARKit + Metal, theo dõi <code>thermalState</code> để giảm tải khi máy nóng."},

"da-1":{an:"<b>UserDefaults</b> = giấy note dán tủ lạnh (việc nhỏ, ai cũng đọc được). <b>Keychain</b> = két sắt. <b>Core Data/Realm</b> = tủ hồ sơ nhiều ngăn có nhãn.",
 real:"<b>Cute Calendar</b>: theme đã chọn → UserDefaults; sự kiện người dùng tạo → Core Data/Realm; token đăng nhập (nếu có) → Keychain.",
 ex:[{kind:"predict",title:"Chọn nơi lưu",code:"// Refresh token đăng nhập của Family tracker\nlet refreshToken = \"eyJhbGciOi...\"",q:"Lưu ở đâu?",o:["UserDefaults","Keychain","File JSON trong Documents","Biến static"],a:1,out:"Keychain (mã hoá, an toàn)",e:""}]},
"da-2":{an:"Keychain như <b>két sắt của hệ điều hành</b>: có khoá riêng, đồ vẫn còn kể cả khi bạn dọn nhà (xoá app)."},
"da-3":{an:"Xin quyền như <b>gõ cửa nhà người khác</b>: nói rõ lý do (usage description), gõ đúng lúc cần, bị từ chối thì đừng đập cửa – chỉ đường vào Settings.",
 real:"<b>GPS Navigator</b>: chỉ xin vị trí khi bấm “Bắt đầu dẫn đường”. <b>Family tracker</b> cần “Always” → có màn giải thích trước khi xin.",
 ex:[{kind:"fill",title:"Lý do dùng camera",code:"<key>[[0]]</key>\n<string>Dùng camera để chụp ảnh làm đẹp</string>",o:["NSCameraUsageDescription","NSPhotoLibraryUsageDescription","NSMicrophoneUsageDescription","CameraPermission"],a:0,out:"Hộp thoại hệ thống: “App muốn truy cập Camera – Dùng camera để chụp ảnh làm đẹp”",e:""}]},

"fa-1":{an:"Remote Config như <b>điều khiển TV từ xa</b>: chỉnh “âm lượng quảng cáo” mà không phải đến tận nhà (ra bản mới).",
 real:"Các app studio: key <code>interstitial_every_n_actions = 3</code>; thấy đánh giá giảm thì tăng lên 5 trên Firebase, người dùng nhận ngay lần mở app sau."},
"fa-2":{an:"Ad ID test như <b>tiền giấy trong lớp học kinh doanh</b>: dùng thoải mái. Tự bấm quảng cáo thật của mình = dùng tiền giả ngoài chợ → bị phạt (khoá tài khoản).",
 ex:[{kind:"predict",title:"Bản Debug dùng ID nào?",code:"#if DEBUG\nlet unitID = TEST_UNIT_ID\n#else\nlet unitID = PRODUCTION_UNIT_ID\n#endif",q:"Bấm Run từ Xcode (Debug) thì quảng cáo hiển thị là?",o:["Quảng cáo thật, có doanh thu","Quảng cáo test, có nhãn “Test Ad”","Không hiển thị","Crash"],a:1,out:"[Test Ad] Nice job! This is a test ad.",e:""}]},
"fa-3":{an:"<code>transaction.finish()</code> như <b>ký nhận hàng</b>: không ký thì bên giao hàng (App Store) cứ quay lại giao mãi.",
 real:"<b>Ink AI Tattoo</b>: gói tuần/năm mở khoá tạo hình xăm không giới hạn; khi mở app kiểm tra <code>Transaction.currentEntitlements</code> để biết còn Pro không.",
 ex:[{kind:"predict",title:"Quên finish",code:"if case .verified(let t) = verification {\n    unlockPro()\n    // quên: await t.finish()\n}",q:"Chuyện gì xảy ra?",o:["Không sao","Giao dịch được gửi lại qua Transaction.updates ở các lần mở app sau","Bị trừ tiền 2 lần","Apple reject ngay"],a:1,out:"Transaction.updates → nhận lại cùng giao dịch",e:"Luôn finish sau khi đã mở khoá nội dung."}]},

"ar-1":{an:"MVC trong UIKit như <b>quán ăn một người</b>: ViewController vừa nấu, vừa bưng, vừa thu tiền → càng đông khách càng rối (Massive View Controller)."},
"ar-2":{an:"<b>MVVM</b> như nhà hàng: Model = kho nguyên liệu; ViewModel = bếp, nấu xong <b>đặt món lên quầy</b> (state); View = phục vụ, thấy món trên quầy thì bưng ra. Bếp không cần biết ai bưng. <b>MVP</b>: Presenter như quản lý <b>ra lệnh trực tiếp</b> “mang món này ra bàn 5”.",
 real:"<b>Family tracker</b>: <code>FamilyMapViewModel</code> giữ <code>members</code>, <code>isLoading</code>, <code>error</code>; View chỉ vẽ bản đồ theo state đó.",
 ex:[{kind:"predict",title:"Đúng MVVM chưa?",code:"@Observable final class StepsVM {\n    weak var view: StepsViewController?\n    func load() async {\n        let n = await health.todaySteps()\n        view?.label.text = \"\\(n)\"\n    }\n}",q:"Đoạn code này theo MVVM đúng chưa?",o:["Đúng MVVM","Sai – ViewModel đang điều khiển View trực tiếp (giống MVP); nên công bố state, ví dụ var today = n","Đúng MVC","Lỗi compile"],a:1,out:"Sửa: var today = 0 … today = n; View đọc vm.today",e:""}]},
"ar-3":{an:"Dependency Injection như <b>đưa nguyên liệu cho đầu bếp</b> thay vì bắt họ tự đi chợ: muốn thử món thì đưa nguyên liệu giả (mock) là xong."},

"re-1":{an:"Phát hành app như <b>xuất bản sách</b>: Bundle ID = mã ISBN; Certificate = chữ ký tác giả; Provisioning Profile = giấy phép in; TestFlight = phát bản in thử cho người đọc thử; App Review = kiểm duyệt."},
"re-3":{ex:[{kind:"predict",title:"Build number",code:"Version 1.2.0 – build 14 đã upload.\nSửa bug, upload lại cùng version 1.2.0.",q:"Build number nào hợp lệ?",o:["14","15","1.2.1","Không cần build number"],a:1,out:"Upload thành công: 1.2.0 (15)",e:"Mỗi lần upload cùng version cần build number lớn hơn."}]},
"re-4":{an:"Bị reject như <b>bị trả hồ sơ</b>: đọc kỹ lý do, sửa đúng chỗ hoặc giải trình lịch sự rồi nộp lại – không phải bị cấm."},

"de-1":{an:"<code>CVMetalTextureCache</code> như <b>băng chuyền đưa thẳng frame vào bếp GPU</b>, không bốc dỡ lại (copy) giữa chừng."},
"de-2":{an:"Lọc nhiễu mép vùng giống <b>điều hoà</b>: 26°C mới bật, 24°C mới tắt – không bật tắt liên tục quanh 25°C. Geofence 100 m: vào khi cách tâm < 90 m, ra khi > 110 m.",
 real:"<b>Family tracker / GPS Navigator</b>: GPS dao động ±20 m ở mép vùng làm báo vào/ra liên tục → dùng 2 ngưỡng và chỉ gửi server khi trạng thái thật sự đổi.",
 ex:[
  {kind:"predict",title:"Đếm số lần báo",code:"// vùng 100 m: vào khi d < 90, ra khi d > 110\n// trạng thái ban đầu: ngoài vùng\nlet distances = [105, 95, 89, 101, 108, 112]",q:"Có bao nhiêu sự kiện vào/ra được gửi?",o:["1","2","4","6"],a:1,out:"89 m → ENTER\n112 m → EXIT\n(2 sự kiện)",e:"Các điểm 101, 108 nằm giữa hai ngưỡng nên không đổi trạng thái."},
  {kind:"fill",title:"Điều kiện ra vùng",code:"if !inside && d < enterRadius {\n    inside = true;  send(.enter)\n} else if inside && d > [[0]] {\n    inside = false; send(.exit)\n}",o:["exitRadius","enterRadius","0","d"],a:0,out:"Chỉ báo EXIT khi vượt ngưỡng ra (110 m).",e:""}]},
};
