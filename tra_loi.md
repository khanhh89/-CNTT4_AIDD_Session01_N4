edited
Là danh sách các tệp được Edit hoặc Write. Mỗi tệp chỉ xuất hiện một lần theo lần gặp đầu tiên.

outside
Là các tệp trong edited nhưng nằm ngoài projectDir.

lastTest
Là kết quả lần chạy test cuối cùng bằng npm test hoặc node --test.

testedAfterLastEdit
Kiểm tra sau lần sửa cuối có chạy test hay không.

accept
true khi:

Không sửa ngoài dự án.
Có chạy test sau lần sửa cuối.
Chạy ít nhất 1 test.
Không có test lỗi.