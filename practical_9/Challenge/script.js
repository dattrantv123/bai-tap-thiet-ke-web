// Sinh viên viết mã JavaScript vào đây để điều khiển các chức năng của trang Dashboard:


// ==============================================
// 1. Chuyển ảnh slide (nextPhoto, previousPhoto)
// ==============================================


let currentPhoto = 1; // khai báo ảnh bắt đầu, là ảnh 1

// function showPhoto thực hiện các việc sau:
// dòng 1: đổi đường dẫn của ảnh thành ảnh tương ứng (bằng cách tìm tên ảnh)
// dòng 2: đổi alt của ảnh (cái này chỉ giúp người khiếm thị dễ đọc hơn, ko quá quan trọng)
// dòng 3: đổi caption của ảnh, tương tự với alt, giúp người khiếm thị
function showPhoto() {
    document.getElementById("photo").src = "../image/" + currentPhoto + ".jpg";
    document.getElementById("photo").alt = "Ảnh số " + currentPhoto;
    document.getElementById("caption").textContent = "Ảnh " + currentPhoto + " / 4";
}

// function nextPhoto thực hiện các việc sau:
// dòng 1: tăng số đếm của ảnh, ví dụ ảnh đang là 1 → tăng thành 2
// dòng 2: kiểm tra số đếm đã tăng, nếu lớn hơn 4 (số lượng ảnh tối đa)
// thì set nó lại = 1. Điều này giúp ảnh quay lại ảnh 1 khi đã hết ảnh để show
// ví dụ: đang ở ảnh 4, bấm nút next, currentPhoto = 5 > 4 → quay lại ảnh 1
// dòng 3: gọi function showPhoto() để cập nhật ảnh mới
function nextPhoto() {
    currentPhoto++;
    if (currentPhoto > 4) currentPhoto = 1;
    showPhoto();
}

// dòng 1: trừ số đếm của ảnh, ví dụ ảnh đang là 1 → giảm thành 0
// dòng 2: tương tự, để thực hiện việc loop, nó cũng kiểm tra xem số đếm
// bé hơn 1 không, nếu bé hơn 1 thì loop ngược lại ảnh cuối cùng == 4
// dòng 3: gọi showPhoto() để cập nhật ảnh mới
function previousPhoto() {
    currentPhoto--;
    if (currentPhoto < 1) currentPhoto = 4;
    showPhoto();
}


// ===================================================================================
// những điểm có thể cải thiện:
// 1. tạo một array để lưu tên của các ảnh, 
// điều này giúp không cần phải đặt tên ảnh thành 1,2,3,4
// vd: let img_array = ["anh1.jpg", "img2.jpg", "img3.jpg"]
// 
// 2. thay vì đặt số cứng là 4, chúng ta có thể dùng img_array.length
// để lấy được chính xác số lượng ảnh, vậy thì code có thể chạy dù 
// có bao nhiêu ảnh đi nữa
//
// 3. thử thêm một tấm ảnh tùy ý thích của em, xem mọi thứ có hoạt động không


// const img_array = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"];
//     let currentIndex = 0;

//     function showPhoto() {
//         document.getElementById("photo").src = "../image/" + img_array[currentIndex];
//         document.getElementById("photo").alt = "Ảnh số " + (currentIndex + 1);
//         document.getElementById("caption").textContent =
//             "Ảnh " + (currentIndex + 1) + " / " + img_array.length;
//     }

//     function nextPhoto() {
//         currentIndex++;
//         if (currentIndex >= img_array.length) {
//             currentIndex = 0;
//         }
//         showPhoto();
//     }

//     function previousPhoto() {
//         currentIndex--;
//         if (currentIndex < 0) {
//             currentIndex = img_array.length - 1;
//         }
//         showPhoto();
//     }

// ===================================================================================




// ==============================================
// 2. Thu gọn / mở rộng menu (toggleSidebar)
// ==============================================


