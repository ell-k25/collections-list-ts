
// import DOMPurify from "dompurify";
// import styles from "./RichAnswer.module.css";

// interface RichAnswerProps {
//   content: string | null;
// }

// export function RichAnswer({ content }: RichAnswerProps) {
//   if (!content) return null;

//   const cleanHtml = DOMPurify.sanitize(content, {
//     FORBID_ATTR: ["style", "class"],
//   });

//   return (
//     <div
//       className={styles.richAnswer}
//       dangerouslySetInnerHTML={{ __html: cleanHtml }}
//     />
//   );
// }
import DOMPurify from "dompurify";
import styles from "./RichAnswer.module.css";

interface RichAnswerProps {
  content: string | null;
}

export function RichAnswer({ content }: RichAnswerProps) {
  if (!content) return null;

  const cleanHtml = DOMPurify.sanitize(content, {
    FORBID_ATTR: ["style", "class"],
  });

  const normalizedHtml = cleanHtml
    .replace(
      /<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi,
      "",
    );

  return (
    <div
      className={styles.richAnswer}
      dangerouslySetInnerHTML={{ __html: normalizedHtml }}
    />
  );
}