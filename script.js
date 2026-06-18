const questions = [
  {cat:'Technical',q:'NEXCUBE được mô tả chính xác nhất là gì?',o:['Một robot giáo dục lập trình sẵn','Một hệ sinh thái lab điện tử dạng module, di động và có thể mở rộng','Một phần mềm học STEM trực tuyến','Một máy đo điện chuyên nghiệp thay thế thiết bị phòng lab'],a:1},
  {cat:'Technical',q:'Giá trị kỹ thuật cốt lõi của NEXCUBE là gì?',o:['Tạo ra máy đo chính xác hơn thiết bị chuyên nghiệp','Tích hợp AI vào mọi module','Chuẩn hóa module cube, giảm dây rối, tăng tính di động và dễ sử dụng','Thay thế hoàn toàn phòng lab đại học'],a:2},
  {cat:'Technical',q:'Bus nguồn chính của hệ thống NEXCUBE trong cấu hình pin 4S2P có điện áp danh định khoảng bao nhiêu?',o:['5V','9V','14.8V','220VAC'],a:2},
  {cat:'Technical',q:'Điện áp đầy của pack Li-ion 4S2P là bao nhiêu?',o:['8.4V','12.6V','14.8V','16.8V'],a:3},
  {cat:'Technical',q:'Power Cube trong hệ thống có vai trò gì?',o:['Là module trang trí','Là nguồn cấp chính cho các functional cubes','Là module lưu trữ linh kiện','Là bộ điều khiển Wi-Fi trung tâm'],a:1},
  {cat:'Technical',q:'Cấu hình pin được dùng cho Power Cube hiện tại là gì?',o:['1S Li-ion','3S Li-ion','4S2P Li-ion','Pin AA nối tiếp'],a:2},
  {cat:'Technical',q:'Trong giai đoạn MVP, hệ thống NEXCUBE có databus giữa các module không?',o:['Có, dùng CAN bus','Có, dùng I2C','Có, dùng UART','Không, chỉ có bus nguồn và GND'],a:3},
  {cat:'Technical',q:'Connector hiện tại của hệ thống chủ yếu truyền gì?',o:['Dữ liệu cảm biến','Nguồn và mass','Tín hiệu HDMI','Tín hiệu mạng Ethernet'],a:1},
  {cat:'Technical',q:'Adapter kết nối module dùng cơ chế nào để căn chỉnh nhanh?',o:['Vít siết cố định','Nam châm hỗ trợ căn chỉnh','Keo dán công nghiệp','Dây buộc cơ khí'],a:1},
  {cat:'Technical',q:'Poka-yoke trong thiết kế NEXCUBE nhằm mục đích gì?',o:['Tăng tốc độ xử lý dữ liệu','Chống lắp sai chiều hoặc đảo cực','Tăng dung lượng pin','Giảm giá thành module đo'],a:1},
  {cat:'Technical',q:'Rủi ro kỹ thuật lớn nhất của connector là gì?',o:['Màu sắc không đồng bộ','Không kết nối được Internet','Nóng, chập chờn hoặc tăng điện trở tiếp xúc khi tải dòng lớn','Không đủ không gian để dán logo'],a:2},
  {cat:'Technical',q:'Vì sao dòng lớn qua connector là vấn đề cần kiểm tra kỹ?',o:['Vì có thể gây nhiễu Wi-Fi','Vì tổn hao I²R tại tiếp điểm có thể làm nóng connector','Vì làm màn hình tối hơn','Vì làm pin sạc nhanh hơn'],a:1},
  {cat:'Technical',q:'Với bus danh định 14.8V và giới hạn dòng 5A, công suất danh định xấp xỉ là bao nhiêu?',o:['37W','60W','74W','168W'],a:2},
  {cat:'Technical',q:'Vì sao module máy hàn cần bị giới hạn công suất trong MVP?',o:['Vì máy hàn không có giá trị giáo dục','Vì công suất cao làm tăng rủi ro nhiệt, pin và an toàn','Vì máy hàn không thể đặt trong cube','Vì máy hàn bắt buộc dùng AI'],a:1},
  {cat:'Technical',q:'OCP trong Power Cube có nghĩa là gì?',o:['Optical Control Protocol','Over-Current Protection','Output Color Profile','Online Course Platform'],a:1},
  {cat:'Technical',q:'Ngoài OCP, các cơ chế bảo vệ nào được xem là must-have nếu bán cho người dùng 16+?',o:['OTP và UVLO','Bluetooth và Wi-Fi','GPS và camera','Loa và microphone'],a:0},
  {cat:'Technical',q:'Functional Cube thường cần DC-DC riêng để làm gì?',o:['Đổi bus pin thành điện áp phù hợp cho mạch bên trong','Tạo kết nối mạng cho hệ thống','Ghi dữ liệu người dùng','Điều khiển động cơ lớn'],a:0},
  {cat:'Technical',q:'Nhóm module đo lường phù hợp MVP gồm những loại nào?',o:['Multimeter/panel meter, mini oscilloscope, component tester, logic analyzer tùy chọn','Máy CNC, máy in 3D, máy laser','Máy bay drone, camera AI, GPS','Loa, màn hình OLED, máy chiếu'],a:0},
  {cat:'Technical',q:'Professional look trong MVP chủ yếu đến từ yếu tố nào?',o:['Faceplate module phải tự thiết kế hoàn toàn','Độ khít cơ khí, mặt phẳng, ít rung lắc, routing dây gọn và tổng thể đồng nhất','Có màn hình cảm ứng lớn','Có ứng dụng điện thoại đi kèm'],a:1},
  {cat:'Technical',q:'Ba điểm kỹ thuật quyết định thành bại MVP là gì?',o:['AI, blockchain, cloud storage','Connector reliability, cơ khí đủ chắc, an toàn pin/sạc','Màu sắc, sticker, social media','Tốc độ Wi-Fi, camera, GPS'],a:1},
  {cat:'Business',q:'Vấn đề thị trường chính mà NEXCUBE muốn giải quyết là gì?',o:['Học sinh không thích công nghệ','Thiếu công cụ STEM thực hành an toàn, gọn, dễ tiếp cận và có thể mở rộng','Trường học có quá nhiều phòng lab hiện đại','Thiết bị chuyên nghiệp quá rẻ'],a:1},
  {cat:'Business',q:'NEXCUBE không định vị mình là gì?',o:['Hệ sinh thái lab điện tử di động','Công cụ học STEM thực hành','Thiết bị thay thế hoàn toàn bench instrument chuyên nghiệp','Bộ công cụ module cho học sinh, sinh viên và maker'],a:2},
  {cat:'Business',q:'Nhóm khách hàng chính giai đoạn đầu của NEXCUBE là ai?',o:['Doanh nghiệp sản xuất ô tô','Học sinh có định hướng STEM/kỹ thuật','Nhà đầu tư chứng khoán','Người dùng văn phòng phổ thông'],a:1},
  {cat:'Business',q:'Trong nhóm học sinh, ai thường là buyer chính?',o:['Học sinh','Phụ huynh','Nhà cung cấp linh kiện','Kỹ sư phòng lab'],a:1},
  {cat:'Business',q:'Với phụ huynh, NEXCUBE nên được bán như thế nào?',o:['Một món đồ chơi điện tử ngắn hạn','Một khoản đầu tư giáo dục giúp con học kỹ thuật an toàn, có định hướng nghề nghiệp','Một thiết bị giải trí','Một sản phẩm thời trang'],a:1},
  {cat:'Business',q:'Nhóm khách hàng mở rộng sau giai đoạn school là ai?',o:['Makers, DIY enthusiasts và sinh viên kỹ thuật','Người mua nội thất','Nhà hàng và khách sạn','Tài xế công nghệ'],a:0},
  {cat:'Business',q:'Đối với sinh viên kỹ thuật, NEXCUBE đóng vai trò gì?',o:['Một personal lab nhỏ gọn cho coursework, project và prototyping','Một bộ sách giáo khoa','Một app ghi chú','Một máy tính bảng học online'],a:0},
  {cat:'Business',q:'High-level concept của NEXCUBE trong report là gì?',o:['Puzzle x Electronics Learning Platform','Game x Social Media','Robot x Delivery Platform','Toy x Entertainment App'],a:0},
  {cat:'Business',q:'NEXCUBE khác low-cost no-brand equipment ở điểm nào?',o:['Rẻ hơn mọi sản phẩm nhập khẩu','Có trải nghiệm tổ chức tốt hơn, an toàn hơn, đáng tin hơn và dễ học hơn','Không cần nguồn điện','Không dùng linh kiện điện tử'],a:1},
  {cat:'Business',q:'NEXCUBE khác professional equipment ở điểm nào?',o:['Chính xác hơn Keysight/Rigol/Siglent','Tập trung vào affordability, portability và educational usability cho học sinh/sinh viên','Chỉ dùng trong nhà máy','Không có chức năng kỹ thuật'],a:1},
  {cat:'Business',q:'NEXCUBE khác DIY setup ở điểm nào?',o:['Giảm độ phức tạp setup nhưng vẫn giữ tính modular và expandable','Đòi hỏi người dùng tự thiết kế toàn bộ','Không có case','Chỉ dùng một lần rồi bỏ'],a:0},
  {cat:'Strategy',q:'Lợi thế first-mover của NEXCUBE nghĩa là gì?',o:['Là sản phẩm đầu tiên trên thế giới về mọi loại lab điện tử','Có cơ hội tạo category modular engineering workstation tại Việt Nam trước khi đối thủ trực tiếp xuất hiện','Không bao giờ bị sao chép','Không cần làm marketing'],a:1},
  {cat:'Strategy',q:'Một weakness quan trọng của NEXCUBE là gì?',o:['Không có thị trường giáo dục','Initial cost có thể cao hơn mua từng món standalone rẻ','Không có khả năng mở rộng module','Không có giá trị học tập'],a:1},
  {cat:'Strategy',q:'Threat lớn từ thị trường là gì?',o:['Không có ai bán linh kiện điện tử','Low-cost imports tạo áp lực giá','Phụ huynh không bao giờ mua sản phẩm giáo dục','STEM không còn được quan tâm'],a:1},
  {cat:'Strategy',q:'Opportunity quan trọng của NEXCUBE là gì?',o:['Xu hướng STEM, AI, tự động hóa và phát triển nhân lực kỹ thuật tại Việt Nam','Thị trường giảm nhu cầu kỹ thuật','Không cần giáo dục thực hành','Thiết bị điện tử không còn được sử dụng'],a:0},
  {cat:'Go-to-market',q:'Kênh bán hàng online ngắn hạn của NEXCUBE gồm gì?',o:['Website, Shopee Mall, Facebook','Chợ truyền thống','Đại lý ô tô','Sàn bất động sản'],a:0},
  {cat:'Go-to-market',q:'Kênh awareness phù hợp với NEXCUBE gồm gì?',o:['TikTok, STEM workshops, competition sponsorships, social media content','Radio nông nghiệp','Catalogue bất động sản','Hội chợ thực phẩm'],a:0},
  {cat:'Finance',q:'Revenue stream hiện tại/dự kiến gần của NEXCUBE là gì?',o:['Starter Kits, Cube Modules, Expansion Accessories, D2C sales','Bán quảng cáo trong game','Phí vận chuyển hàng hóa quốc tế','Bán dữ liệu người dùng'],a:0},
  {cat:'Finance',q:'Revenue stream tương lai có thể gồm gì?',o:['Educational packages, workshop/training programs, licensing và educational partnerships','Bán vé xem phim','Dịch vụ taxi','Kinh doanh đồ ăn nhanh'],a:0},
  {cat:'Finance',q:'Cost structure biến đổi của NEXCUBE gồm gì?',o:['Manufacturing, material/components, logistics, performance marketing, warranty/returns','Tiền thuê sân bóng','Vé máy bay cá nhân','Chi phí giải trí nội bộ'],a:0},
  {cat:'Metrics',q:'KPI marketing/sales phù hợp cho NEXCUBE là gì?',o:['Reach, conversion, sales volume, repeat purchase, tutorial engagement','Số lần đổi logo','Số lượng meme nội bộ','Số lần họp không có biên bản'],a:0},
  {cat:'Market',q:'TAM của NEXCUBE trong report được ước tính như thế nào?',o:['Chỉ gồm 100 người dùng đầu tiên','Trên 10 triệu learner có liên quan đến STEM/kỹ thuật hoặc pathway kỹ thuật','Toàn bộ dân số Việt Nam','Chỉ gồm sinh viên HCMUT'],a:1},
  {cat:'Market',q:'SAM ban đầu của NEXCUBE được ước tính khoảng bao nhiêu?',o:['1-2 triệu users nationwide','10 người','100 triệu người','500 người'],a:0},
  {cat:'Market',q:'SOM 3 năm đầu nếu capture 0.5-2% SAM là khoảng bao nhiêu users?',o:['50-100 users','500-1,000 users','5,000-40,000 users','1-2 triệu users'],a:2},
  {cat:'Impact',q:'NEXCUBE đóng góp xã hội chủ yếu qua hướng nào?',o:['STEM education, practical skill development và environmental responsibility','Giải trí ngắn hạn','Thay thế giáo viên','Tăng tiêu thụ nhựa dùng một lần'],a:0},
  {cat:'Impact',q:'NEXCUBE đóng góp môi trường bằng cách nào?',o:['Khuyến khích thay toàn bộ sản phẩm liên tục','Modular upgrading, repair/replacement từng module và hướng tới vật liệu tái chế/bền vững','Dùng nhựa một lần','Không quan tâm vòng đời sản phẩm'],a:1},
  {cat:'Strategy',q:'Chiến lược pay-as-you-grow nghĩa là gì?',o:['Người dùng phải mua full system ngay từ đầu','Người dùng bắt đầu bằng starter bundle rồi nâng cấp module dần theo trình độ','Người dùng thuê theo giờ','Người dùng không được nâng cấp'],a:1},
  {cat:'Roadmap',q:'Phase 1 trong roadmap BKI tập trung vào gì?',o:['Product development, validation và early partnerships','IPO ngay lập tức','Mở nhà máy toàn cầu','Chỉ làm social media, không làm prototype'],a:0},
  {cat:'Ecosystem',q:'Mục tiêu của NEXCUBE Project Hub là gì?',o:['Chỉ để bán hàng flash sale','Cung cấp tutorial, guided experiments, engineering challenges, troubleshooting và learning paths','Thay thế phần cứng','Lưu trữ ảnh cá nhân'],a:1},
  {cat:'Team',q:'Vai trò của R&D trong team NEXCUBE gồm gì?',o:['Lead thiết kế điện, circuit prototyping, safety features và nghiên cứu vật liệu bền vững','Chỉ đăng bài TikTok','Chỉ làm kế toán','Chỉ phụ trách bán hàng offline'],a:0}
];

