export interface ChapterPhoto {
  src: string;
  caption: string;
  dateStamp: string;
  tilt: number;
  tapeStyle: "gingham" | "polka" | "blush" | "cream";
  placeholderTheme: "rose" | "peach" | "lavender" | "strawberry";
  placeholderEmoji: string;
}

export interface StoryChapter {
  id: string;
  chapterNumber: string;
  englishLabel: string;
  dateLabel: string;
  title: string;
  description: string;
  quote: string;
  photo: ChapterPhoto;
  extraPhoto?: ChapterPhoto;
  extraPhotos?: ChapterPhoto[];
  sticker: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  dateStamp: string;
  note: string;
  tilt: number;
  tapeStyle: "gingham" | "polka" | "blush" | "cream";
  placeholderTheme: "rose" | "peach" | "lavender" | "strawberry";
  placeholderEmoji: string;
}

export interface OpenWhenCard {
  id: string;
  tag: string;
  frontTitle: string;
  emoji: string;
  backTitle: string;
  message: string;
  signature: string;
}

/**
 * =====================================================================
 *  🎀 ไฟล์ตั้งค่าเนื้อหาและรูปภาพทั้งหมด (แก้ที่นี่ที่เดียวได้เลย!)
 * =====================================================================
 *  วิธีใส่รูปของตัวเอง:
 *    1. นำไฟล์รูป (.jpg / .png / .webp) ไปวางในโฟลเดอร์ `public/photos/`
 *    2. ตั้งชื่อไฟล์ให้ตรงกับ `src` ด้านล่าง เช่น `chapter-1.jpg`, `memory-1.jpg`
 *       (หรือแก้ชื่อไฟล์ใน `src` ให้ตรงกับรูปของคุณก็ได้)
 *
 *  วิธีใส่เพลง Best Part - Daniel Caesar (feat. H.E.R.):
 *    - นำไฟล์เพลง `.mp3` ไปวางไว้ที่ `public/music/best-part.mp3`
 *    - ถ้ายังไม่ได้วางไฟล์ ระบบจะมีเสียงดนตรีเปียโนกล่องดนตรีหวานๆ เล่นแทนอัตโนมัติ
 * =====================================================================
 */
