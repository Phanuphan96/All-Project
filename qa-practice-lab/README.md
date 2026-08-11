# QA Practice Lab — หน้าเข้าสู่ระบบสำหรับฝึก Software Testing

เว็บไซต์ง่ายๆ สำหรับฝึกเขียน Test Case, Manual Testing และ Automation Testing

## วิธีเปิดใช้งาน

เปิดไฟล์ `index.html` ในเบราว์เซอร์ หรือรันด้วย local server:

```bash
npx serve .
```

แล้วเปิด http://localhost:3000

## บัญชีทดสอบ

| อีเมล | รหัสผ่าน | บทบาท |
|--------|----------|--------|
| tester@qa.lab | Test@1234 | QA Tester |
| admin@qa.lab | Admin@5678 | Admin |

## กรณีทดสอบที่แนะนำ

### Positive Tests
- Login สำเร็จด้วยบัญชีที่ถูกต้อง
- Redirect ไปหน้า Dashboard หลัง Login
- Remember me → Refresh แล้วยัง Login อยู่ (localStorage)
- ไม่ติ๊ก Remember me → ปิดแท็บแล้ว Session หาย (sessionStorage)

### Negative Tests
- อีเมล/รหัสผ่านผิด → แสดง error
- ช่องว่าง → validation แยกแต่ละ field
- อีเมลรูปแบบผิด → "รูปแบบอีเมลไม่ถูกต้อง"
- รหัสผ่านสั้นกว่า 8 ตัว → validation error
- Login ผิด 5 ครั้ง → ล็อกบัญชี 60 วินาที
- คลิก "ลืมรหัสผ่าน?" → แสดง warning

### UI / UX Tests
- ปุ่มแสดง/ซ่อนรหัสผ่าน
- Loading spinner ขณะ Login
- Responsive บนมือถือ
- Logout แล้วกลับหน้า Login

## Automation (data-testid)

Element สำคัญมี `data-testid` สำหรับ Selenium / Playwright / Cypress เช่น:

- `email-input`, `password-input`, `login-submit-btn`
- `email-error`, `password-error`, `alert-banner`
- `remember-checkbox`, `toggle-password-btn`

## ตัวอย่าง Test Case

| ID | Scenario | Input | Expected |
|----|----------|-------|----------|
| TC-01 | Login สำเร็จ | tester@qa.lab / Test@1234 | Redirect dashboard |
| TC-02 | รหัสผิด | tester@qa.lab / wrong | Error + นับ attempts |
| TC-03 | อีเมลว่าง | (ว่าง) / Test@1234 | "กรุณากรอกอีเมล" |
| TC-04 | Lock account | ผิด 5 ครั้ง | ล็อก 60 วินาที |
