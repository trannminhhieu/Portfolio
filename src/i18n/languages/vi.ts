import type { Translation } from "./en";

/** Vietnamese text for the site, same shape as en.ts. */
const vi: Translation = {
  languageSwitch: {
    en: "Chuyển sang tiếng Anh",
    vi: "Chuyển sang tiếng Việt",
    ja: "Chuyển sang tiếng Nhật",
  },
  hero: {
    tagline: "Chào cậu, để tớ kể một chút về bản thân nhé.",
    scroll: "Kéo xuống đi",
  },
  about: {
    kicker: "Chút xíu về tớ",
    nameLabel: "Chào cậu, tên tớ là",
    birthplaceLabel: "Tớ được sinh ra ở một nơi vô cùng đáng yêu tên là",
    birthplace: "TRÁI ĐẤT",
    schoolLabel: "Tớ đã học Cử nhân tại",
    school: "Đại học Việt Đức",
  },
  frisbee: {
    headingLead: "TỚ THỰC SỰ RẤT MÊ",
    headingWord: "FRISBEE",
    subline: "Để tớ kể cậu nghe về hành trình của tớ",
    label: "Frisbee",
    photoPlaceholder: "ảnh",
    enlargePhoto: (what: string) => `Phóng to ảnh: ${what}`,
    chapters: [
      {
        year: "2020",
        title: "Cú ném đầu tiên",
        text: "Trận Ultimate đầu tiên trong đời, chưa làm được gì nhiều nhưng vui cực.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2022",
        title: "Học ném flick",
        text: "Những trận pickup, những cú backhand chao đảo, rồi khoảnh khắc cú forehand cuối cùng cũng vào, dù tư thế hơi kỳ.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2023",
        title: "Giải quốc tế đầu tiên",
        text: "Giải đấu đầu tiên: bước ra sân chơi lớn. Hồi hộp, một điểm ghi được, cho đội tuyển Việt Nam.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2023",
        title: "MeKong Cup",
        text: "Đội trong mơ mà tớ được tham gia, những con người ở đó, và Spirit of the Game bắt đầu có ý nghĩa với tớ.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2023",
        title: "Rsuit",
        text: "Đội trưởng tuyến Offense. Nóng tính, chẳng có thời gian để chill.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2024",
        title: "Trận giao hữu",
        text: "Chơi cùng những con người tuyệt vời. Học cách kiềm chế bản thân.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2025",
        title: "Rsuit, hai năm sau",
        text: "Gồng gánh đến phút chót; dù thua trận đó, bọn tớ đã cho thấy mình làm được gì.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2025",
        title: "Banana Pick up",
        text: "Thắng rồi, ăn chuối thôi!",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "2026",
        title: "Hạng ba tại RSUIT",
        text: "Ừ...thì..., hiệp một chơi tốt, nhưng hiệp hai thì tệ hết chỗ nói. Quá tam ba bận, cuối cùng cũng thắng.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
      {
        year: "Hiện tại",
        title: "Vẫn đang ném",
        text: "Frisbee trong cuộc sống của tớ hôm nay, và những gì sắp tới.",
        imageAlt: "Mô tả ngắn về bức ảnh",
      },
    ],
  },
  quotes: {
    quote: "Tớ yêu những gì mình đang làm, mong là cậu cũng sẽ thích.",
    author: "Một người thông thái",
  },
  a11y: {
    cassette: "Hình vẽ hoạt hình một cuộn băng cát-xét có dòng chữ 'Summer 95 Radio Mix!'",
    person: "Hình minh họa một người đang cười, tóc nâu, đeo kính xanh",
  },
};

export default vi;
