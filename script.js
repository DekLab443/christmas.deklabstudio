/* ==========================================================================
   Christmas 2026 — โรงเรียนเจริญศีลป์ศึกษา (โพธิ์คำอนุสรณ์)
   ไฟล์ JavaScript สำหรับจัดการข้อมูล การนับถอยหลัง และลูกเล่นทั้งหมดของเว็บไซต์
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1) ตั้งค่าหลักของงาน (แก้ไขเวลาเริ่มงานได้ง่ายที่นี่)
   -------------------------------------------------------------------------- */
const EVENT_CONFIG = {
  // รูปแบบ ISO 8601 พร้อมเขตเวลาประเทศไทย (+07:00 คือ Asia/Bangkok)
  // ตัวอย่าง: ถ้าต้องการเปลี่ยนเวลาเริ่มงานเป็น 09:30 น. ให้แก้ 08:00:00 เป็น 09:30:00
  eventDateTime: '2026-12-25T08:00:00+07:00',
  endTimeText: '16:30 น.',
  timezone: 'Asia/Bangkok',
  liveMessage: 'ถึงเวลาแห่งความสุขแล้ว! Merry Christmas!'
};

/* --------------------------------------------------------------------------
   2) ข้อมูลตารางกิจกรรม (เพิ่ม / แก้ไข / ลบได้ง่ายในอาร์เรย์นี้)
   period: 'morning' หรือ 'afternoon'
   category: 'ceremony' | 'activity' | 'show' | 'highlight' | 'share'
   -------------------------------------------------------------------------- */
const SCHEDULE_ITEMS = [
  {
    period: 'morning',
    time: '08:00 – 08:30 น.',
    title: 'ลงทะเบียนและต้อนรับเข้าสู่งาน',
    desc: 'นักเรียนและผู้ร่วมงานถ่ายภาพเช็กอินหน้าต้นคริสต์มาส พร้อมรับสติ๊กเกอร์กิจกรรมประจำงาน',
    location: 'หน้าลานอเนกประสงค์',
    category: 'ceremony'
  },
  {
    period: 'morning',
    time: '08:30 – 09:00 น.',
    title: 'พิธีเปิดและกล่าวต้อนรับเทศกาลคริสต์มาส',
    desc: 'คณะผู้บริหารกล่าวเปิดงานอย่างเป็นทางการ พร้อมขบวนพาเหรดซานต้าคลอสและสภานักเรียน',
    location: 'เวทีหลัก หอประชุมโรงเรียน',
    category: 'ceremony'
  },
  {
    period: 'morning',
    time: '09:00 – 09:45 น.',
    title: 'การร้องเพลงประสานเสียง Christmas Carols',
    desc: 'ชมความไพเราะจากวงประสานเสียงนักเรียนในบทเพลงคริสต์มาสคลาสสิกและเมดเลย์ภาษาอังกฤษ',
    location: 'เวทีหลัก หอประชุมโรงเรียน',
    category: 'show'
  },
  {
    period: 'morning',
    time: '09:45 – 10:45 น.',
    title: 'เกมภาษาอังกฤษและตอบคำถามชิงรางวัล',
    desc: 'สนุกกับกิจกรรม Christmas Trivia, คำศัพท์น่ารู้ และฐานเกมจากกลุ่มสาระฯ ภาษาต่างประเทศ',
    location: 'ซุ้มกิจกรรมรอบลานโรงเรียน',
    category: 'activity'
  },
  {
    period: 'morning',
    time: '10:45 – 12:00 น.',
    title: 'ประกวดแต่งกายธีม ฟ้า-ส้ม × คริสต์มาส',
    desc: 'เดินแบบโชว์ไอเดียสุดสร้างสรรค์ในชุดสีประจำโรงเรียนผสานกลิ่นอายแดง เขียว และทอง',
    location: 'เวทีหลัก หอประชุมโรงเรียน',
    category: 'highlight'
  },
  {
    period: 'afternoon',
    time: '13:00 – 13:50 น.',
    title: 'เปิดซุ้มอาหาร ขนม และเครื่องดื่มอุ่นใจ',
    desc: 'แวะชิมขนมคริสต์มาส คุกกี้ โกโก้ร้อน และเมนูอร่อยจากซุ้มนักเรียนแต่ละระดับชั้น',
    location: 'โซนตลาดคริสต์มาส ลานกลางโรงเรียน',
    category: 'share'
  },
  {
    period: 'afternoon',
    time: '13:50 – 14:45 น.',
    title: 'เวทีดนตรีสดและโชว์ความสามารถนักเรียน',
    desc: 'ฟังเพลงอะคูสติกสบาย ๆ และการแสดงเต้นสุดมันส์จากวงดนตรีนักเรียนและชมรมต่าง ๆ',
    location: 'เวทีกลางแจ้ง ลานอเนกประสงค์',
    category: 'show'
  },
  {
    period: 'afternoon',
    time: '14:45 – 15:30 น.',
    title: 'กิจกรรมแลกของขวัญ Secret Santa',
    desc: 'ส่งต่อความสุขและคำอวยพรผ่านกล่องของขวัญเล็ก ๆ กับเพื่อนร่วมห้องและคุณครู',
    location: 'ห้องเรียนและลานกิจกรรมประจำสายชั้น',
    category: 'share'
  },
  {
    period: 'afternoon',
    time: '15:30 – 16:30 น.',
    title: 'จับสลากรางวัลใหญ่และร่วมถ่ายภาพหมู่ปิดท้าย',
    desc: 'ลุ้นรางวัลส่งท้ายปี มอบรางวัลประกวดการแต่งกาย และรวมตัวถ่ายภาพใต้แสงไฟต้นคริสต์มาส',
    location: 'ลานต้นคริสต์มาส โรงเรียนเจริญศีลป์ศึกษา',
    category: 'highlight'
  }
];

