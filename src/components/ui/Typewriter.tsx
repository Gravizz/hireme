'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TypewriterProps {
  words: string[];
  delay?: number;
}

export default function Typewriter({ words, delay = 3000 }: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[index];

    const timer = setTimeout(
      () => {
        if (isDeleting) {
          setText(currentWord.substring(0, text.length - 1));
        } else {
          setText(currentWord.substring(0, text.length + 1));
        }

        if (!isDeleting && text === currentWord) {
          setTimeout(() => setIsDeleting(true), delay);
        } else if (isDeleting && text === '') {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
        }
      },
      isDeleting ? 50 : 150,
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, index, words, delay]);

  return (
    <span className="inline-block min-w-[20ch] text-left">
      {text}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="ml-1 inline-block h-[1em] w-[2px] bg-primary align-middle"
      />
    </span>
  );
}