export const STORY_CONFIG = {
  // ชื่อแฟนและวันที่เริ่มคุยกันวันแรก (13 กุมภาพันธ์ 2569 = 2026-02-13)
  recipientName: "พี่ตูน",
  senderSignOff: "จากคนที่จะคิดถึงพี่ตูนทุกวันตอนไปฝึกงาน 💗",
  firstTalkDateISO: "2026-02-13T00:00:00+07:00",
  firstTalkDateThai: "13 กุมภาพันธ์ 2569",

  // ข้อมูลเพลงพื้นหลัง
  music: {
    title: "Best Part",
    artist: "Daniel Caesar (feat. H.E.R.)",
    // ลิงก์ YouTube สำหรับเล่นเพลงบนเว็บโดยตรง (ใส่เฉพาะรหัสหลัง youtu.be/ หรือ v=)
    youtubeVideoId: "J_qRIUVlDpE",
    // หรือถ้ามีไฟล์ mp3 ใน public/music/best-part.mp3 ก็ใช้ได้เช่นกัน
    audioSrc: "/music/best-part.mp3",
  },

  // หน้าปก (Hero)
  hero: {
    eyebrow: "A little scrapbook before I go",
    titlePrefix: "ถึง",
    titleName: "พี่ตูน",
    subtitle:
      "สมุดความทรงจำเล่มเล็กๆ ที่ตั้งใจทำไว้ให้พี่ตูน เผื่ออยากจะมีไดอารี่เก็บความทรงจำเล็กๆน้อยยย",
    dateBadge: "13 กุมภา 69 — เริ่มนับจากวันนี้แล้วกันนะ ิ ิ",
    ctaText: "เปิดสมุดความทรงจำ",
    // รูปเล็กๆ ที่ลอยประดับหน้าปก (จะโชว์รูปจริงเมื่อนำไฟล์มาใส่)
    floatingPhotos: [
      {
        src: "/photos/cover-1.jpg",
        caption: "คนโปรด 🎀",
        placeholderTheme: "rose" as const,
        placeholderEmoji: "🌸",
      },
      {
        src: "/photos/cover-2.jpg?v=2",
        caption: "since 13.02.69",
        placeholderTheme: "peach" as const,
        placeholderEmoji: "💌",
      },
    ],
  },

  // ส่วนนับเวลาตั้งแต่วันแรกที่คุยกัน
  counter: {
    eyebrow: "Our Precious Time",
    title: "กี่วันแล้วน้าา ที่รู้จักกันน",
    subtitle:
      "จากวันนั้นจนถึงวันนี้ พี่ตูนคือคนที่ทำให้น้องเปลี่ยนไปมากกๆ ทั้งความคิด และเรื่องการใช้ชีวิตบางเรื่อง",
    stamps: [
      { label: "วันที่จำความได้ 😍", value: "13 ก.พ. 69", icon: "💌" },
      { label: "ตำแหน่งพิเศษ", value: "คนโปรดของใจ", icon: "🎀" },
      { label: "สถานะตอนนี้", value: "คิดถึงล่วงหน้า", icon: "🌷" },
    ],
  },

  // เรื่องราวทีละหน้า (Scroll Chapters)
  chaptersHeading: {
    eyebrow: "Page by Page",
    title: "เรื่องราวของเรา...",
    subtitle: "เลื่อนลงไปช้าๆ นะพี่ตูน",
  },

  chapters: [
    {
      id: "chapter-1",
      chapterNumber: "01",
      englishLabel: "Chapter I • First Two Bouquets",
      dateLabel: "13 กุมภาพันธ์ 2569",
      title: "ช่อดอกไม้ 2 ช่อแรกของเรา",
      description:
        "ช่อดอกไม้ 2 ช่อแรกที่เต็มไปด้วยความน่ารักและความทรงจำดีๆ ทั้งช่อสุดพิเศษที่มีใบเดียวในโลก และช่อดอกไม้แสนหวานที่เป็นจุดเริ่มต้นเรื่องราวระหว่างเรากับพี่ตูน ขอบคุณที่ทำให้ช่วงเวลานั้นพิเศษมากๆ นะ",
      quote: "You don't know, babe, when you hold me and kiss me slowly, it's the sweetest thing...",
      photo: {
        src: "/photos/chapter-1-a.jpg",
        caption: "ช่อแรกสุดพิเศษ 😎💐",
        dateStamp: "BOUQUET #01",
        tilt: -5,
        tapeStyle: "gingham",
        placeholderTheme: "rose",
        placeholderEmoji: "💐",
      },
      extraPhoto: {
        src: "/photos/chapter-1-b.jpg",
        caption: "ช่อที่สองแสนหวาน 🌹",
        dateStamp: "BOUQUET #02",
        tilt: 5,
        tapeStyle: "polka",
        placeholderTheme: "peach",
        placeholderEmoji: "🌹",
      },
      sticker: "💐",
    },
    {
      id: "chapter-2",
      chapterNumber: "02",
      englishLabel: "Chapter II • Little Moments",
      dateLabel: "วันธรรมดาที่น่ารัก",
      title: "ความสุขที่อยู่ในเรื่องเล็กๆ",
      description:
        "ตั้งแต่มีพี่ตูนเข้ามา วันธรรมดาๆ ก็ไม่เคยธรรมดาอีกเลย แค่ได้เล่าเรื่องที่เจอในแต่ละวัน ได้หยอก ได้กวน ได้เห็นพี่ตูนยิ้ม ก็รู้สึกเหมือนได้ชาร์จพลังเต็มร้อยทุกที",
      quote: "อยู่กับพี่ตูนแล้วโลกมันน่ารักขึ้นตั้งเยอะเลย",
      photo: {
        src: "/photos/chapter-2-a.jpg",
        caption: "เรื่องเล็กๆ ที่น่ารัก",
        dateStamp: "LITTLE MOMENT",
        tilt: -5,
        tapeStyle: "gingham",
        placeholderTheme: "peach",
        placeholderEmoji: "🍓",
      },
      extraPhotos: [
        {
          src: "/photos/chapter-2-b.jpg",
          caption: "รอยยิ้มที่ชอบบบ ✨",
          dateStamp: "MY FAVORITE",
          tilt: 4.5,
          tapeStyle: "polka",
          placeholderTheme: "rose",
          placeholderEmoji: "🌷",
        },
        {
          src: "/photos/chapter-2-c.jpg",
          caption: "อันนี้ก็น่าเอ็นดู 🥺",
          dateStamp: "SO CUTE",
          tilt: -3,
          tapeStyle: "blush",
          placeholderTheme: "lavender",
          placeholderEmoji: "💗",
        },
        {
          src: "/photos/chapter-2-d.jpg",
          caption: "ตัวไรรเนี้ยย!!",
          dateStamp: "HAHAHA",
          tilt: 4,
          tapeStyle: "cream",
          placeholderTheme: "strawberry",
          placeholderEmoji: "😜",
        },
      ],
      sticker: "🌷",
    },
    {
      id: "chapter-3",
      chapterNumber: "03",
      englishLabel: "Chapter III • Safe Space",
      dateLabel: "ทุกวันที่ผ่านด้วยกัน",
      title: "ขอบคุณที่เป็นความสบายใจนะ",
      description:
        "ขอบคุณที่คอยรับฟังเรื่องงอแง คอยอยู่ข้างๆ ในวันที่เหนื่อย และคอยน่ารักกับฉันเสมอ พี่ตูนคือ 'Best Part' ในทุกๆ วันของฉันจริงๆ นะ",
      quote: "If life is a movie, oh you're the best part.",
      photo: {
        src: "/photos/chapter-3-a.jpg",
        caption: "ความสบายใจของฉัน 💗",
        dateStamp: "SAFE SPACE",
        tilt: -4.5,
        tapeStyle: "blush",
        placeholderTheme: "lavender",
        placeholderEmoji: "🦢",
      },
      extraPhoto: {
        src: "/photos/chapter-3-b.jpg",
        caption: "My Best Part ✨",
        dateStamp: "BEST PART",
        tilt: 4.5,
        tapeStyle: "gingham",
        placeholderTheme: "rose",
        placeholderEmoji: "🎀",
      },
      sticker: "✨",
    },
    {
      id: "chapter-4",
      chapterNumber: "04",
      englishLabel: "Chapter IV • Miles Apart, Close at Heart",
      dateLabel: "ก่อนออกเดินทางไปฝึกงาน",
      title: "ห่างกันแค่ระยะทาง แต่ใจอยู่ใกล้เหมือนเดิม",
      description:
        "อีกไม่นานฉันก็ต้องไปฝึกงานต่างจังหวัดแล้ว อาจจะไม่ได้เจอกันบ่อยเหมือนเดิม แต่อยากให้พี่ตูนรู้ไว้ว่าไม่ว่าจะอยู่จังหวัดไหน เวลาไหน พี่ตูนก็ยังเป็นคนแรกที่ฉันอยากเล่าเรื่องในแต่ละวันให้ฟังเสมอนะ",
      quote: "ระยะทางแค่ชั่วคราว แต่ความรู้สึกที่มีให้พี่ตูนอยู่ตรงนี้ตลอดไป",
      photo: {
        src: "/photos/chapter-4-a.jpg",
        caption: "เดี๋ยวฝึกงานเสร็จรีบกลับมาหานะ 🚄💕",
        dateStamp: "SEE YOU SOON",
        tilt: -4.5,
        tapeStyle: "cream",
        placeholderTheme: "strawberry",
        placeholderEmoji: "🩰",
      },
      extraPhoto: {
        src: "/photos/chapter-4-b.jpg",
        caption: "น่ารักขนาดนี้จะไม่คิดถึงได้ไง 🥺",
        dateStamp: "MISS YOU",
        tilt: 4.5,
        tapeStyle: "polka",
        placeholderTheme: "rose",
        placeholderEmoji: "💗",
      },
      sticker: "🌸",
    },
  ] as StoryChapter[],

  // กำแพงรวมรูปโพลารอยด์ตลอดที่ผ่านมา
  galleryHeading: {
    eyebrow: "Polaroid Scrapbook",
    title: "รวมรูปความทรงจำตลอดที่ผ่านมา",
    subtitle: "แตะที่แต่ละรูปเพื่อเปิดดูเต็มๆ พร้อมโน้ตที่แอบเขียนไว้ข้างหลังรูปนะ 📸",
  },

  galleryPhotos: [
    {
      id: "mem-1",
      src: "/photos/memory-1.jpg",
      caption: "รูปคู่ใบโปรด 💗",
      dateStamp: "MEMORY #01",
      note: "ชอบรูปนี้มากกก ดูทีไรก็ยิ้มตามทุกทีเลยพี่ตูน",
      tilt: -4,
      tapeStyle: "gingham",
      placeholderTheme: "rose",
      placeholderEmoji: "🎀",
    },
    {
      id: "mem-2",
      src: "/photos/memory-2.jpg",
      caption: "วันนั้นสนุกสุดๆ ✨",
      dateStamp: "MEMORY #02",
      note: "อยากย้อนกลับไปเที่ยวด้วยกันแบบนี้อีกเยอะๆ เลย",
      tilt: 3,
      tapeStyle: "polka",
      placeholderTheme: "peach",
      placeholderEmoji: "🍰",
    },
    {
      id: "mem-3",
      src: "/photos/memory-3.jpg",
      caption: "น่ารักเกินปุยมุ้ย 🥺",
      dateStamp: "MEMORY #03",
      note: "มุมไหนพี่ตูนก็น่ารักไปหมดเลย อันนี้ไม่ได้อวยนะ พูดจริง!",
      tilt: -2.5,
      tapeStyle: "blush",
      placeholderTheme: "lavender",
      placeholderEmoji: "🌷",
    },
    {
      id: "mem-4",
      src: "/photos/memory-4.jpg",
      caption: "ของอร่อย + พี่ตูน = ฟิน",
      dateStamp: "MEMORY #04",
      note: "ไว้ฝึกงานกลับมาเมื่อไหร่ พาไปกินของอร่อยอีกนะ!",
      tilt: 4,
      tapeStyle: "cream",
      placeholderTheme: "strawberry",
      placeholderEmoji: "🍓",
    },
    {
      id: "mem-5",
      src: "/photos/memory-5.jpg",
      caption: "ช่วงเวลาที่อยากหยุดไว้",
      dateStamp: "MEMORY #05",
      note: "ทุกวินาทีที่อยู่ด้วยกันมันผ่านไปไวมากเลย",
      tilt: -3,
      tapeStyle: "polka",
      placeholderTheme: "rose",
      placeholderEmoji: "☁️",
    },
    {
      id: "mem-6",
      src: "/photos/memory-6.jpg",
      caption: "แค่มีกันก็พอแล้ว 💞",
      dateStamp: "MEMORY #06",
      note: "ขอบคุณที่เข้ามาทำให้ชีวิตช่วงนี้สดใสขึ้นมากๆ นะพี่ตูน",
      tilt: 2,
      tapeStyle: "gingham",
      placeholderTheme: "peach",
      placeholderEmoji: "💌",
    },
    {
      id: "mem-7",
      src: "/photos/memory-7.jpg",
      caption: "โหมดแกล้งกัน 😜",
      dateStamp: "MEMORY #07",
      note: "ถึงจะชอบกวน แต่ก็รักพี่ตูนที่สุดเลยนะรู้ป่าว",
      tilt: -3.5,
      tapeStyle: "cream",
      placeholderTheme: "lavender",
      placeholderEmoji: "🧸",
    },
    {
      id: "mem-8",
      src: "/photos/memory-8.jpg",
      caption: "เก็บไว้ดูตอนคิดถึง",
      dateStamp: "MEMORY #08",
      note: "รูปนี้จะเก็บไว้ดูเวลาเหนื่อยๆ ตอนไปฝึกงานต่างจังหวัดนะ",
      tilt: 3.5,
      tapeStyle: "blush",
      placeholderTheme: "strawberry",
      placeholderEmoji: "🌸",
    },
    {
      id: "mem-9",
      src: "/photos/memory-9.jpg",
      caption: "My Best Part 🎶",
      dateStamp: "MEMORY #09",
      note: "และจะมีรูปความทรงจำของเราเพิ่มขึ้นอีกเรื่อยๆ แน่นอน!",
      tilt: -1.5,
      tapeStyle: "gingham",
      placeholderTheme: "rose",
      placeholderEmoji: "✨",
    },
  ] as GalleryPhoto[],

  // การ์ดพลิกได้ "เปิดอ่านตอนคิดถึงกัน" (เข้าธีมไปฝึกงานต่างจังหวัด)
  openWhenHeading: {
    eyebrow: "Open When...",
    title: "การ์ดเล็กๆ เก็บไว้เปิดอ่านตอนห่างกัน",
    subtitle: "ระหว่างที่ฉันไปฝึกงานต่างจังหวัด ถ้าวันไหนรู้สึกแบบไหน แตะพลิกการ์ดดูนะ 💌",
  },

  openWhenCards: [
    {
      id: "miss-me",
      tag: "OPEN WHEN #01",
      frontTitle: "เปิดอ่านตอน... คิดถึงกัน",
      emoji: "💭",
      backTitle: "เราก็คิดถึงพี่ตูนเหมือนกันนะ!",
      message:
        "ถ้าเปิดการ์ดนี้แปลว่ากำลังคิดถึงอยู่ใช่ไหม ทักมาหาหรือโทรมาหาได้เลยนะ ถึงจะอยู่คนละจังหวัด แต่ใจส่งไปกอดพี่ตูนอยู่ข้างๆ ตลอดเลย 🫂",
      signature: "กอดแน่นๆ ผ่านจอ 💗",
    },
    {
      id: "tired-day",
      tag: "OPEN WHEN #02",
      frontTitle: "เปิดอ่านตอน... เหนื่อยจากวันหนักๆ",
      emoji: "🌷",
      backTitle: "พี่ตูนเก่งที่สุดแล้วนะวันนี้",
      message:
        "พักหายใจลึกๆ ดื่มน้ำเย็นๆ แล้วค่อยๆ ปล่อยเรื่องหนักใจออกไปนะ ไม่ว่าจะเหนื่อยแค่ไหน พี่ตูนยังมีฉันคอยเป็นกำลังใจและคอยฟังอยู่ตรงนี้เสมอเลย",
      signature: "ภูมิใจในตัวพี่ตูนนะ ✨",
    },
    {
      id: "goodnight",
      tag: "OPEN WHEN #03",
      frontTitle: "เปิดอ่านตอน... ก่อนเข้านอนคืนนี้",
      emoji: "🌙",
      backTitle: "ฝันดีนะคนเก่งของใจ",
      message:
        "ห่มผ้าให้เรียบร้อย อย่านอนดึกเกินไปนะพี่ตูน ขอให้คืนนี้หลับสบาย ฝันหวานๆ แล้วพรุ่งนี้ตื่นมาเจอแต่เรื่องน่ารักๆ นะ เดี๋ยวพรุ่งนี้ตื่นมาคุยกันอีก!",
      signature: "Goodnight, my best part 🎀",
    },
    {
      id: "promise",
      tag: "OPEN WHEN #04",
      frontTitle: "คำสัญญา... ระหว่างไปฝึกงาน",
      emoji: "🤙",
      backTitle: "สัญญา 3 ข้อกับพี่ตูน",
      message:
        "1. จะคอยอัปเดตชีวิตประจำวันให้ฟังไม่ให้หายเงียบ 2. ว่างเมื่อไหร่จะรีบโทรหาและวิดีโอคอลให้หายคิดถึง 3. จะตั้งใจฝึกงานให้ผ่านไปไวๆ แล้วรีบกลับมาเจอกันนะ!",
      signature: "เกี่ยวก้อยสัญญาเลย 💕",
    },
  ] as OpenWhenCard[],

  // มินิเกมน่ารักๆ คั่นก่อนเปิดจดหมาย
  miniGame: {
    eyebrow: "One Little Question",
    title: "เดี๋ยวก่อนเปิดจดหมายสุดท้าย...",
    question: "ถามจริงนะพี่ตูน ระหว่างที่เราไปฝึกงานต่างจังหวัด พี่ตูนรักและจะคิดถึงเรามั้ย? 🥺",
    yesLabel: "รักและคิดถึงที่สุดเลย! 💕",
    noLabels: [
      "ไม่คิดถึงหรอก 😜",
      "เอ๊ะ กดไม่โดนเหรอ~",
      "พี่ตูนใจร้ายเหรอ 🥺",
      "ปุ่มนี้หนีเก่งนะ 💨",
      "กดไม่ได้หรอก อิอิ 🎀",
      "ยอมแพ้แล้วกดรักเถอะ!",
    ],
    successTitle: "เย้!! รู้แล้วว่าพี่ตูนน่ารักที่สุดในโลกเลย 💗",
    successSubtitle: "รางวัลของคนน่ารัก... ซองจดหมายข้างล่างปลดล็อกแล้วนะ กดเปิดอ่านได้เลย 💌",
  },

  // จดหมายฉบับสุดท้าย
  loveLetter: {
    eyebrow: "The Final Letter",
    title: "จดหมายถึงพี่ตูน",
    lockedHint: "ตอบคำถามน่ารักๆ ข้างบนก่อนน้า แล้วซองจดหมายจะปลดล็อกให้เปิดทันทีเลย 🎀",
    tapToOpenLabel: "แตะที่ซองเพื่อเปิดจดหมาย 💌",
    envelopeTo: "To: พี่ตูนคนโปรด 🎀",
    envelopeFrom: "From: คนที่รักพี่ตูนที่สุด",
    date: "ก่อนออกเดินทางไปฝึกงานต่างจังหวัด",
    greeting: "ถึง พี่ตูน ที่น่ารักที่สุดของฉัน,",
    paragraphs: [
      "ไม่รู้ว่าตอนที่พี่ตูนเปิดเว็บนี้อ่านอยู่ พี่ตูนจะยิ้มอยู่หรือเปล่า แต่อยากให้รู้ว่าฉันตั้งใจทำเว็บนี้มากๆ เลยนะ อยากเก็บเรื่องราวของเราตั้งแต่วันแรกที่คุยกันเมื่อวันที่ 13 กุมภา 69 เอาไว้ในที่ที่พี่ตูนจะเปิดกลับมาดูเมื่อไหร่ก็ได้",
      "ก่อนหน้านี้ฉันไม่เคยคิดเลยว่าจะมีใครสักคนที่ทำให้วันธรรมดาๆ ของฉันมันพิเศษและอบอุ่นได้มากขนาดนี้ ขอบคุณพี่ตูนมากๆ นะ ที่เข้ามาเป็นรอยยิ้ม เป็นความสบายใจ และเป็น 'Best Part' ในทุกๆ วันของฉัน",
      "พอใกล้จะถึงวันที่ต้องไปฝึกงานต่างจังหวัด จริงๆ ในใจก็แอบใจหายเหมือนกันที่จะไม่ได้เจอกันง่ายๆ เหมือนเดิม แต่ฉันก็อยากให้พี่ตูนมั่นใจนะว่า ระยะทางจะไม่ทำให้ความรู้สึกของฉันลดลงเลยแม้แต่นิดเดียว มีแต่จะคิดถึงพี่ตูนมากขึ้นทุกวันแน่นอน",
      "ระหว่างที่ฉันไม่อยู่ พี่ตูนต้องดูแลตัวเองดีๆ นะ กินข้าวให้ตรงเวลา พักผ่อนเยอะๆ อย่าหักโหมจนเกินไป ถ้าวันไหนเหนื่อยหรือคิดถึงกัน ก็เปิดเว็บนี้ขึ้นมาดูรูปของเรา ฟังเพลงนี้ แล้วทักมาหาฉันได้ตลอดเวลาเลยนะ",
      "ขอบคุณสำหรับทุกอย่างที่ผ่านมา และขอบคุณล่วงหน้าที่จะรอกันนะพี่ตูน ฉันจะตั้งใจฝึกงานให้ดีที่สุด แล้วจะรีบกลับมาอยู่ข้างๆ พี่ตูนเหมือนเดิม รักพี่ตูนมากๆ เลยนะ 💗",
    ],
    closing: "รักและคิดถึงพี่ตูนเสมอ,",
    signature: "คนของพี่ตูน 🎀✨",
    hugButtonText: "ส่งกอดกลับให้ฉันหน่อย",
  },
} as const;
