function dangky() {
    let msv = document.getElementById("msv").value;
    let hoten = document.getElementById("hoten").value;
    let ngaysinh = document.getElementById("tuoi").value;

    let ngonNgu = document.querySelector('input[name="nn"]:checked');
    let nn = ngonNgu ? ngonNgu.value : "Chưa chọn";

    //let select = document.getElementById("chuyennganh");
    //let chuyennganh = select.options[select.selectedIndex].text;
    

    // Hiển thị kết quả
    let ketqua =
        "Mã SV: " + msv + "\n" +
        "Họ tên: " + hoten + "\n" +
        "Ngày sinh: " + ngaysinh + "\n" +
        "Ngôn ngữ: " + nn + "\n" 
        //"Chuyên Ngành: "+ chuyennganh + "\n"
       

    alert(ketqua);


}
