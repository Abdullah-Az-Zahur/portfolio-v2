export interface CommentTextProps {
  text: string;
  typingSpeed?: number;
  lineDelay?: number;
  startDelay?: number;
  className?: string;
}

export type TypewriterTiming = Required<
  Pick<CommentTextProps, "typingSpeed" | "lineDelay" | "startDelay">
>;
