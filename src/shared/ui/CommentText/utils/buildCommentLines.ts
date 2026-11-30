export function buildCommentLines(text: string, maxChars: number): string[] {
  const paragraphs = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const wrapped: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      if (word.length > maxChars) {
        if (currentLine) {
          wrapped.push(currentLine);
          currentLine = "";
        }
        for (let index = 0; index < word.length; index += maxChars) {
          wrapped.push(word.slice(index, index + maxChars));
        }
        continue;
      }

      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (candidate.length <= maxChars) {
        currentLine = candidate;
      } else {
        if (currentLine) wrapped.push(currentLine);
        currentLine = word;
      }
    }

    if (currentLine) wrapped.push(currentLine);
  }

  return ["/**", ...wrapped.map((line) => ` * ${line}`), " */"];
}
