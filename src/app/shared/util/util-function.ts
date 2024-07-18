// typing-animation.util.ts

export function typingAnimation(
    transcriptArray: string[],
    typingSpeed: number,
    callback: (currentText: string, isDone: boolean) => void
  ): void {
    let currentIndex = 0;
    let currentText = '';
  
    function typeNext() {
      if (transcriptArray.length) {
        const fullText = transcriptArray[currentIndex % transcriptArray.length];
        if (currentIndex >= transcriptArray.length) {
          callback(currentText, true); // Animation is done
          return;
        }
        currentIndex++;
        currentText += fullText + ' ';
        callback(currentText, false); // Animation in progress
        setTimeout(typeNext, typingSpeed);
      }
    }
  
    typeNext();
  }
  