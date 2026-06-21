import { FaCopy } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { FaSyncAlt } from "react-icons/fa";
import { useState, useEffect, useCallback } from "react";

function RandomStringGenerator() {
  const [length, setLength] = useState(12);
  const [randomString, setRandomString] = useState("");

  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [includeUppercase, setIncludeUppercase] = useState(true);

  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
  navigator.clipboard.writeText(randomString);

  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 2000);
};

  const getStrength = () => {
    if (length < 8) return "Weak";
    if (length < 15) return "Medium";
    return "Strong";
  };

  const generateString = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyz";

    if (includeUppercase) {
      chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (includeNumbers) {
      chars += "0123456789";
    }

    if (includeSymbols) {
      chars += "!@#$%^&*()_+";
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setRandomString(result);

    setHistory((prev) => {
      const updated = [result, ...prev];
      return updated.slice(0, 5);
    });
  }, [
    length,
    includeNumbers,
    includeSymbols,
    includeUppercase,
  ]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="min-h-screen bg-[#E8C4CC] flex items-center justify-center p-6">
      <div className="bg-[#F9E2E9] p-10 rounded-3xl shadow-lg w-full max-w-3xl">
        <h1 className="text-5xl font-bold text-center text-[#B14E6D] mb-8">
          🔐 Password Generator
        </h1>

        <div className="mb-4">
          <label className="font-semibold">
            String Length: {length}
          </label>

          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[#C96586]"
          />
        </div>

        <div className="space-y-3 mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={() =>
                setIncludeUppercase(!includeUppercase)
              }
            />
            Include Uppercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() =>
                setIncludeNumbers(!includeNumbers)
              }
            />
            Include Numbers
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() =>
                setIncludeSymbols(!includeSymbols)
              }
            />
            Include Symbols
          </label>
        </div>

        <textarea
          value={randomString}
          readOnly
          className="w-full border border-[#D6C5CA] bg-white p-4 rounded-xl h-32 text-[#4B3B40]"
        />

        <div className="flex items-center gap-4 mt-4">
         <span className="bg-[#EAD8DD] text-[#4B3B40] px-4 py-2 rounded-xl">
           Characters: {randomString.length}
         </span>

  <span
    className={`px-4 py-2 rounded-xl font-semibold ${
      getStrength() === "Weak"
        ? "bg-red-400"
        : getStrength() === "Medium"
        ? "bg-yellow-300"
        : "bg-green-500"
    }`}
  >
    {getStrength()}
  </span>
</div>

        <button
          onClick={copyToClipboard}
          className="w-full mt-4 bg-[#C86B85] hover:bg-[#B85B75] text-white py-4 rounded-xl flex justify-center items-center gap-3"
        >
          <FaCopy />
          <span>Copy Password</span>
        </button>

        {copied && (
          <p className="text-green-400 mt-2 text-center">
             Password copied successfully!
          </p>
        )}         
        
        <button
          onClick={generateString}
          className="w-full mt-4 bg-[#D77A93] hover:bg-[#C86B85] text-white py-4 rounded-xl flex justify-center item-center gap-3"
        >
          <FaSyncAlt />
           <span>Generate New String</span>
        </button>

        <button
          onClick={() => setHistory([])}
          className="mt-6 bg-[#E07A7A] hover:bg-[#D46A6A] text-white px-6 py-3 rounded-xl flex items-center gap-3"
        >
          <FaTrash />
          <span>Clear History</span>
        </button>

        <div className="mt-4 bg-[#F993] border border-[#F9F9F9] text-[#4B3B40] p-3 rounded-xl mb-2">
          <h2 className="text-3xl font-bold text-[#B14E6D] mb-4">
            🕒 Password History
          </h2>

          {history.map((item, index) => (
            <div
              key={index}
              className="bg-white/90 text-black p-3 rounded-xl mb-2 break-all font-mono"
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default RandomStringGenerator;