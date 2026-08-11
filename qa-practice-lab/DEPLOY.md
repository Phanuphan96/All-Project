# วิธีเปลี่ยนจาก file:// เป็น https://

เว็บนี้เป็น Static Site (HTML/CSS/JS) ไม่ต้องมี Server รันเอง — อัปโหลดขึ้น Hosting ฟรีแล้วได้ URL แบบ `https://...` เปิดได้ตลอด 24 ชม.

---

## วิธีที่ 1: Netlify Drop (ง่ายที่สุด — ไม่ต้องเขียนโค้ด)

1. เปิด https://app.netlify.com/drop
2. ลากโฟลเดอร์ `software tester` ทั้งโฟลเดอร์ไปวางในหน้าเว็บ
3. รอสักครู่ จะได้ URL เช่น `https://random-name-123.netlify.app`
4. เปิด URL นั้นแทน `file:///D:/software%20tester/index.html`

**เปลี่ยนชื่อ URL (optional):** ใน Netlify → Site settings → Domain management → ตั้งชื่อใหม่ เช่น `qa-practice-lab.netlify.app`

---

## วิธีที่ 2: GitHub Pages (ฟรี + URL ถาวร)

### ขั้นตอน

1. สมัคร GitHub (ถ้ายังไม่มี): https://github.com/signup
2. สร้าง Repository ใหม่ ชื่อเช่น `qa-practice-lab` (Public)
3. เปิด Terminal ในโฟลเดอร์ `D:\software tester` แล้วรัน:

```powershell
git init
git add .
git commit -m "feat: add QA practice login site"
git branch -M main
git remote add origin https://github.com/ชื่อผู้ใช้ของคุณ/qa-practice-lab.git
git push -u origin main
```

4. ไปที่ GitHub → Repository → **Settings** → **Pages**
5. Source เลือก **Deploy from a branch**
6. Branch: `main` / Folder: `/ (root)` → Save
7. รอ 1–2 นาที จะได้ URL:

```
https://ชื่อผู้ใช้ของคุณ.github.io/qa-practice-lab/
```

---

## วิธีที่ 3: Cloudflare Pages (ฟรี)

1. สมัคร Cloudflare: https://dash.cloudflare.com/sign-up
2. ไปที่ **Workers & Pages** → **Create** → **Pages** → **Upload assets**
3. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์ `software tester`
4. ได้ URL เช่น `https://qa-practice-lab.pages.dev`

---

## วิธีที่ 4: GitLab Pages

1. สร้าง Project บน GitLab
2. Push โค้ดขึ้น GitLab (มีไฟล์ `.gitlab-ci.yml` ให้แล้ว)
3. ไปที่ **Deploy** → **Pages** ดู URL

---

## เปรียบเทียบ

| วิธี | ความยาก | ได้ https | เปิดตลอด |
|------|---------|-----------|----------|
| Netlify Drop | ⭐ ง่ายมาก | ✅ | ✅ |
| GitHub Pages | ⭐⭐ | ✅ | ✅ |
| Cloudflare Pages | ⭐⭐ | ✅ | ✅ |
| file:// บนเครื่อง | — | ❌ | ❌ (ปิดเครื่องแล้วหาย) |

---

## หมายเหตุ

- URL แบบ `file://` เปิดจากไฟล์ในเครื่อง — ปิดเครื่องหรือย้ายไฟล์แล้วใช้ไม่ได้
- URL แบบ `https://` อยู่บน Cloud — เปิดจากเครื่องไหนก็ได้ แชร์ให้เพื่อนฝึกทดสอบด้วยกันได้
- บัญชีทดสอบยังเหมือนเดิม: `tester@qa.lab` / `Test@1234`
