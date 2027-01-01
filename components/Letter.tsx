"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/Container";

const PARAGRAPHS = [
  "Anh không hối tiếc vì những gì đã qua, và thời gian gặp em là thời gian đẹp đối với anh.",
  "Nhưng anh trách mình vì cách anh quan tâm, cách anh thể hiện là sai để cho cơ hội làm bạn, làm anh em với em cũng chẳng còn.",
  "Anh không có ý stalk em, anh cũng không có ý rình rập em. Anh chỉ là muốn xem người mình thích ngày hôm nay có đi làm không, có ổn không.",
  "Nhưng dần anh nhận ra em không thích điều đó và rạch rõ ranh giới nên anh đã cố gắng hạn chế nhưng a k biết sao cứ hôm nào a ráng né là đúng như hôm đó vô tình gặp. Anh k nói xạo đâu. Mà anh không biết em có vào đây để đọc nữa hay không. Nếu một ngày em vô tình đọc được thì anh mong em tha thứ cho những gì anh đã làm, dù vô tình hay cố ý anh đã làm cho em sợ.",
  "Em là cô gái tốt, theo cách anh nhìn. A k thích vì em chỉ đẹp đâu, mà chắc cũng do nợ của anh. Anh mong là dù sau này đi đâu và làm gì em cũng thật rạng rỡ và tốt bụng.",
  "Anh xin lỗi em vì tất cả, anh mong em thật thành công và hạnh phúc. Dù em làm điều gì, đi bất cứ đâu anh thật tâm , cầu chúc cho em.",
];

export function Letter() {
  return (
    <article aria-label="Lá thư" className="py-16">
      <Container className="max-w-xl space-y-10">
        {PARAGRAPHS.map((text) => (
          <motion.p
            key={text}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-display text-lg leading-loose text-ink/90 sm:text-xl"
          >
            {text}
          </motion.p>
        ))}
      </Container>
    </article>
  );
}