/* --------------------------------------------------------------------------
   3) ข้อมูลกิจกรรมและความสนุกภายในงาน
   -------------------------------------------------------------------------- */
const ACTIVITIES = [
  {
    id: 'costume',
    title: 'ประกวดแต่งกาย Christmas Style',
    summary: 'ชวนทุกคนแต่งตัวตามธีม “ฟ้า-ส้ม ผสานเทศกาลคริสต์มาส” ลุ้นรางวัลความสร้างสรรค์และขวัญใจมหาชน',
    time: '10:45 น.',
    zone: 'เวทีหลัก หอประชุม',
    accent: 'var(--school-orange)',
    icon: '<path d="M12 2l2.6 5.3L20.5 8l-4.2 4.1 1 5.9L12 15.2 6.7 18l1-5.9L3.5 8l5.9-.7L12 2z"/>',
    tips: [
      'แต่งกายสุภาพเหมาะสมกับสถานศึกษาและสามารถร่วมกิจกรรมได้คล่องตัว',
      'ผสมผสานสีประจำโรงเรียน (ฟ้า-ส้ม) กับสีคริสต์มาส (แดง-เขียว-ทอง) จะได้คะแนนธีมพิเศษ',
      'ลงชื่อหน้าเวทีก่อนเวลา 10:15 น. เพื่อรับหมายเลขผู้เข้าประกวด'
    ]
  },
  {
    id: 'booths',
    title: 'ซุ้มขนมและเครื่องดื่มอุ่นใจ',
    summary: 'เดินเพลินกับตลาดคริสต์มาสจำลองที่รวมขนมปังขิง คัพเค้ก โกโก้ร้อน และเครื่องดื่มสดชื่นฝีมือนักเรียน',
    time: 'ตลอดช่วงบ่าย',
    zone: 'โซนลานกลางโรงเรียน',
    accent: 'var(--festive-red)',
    icon: '<path d="M3 10h18M5 10v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9M4 10l2-6h12l2 6M9 14v4M15 14v4"/>',
    tips: [
      'พกแก้วน้ำหรือกระติกส่วนตัวมารับส่วนลดพิเศษตามนโยบายโรงเรียนรักษ์โลก',
      'มีซุ้มอาหารคาว-หวานราคาน่ารักสำหรับนักเรียนและผู้ปกครอง',
      'รายได้ส่วนหนึ่งสมทบกิจกรรมสาธารณประโยชน์ของสภานักเรียน'
    ]
  },
  {
    id: 'music',
    title: 'เวทีดนตรีและการแสดงสด',
    summary: 'ดื่มด่ำกับเสียงเพลงคริสต์มาส วงประสานเสียง และมินิคอนเสิร์ตจากนักเรียนมากความสามารถ',
    time: '09:00 & 13:50 น.',
    zone: 'เวทีหลัก & เวทีกลางแจ้ง',
    accent: 'var(--school-blue)',
    icon: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    tips: [
      'เปิดให้ร่วมส่งข้อความขอเพลงหรือให้กำลังใจเพื่อน ๆ บนเวทีได้ตลอดช่วงบ่าย',
      'ช่วงปิดท้ายมีการร้องเพลงประสานเสียงร่วมกันใต้ต้นคริสต์มาส',
      'เชิญชวนพกป้ายเชียร์ขนาดเล็กมาร่วมสนุกอย่างสุภาพ'
    ]
  },
  {
    id: 'gift',
    title: 'Secret Santa & จับสลาก',
    summary: 'ช่วงเวลาแห่งความตื่นเต้นกับการแลกของขวัญแทนใจ พร้อมลุ้นรางวัลใหญ่ส่งท้ายปีจากทางโรงเรียน',
    time: '14:45 – 16:15 น.',
    zone: 'ลานอเนกประสงค์',
    accent: 'var(--festive-green)',
    icon: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    tips: [
      'ของขวัญสำหรับกิจกรรมแลกเปลี่ยนแนะนำให้อยู่ในช่วงงบประมาณตามที่ครูประจำชั้นแจ้ง',
      'หลีกเลี่ยงของแตกหักง่าย และอย่าลืมติดการ์ดข้อความอวยพรเล็ก ๆ',
      'เก็บหางบัตรกิจกรรมไว้สำหรับลุ้นจับสลากรางวัลใหญ่ช่วงท้ายงาน'
    ]
  },
  {
    id: 'photo',
    title: 'มุมถ่ายภาพต้นคริสต์มาส',
    summary: 'เก็บโมเมนต์สุดประทับใจกับต้นคริสต์มาสประดับริบบิ้นฟ้า-ส้ม ดาวทอง และซุ้มไฟประดับแสนอบอุ่น',
    time: '08:00 – 16:30 น.',
    zone: 'ลานต้นคริสต์มาส',
    accent: 'var(--festive-gold)',
    icon: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    tips: [
      'ช่วงแสงสวยที่สุดคือเวลา 15:45 – 16:30 น. เมื่อเริ่มเปิดไฟประดับรอบลาน',
      'มีพร็อพหมวกซานต้า ที่คาดผมกวางเรนเดียร์ และป้ายคำอวยพรให้ยืมถ่ายรูปฟรี',
      'ติดแฮชแท็ก #ChristmasCSS2026 เพื่อแชร์ภาพความสุขร่วมกัน'
    ]
  },
  {
    id: 'quiz',
    title: 'ฐานเกมภาษาอังกฤษหรรษา',
    summary: 'สนุกกับเกมคำศัพท์ ทายเพลงคริสต์มาส และเกมต่อจิ๊กซอว์สะสมแสตมป์แลกของที่ระลึกน่ารัก ๆ',
    time: '09:45 – 10:45 น.',
    zone: 'ซุ้มภาษาต่างประเทศ',
    accent: 'var(--school-blue-soft)',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    tips: [
      'เข้าร่วมได้ทั้งเดี่ยวและเป็นกลุ่มเพื่อน เล่นง่าย สนุกได้ทุกระดับชั้น',
      'สะสมแสตมป์ครบ 3 ฐาน รับสติ๊กเกอร์รุ่นพิเศษและคูปองขนมฟรี',
      'เตรียมความรู้คำศัพท์เทศกาลคริสต์มาสเล็กน้อยเพื่อความได้เปรียบ!'
    ]
  }
];

