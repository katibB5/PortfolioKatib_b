# Katib — Cyberpunk Game & Character Design Portfolio

Web portfolio for **Katib (Itsada Jiangphukhaio)** — First-year Games & Interactive Media student specializing in **Game Design** and **Character Design**.

## Features
- **Dark Cyberpunk Aesthetic**: Deep obsidian & cyber-violet alternating bands with glowing **Neon Green (`#00FF9D`)** and **Neon Purple (`#B026FF`)** accents and frosted glassmorphism.
- **Bilingual Switcher (`EN / TH`)**: Instant toggle between English and Thai in the navbar and Command Palette.
- **Interactive Showcase**:
  - Floating pill navbar with scroll progress bar & active section highlight
  - Command Palette (`Ctrl + K` / `⌘K` or search icon) to search projects, switch languages, copy email, or download Resume
  - Featured **3D Coverflow Carousel** + category filters + **2-column Project Detail Modal** with image gallery
  - Horizontal **Achievements Carousel** cross-linked to projects
  - **Education**, **Tools & Capabilities** (overlapping glowing badges), **How I Work**, **Beyond the Work** (auto-cycling photo cards with tap-to-expand)
  - Interactive **Resume Preview + Full-Screen Zoom Lightbox** and downloadable PDF

---

## วิธีแก้ข้อมูลจริง (How to Edit Your Info)

1. **แก้ข้อความ โปรเจกต์ ประวัติ และลิงก์โซเชียลทั้งหมดในไฟล์เดียว:**
   เปิดไฟล์ [`src/data/portfolio.ts`](src/data/portfolio.ts)
   - `SITE_PROFILE`: ชื่อ, อีเมล, คำแนะนำตัว, ลิงก์โซเชียล
   - `PROJECTS`: เพิ่ม/แก้ผลงาน (รองรับ 2 ภาษา `en` และ `th`)
   - `ACHIEVEMENTS`, `EDUCATION`, `TOOL_GROUPS`, `HOW_I_WORK`, `BEYOND_ITEMS`

2. **เปลี่ยนรูปภาพผลงาน & รูปโปรไฟล์:**
   นำไฟล์รูปของคุณไปวางแทนที่ในโฟลเดอร์ `public/images/` (หรือเพิ่มไฟล์ใหม่แล้วเปลี่ยนชื่อไฟล์ใน `src/data/portfolio.ts`)

3. **เปลี่ยนไฟล์เรซูเม่ PDF:**
   นำไฟล์เรซูเม่จริงของคุณไปทับไฟล์ `public/resume.pdf`

---

## วิธีรันในเครื่อง (Run Locally)

```bash
npm install
npm run dev
```

จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## วิธีเอาขึ้นเว็บจริงฟรี (Deploy on Vercel)

1. อัปโหลดโฟลเดอร์โปรเจกต์นี้ขึ้น GitHub
2. ไปที่ [vercel.com](https://vercel.com) → กด **Add New Project** → เลือก Repository นี้แล้วกด **Deploy** ได้เลย!
