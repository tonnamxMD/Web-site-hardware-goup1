// Mỗi khóa: [Tiếng Việt, English, ພາສາລາວ]. Sửa bản dịch tại đây.
const T = {
n1:["Tổng quan","Overview","ພາບລວມ"],n2:["CPU","CPU","CPU"],n3:["Bộ nhớ","Memory","ໜ່ວຍຄວາມຈຳ"],
n4:["Lưu trữ","Storage","ການເກັບຂໍ້ມູນ"],n5:["Linh kiện khác","Other parts","ອຸປະກອນອື່ນ"],n6:["Nhóm","Team","ກຸ່ມ"],
title:["Tìm hiểu về hệ thống phần cứng máy tính","Understanding computer hardware systems","ເຮັດຄວາມເຂົ້າໃຈລະບົບຮາດແວຄອມພິວເຕີ"],
sub:["Nhập môn tin học · Bài tập giữa kỳ","Introduction to Informatics · Midterm project","ວິຊາແນະນຳຄອມພິວເຕີ · ໂຄງການກາງພາກ"],
dIn:["Nhập","Input","ນຳເຂົ້າ"],dOut:["Xuất","Output","ສົ່ງອອກ"],dMem:["Bộ nhớ","Memory","ຄວາມຈຳ"],
s1h:["Tổng quan","Overview","ພາບລວມ"],
s1p:["Phần cứng (hardware) là toàn bộ linh kiện vật lý của máy tính. Theo mô hình Von Neumann, dữ liệu đi vào từ thiết bị nhập, được CPU xử lý cùng bộ nhớ, rồi xuất ra thiết bị xuất.",
"Hardware is every physical component of a computer. In the Von Neumann model, data enters through input devices, is processed by the CPU together with memory, and leaves through output devices.",
"ຮາດແວ (hardware) ຄືອຸປະກອນທີ່ຈັບຕ້ອງໄດ້ທັງໝົດຂອງຄອມພິວເຕີ. ຕາມແບບ Von Neumann ຂໍ້ມູນເຂົ້າທາງອຸປະກອນນຳເຂົ້າ, CPU ປະມວນຜົນຮ່ວມກັບໜ່ວຍຄວາມຈຳ ແລ້ວສົ່ງອອກທາງອຸປະກອນສົ່ງອອກ."],
s2h:["CPU – bộ xử lý trung tâm","CPU – the central processing unit","CPU – ໜ່ວຍປະມວນຜົນກາງ"],
s2p:["CPU thực hiện lệnh và phép tính, được xem là “bộ não” của máy. Tốc độ đo bằng GHz; nhiều nhân (core) và luồng (thread) giúp làm nhiều việc cùng lúc. Hai hãng phổ biến là Intel và AMD.",
"The CPU executes instructions and calculations and is often called the computer’s “brain”. Speed is measured in GHz; more cores and threads let it do several jobs at once. Intel and AMD are the two best-known makers.",
"CPU ເຮັດຄຳສັ່ງ ແລະ ການຄິດໄລ່, ຖືວ່າເປັນ “ສະໝອງ” ຂອງເຄື່ອງ. ຄວາມໄວວັດເປັນ GHz; ຫຼາຍ core ແລະ thread ຊ່ວຍເຮັດຫຼາຍວຽກພ້ອມກັນ. ຍີ່ຫໍ້ທີ່ນິຍົມແມ່ນ Intel ແລະ AMD."],
s3h:["Bộ nhớ","Memory","ໜ່ວຍຄວາມຈຳ"],
s3p:["RAM lưu tạm dữ liệu đang dùng và mất dữ liệu khi tắt máy. ROM giữ chương trình khởi động và không mất khi tắt điện. Cache là bộ nhớ nhỏ, rất nhanh, nằm gần CPU. Dung lượng được đo bằng các đơn vị sau:",
"RAM temporarily holds data in use and loses it when the power is off. ROM keeps startup programs and survives power loss. Cache is a small, very fast memory close to the CPU. Capacity is measured in these units:",
"RAM ເກັບຂໍ້ມູນທີ່ກຳລັງໃຊ້ຊົ່ວຄາວ ແລະ ຂໍ້ມູນຫາຍເມື່ອປິດເຄື່ອງ. ROM ເກັບໂປຣແກຣມເລີ່ມຕົ້ນ ແລະ ບໍ່ຫາຍເມື່ອປິດໄຟ. Cache ເປັນຄວາມຈຳນ້ອຍທີ່ໄວຫຼາຍ ຢູ່ໃກ້ CPU. ຄວາມຈຸວັດດ້ວຍຫົວໜ່ວຍເຫຼົ່ານີ້:"],
unit:["Đơn vị","Unit","ຫົວໜ່ວຍ"],eq:["Quy đổi","Equals","ເທົ່າກັບ"],
s4h:["Thiết bị lưu trữ","Storage devices","ອຸປະກອນເກັບຂໍ້ມູນ"],
s4p:["Ổ lưu trữ giữ hệ điều hành và tệp lâu dài, kể cả khi tắt máy. So sánh HDD và SSD:",
"Storage keeps the operating system and files permanently, even when powered off. HDD compared with SSD:",
"ອຸປະກອນເກັບຂໍ້ມູນເກັບລະບົບປະຕິບັດການ ແລະ ໄຟລ໌ຖາວອນ ເຖິງປິດເຄື່ອງ. ປຽບທຽບ HDD ແລະ SSD:"],
crit:["Tiêu chí","Criterion","ເກນ"],
c1:["Nguyên lý","How it works","ຫຼັກການ"],
h1:["Đĩa từ quay, đầu đọc cơ học","Spinning magnetic disks, mechanical head","ແຜ່ນແມ່ເຫຼັກໝູນ, ຫົວອ່ານກົນຈັກ"],
d1:["Chip nhớ flash, không có bộ phận chuyển động","Flash memory chips, no moving parts","ຊິບຄວາມຈຳ flash, ບໍ່ມີສ່ວນເຄື່ອນໄຫວ"],
c2:["Tốc độ","Speed","ຄວາມໄວ"],h2:["Chậm hơn","Slower","ຊ້າກວ່າ"],d2:["Nhanh hơn nhiều","Much faster","ໄວກວ່າຫຼາຍ"],
c3:["Độ ồn và độ bền","Noise and durability","ສຽງ ແລະ ຄວາມທົນທານ"],
h3:["Có tiếng ồn, dễ hỏng khi va đập","Audible, easier to damage if dropped","ມີສຽງ, ເສຍງ່າຍເມື່ອຖືກກະທົບ"],
d3:["Im lặng, chịu va đập tốt hơn","Silent, handles shocks better","ງຽບ, ທົນການກະທົບໄດ້ດີກວ່າ"],
c4:["Giá mỗi GB","Price per GB","ລາຄາຕໍ່ GB"],h4:["Rẻ hơn","Cheaper","ຖືກກວ່າ"],d4:["Thường đắt hơn","Usually pricier","ມັກແພງກວ່າ"],
s5h:["Bo mạch chủ, GPU, nguồn, thiết bị vào/ra","Mainboard, GPU, PSU, I/O devices","ແຜງວົງຈອນຫຼັກ, GPU, ແຫຼ່ງຈ່າຍໄຟ, ອຸປະກອນເຂົ້າ/ອອກ"],
mbh:["Bo mạch chủ (Mainboard)","Mainboard","ແຜງວົງຈອນຫຼັກ (Mainboard)"],
mbp:["Tấm mạch lớn nhất, nơi CPU, RAM và ổ lưu trữ được cắm vào và liên lạc với nhau.","The main circuit board where the CPU, RAM and drives plug in and talk to each other.","ແຜ່ນວົງຈອນໃຫຍ່ທີ່ສຸດ ບ່ອນ CPU, RAM ແລະ ໄດຣຟ໌ສຽບເຂົ້າ ແລະ ສື່ສານກັນ."],
gph:["Card đồ họa (GPU)","Graphics card (GPU)","ກາດຈໍພາບ (GPU)"],
gpp:["Xử lý hình ảnh, cần cho game, thiết kế, video. Máy văn phòng thường dùng GPU tích hợp trong CPU.","Handles graphics for games, design and video. Office PCs often use a GPU built into the CPU.","ປະມວນຜົນຮູບພາບ ສຳລັບເກມ, ອອກແບບ, ວິດີໂອ. ເຄື່ອງຫ້ອງການມັກໃຊ້ GPU ທີ່ຢູ່ໃນ CPU."],
puh:["Nguồn (PSU)","Power supply (PSU)","ແຫຼ່ງຈ່າຍໄຟ (PSU)"],
pup:["Đổi điện xoay chiều từ ổ cắm thành điện một chiều cấp cho linh kiện.","Converts AC from the wall outlet into DC for the components.","ປ່ຽນໄຟສະຫຼັບຈາກເຕົ້າສຽບເປັນໄຟກະແສຕັ້ງ ເພື່ອຈ່າຍໃຫ້ອຸປະກອນ."],
ioh:["Thiết bị vào/ra","Input/output devices","ອຸປະກອນເຂົ້າ/ອອກ"],
iop:["Vào: bàn phím, chuột, micro. Ra: màn hình, máy in, loa.","Input: keyboard, mouse, microphone. Output: monitor, printer, speakers.","ນຳເຂົ້າ: ແປ້ນພິມ, ເມົ້າ, ໄມໂຄຣໂຟນ. ສົ່ງອອກ: ຈໍພາບ, ເຄື່ອງພິມ, ລຳໂພງ."],
s6h:["Nhóm thực hiện","Our team","ກຸ່ມຜູ້ຈັດທຳ"],
t1:["Tên nhóm","Group name","ຊື່ກຸ່ມ"],t2:["Thành viên","Members","ສະມາຊິກ"],t3:["Giảng viên","Instructor","ອາຈານ"],t4:["Trường / Lớp","University / Class","ມະຫາວິທະຍາໄລ / ຫ້ອງ"],
refh:["Tài liệu tham khảo","References","ເອກະສານອ້າງອີງ"],
refp:["[Thêm nguồn: giáo trình, website, tác giả, ngày truy cập]","[Add sources: textbook, website, author, access date]","[ເພີ່ມແຫຼ່ງ: ປຶ້ມ, ເວັບໄຊ, ຜູ້ຂຽນ, ວັນທີເຂົ້າເບິ່ງ]"],
foot:["© Bài tập giữa kỳ · Nhập môn tin học","© Midterm project · Introduction to Informatics","© ໂຄງການກາງພາກ · ວິຊາແນະນຳຄອມພິວເຕີ"]
};
const L = ["vi","en","lo"];
function setLang(l){
  const i = L.indexOf(l); if(i<0) return;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(e=>{const v=T[e.dataset.i18n]; if(v) e.textContent=v[i];});
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lang===l));
  document.title = T.title[i];
  try{localStorage.setItem("lang",l);}catch(e){}
}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
let s="vi"; try{s=localStorage.getItem("lang")||"vi";}catch(e){}
setLang(s);