/* --------------------------------------------------------------------------
   4) ข้อมูลแกลเลอรีภาพ (แทนที่ src ด้วยภาพวันงานจริงได้ทันที)
   category: 'atmosphere' | 'stage' | 'tree'
   -------------------------------------------------------------------------- */
const GALLERY_ITEMS = [
  {
    src: 'assets/hero-night.jpg',
    alt: 'บรรยากาศงานคริสต์มาสยามค่ำคืน ณ ลานโรงเรียนเจริญศีลป์ศึกษา ประดับแสงไฟและต้นคริสต์มาสขนาดใหญ่',
    title: 'ค่ำคืนแห่งแสงไฟ ณ ลานโรงเรียน',
    caption: 'ต้นคริสต์มาสสูงเด่น เวทีดนตรี และซุ้มกิจกรรมรอบลานที่อบอวลไปด้วยรอยยิ้ม',
    category: 'atmosphere',
    featured: true
  },
  {
    src: 'assets/gallery-stage.jpg',
    alt: 'เวทีการแสดงดนตรีสดของนักเรียนพร้อมแสงไฟสีฟ้าและสีส้มประจำโรงเรียน',
    title: 'เวทีดนตรีสีฟ้า-ส้ม',
    caption: 'เสียงเพลงอบอุ่นจากวงนักเรียนท่ามกลางแสงไฟสีประจำโรงเรียน',
    category: 'stage'
  },
  {
    src: 'assets/gallery-booths.jpg',
    alt: 'ซุ้มอาหารและขนมคริสต์มาสประดับไฟสีทองนวลและผู้คนเดินชมอย่างคึกคัก',
    title: 'โซนตลาดคริสต์มาสและซุ้มขนม',
    caption: 'กลิ่นหอมของขนมหวานและเสียงหัวเราะของเพื่อน ๆ ในยามเย็น',
    category: 'atmosphere'
  },
  {
    src: 'assets/gallery-tree.jpg',
    alt: 'ต้นคริสต์มาสประดับริบบิ้นสีฟ้าและส้ม ดาวทอง และกล่องของขวัญวางบนลานไม้',
    title: 'ต้นคริสต์มาสประจำปี 2026',
    caption: 'จุดเช็กอินสุดฮิตที่รวมเอาสีสันฟ้า-ส้ม-แดง-เขียว-ทองไว้อย่างลงตัว',
    category: 'tree'
  },
  {
    src: 'assets/gallery-ornaments.jpg',
    alt: 'รายละเอียดการประดับต้นคริสต์มาสด้วยริบบิ้นฟ้า ส้ม ทอง ดาวทอง และลูกบอลสีแดงเขียว',
    title: 'ดีเทลความภูมิใจของโรงเรียน',
    caption: 'ริบบิ้นสีฟ้าและส้มเคียงคู่ดาวสีทองและลูกบอลคริสต์มาสระยิบระยับ',
    category: 'tree'
  },
  {
    src: 'assets/gallery-gifts.jpg',
    alt: 'กล่องของขวัญผูกโบสีแดง เขียว และทองวางเรียงรายใต้ต้นคริสต์มาส',
    title: 'ของขวัญแห่งการแบ่งปัน',
    caption: 'ความตื่นเต้นและรอยยิ้มที่รอคอยในกิจกรรม Secret Santa',
    category: 'tree'
  },
  {
    src: 'assets/gallery-lights.jpg',
    alt: 'สายไฟประดับสีทองพาดผ่านท้องฟ้ายามค่ำคืนและยอดต้นคริสต์มาส',
    title: 'สายไฟระยิบระยับใต้ฟ้ายามค่ำ',
    caption: 'แสงไฟอบอุ่นที่เชื่อมโยงทุกความทรงจำของชาวเจริญศีลป์ศึกษา',
    category: 'atmosphere',
    panoramic: true
  }
];

