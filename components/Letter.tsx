"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/Container";

const LINES = [
  "Anh không hối tiếc vì những gì đã qua, và thời gian gặp em là thời gian đẹp đối với anh.",
  "Nhưng anh trách mình vì cách anh quan tâm, cách anh thể hiện là sai để cho cơ hội làm bạn với em cũng chẳng còn.",
  "Anh không có ý stalk em, anh cũng không có ý rình rập em. Anh chỉ là muốn xem người mình thích ngày hôm nay có đi làm không, có ổn không. Cái cảm giác khi thật sự thích một người thật sự lý trí đã bị cảm xúc lấn át. Nhưng điều đó không phải là lời biện minh cho cái sai của anh. Sai vẫn là sai.",
  "Anh nhận ra em không thích điều đó và vạch rõ ranh giới nên anh đã cố gắng hạn chế nhưng anh không biết sao cứ hôm nào anh ráng né là đúng như hôm đó vô tình gặp. Anh không nói xạo đâu. Mà anh không biết em có vào đây để đọc nữa hay không. Nếu một ngày em vô tình đọc được thì anh mong em tha thứ cho những gì anh đã làm, dù vô tình hay cố ý anh đã làm cho em sợ.",
  "Em là cô gái tốt, theo cách anh nhìn. Anh không thích vì em chỉ đẹp đâu, mà chắc cũng do duyên nợ. Anh mong là dù sau này đi đâu và làm gì em cũng thật rạng rỡ và tốt bụng.",
  "Anh xin lỗi em vì tất cả, anh mong em thật thành công và hạnh phúc. Dù em làm điều gì, đi bất cứ đâu anh thật tâm , cầu chúc  mọi điều tốt đẹp cho em.",
  "Nếu một ngày em đọc được và bỏ qua cho anh, anh mong em bỏ block Facebook cho anh nhen. Còn nếu em không muốn thì cũng không sao, anh tôn trọng quyết định của em.",
  "À, hôm nay là 1/1/2027 nè .",
  "Anh chúc em năm mới nhiều may mắn và hạnh phúc nhen em.",
];

export function Letter() {
  return (
    <article aria-label="Lá thư" className="py-16">
      <Container className="max-w-xl space-y-8 whitespace-pre-wrap font-display text-lg leading-loose text-ink/90 sm:text-xl">
        {LINES.map((line) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {line}
          </motion.p>
        ))}
      </Container>
    </article>
  );
}