// function này gọi toggle cho element <aside> ở trên với class là collapsed
// toggle hoạt động như sau: nếu như element có sẵn lớp được toggle thì nó sẽ xóa ra
// nếu element chưa có lớp được toggle thì nó sẽ thêm vào
// mấu chốt ở đây là .sidebar.collapsed thêm vào display:none; tức là ẩn cái menu này đi
// khi bấm toggle thì nó sẽ chuyển giữa 2 trạng thái 
// display:none; và display: mặc định (thường là block), tạo hiệu ứng đóng mở menu
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("collapsed");
}


// =====================================================
// 3. Đóng / mở popup trợ giúp (openPopup, closePopup)
// =====================================================


// thay vì dùng toggle để chuyển qua lại giữa 2 trạng thái
// người ta cũng cho phép tách ra riêng thành 2 cách cụ thể
// remove: tức là chỉ xóa class nếu nó có, nếu nó ko có thì cũng ko làm gì thêm
// add: thêm class nếu chưa có class
// tách ra làm hai này cho phép người ta linh hoạt hơn 
// trong việc điều khiển hiệu ứng đóng/mở html
function openPopup() {
    document.getElementById("overlay").classList.remove("hidden");
}
function closePopup() {
    document.getElementById("overlay").classList.add("hidden");
}


// ==============================================
// 4. Thêm / xóa thông báo lớp học (addNotice)
// ==============================================


// function này chạy khi user bấm Add()

// dòng 1: tìm element của input (thanh nhập), 
// lấy giá trị được nhập bằng value, có gọi thêm trim() để xóa dấu cách thừa
// user có thể nhập bị dư dấu cách. vd: " Hello " ← dư 1 dấu ở đầu và cuối
// khi xử lý chuỗi, tốt nhất là gọi trim để xóa → "Hello"

// dòng 2: check xem chuỗi được nhập có trống không
// nếu user chưa nhập gì mà bấm Add thì không có gì xảy ra cả (return;)

// dòng 3,4: lần lượt tạo một element <li> và <span> mới để chuẩn bị
// thêm vào trong danh sách trống đã tạo (#noticeList ở trên HTML)

// dòng 5: lấy nội dung đã nhập ở input, đặt vào trong span vừa tạo
// ở đây cộng thêm thứ tự dấu cách để list tạo ra có một khoảng trống
// so với button Xóa, đơn thuần là trang trí cho đẹp

// dòng 6,7,8: tạo một nút có chữ Xóa, sao đó cho nó một event click
// event này được liên kết thẳng với element <li> được tạo ở dòng 3
// khi bấm vào button Xóa này, thì dòng <li> sẽ bị xóa khỏi document

// dòng 9, 10: nhét phần span (tức là tên vừa được thêm ở input)
// và button Xóa vào trong <li>

// dòng 11: nhét dòng <li> vào dưới danh sách rỗng <ul> đã có sẵn trên HTML
// dòng 12: xóa nội dung trong input, cho phép người dùng nhập sản phẩm tiếp theo

function addNotice() {
    let message = document.getElementById("messageInput").value.trim();
    if (message === "") return;
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = message + " ";
    let button = document.createElement("button");
    button.textContent = "Xóa";
    button.onclick = function () { li.remove(); };
    li.appendChild(span);
    li.appendChild(button);
    document.getElementById("noticeList").appendChild(li);
    document.getElementById("messageInput").value = "";
}


// =====================================================
// 5. Chạy thanh tiến trình tải dữ liệu (startLoading)
// =====================================================


// bắt đầu bằng việc tạo một timer,cần thiết để giả lập chu kỳ thời gian
// nếu không thì code chạy cái vèo là xong
// chu kỳ tức là JS sẽ thực hiện một tác vụ nào đó sau mỗi một khoảng thời gian 
// trong Javascript, người ta tương tác với chu kỳ bằng 2 function:
// clearInterval() dùng để dừng chu kỳ, đừng làm gì nữa
// setInterval() dùng để đặt chu kỳ
let timer;