/* --------------------------------------------------------------------------
   5) ข้อความอวยพรเริ่มต้นบนกระดาน (ผู้ใช้เพิ่มข้อความใหม่จะเก็บใน localStorage)
   -------------------------------------------------------------------------- */
const STORAGE_KEY = 'css_christmas_2026_wishes_v1';

const DEFAULT_WISHES = [
  {
    id: 'preset-1',
    name: 'ชมรมดนตรีโรงเรียน',
    message: 'ขอให้เสียงเพลงแห่งความสุขอยู่เคียงข้างทุกคนตลอดเทศกาลคริสต์มาสและปีใหม่ 2027 เลยนะ!',
    color: 'blue',
    dateText: 'คำอวยพรแนะนำ',
    isPreset: true
  },
  {
    id: 'preset-2',
    name: 'พี่ ๆ ม.6 รุ่นปี 2026',
    message: 'ดีใจที่ได้ฉลองคริสต์มาสครั้งสุดท้ายในรั้วโรงเรียนด้วยกัน ขอให้น้อง ๆ ทุกคนโชคดีกับการสอบและยิ้มเยอะ ๆ น้า',
    color: 'orange',
    dateText: 'คำอวยพรแนะนำ',
    isPreset: true
  },
  {
    id: 'preset-3',
    name: 'กลุ่มสาระฯ ภาษาต่างประเทศ',
    message: 'Wishing our wonderful students warmth, laughter, and bright dreams. Merry Christmas 2026!',
    color: 'gold',
    dateText: 'คำอวยพรแนะนำ',
    isPreset: true
  },
  {
    id: 'preset-4',
    name: 'สภานักเรียน',
    message: 'ขอบคุณทุกห้องที่ช่วยกันเตรียมงานและจัดซุ้มสุดน่ารัก แล้วเจอกันวันที่ 25 ธันวาคมนี้ครับ!',
    color: 'green',
    dateText: 'คำอวยพรแนะนำ',
    isPreset: true
  }
];