const form = document.getElementById('quizForm');
const result = document.getElementById('result');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const reviewBtn = document.getElementById('reviewBtn');

function renderQuiz() {
  form.innerHTML = questions.map((item, index) => `
    <article class="question" data-index="${index}">
      <h3><span class="tag">${item.cat}</span>Câu ${index + 1}. ${item.q}</h3>
      <div class="options">
        ${item.o.map((option, optionIndex) => `
          <label class="option" data-option="${optionIndex}">
            <input type="radio" name="q${index}" value="${optionIndex}" />
            <span>${String.fromCharCode(65 + optionIndex)}. ${option}</span>
          </label>
        `).join('')}
      </div>
      <p class="explain">Đáp án đúng: <strong>${String.fromCharCode(65 + item.a)}. ${item.o[item.a]}</strong></p>
    </article>
  `).join('');
}

function updateProgress() {
  let answered = 0;
  questions.forEach((_, index) => {
    if (document.querySelector(`input[name="q${index}"]:checked`)) answered++;
  });
  progressText.textContent = `${answered}/${questions.length} câu đã chọn`;
  progressBar.style.width = `${answered / questions.length * 100}%`;
}

function gradeQuiz() {
  const name = document.getElementById('studentName').value.trim();
  if (!name) {
    alert('Vui lòng nhập tên người làm trước khi chấm điểm.');
    document.getElementById('studentName').focus();
    return;
  }

  let score = 0;
  let unanswered = 0;

  document.querySelectorAll('.option').forEach(el => el.classList.remove('correct', 'wrong'));

  questions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    const qEl = document.querySelector(`.question[data-index="${index}"]`);
    const correctEl = qEl.querySelector(`.option[data-option="${item.a}"]`);
    correctEl.classList.add('correct');

    if (!selected) {
      unanswered++;
      return;
    }
    const selectedIndex = Number(selected.value);
    if (selectedIndex === item.a) {
      score++;
    } else {
      qEl.querySelector(`.option[data-option="${selectedIndex}"]`).classList.add('wrong');
    }
  });

  const percent = Math.round(score / questions.length * 100);
  let level = 'Cần đọc lại report và thống nhất lại tư duy sản phẩm.';
  let className = 'bad';
  if (score >= 45) { level = 'Hiểu rất tốt, có thể đại diện team trả lời pitching/Q&A.'; className = 'ok'; }
  else if (score >= 38) { level = 'Hiểu tốt, cần ôn thêm phần technical hoặc market.'; className = 'ok'; }
  else if (score >= 30) { level = 'Hiểu mức cơ bản, chưa đủ chắc để trả lời phản biện sâu.'; className = 'warn'; }

  result.className = `result card ${className}`;
  result.innerHTML = `
    <h2>Kết quả của ${escapeHtml(name)}</h2>
    <div class="score">${score}/${questions.length}</div>
    <p><strong>Tỷ lệ đúng:</strong> ${percent}%</p>
    <p><strong>Số câu chưa chọn:</strong> ${unanswered}</p>
    <p><strong>Đánh giá:</strong> ${level}</p>
  `;
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, tag => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[tag]));
}

function resetQuiz() {
  form.reset();
  result.className = 'result card hidden';
  document.body.classList.remove('show-answers');
  document.querySelectorAll('.option').forEach(el => el.classList.remove('correct', 'wrong'));
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

renderQuiz();
form.addEventListener('change', updateProgress);
document.getElementById('submitBtn').addEventListener('click', gradeQuiz);
document.getElementById('resetBtn').addEventListener('click', resetQuiz);
reviewBtn.addEventListener('click', () => document.body.classList.toggle('show-answers'));
updateProgress();
