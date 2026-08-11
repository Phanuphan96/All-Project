# All Project

รวมโปรเจกต์ฝึก Software Testing ของ Phanuphan96

## โปรเจกต์ใน Repository นี้

### 1. QA Practice Lab (`qa-practice-lab/`)

เว็บไซต์หน้า Login สำหรับฝึก Manual / Automation Testing

- หน้า Login + Dashboard
- Validation, Error messages, Account lock
- `data-testid` สำหรับ Selenium / Robot Framework

**บัญชีทดสอบ:** `tester@qa.lab` / `Test@1234`

เปิดใช้งาน: เปิดไฟล์ `qa-practice-lab/index.html` ในเบราว์เซอร์

### 2. Robot Framework Tests (`robotframework/login_tests/`)

ชุดทดสอบ Automation ด้วย Robot Framework + Selenium

- `valid_login.robot` — ทดสอบ Login สำเร็จ
- `invalid_login.robot` — ทดสอบ Login ไม่สำเร็จ (6 cases)
- `resource.robot` — Keywords และ Variables ร่วม

**รันเทส:**

```powershell
cd robotframework/login_tests
python -m robot .
```

> แก้ `${LOGIN URL}` และ `${WELCOME URL}` ใน `resource.robot` ให้ตรง path ของเครื่องคุณ