/* --------------------------------------------------------------------------
   6) เริ่มทำงานเมื่อ DOM พร้อม
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initFairyLights();
  initNavigation();
  initCountdown();
  initSchedule();
  initActivities();
  initGallery();
  initWishWall();
  initSnowfall();
  initScrollReveal();
  initModals();
});

/* --------------------------------------------------------------------------
   A. สร้างหลอดไฟประดับด้านบนตามแนวโค้งของสายไฟ SVG
   -------------------------------------------------------------------------- */
function initFairyLights() {
  const container = document.getElementById('garland-bulbs');
  if (!container) return;

  const colors = ['#f2c14e', '#38a8ff', '#ff822e', '#dc3f4e', '#269164'];
  const totalBulbs = window.innerWidth < 640 ? 14 : 24;

  for (let i = 0; i < totalBulbs; i++) {
    const ratio = (i + 0.5) / totalBulbs;
    const xPct = ratio * 100;
    // คำนวณแนวโค้งคล้าย path M0,10 Q180,48 360,12 T... (4 ช่วงคลื่น)
    const wave = Math.sin(ratio * Math.PI * 4);
    const yPx = 11 + Math.abs(wave) * 19;

    const bulb = document.createElement('span');
    bulb.className = 'garland-bulb';
    const color = colors[i % colors.length];
    bulb.style.left = `${xPct}%`;
    bulb.style.top = `${yPx}px`;
    bulb.style.backgroundColor = color;
    bulb.style.boxShadow = `0 0 8px 1px ${color}`;
    bulb.style.setProperty('--twinkle-dur', `${(2.4 + (i % 4) * 0.55).toFixed(2)}s`);
    bulb.style.setProperty('--twinkle-delay', `${((i % 5) * 0.42).toFixed(2)}s`);
    container.appendChild(bulb);
  }
}

/* --------------------------------------------------------------------------
   B. เมนูนำทาง ปุ่มเข้าสู่เว็บไซต์ ปุ่มกลับขึ้นบนสุด และ Active Link
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const enterBtn = document.getElementById('enter-site-btn');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));

  // เปลี่ยนสีพื้นหลัง Header เมื่อเลื่อนหน้าจอ
  const onScroll = () => {
    if (window.scrollY > 36) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ปุ่ม "เข้าสู่เว็บไซต์" เลื่อนไปยังส่วน Countdown & เนื้อหาหลัก
  enterBtn?.addEventListener('click', () => {
    const target = document.getElementById('countdown') || document.getElementById('about');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ปุ่มกลับขึ้นบนสุด
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // เปิด-ปิดเมนูมือถือ
  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  };

  menuToggle?.addEventListener('click', () => {
    if (!mobileMenu) return;
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.hidden = isExpanded;
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // อัปเดตเมนู active ตามตำแหน่งการเลื่อนหน้า
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

/* --------------------------------------------------------------------------
   C. ระบบนับถอยหลังแบบเรียลไทม์ (เขตเวลาไทย Asia/Bangkok)
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const gridEl = document.getElementById('countdown-grid');
  const celebrateEl = document.getElementById('countdown-celebrate');
  const targetLabelEl = document.getElementById('countdown-target-label');
  const aboutTimeEl = document.getElementById('about-time-range');

  const targetDate = new Date(EVENT_CONFIG.eventDateTime);
  const targetMs = targetDate.getTime();

  // แสดงวันและเวลาเริ่มงานที่อ่านง่ายตามเขตเวลา Asia/Bangkok อัตโนมัติ
  if (!Number.isNaN(targetMs)) {
    const dateFormatter = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: EVENT_CONFIG.timezone
    });
    const timeFormatter = new Intl.DateTimeFormat('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: EVENT_CONFIG.timezone
    });

    const formattedDate = dateFormatter.format(targetDate);
    const formattedTime = timeFormatter.format(targetDate);
    if (targetLabelEl) {
      targetLabelEl.textContent = `${formattedDate} • เวลาเริ่มงาน\u00a0${formattedTime}\u00a0น.`;
    }
    if (aboutTimeEl) {
      aboutTimeEl.textContent = `${formattedTime}\u00a0–\u00a0${EVENT_CONFIG.endTimeText.replace(' ', '\u00a0')}`;
    }
  }

  const celebrateMsgEl = celebrateEl?.querySelector('.celebrate-message');
  if (celebrateMsgEl) {
    celebrateMsgEl.textContent = EVENT_CONFIG.liveMessage;
  }

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
  let timerId = null;

  const update = () => {
    const nowMs = Date.now();
    const diff = targetMs - nowMs;

    if (Number.isNaN(targetMs) || diff <= 0) {
      if (gridEl) gridEl.hidden = true;
      if (celebrateEl) celebrateEl.hidden = false;
      if (timerId !== null) clearInterval(timerId);
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minutesEl) minutesEl.textContent = pad(minutes);
    if (secondsEl) secondsEl.textContent = pad(seconds);
  };

  update();
  timerId = setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   D. ตารางกิจกรรมช่วงเช้าและช่วงบ่าย
   -------------------------------------------------------------------------- */
