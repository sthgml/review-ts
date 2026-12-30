export type CharState = 'complete' | 'wrong' | 'focus' | 'rest';

// 화면에 보이지 않아 따라 칠 수 없는 차이(줄 끝 공백, 탭, 자모 분리)를 없앤다
export const normalizeTarget = (text: string) => text
  .normalize('NFC')
  .replace(/\r\n?/g, '\n')
  .replace(/\t/g, '  ')
  .replace(/[^\S\n]+$/gm, '')
  .trim();

const toChars = (text: string) => Array.from(text.normalize('NFC'));

export const limitLength = (typed: string, target: string) => (
  toChars(typed).slice(0, toChars(target).length).join('')
);

// 한글은 조합 중에 'ㅎ' → '하' → '한'으로 바뀌므로, 조합 중인 마지막 글자는 오타로 보지 않는다
export const getCharStates = (
  target: string,
  typed: string,
  isComposing: boolean,
): CharState[] => {
  const typedChars = toChars(typed);
  const composingIndex = isComposing ? typedChars.length - 1 : -1;
  const focusIndex = typedChars.length;

  return toChars(target).map((char, i) => {
    if (i < typedChars.length) {
      if (typedChars[i] === char) return 'complete';
      return i === composingIndex ? 'focus' : 'wrong';
    }
    return i === focusIndex ? 'focus' : 'rest';
  });
};

// 오타가 있어도 끝까지 쳤다면 완료로 본다
export const isTypingComplete = (
  target: string,
  typed: string,
  isComposing: boolean,
) => {
  const states = getCharStates(target, typed, isComposing);
  return states.length > 0
    && states.every((state) => state === 'complete' || state === 'wrong');
};
