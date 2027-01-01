"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/Container";

const PARTS = [
  {
    title: "Chuyện đã qua",
    lines: [
      "Đầu năm 2026, tôi chỉ là một người khách đến uống cà phê, còn em là người phục vụ.",
      "Rồi một ngày, tôi nhận ra mình thích em.",
    ],
  },
  {
    title: "Điều tôi đã làm sai",
    lines: [
      "Tôi không biết cách nói ra.",
      "Tôi hay nhìn em từ xa. Đến sinh nhật em, tôi không dám đưa quà tận tay mà treo lên xe.",
      "Khi đó tôi nghĩ mình chỉ đang ngại ngùng. Nhưng ở phía em, một người gần như xa lạ cứ nhìn mình và biết xe của mình là điều đáng sợ.",
    ],
  },
  {
    title: "Lời xin lỗi",
    lines: [
      "Tôi không có ý làm hại em. Nhưng ý định của tôi không làm nỗi sợ của em bớt thật.",
      "Em cảm thấy bất an là điều dễ hiểu, và lỗi đó thuộc về tôi.",
      "Tôi xin lỗi.",
    ],
  },
  {
    title: "Lời chào",
    lines: [
      "Quán đã đóng cửa, và tôi để câu chuyện dừng lại ở đó.",
      "Em không cần trả lời, cũng không cần phải nghĩ lại về tôi.",
      "Mong em luôn được bình yên và thấy an toàn, ở bất cứ đâu.",
    ],
  },
];

export function Letter() {
  return (
    <article aria-label="Lá thư" className="py-16">
      <Container className="max-w-xl space-y-28">
        {PARTS.map((part) => (
          <motion.section
            key={part.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="mb-6 font-body text-xs uppercase tracking-[0.25em] text-amber">
              {part.title}
            </h2>
            <div className="space-y-5 font-display text-lg leading-loose text-ink/90 sm:text-xl">
              {part.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.section>
        ))}
      </Container>
    </article>
  );
}
