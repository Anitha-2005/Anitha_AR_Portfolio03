import { useEffect, useState } from "react";

interface TypingEffectProps {
  strings: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetween?: number;
}

export default function TypingEffect({
  strings,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetween = 2000,
}: TypingEffectProps) {
  const [currentText, setCurrentText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = strings[stringIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) => currentWord.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delayBetween);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setStringIndex((prev) => (prev + 1) % strings.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, stringIndex, strings, typingSpeed, deletingSpeed, delayBetween]);

  return (
    <span className="inline-block relative font-display font-bold text-gradient bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
      {currentText}
      <span className="absolute -right-1 bottom-0.5 w-[3px] h-[85%] bg-purple-400 animate-pulse" />
    </span>
  );
}
