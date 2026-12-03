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
  // ชื่อแฟนและวันที่เริ่มคุยกันวันแรก (10 กุมภาพันธ์ 2569 = 2026-02-10)
  recipientName: "พี่ตูน",
  senderSignOff: "จากคนที่จะคิดถึงพี่ตูนทุกวันตอนไปฝึกงาน 💗",
  firstTalkDateISO: "2026-02-10T00:00:00+07:00",
  firstTalkDateThai: "10 กุมภาพันธ์ 2569",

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
    dateBadge: "10 กุมภา 69 — เริ่มนับจากวันนี้แล้วกันนะ ิ ิ",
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
        caption: "since 10.02.69",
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
      "จากวันนั้นจนถึงวันนี้ พี่ตูนคือคนที่ทำให้น้องเปลี่ยนไปมากกๆ ทั้งความคิด และเรื่องการใช้ชีวิตในหลายๆเรื่อง ได้แลกเปลี่ยนความคิดกันเยอะมากๆๆ",
    stamps: [
      { label: "วันที่จำความได้ 😍", value: "10 ก.พ. 69", icon: "💌" },
      { label: "ตำแหน่งพิเศษ", value: "คนโปรดของใจ", icon: "🎀" },
      { label: "สถานะตอนนี้", value: "คิดถึงทุกวัน", icon: "🌷" },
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
      dateLabel: "14 กุมภาพันธ์ 2569",
      title: "ช่อดอกไม้ 2 ช่อแรกของเรา",
      description:
        "ช่อดอกไม้ 2 ช่อแรกที่น้องให้พี่ตูน ตอนนั้นคิดออกมาแค่ว่าอยากจะซื้อดอกไม้ให้ ถ้าซื้อให้คงมีคะแนนเพิ่มมก็เลยจัดเลยย สรุปตอนนั้นคะแนนเพิ่มไหม ?",
      quote: "You don't know, babe, when you hold me and kiss me slowly, it's the sweetest thing...",
      photo: {
        src: "/photos/chapter-1-a.jpg",
        caption: "ช่อแรกแบบคาดไม่ถึง 😎💐",
        dateStamp: "BOUQUET #01",
        tilt: -5,
        tapeStyle: "gingham",
        placeholderTheme: "rose",
        placeholderEmoji: "💐",
      },
      extraPhoto: {
        src: "/photos/chapter-1-b.jpg",
        caption: "ช่อที่สองที่มาได้จากตังเพื่อน 🌹",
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
      dateLabel: "วันธรรมดาที่รั่วๆของเรา",
      title: "ความสุขที่อยู่กับคนนึงที่ยิ้มเก่งมากๆ",
      description:
        "ตั้งแต่อยู่ด้วยกันมาไม่รู้ทำไมเวลาเห็นพี่ตูนยิ้มแล้วมันได้พลังบวกเยอะมากๆเลย จนตอนมันก็อดคิดถึงรอยยิ้มพี่ตูนไม่ได้เลย ถึงบางทีจะดื้อก็เถอะ พี่ตูนเป็นคนที่ Energy ล้นมากกก",
      quote: "อยู่กับเธอแล้วการยิ้มกว้างมันเป็นเรื่องที่โครตง่ายเลย",
      photo: {
        src: "/photos/chapter-2-a.jpg",
        caption: "เข้ามุมมๆๆ 5555",
        dateStamp: "LITTLE MOMENT",
        tilt: -5,
        tapeStyle: "gingham",
        placeholderTheme: "peach",
        placeholderEmoji: "🍓",
      },
      extraPhotos: [
        {
          src: "/photos/chapter-2-b.jpg",
          caption: "ยิ้มน่าร้ากก ✨",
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
      title: "ขอบคุณที่เป็นความสบายใจและรอยยิ้มให้น้องนะ",
      description:
        "ขอบคุณที่คอยอยู่ข้างๆ ให้กำลังใจในหลายๆเรื่อง ไม่เคยรู้สึกว่าได้รับมากขนาดนี้มาก่อนเลย ไม่รู้จะบอกยังไง แต่เค้าอยากแต่งงานกับเธอ 😭",
      quote: "If life is a movie, oh you're the best part.",
      photo: {
        src: "/photos/chapter-3-a.jpg",
        caption: "แก้มมันอ้วงง้าา 💗",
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
      dateLabel: "สุดท้าย แต่ไม่ท้ายสุด",
      title: "ถึงจะห่างกัน แต่น้องจะไม่ดื้อแล้วใส่ใจ ดูแลพี่ตูนให้เหมือนเดิมและดีกว่าเดิมนะ",
      description:
        "อยากจะบอกว่า จำนวนวัน 200 เกือบ 300 วันที่ผ่านมาที่ได้อยู่ด้วยกันมา มันมีอะไรหลายๆอย่างที่ตัวน้องไม่เคยได้จากรักครั้งไหน และเรื่องความคิดอะไรหลายๆอย่าง น้องได้มันมาจากพี่ตูนทั้งหมด ทุกวันนี้พี่ตูนก็ยังเป็นคนแรกที่เวลาเจออะไรน่าสนุกก็มาเล่าให้ฟังเป็นคนแรก ก่อนนอนก็เจอพี่ตูนคนสุดท้าย ทุกๆอย่างพี่ตูนจะเป็นคนแรกที่รู้ และคนสุดท้ายก่อนจะนอนเสมอ",
      quote: "น้องรักพี่ตูนมากนะ",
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
    title: "คัดรูปน่ารักๆมาแปะให้ดูเล่น",
    subtitle: "แตะที่แต่ละรูปเพื่อเปิดดูเต็มๆ พร้อมโน้ตที่แอบเขียนไว้ข้างหลังรูปนะ 📸",
  },

  galleryPhotos: [
    {
      id: "mem-1",
      src: "/photos/memory-1.jpg",
      caption: "รูปคู่รูปแรก 💗",
      dateStamp: "MEMORY #01",
      note: "ชอบๆๆ รูปคู่รูปแรกน้องยังผอมอยู่เบยยย",
      tilt: -4,
      tapeStyle: "gingham",
      placeholderTheme: "rose",
      placeholderEmoji: "🎀",
    },
    {
      id: "mem-2",
      src: "/photos/memory-2.jpg",
      caption: "วันนั้นตื่นเต้นสุดๆ ✨",
      dateStamp: "MEMORY #02",
      note: "กลัวแผนจะโป๊ะมาก แต่มีคนเมาเลยตื่นเต้นกลัวถึงห้องละน็อคมากกว่าแล้วว",
      tilt: 3,
      tapeStyle: "polka",
      placeholderTheme: "peach",
      placeholderEmoji: "🍰",
    },
    {
      id: "mem-3",
      src: "/photos/memory-3.jpg",
      caption: "แก้มเยอะเกินปุยมุ้ย 🥺",
      dateStamp: "MEMORY #03",
      note: "สาวหูแมว Mc Donals ภรรยาผมเอง",
      tilt: -2.5,
      tapeStyle: "blush",
      placeholderTheme: "lavender",
      placeholderEmoji: "🌷",
    },
    {
      id: "mem-4",
      src: "/photos/memory-4.jpg",
      caption: "ของอร่อย + พี่ตูน = ฟิน ✗ อ้วน ✓",
      dateStamp: "MEMORY #04",
      note: "กินยังไงให้น้องอ้วนอยู่คนเดียว ก็ดูเอาา!!",
      tilt: 4,
      tapeStyle: "cream",
      placeholderTheme: "strawberry",
      placeholderEmoji: "🍓",
    },
    {
      id: "mem-5",
      src: "/photos/memory-5.jpg",
      caption: "ช่วงเวลาที่อยากหยุดไว้ 🥹",
      dateStamp: "MEMORY #05",
      note: "จะไปฝึกงานแล้ว ไม่อยากไปเลยย 😭",
      tilt: -3,
      tapeStyle: "polka",
      placeholderTheme: "rose",
      placeholderEmoji: "☁️",
    },
    {
      id: "mem-6",
      src: "/photos/memory-6.jpg",
      caption: "ตัวขี้แกล้ง 💞",
      dateStamp: "MEMORY #06",
      note: "ขอบคุณนะ ที่เข้ามาป่วนในชีวิตน้องให้มันไม่เงียบ",
      tilt: 2,
      tapeStyle: "gingham",
      placeholderTheme: "peach",
      placeholderEmoji: "💌",
    },
    {
      id: "mem-7",
      src: "/photos/memory-7.jpg",
      caption: "บุคคลโมโหหิว 😜",
      dateStamp: "MEMORY #07",
      note: "คิดถึงงง อยากกินข้าวด้วยกันทุกมื้อเหมือนเดิม",
      tilt: -3.5,
      tapeStyle: "cream",
      placeholderTheme: "lavender",
      placeholderEmoji: "🧸",
    },
    {
      id: "mem-8",
      src: "/photos/memory-8.jpg",
      caption: "เด็กน้อยยเอ้ยย!!",
      dateStamp: "MEMORY #08",
      note: "น่ารักกดี แม่อุ้มลูกก 5555",
      tilt: 3.5,
      tapeStyle: "blush",
      placeholderTheme: "strawberry",
      placeholderEmoji: "🌸",
    },
    {
      id: "mem-9",
      src: "/photos/memory-9.jpg",
      caption: "My Heart 🎶",
      dateStamp: "MEMORY #09",
      note: "รักพี่ตูนน้าาาาาาาาาาา",
      tilt: -1.5,
      tapeStyle: "gingham",
      placeholderTheme: "rose",
      placeholderEmoji: "✨",
    },
  ] as GalleryPhoto[],

  // การ์ดพลิกได้ "เปิดอ่านตอนคิดถึงกัน" (เข้าธีมไปฝึกงานต่างจังหวัด)
  openWhenHeading: {
    eyebrow: "Open When...",
    title: "การ์ดเล็กๆ เก็บไว้เปิดอ่านตอนคิดถึง",
    subtitle: "ระหว่างที่ฉันไปฝึกงานต่างจังหวัด ถ้าวันไหนรู้สึกแบบไหน แตะพลิกการ์ดดูนะ 💌",
  },

  openWhenCards: [
    {
      id: "miss-me",
      tag: "OPEN WHEN #01",
      frontTitle: "คิดถึงกันอะป่าว",
      emoji: "💭",
      backTitle: "เอ๊ะ กำลังคิดถึงพอดีเลยยย",
      message:
        "ถ้าเปิดการ์ดนี้แปลว่ากำลังคิดถึงอยู่ใช่ไหมล้าา อยากจะบอกว่าโทรมาได้ 24/7 เลยนะสำหรับพี่ตูนนะ อยู่ตรงนี้ตลอดเบยย 🫂",
      signature: "💗",
    },
    {
      id: "tired-day",
      tag: "OPEN WHEN #02",
      frontTitle: "เจอเรื่องแย่ๆมารึเปล่า",
      emoji: "🌷",
      backTitle: "พี่ตูนเก่งที่สุดแล้วนะวันนี้",
      message:
        "พี่ตูนไม่ต้องกลัวนะ เรื่องอะไรแย่ๆมันผ่านมาเดี๋ยวมันก็ผ่านไป น้องคอยเป็นกำลังใจให้เสมอทุกวันเลยนะครับ",
      signature: "ภูมิใจในตัวพี่ตูนที่สูดด ✨",
    },
    {
      id: "goodnight",
      tag: "OPEN WHEN #03",
      frontTitle: "ก่อนเข้านอนคืนนี้",
      emoji: "🌙",
      backTitle: "ฝันดีนะคนเก่งของน้อง",
      message:
        "ห่มผ้าห่มในดีๆ เอาอียอนมากอดและเอาโอลาฟกับจูจูปิดซ้าย-ขวาด้วยย",
      signature: "Goodnight, my best part 🎀",
    },
    {
      id: "promise",
      tag: "OPEN WHEN #04",
      frontTitle: "คำสัญญา... ระหว่างไปฝึกงาน",
      emoji: "🤙",
      backTitle: "สัญญา 3 ข้อกับพี่ตูน",
      message:
        "1. จะแบ่งเวลาให้ดีๆจะไม่ทำให้พี่ตูนรู้สึกว่าอยู่คนเดียว 2. ว่างเมื่อไหร่จะโทรหาแน่นอนน 3. จะตั้งใจฝึกงานให้จบไวๆ จะได้กลับไปหาเร็วๆ",
      signature: "เกี่ยวก้อยสัญญาเลย 💕",
    },
  ] as OpenWhenCard[],

  // มินิเกมน่ารักๆ คั่นก่อนเปิดจดหมาย
  miniGame: {
    eyebrow: "One Little Question",
    title: "เดี๋ยวก่อนเปิดจดหมายสุดท้าย...",
    question: "พี่ตูนคิดถึงน้องมากไหมมม? 🥺",
    yesLabel: "คิดถึงมากกกๆๆๆ 💕",
    noLabels: [
      "ไม่คิดถึงหรอก 😜",
      "เอ๊ะ กดไม่โดนเหรอ~",
      "พี่ตูนใจร้ายเหรอ 🥺",
      "ปุ่มนี้หนีเก่งนะ 💨",
      "กดไม่ได้หรอก อิอิ 🎀",
      "ยอมแพ้แล้วกดรักเถอะ!",
    ],
    successTitle: "เย้!! พี่ตูนคิดถึงน้องหรือนี้ 💗",
    successSubtitle: "ไปกดอ่านซองจดหมายด้านล่างด้วยนะ กดเปิดอ่านได้เลย 💌",
  },

  // จดหมายฉบับสุดท้าย
  loveLetter: {
    eyebrow: "The Final Letter",
    title: "จดหมายถึงพี่ตูน",
    lockedHint: "ตอบคำถามน่ารักๆ ข้างบนก่อนน้า แล้วซองจดหมายจะปลดล็อกให้เปิดทันทีเลย 🎀",
    tapToOpenLabel: "แตะที่ซองเพื่อเปิดจดหมาย 💌",
    envelopeTo: "To: พี่ตูนคนน่ารัก 🎀",
    envelopeFrom: "From: สุดหล่อ",
    date: "To : พี่ตูนคนสวย",
    greeting: "ถึง พี่ตูน ที่ยิ้มเก่งที่สุดในโลก,",
    paragraphs: [
      "ตั้งแต่วันที่ 10 กุมภา ที่จำความได้คือน้องชวนคุยละเหมือนเป็นช่วงที่พี่ตูนหางานพอดี ตั้งแต่ตอนนั้นจนตอนนี้ก็เกือบ 300 วันแล้ว พี่ตูนเป็นคนที่ยิ้มเก่งมาก แต่เขาบอกว่าคนยิ้มเก่งมักมีบาดแผลอยู่ในใจลึกๆ,",
      "น้องก็มีบางครั้งที่ไม่รู้เรื่องหรือพูดไม่คิด รู้เรื่องความรักแบบผิดๆบ้างจนเผลอทำพี่ตูนเสียใจอยู่บ่อยๆ น้องเลยอยากจะถือโอกาสนี้ ขอโทษ และปรับตัวใหม่ให้เป็นคนที่ดีขึ้นสำหรับตัวน้องเองและพี่ตูน ผมไม่อยากเป็นคนที่ทำให้พี่ตูนต้องร้องไห้เลย เวลาผมทำพี่ร้องไห้ผมโครตจะเกลียดตัวเองเลย",
      "เรื่องราวต่างๆที่เราสองคนผ่านมันมาด้วยกัน ไม่ว่าจะช่วงที่พี่ตูนอ่านเตรียมสอบ ช่วงงานหนักๆจนต้องเอามาทำต่อเสาร์ - อาทิตย์ หรือเรื่องที่ตัดสินใจยากๆของเราทั้งสองในการเลือกสิ่งที่อยากได้ มันทำให้น้องได้รู้เลยว่าความรักกับการมีชีวิตคู่มันเป็นแบบนี้เองหรอ",
      "จนตอนที่เราได้อยู่ด้วยกันทุกวันบางทีก็คิดนะว่า ความรัก ชีวิตคู่ มันแค่นี้เอง ได้อยู่ด้วยกัน หัวเราะด้วยกัน เล่าเรื่องที่เจอแต่ละกันให้กันฟัง นั่งกินข้าวด้วยกัน นอนดูนู้นนี้นั้นด้วยกัน แม่งมีความสุขชิบหายเลย",
      "สุดท้ายนี้ น้องอยากจะบอกพี่ว่า คนเราไม่มีใครที่ Perfect ทั้งน้องเองและพี่ตูน อยากให้พี่ตูนช่วยจับมือน้องไปนานๆนะ น้องอยากจะเป็นคนที่ดีขึ้น แต่อยากจะดีขึ้นไปกับพี่ ผมอาจจะแย่หน่อยบางเรื่องผมปรับตัวให้เป็นคนที่ดีขึ้นนะ",
      "ผมรักพี่มากน้าา 💕",
    ],
    closing: "",
    signature: "ตุยตุ้ย 🎀✨",
    hugButtonText: "ส่งกอดๆๆ ให้น้องหน่อนน",
  },
} as const;