function initSchedule() {
  const listEl = document.getElementById('schedule-list');
  const tabs = Array.from(document.querySelectorAll('.filter-tabs .tab-btn'));
  if (!listEl) return;

  const renderSchedule = (period) => {
    const items = period === 'all'
      ? SCHEDULE_ITEMS
      : SCHEDULE_ITEMS.filter((item) => item.period === period);

    listEl.innerHTML = '';

    items.forEach((item) => {
      const article = document.createElement('article');
      article.className = 'timeline-item';

      const dot = document.createElement('span');
      dot.className = `timeline-dot cat-${item.category}`;
      dot.setAttribute('aria-hidden', 'true');

      const top = document.createElement('div');
      top.className = 'timeline-top';

      const time = document.createElement('span');
      time.className = 'timeline-time';
      time.textContent = item.time;

      const badge = document.createElement('span');
      badge.className = `timeline-badge period-${item.period}`;
      badge.textContent = item.period === 'morning' ? 'ช่วงเช้า' : 'ช่วงบ่าย';

      top.append(time, badge);

      const title = document.createElement('h3');
      title.className = 'timeline-title';
      title.textContent = item.title;

      const desc = document.createElement('p');
      desc.className = 'timeline-desc';
      desc.textContent = item.desc;

      const location = document.createElement('span');
      location.className = 'timeline-location';
      location.innerHTML = `
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      `;
      const locText = document.createElement('span');
      locText.textContent = item.location;
      location.appendChild(locText);

      article.append(dot, top, title, desc, location);
      listEl.appendChild(article);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderSchedule(tab.dataset.period || 'all');
    });
  });

  renderSchedule('all');
}

/* --------------------------------------------------------------------------
   E. ส่วนกิจกรรมและความสนุกภายในงาน + หน้าต่างรายละเอียด
   -------------------------------------------------------------------------- */
function initActivities() {
  const grid = document.getElementById('activities-grid');
  if (!grid) return;

  ACTIVITIES.forEach((activity) => {
    const card = document.createElement('article');
    card.className = 'activity-card reveal is-visible';
    card.style.setProperty('--accent-color', activity.accent);

    card.innerHTML = `
      <div class="activity-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          ${activity.icon}
        </svg>
      </div>
      <h3 class="activity-title"></h3>
      <p class="activity-summary"></p>
      <div class="activity-meta">
        <span class="activity-time"></span>
        <button type="button" class="card-action-btn" data-activity-id="${activity.id}">
          ดูรายละเอียด →
        </button>
      </div>
    `;

    card.querySelector('.activity-title').textContent = activity.title;
    card.querySelector('.activity-summary').textContent = activity.summary;
    card.querySelector('.activity-time').textContent = activity.time;

    card.querySelector('.card-action-btn').addEventListener('click', () => {
      openActivityModal(activity);
    });

    grid.appendChild(card);
  });
}

function openActivityModal(activity) {
  const modal = document.getElementById('activity-modal');
  const body = document.getElementById('activity-modal-body');
  if (!modal || !body) return;

  body.innerHTML = '';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'modal-eyebrow';
  eyebrow.textContent = 'รายละเอียดกิจกรรม • Christmas 2026';

  const title = document.createElement('h3');
  title.className = 'modal-title';
  title.id = 'activity-modal-title';
  title.textContent = activity.title;

  const desc = document.createElement('p');
  desc.className = 'modal-desc';
  desc.textContent = activity.summary;

  const list = document.createElement('ul');
  list.className = 'modal-list';
  activity.tips.forEach((tip) => {
    const li = document.createElement('li');
    li.textContent = tip;
    list.appendChild(li);
  });

  const infoRow = document.createElement('div');
  infoRow.className = 'modal-details-row';
  infoRow.innerHTML = `
    <div><strong>ช่วงเวลา</strong><span id="modal-act-time"></span></div>
    <div><strong>สถานที่</strong><span id="modal-act-zone"></span></div>
  `;
  infoRow.querySelector('#modal-act-time').textContent = activity.time;
  infoRow.querySelector('#modal-act-zone').textContent = activity.zone;

  body.append(eyebrow, title, desc, list, infoRow);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close')?.focus();
}

