// ============================================================================
// ตั้งค่ารูปมีมและแคปชั่น (เปลี่ยนรูปมีมได้ง่ายๆ แค่วางไฟล์ใหม่ใน public/memes/
// แล้วเปลี่ยนชื่อไฟล์ตรง image ด้านล่างนี้ได้เลย!)
// ============================================================================

export const RESULT_MEMES = {
  // ระดับ 1: คะแนนเต็ม หรือเกือบเต็ม (90% - 100%)
  perfect: {
    passed: true,
    badge: 'ผ่านระดับตำนาน! 🏆',
    title: 'แฟนตัวจริง ของแทร่!!',
    subtitle: 'นิชารู้จักดริวดีกว่ารู้จักตัวเองอีกมั้งเนี่ย!',
    image: './memes/pass-feast.jpg',
    topCaption: 'เมื่อนิชาตอบถูกเกือบหมดทุกข้อ',
    bottomCaption: 'ดริว: เตรียมหมูกรอบ + ชาเย็นไว้รอแล้วค้าบบ 🥓🥤💖',
    rewardTitle: 'คูปองรางวัลแฟนดีเด่น',
    rewardText:
      'สิทธิ์พาไปขับรถเที่ยวภูเขา + กินหมูกรอบ & ปลาทอดน้ำปลา + เลี้ยงชาฟรี 1 วันเต็ม! (ไม่มีปลาร้า ไม่มีสะตอแน่นอน 100%)',
  },

  // ระดับ 2: สอบผ่านเกณฑ์ (70% - 89%)
  pass: {
    passed: true,
    badge: 'สอบผ่านฉลุย! ✅',
    title: 'ตัวตึงแฟนดริว ใจตรงกันสุดๆ!',
    subtitle: 'เกณฑ์ผ่านสบายๆ นิชาใส่ใจดริวมากนะเนี่ย',
    image: './memes/pass-cool.jpg',
    topCaption: 'ผ่านเกณฑ์แบบหล่อๆ สวยๆ',
    bottomCaption: 'เอาใจดริวไปเลยเต็มๆ สิบล้านดวง 😎💖',
    rewardTitle: 'รางวัลคนเก่งของดริว',
    rewardText:
      'ได้สิทธิ์ซ้อนท้ายมอเตอร์ไซค์ / นั่งรถเที่ยวรับลมภูเขา + เลือกเมนูโปรดได้ 1 มื้อ (ยกเว้นปลาร้ากับผักขมนะ!)',
  },

  // ระดับ 3: เกือบผ่าน (45% - 69%)
  almost: {
    passed: false,
    badge: 'ไม่ผ่านนิดเดียว! ⚠️',
    title: 'เกือบผ่านแล้วเชียว... งอน 50%',
    subtitle: 'จำได้หลายเรื่องอยู่ แต่ยังไม่ถึงเกณฑ์น้าา ต้องทบทวนใหม่!',
    image: './memes/fail-sulk.jpg',
    topCaption: 'คะแนนยังไม่ถึงเกณฑ์...',
    bottomCaption: 'ดริว: นั่งกอดหมวกกันน็อกงอนมุมห้องแป๊บ 😤🌧️',
    rewardTitle: 'บทลงโทษคนเกือบผ่าน',
    rewardText:
      'ต้องเลี้ยง "ชาเย็น" หรือ "มาม่าเผ็ด + ไก่ทอด" ง้อดริว 1 รอบ แล้วกดเล่นแก้มือให้ผ่านเดี๋ยวนี้!',
  },

  // ระดับ 4: คะแนนน้อย (ต่ำกว่า 45%)
  fail: {
    passed: false,
    badge: 'สอบตกยับ! ❌',
    title: 'ห้ะ?! นี่แฟนใครเนี่ย ไม่รู้จักดริวหรอ?!',
    subtitle: 'คะแนนน้อยเกินไปแล้วนิชาาา ดริวช็อกจนน้ำตาไหลพราก!',
    image: './memes/fail-shock.jpg',
    topCaption: 'เมื่อแฟนจำอะไรเกี่ยวกับเราไม่ค่อยได้',
    bottomCaption: 'ใครก็ได้บอกที นี่ฉันเป็นใครในสายตาเธอ 😭💔',
    rewardTitle: 'บทลงโทษระดับสูงสุด!',
    rewardText:
      'นิชาต้องอ่านเฉลยด้านล่างให้ครบทุกข้อ แล้วเลี้ยงหมูกรอบ + สเต็กง้อดริวทันที ห้ามต่อรอง! 😂',
  },
};

// มีมปฏิกิริยาขำๆ ระหว่างเล่นแต่ละข้อ (ตอนตอบถูก / ตอบผิด / หมดเวลา)
export const QUESTION_REACTIONS = {
  correct: [
    {
      image: './memes/pass-cool.jpg',
      topCaption: 'ของแทร่!',
      bottomCaption: 'จำแม่นขนาดนี้ รักตายเลย 😎❤️',
    },
    {
      image: './memes/pass-feast.jpg',
      topCaption: 'ถูกต้องนะค้าบ!',
      bottomCaption: 'ตาเป็นประกาย เอาหมูกรอบไปเลย 1 ชิ้น! 🥓✨',
    },
  ],
  wrong: [
    {
      image: './memes/fail-shock.jpg',
      topCaption: 'ห้ะ?! อะไรนะ?!',
      bottomCaption: 'นิชาาาา จำผิดได้ไงเนี่ยย 😱💔',
    },
    {
      image: './memes/fail-sulk.jpg',
      topCaption: 'งอนแล้วนะ...',
      bottomCaption: 'จดไว้เลย ต้องมาง้อด้วยชาเย็น 😤🌧️',
    },
  ],
  timeout: [
    {
      image: './memes/fail-sulk.jpg',
      topCaption: 'หมดเวลา!! ⏰',
      bottomCaption: 'มัวแต่คิดนาน ดริวงอนหนีไปขี่มอไซค์แล้ว 🏍️💨',
    },
    {
      image: './memes/fail-shock.jpg',
      topCaption: 'ติ๊กต็อก... 0 วินาที!',
      bottomCaption: 'ลืมจริงๆ หรอเนี่ย ถึงกับค้างเลย 😭',
    },
  ],
};

export function getResultMeme(score, total, passRatio = 0.7) {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.9) return RESULT_MEMES.perfect;
  if (ratio >= passRatio) return RESULT_MEMES.pass;
  if (ratio >= 0.45) return RESULT_MEMES.almost;
  return RESULT_MEMES.fail;
}

export function pickReactionMeme(status, index = 0) {
  const pool = QUESTION_REACTIONS[status] || QUESTION_REACTIONS.wrong;
  return pool[index % pool.length];
}
