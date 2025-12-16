import React, { useCallback, useState } from "react";

const WordFrequency = () => {
  const [text, settext] = useState("");
  const [frequency, setfrequency] = useState({});



  const calcFreq = useCallback(() => {
    if (!text.trim()) {
      setfrequency({});
      return;
    }

    const words = text.toLowerCase().split(/\s+/);

    const freqMap = {};

    for (let word of words) {
      if (word == "") {
        continue;
      } else {
        freqMap[word] = (freqMap[word] || 0) + 1;
      }
    }

    setfrequency(freqMap);
  }, [text]);

  return (
    <>
      <div>
        <h1>Word Frequency Counter</h1>

        <textarea
          placeholder="Enter Words to count"
          className="border-2 p-3"
          onChange={(e) => settext(e.target.value)}
          value={text}
          rows="5"
        />

        <button className="bg-blue-500 text-white p-3" onClick={calcFreq}>
          Count Words{" "}
        </button>
      </div>

      <ul>
        {Object.entries(frequency).map(([word, count]) => (
          <>
            <li key={word}>
              <strong>{word}</strong> : {count}
            </li>
          </>
        ))}
      </ul>
    </>
  );
};

export default WordFrequency;
