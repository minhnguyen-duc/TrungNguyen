"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/Container";

export function Hero() {
  return (
    <section
      aria-label="Mở đầu"
      className="relative flex min-h-[100svh] flex-col items-center justify-center text-center"
    >
      <Container className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <p className="mb-6 font-body text-xs uppercase tracking-[0.35em] text-muted">
            Nếu em tình cờ đọc được
          </p>
          <h1 className="font-display text-5xl leading-tight text-ink sm:text-6xl">
            Xin lỗi em
          </h1>
          <p className="mx-auto mt-8 max-w-sm font-body leading-relaxed text-muted">
            Đây không phải lời níu kéo. Chỉ là vài điều tôi chưa kịp nói cho đúng.
          </p>
        </motion.div>
      </Container>

      <ChevronDown
        className="absolute bottom-10 h-5 w-5 text-muted/60"
        aria-hidden="true"
        strokeWidth={1.5}
      />
    </section>
  );
}
