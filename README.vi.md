<img src="docs/icon.svg" width="80" alt="">

# MeterReader

[English](README.md) · **Tiếng Việt**

**Chụp đồng hồ, biết ngay tiền điện nước.** App đọc số trên công tơ điện hoặc đồng hồ nước, trừ đi số cũ rồi tính ra tiền. Miễn phí, không cần mạng.

### [⬇ Tải app cho Android](https://github.com/phamngocduy98/MeterReader-app/releases/latest/download/MeterReader.apk)

Khoảng 50 MB, cần Android 8 trở lên. App dùng tiếng Anh. Trước khi tải nhớ xem app có [đọc được đồng hồ nhà bạn](#đọc-được-đồng-hồ-nào) không. Có cả [trang giới thiệu](https://phamngocduy98.github.io/MeterReader-app/vi.html) nữa.

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="images/home.webp" width="240" alt="Màn hình chính: tháng 12 hết 1.097.637 ₫, kèm số điện và số nước đã dùng."><br>Tháng này hết bao nhiêu</td>
    <td align="center" valign="top" width="33%"><img src="images/usage.webp" width="240" alt="Màn hình Usage: số điện dùng mỗi ngày trong 14 ngày."><br>Hôm nào dùng nhiều</td>
    <td align="center" valign="top" width="33%"><img src="images/bills.webp" width="240" alt="Màn hình Bills: tiền điện nước mấy tháng gần đây, và cách tính tháng 12."><br>Có tốn hơn tháng trước không</td>
  </tr>
</table>

## Dùng thế nào?

Ví dụ với đồng hồ nước:

<table>
  <tr>
    <td align="center" valign="top" width="33%"><picture><source media="(prefers-color-scheme: dark)" srcset="images/photo-dark.webp"><img src="images/photo-light.webp" width="240" alt="Hình vẽ đồng hồ nước, mặt số 00113, nằm trong khung chụp."></picture><br><b>1. Chụp một tấm</b><br>Điện hay nước, app tự biết.</td>
    <td align="center" valign="top" width="33%"><picture><source media="(prefers-color-scheme: dark)" srcset="images/number-vi-dark.webp"><img src="images/number-vi-light.webp" width="240" alt="App đánh dấu các chữ số với ba kim đỏ, rồi ghi ra 00113,596 m³."></picture><br><b>2. App đọc số</b><br>Có sai thì sửa lại rồi mới lưu.</td>
    <td align="center" valign="top" width="33%"><picture><source media="(prefers-color-scheme: dark)" srcset="images/bill-vi-dark.webp"><img src="images/bill-vi-light.webp" width="240" alt="Số mới 113,596 m³, số cũ 111,596 m³, đã dùng 2 khối, giá 30.000 ₫/khối, tiền nước 60.000 ₫."></picture><br><b>3. Ra số tiền</b><br>Số mới trừ số cũ, nhân với giá.</td>
  </tr>
</table>

Ảnh mờ quá thì app sẽ bảo bạn xem lại số hoặc chụp tấm khác. Lau mặt kính trước khi chụp là dễ đọc hơn hẳn.

Ngoài ra còn:

- xem theo ngày, theo tuần hay theo tháng
- tự nhập giá, hoặc lấy giá bậc thang của EVN
- có nhiều phòng thì mỗi phòng tính riêng
- chọn ảnh cũ trong máy, hoặc gõ số trên hóa đơn tháng trước

## Đọc được đồng hồ nào?

| | Loại ghi trên mặt đồng hồ |
|---|---|
| Nước | PDM 053-2012 |
| Điện | Pansong PDM 151-2012 (PS177) |

Chỉ hai loại này thôi. Mỗi loại mình mới thử đúng một cái, nên đồng hồ nhà bạn có cùng loại cũng chưa chắc đọc được.

## Cài app

1. Dùng điện thoại tải [MeterReader.apk](https://github.com/phamngocduy98/MeterReader-app/releases/latest/download/MeterReader.apk).
2. Mở file vừa tải. App không có trên CH Play nên máy sẽ hỏi có cho cài không.
3. Bấm **Cài đặt**.

Cần máy Android 8 trở lên, chip ARM 64-bit. Có bản mới thì tải về cài đè lên, số đã lưu vẫn còn.

## Dữ liệu chỉ nằm trong máy

App không vào mạng được, nên ảnh với số không gửi đi đâu cả. Cũng vì vậy mà không có bản sao nào: xóa app là mất hết.