/* --------------------------------------------------------------------------
   F. แกลเลอรีภาพบรรยากาศ + Lightbox ขยายภาพ
   -------------------------------------------------------------------------- */
let currentGalleryList = [...GALLERY_ITEMS];
let currentLightboxIndex = 0;

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const filterBtns = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid) return;

  const renderGallery = (filter) => {
    currentGalleryList = filter === 'all'
      ? [...GALLERY_ITEMS]
      : GALLERY_ITEMS.filter((item) => item.category === filter);

    grid.innerHTML = '';

    currentGalleryList.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const classes = ['gallery-item'];
      if (filter === 'all' && item.featured) classes.push('is-featured');
      if (filter === 'all' && item.panoramic) classes.push('is-panoramic');
      btn.className = classes.join(' ');
      btn.setAttribute('aria-label', `เปิดดูภาพขนาดใหญ่: ${item.title}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.decoding = 'async';

      const zoomHint = document.createElement('span');
      zoomHint.className = 'gallery-zoom-hint';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          <line x1="11" y1="8" x2="11" y2="14"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      `;

      const caption = document.createElement('span');
      caption.className = 'gallery-caption';
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      const span = document.createElement('span');
      span.textContent = item.caption;
      caption.append(strong, span);

      btn.append(img, zoomHint, caption);
      btn.addEventListener('click', () => openLightbox(index));
      grid.appendChild(btn);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.galleryFilter || 'all');
    });
  });

  prevBtn?.addEventListener('click', () => shiftLightbox(-1));
  nextBtn?.addEventListener('click', () => shiftLightbox(1));

  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox-modal');
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'ArrowLeft') shiftLightbox(-1);
    if (e.key === 'ArrowRight') shiftLightbox(1);
  });

  renderGallery('all');
}

function openLightbox(index) {
  currentLightboxIndex = index;
  const lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) return;
  updateLightboxContent();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lightbox.querySelector('.lightbox-close')?.focus();
}

function shiftLightbox(step) {
  if (!currentGalleryList.length) return;
  currentLightboxIndex = (currentLightboxIndex + step + currentGalleryList.length) % currentGalleryList.length;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = currentGalleryList[currentLightboxIndex];
  if (!item) return;

  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');

  if (img) {
    img.src = item.src;
    img.alt = item.alt;
  }
  if (caption) {
    caption.textContent = `${item.title} — ${item.caption}`;
  }
  if (counter) {
    counter.textContent = `${currentLightboxIndex + 1} / ${currentGalleryList.length}`;
  }
}

/* --------------------------------------------------------------------------
   G. กระดานข้อความอวยพรวันคริสต์มาส (บันทึกด้วย localStorage)
   -------------------------------------------------------------------------- */
function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...DEFAULT_WISHES];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // กรณี browser ปิดการใช้งาน localStorage
  }
  return [...DEFAULT_WISHES];
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // ข้ามไปอย่างปลอดภัยหากพื้นที่เต็มหรือถูกจำกัด
  }
}

