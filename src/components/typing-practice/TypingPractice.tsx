import { useState } from 'react';
import styled from 'styled-components';
import {
  getCharStates, isTypingComplete, limitLength, normalizeTarget,
} from '../../utils/typing';

const Container = styled.div`
  width: 100%;

  .typing-scroll {
    max-height: 400px;
    margin-bottom: 16px;
    overflow-y: auto;
  }

  .typing-area {
    position: relative;
    padding: 4px;
    border-radius: 8px;

    &:hover, &:focus-within {
      background-color: ${({ theme }) => theme.colors.background3};
    }
  }

  .typing-text, .typing-input {
    font-family: inherit;
    font-size: 14px;
    line-height: 20px;
    letter-spacing: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .typing-text {
    color: ${({ theme }) => theme.colors.icon};
  }

  /* 글자 위에 투명한 입력창을 겹쳐서, 보이는 글자를 그대로 따라 치게 한다 */
  .typing-input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 4px;
    border: 0;
    box-sizing: border-box;
    background: none;
    opacity: 0;
    resize: none;
    overflow: hidden;
    cursor: text;
  }

  .complete {
    color: ${({ theme }) => theme.colors.primary};
  }

  .wrong {
    color: #ff5d5d;
    text-decoration: underline;
  }

  .typing-area:focus-within .focus {
    color: ${({ theme }) => theme.colors.text};
    box-shadow: -1.5px 0 0 ${({ theme }) => theme.colors.primary};
    animation: blink 0.7s infinite alternate;
  }

  @keyframes blink {
    from { box-shadow: -1.5px 0 0 transparent; }
  }
`;

type TypingPracticeProps = {
  text: string;
  onComplete: () => Promise<boolean>;
}

export default function TypingPractice({ text, onComplete }: TypingPracticeProps) {
  const target = normalizeTarget(text);
  const [typed, setTyped] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);

  const isCompleted = isTypingComplete(target, typed, isComposing);

  const handleChange: React.ChangeEventHandler<HTMLTextAreaElement> = (e) => {
    const { value } = e.target;
    // 조합 중에 값을 자르면 한글 입력이 끊기므로, 조합이 끝난 뒤에만 길이를 맞춘다
    const composing = (e.nativeEvent as InputEvent).isComposing;
    setTyped(composing ? value : limitLength(value, target));
  };

  const handleCompositionEnd: React.CompositionEventHandler<HTMLTextAreaElement> = (e) => {
    setIsComposing(false);
    setTyped(limitLength(e.currentTarget.value, target));
  };

  const handleComplete = async () => {
    setIsSaving(true);
    setHasError(false);
    const isSaved = await onComplete();
    setIsSaving(false);
    if (isSaved) {
      setTyped('');
    } else {
      setHasError(true);
    }
  };

  const states = getCharStates(target, typed, isComposing);

  return (
    <Container className="typing-practice">
      <div className="typing-scroll">
        <div className="typing-area">
          <p className="typing-text" aria-hidden="true">
            {Array.from(target).map((char, i) => (
              // 글자 순서가 바뀌지 않으므로 index를 key로 쓴다
              // eslint-disable-next-line react/no-array-index-key
              <span key={i} className={states[i]}>
                {char === '\n' && states[i] !== 'rest' && states[i] !== 'complete' ? '↵\n' : char}
              </span>
            ))}
          </p>
          <textarea
            className="typing-input"
            aria-label={`따라 쓰기: ${target}`}
            value={typed}
            disabled={isSaving}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            onChange={handleChange}
            onCompositionStart={() => setIsComposing(true)}
            onCompositionEnd={handleCompositionEnd}
          />
        </div>
      </div>
      {hasError && <p className="warning-text">저장하지 못했어요. 다시 시도해 주세요.</p>}
      <button
        type="button"
        className="btn-complete"
        disabled={!isCompleted || isSaving}
        onClick={handleComplete}
      >
        복습 완료!
      </button>
    </Container>
  );
}