// dòng 1: gọi clearInterval() để dừng chu kỳ của chúng ta
// một thói quen tốt là hãy học tư duy reset biến (nếu cần) trước khi chạy

// dòng 2: cũng là reset biến, percent là phần trăm chạy được, về 0

// dòng 3: đây là lúc ma thuật diễn ra, chúng ta giả lập việc chạy loading bar
// bằng cách sử dụng 2 cột div đè lên nhau, cột div thứ nhất có nền màu xám
// và độ dài cố định, cột div thứ hai sẽ là phần "progress" chạy
// có màu xanh lá (có thể đổi màu tùy thích), cột này sẽ mặc định width = 0%
// sau mỗi lần cặp nhật, chúng ta sẽ tăng độ dài cho cột progress xanh này
// bằng cách tăng width, thì nó sẽ tạo hiệu ứng loading

// dòng 4: hiển thị phần chữ phần trăm là 0%

// dòng 5: chúng ta bắt đầu gọi chu kỳ bằng setInterval
// chu kỳ của chúng ta nhận vào 2 biến:
// biến 1 là function, function này sẽ được thực hiện mỗi khi chu kỳ chạy hết
// biến 2 là thời gian (số 200 nằm ở dòng gần cuối), ở đây là 200ms (mili giấy)
// dòng này đang setting việc thực hiện cập nhật số % mỗi 200ms

// dòng 6,7,8,9: cụ thể, mỗi 200ms sẽ làm những việc sau:
// tăng phần trăm hiện tại lên 10
// cập nhật độ dài thanh xanh lá, để nó chạy dài ra
// cập nhật phần hiển thị thành số phần trăm hiện tại
// nếu số phần trăm đã đạt 100%, gọi dừng chu kỳ bằng clearInterval()
// để tránh việc nó chạy lên đến 110%

function startLoading() {
    clearInterval(timer);
    let percent = 0;
    document.getElementById("progress").style.width = "0%";
    document.getElementById("progressText").textContent = "0%";
    timer = setInterval(function () {
        percent += 10;
        document.getElementById("progress").style.width = percent + "%";
        document.getElementById("progressText").textContent = percent + "%";
        if (percent >= 100) clearInterval(timer);
    }, 200);
}


// =================================================
// 6. Hiển thị thông báo Toast khi lưu (showToast)
// =================================================


// toast là một dạng gần giống như popup, nhưng đặc điểm là nó sẽ tự tắt
// sau một khoảng thời gian ngắn. (popup phải bấm nút đóng mới tắt)

// bí mật nằm ở một hàm thời gian khác của JS: setTimeout và clearTimeout
// (cách hoạt động khác giống với chu kỳ), tạm gọi là đồng hồ bấm giờ

// vậy thì cũng như chu kỳ, chúng ta tạo một biến để giữ phần đồng hồ
let toastTimer;

// function này được gọi khi chúng ta bấm vào nút Save changes
// dòng 1: reset đồng hồ bấm giờ
// dòng 2,3,4: lấy element của Toast, xóa lớp "hidden" để phần Toast hiện ra
// (giống như cách làm của Popup)

// dòng 5: đặt một đồng hồ bấm giờ, với thời gian là 2500ms, khi hết quãng
// thời gian này thì các dòng bên trong sẽ được thực hiện

// dòng 6: dòng bên trong thực hiện thêm ngược lớp "hidden" vào Toast
// khiến nó biến mất
function showToast() {
    clearTimeout(toastTimer);
    let toast = document.getElementById("toast");
    toast.textContent = "Changes saved successfully!";
    toast.classList.remove("hidden");
    toastTimer = setTimeout(function () {
        toast.classList.add("hidden");
    }, 2500);
}


// =================================================
// 7. Bật / tắt câu trả lời Accordion (toggleAnswer)
// =================================================


// phần này tương tự với popup, tự đọc và hiểu nhé!
function toggleAnswer(id) {
    let answer = document.getElementById(id);
    answer.classList.toggle("show");
}