function initWishWall() {
  const form = document.getElementById('wish-form');
  const nameInput = document.getElementById('wish-name');
  const msgInput = document.getElementById('wish-message');
  const charCount = document.getElementById('wish-char-count');
  const errorEl = document.getElementById('wish-error');
  const board = document.getElementById('wish-board');
  const countEl = document.getElementById('wish-count');

  if (!form || !board) return;

  let wishes = loadWishes();

  const renderWishes = () => {
    board.innerHTML = '';
    if (countEl) {
      countEl.textContent = `${wishes.length} ข้อความ`;
    }

    wishes.forEach((wish) => {
      const card = document.createElement('article');
      const allowedColors = ['blue', 'orange', 'red', 'green', 'gold'];
      const color = allowedColors.includes(wish.color) ? wish.color : 'blue';
      card.className = `wish-note wish-note-${color}`;

      const text = document.createElement('p');
      text.className = 'wish-note-text';
      text.textContent = wish.message;

      const foot = document.createElement('div');
      foot.className = 'wish-note-foot';

      const authorWrap = document.createElement('span');
      const author = document.createElement('span');
      author.className = 'wish-note-author';
      author.textContent = wish.name || 'เพื่อนร่วมโรงเรียน';
      const sep = document.createTextNode(` • ${wish.dateText || 'วันนี้'}`);
      authorWrap.append(author, sep);
      foot.appendChild(authorWrap);

      if (!wish.isPreset) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'wish-delete-btn';
        delBtn.textContent = 'ลบ';
        delBtn.setAttribute('aria-label', `ลบคำอวยพรของ ${wish.name || 'เพื่อนร่วมโรงเรียน'}`);
        delBtn.addEventListener('click', () => {
          wishes = wishes.filter((w) => w.id !== wish.id);
          saveWishes(wishes);
          renderWishes();
          showToast('ลบข้อความอวยพรเรียบร้อยแล้ว');
        });
        foot.appendChild(delBtn);
      }

      card.append(text, foot);
      board.appendChild(card);
    });
  };

  msgInput?.addEventListener('input', () => {
    const len = msgInput.value.length;
    if (charCount) charCount.textContent = `${len}/200`;
    if (errorEl && msgInput.value.trim()) errorEl.textContent = '';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = (msgInput?.value || '').trim();
    const name = (nameInput?.value || '').trim() || 'เพื่อนร่วมโรงเรียน';
    const color = form.querySelector('input[name="color"]:checked')?.value || 'blue';

    if (message.length < 3) {
      if (errorEl) errorEl.textContent = 'กรุณาพิมพ์ข้อความอวยพรอย่างน้อย 3 ตัวอักษร';
      msgInput?.focus();
      return;
    }

    const nowText = new Intl.DateTimeFormat('th-TH', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: EVENT_CONFIG.timezone
    }).format(new Date());

    const newWish = {
      id: `user-${Date.now()}`,
      name,
      message,
      color,
      dateText: nowText,
      isPreset: false
    };

    wishes.unshift(newWish);
    saveWishes(wishes);
    renderWishes();

    form.reset();
    if (charCount) charCount.textContent = '0/200';
    if (errorEl) errorEl.textContent = '';
    showToast('ส่งคำอวยพรขึ้นกระดานแล้ว ขอบคุณที่ร่วมแบ่งปันความสุขครับ');
  });

  renderWishes();
}

/* --------------------------------------------------------------------------
   H. จัดการปิด Modal / Lightbox ทั้งหมด
   -------------------------------------------------------------------------- */
function initModals() {
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const backdrops = document.querySelectorAll('.modal-backdrop');

  const closeModal = (modal) => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.closeModal;
      closeModal(document.getElementById(targetId));
    });
  });

  backdrops.forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      backdrops.forEach((backdrop) => closeModal(backdrop));
    }
  });
}

/* --------------------------------------------------------------------------
   I. เอฟเฟกต์หิมะตกเบา ๆ ด้วย Canvas (ประหยัดพลังงานและเปิด/ปิดได้)
   -------------------------------------------------------------------------- */
function initSnowfall() {
  const canvas = document.getElementById('snow-canvas');
  const toggleBtn = document.getElementById('snow-toggle');
  if (!canvas) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;
  let enabled = !prefersReduced;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // จำกัดจำนวนเกล็ดหิมะเพื่อไม่ให้มือถือทำงานหนัก
    const count = width < 640 ? 28 : 54;
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.4,
      speedY: 0.4 + Math.random() * 0.9,
      driftX: -0.25 + Math.random() * 0.5,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speedY;
      f.phase += 0.012;
      f.x += f.driftX + Math.sin(f.phase) * 0.22;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 251, 255, ${f.alpha})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(draw);
  };

  const start = () => {
    if (rafId !== null || !enabled || document.hidden) return;
    canvas.classList.remove('is-hidden');
    rafId = requestAnimationFrame(draw);
  };

  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    canvas.classList.add('is-hidden');
  };

  toggleBtn?.setAttribute('aria-pressed', String(enabled));
  toggleBtn?.addEventListener('click', () => {
    enabled = !enabled;
    toggleBtn.setAttribute('aria-pressed', String(enabled));
    if (enabled) {
      start();
      showToast('เปิดเอฟเฟกต์หิมะตกแล้ว');
    } else {
      stop();
      showToast('ปิดเอฟเฟกต์หิมะตกแล้ว');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (enabled) {
      start();
    }
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  if (enabled) start();
}

/* --------------------------------------------------------------------------
   J. Scroll Reveal ที่นุ่มนวลและไม่หน่วงเครื่อง
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  nodes.forEach((node) => observer.observe(node));
}

/* --------------------------------------------------------------------------
   K. Toast แจ้งเตือนสั้น ๆ ด้านล่างหน้าจอ
   -------------------------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}
