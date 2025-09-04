import React, { useCallback, useEffect, useRef, useState } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordgenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*(){}[]";
    for (let i = 1; i <= length; i++) {
      let ch = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(ch);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPassword = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 99);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordgenerator();
  }, [length, numberAllowed, charAllowed, passwordgenerator]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-lg p-6 space-y-6">
        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-orange-400">
          Password Generator
        </h1>

        {/* Password Display + Copy */}
        <div className="flex items-center border border-gray-600 rounded-lg overflow-hidden shadow-sm">
          <input
            type="text"
            value={password}
            placeholder="Password"
            readOnly
            ref={passwordRef}
            className="flex-1 px-4 py-2 outline-none text-gray-200 bg-gray-700"
          />
          <button
            className="px-4 py-2 bg-orange-600 text-white font-medium hover:bg-orange-700 transition-colors"
            onClick={copyPassword}
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          {/* Length Slider */}
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer"
            />
            <label className="whitespace-nowrap text-lg font-semibold text-gray-300">
              {length}
            </label>
          </div>

          {/* Number Checkbox */}
          <div className="flex items-center gap-2">
            <input
              id="numbers"
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="w-4 h-4 accent-orange-500 cursor-pointer"
            />
            <label
              htmlFor="numbers"
              className="text-sm font-medium text-gray-300"
            >
              Include Numbers
            </label>
          </div>

          {/* Character Checkbox */}
          <div className="flex items-center gap-2">
            <input
              id="characters"
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="w-4 h-4 accent-orange-500 cursor-pointer"
            />
            <label
              htmlFor="characters"
              className="text-sm font-medium text-gray-300"
            >
              Include Special Characters
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;
