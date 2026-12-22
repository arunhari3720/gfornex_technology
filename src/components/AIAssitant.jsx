
// import { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Mic,
//   MicOff,
//   Volume2,
//   X,
//   MessageCircle,
//   Loader2,
//   Send,
// } from "lucide-react";
// import { sendAIMessage } from "../services/aiservices";

// const AIAssistant = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isListening, setIsListening] = useState(false);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [transcript, setTranscript] = useState("");
//   const [input, setInput] = useState("");
//   const [voices, setVoices] = useState([]);
//   const [preferredLanguage, setPreferredLanguage] = useState("auto");
//   const [voiceWarning, setVoiceWarning] = useState("");

//   const recognitionRef = useRef(null);
//   const historyRef = useRef([]);
//   const messagesEndRef = useRef(null);
//   const loadingRef = useRef(false);

//   useEffect(() => {
//     const loadVoices = () => {
//       setVoices(window.speechSynthesis.getVoices());
//     };

//     loadVoices();
//     window.speechSynthesis.addEventListener(
//       "voiceschanged",
//       loadVoices
//     );

//     return () => {
//       window.speechSynthesis.removeEventListener(
//         "voiceschanged",
//         loadVoices
//       );
//     };
//   }, []);

//   useEffect(() => {
//     const SpeechRecognition =
//       window.SpeechRecognition ||
//       window.webkitSpeechRecognition;

//     if (!SpeechRecognition) return;

//     const recognition = new SpeechRecognition();

//     recognition.continuous = false;
//     recognition.interimResults = true;
//     recognition.lang = "en-IN";

//     recognition.onresult = (event) => {
//       const result = event.results[event.results.length - 1];

//       setTranscript(result[0].transcript);

//       if (result.isFinal) {
//         handleMessage(result[0].transcript);
//       }
//     };

//     recognition.onend = () => setIsListening(false);
//     recognition.onerror = () => setIsListening(false);

//     recognitionRef.current = recognition;

//     return () => {
//       recognition.stop();
//       window.speechSynthesis.cancel();
//     };
//   }, []);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }, [messages]);

//   const cleanTextForSpeech = (text) => {
//     return text
//       .replace(/```[\s\S]*?```/g, "")
//       .replace(/https?:\/\/\S+/g, "")
//       .replace(/[#*_~`>|]/g, "")
//       .replace(/^\s*[-+]\s+/gm, "")
//       .replace(/^\s*\d+\.\s+/gm, "")
//       .replace(/[()[\]{}]/g, "")
//       .replace(/\s+/g, " ")
//       .trim();
//   };

//   const speak = (text) => {
//     window.speechSynthesis.cancel();

//     const cleanText = cleanTextForSpeech(text);

//     const isTamil = /[\u0B80-\u0BFF]/.test(cleanText);

//     const tamilVoice = voices.find(
//       (voice) => voice.lang.toLowerCase() === "ta-in"
//     ) || voices.find(
//       (voice) => voice.lang.toLowerCase().startsWith("ta")
//     );

//     const englishVoice = voices.find(
//       (voice) => voice.lang.toLowerCase() === "en-in"
//     ) || voices.find(
//       (voice) => voice.lang.toLowerCase().startsWith("en")
//     );

//     if (isTamil && preferredLanguage !== "english" && !tamilVoice) {
//       setVoiceWarning(
//         "Tamil voice is not available on your device. Would you like to switch to English voice?"
//       );
//       return;
//     }

//     const utterance = new SpeechSynthesisUtterance(cleanText);

//     const selectedVoice =
//       preferredLanguage === "english"
//         ? englishVoice
//         : isTamil
//         ? tamilVoice
//         : englishVoice;

//     if (selectedVoice) {
//       utterance.voice = selectedVoice;
//       utterance.lang = selectedVoice.lang;
//     } else {
//       utterance.lang = "en-IN";
//     }

//     utterance.rate = 0.9;
//     utterance.pitch = 1;

//     utterance.onstart = () => setIsSpeaking(true);
//     utterance.onend = () => setIsSpeaking(false);
//     utterance.onerror = () => setIsSpeaking(false);

//     window.speechSynthesis.speak(utterance);
//   };

//   const handleMessage = async (message) => {
//     if (!message.trim() || loadingRef.current) return;

//     loadingRef.current = true;
//     setLoading(true);
//     setTranscript("");
//     setInput("");

//     setMessages((prev) => [
//       ...prev,
//       { role: "user", content: message },
//     ]);

//     try {
//       const reply = await sendAIMessage(
//         message,
//         historyRef.current
//       );

//       historyRef.current = [
//         ...historyRef.current,
//         { role: "user", content: message },
//         { role: "assistant", content: reply },
//       ];

//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: reply },
//       ]);

//       speak(reply);
//     } catch (error) {
//       console.error("AI Error:", error);

//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "assistant",
//           content: "Sorry! I'm temporarily unavailable. Please try again.",
//         },
//       ]);
//     } finally {
//       loadingRef.current = false;
//       setLoading(false);
//     }
//   };

//   const toggleListening = () => {
//     if (!recognitionRef.current) {
//       alert("Speech recognition is not supported in this browser.");
//       return;
//     }

//     if (isListening) {
//       recognitionRef.current.stop();
//       return;
//     }

//     window.speechSynthesis.cancel();
//     setIsSpeaking(false);
//     setTranscript("");

//     // Current version uses English input recognition.
//     // Tamil input needs Tamil speech recognition configuration.
//     recognitionRef.current.lang = "en-IN";

//     try {
//       recognitionRef.current.start();
//       setIsListening(true);
//     } catch (error) {
//       console.error("Microphone error:", error);
//     }
//   };

//   const startConversation = () => {
//     setIsOpen(true);

//     if (messages.length === 0) {
//       const welcome =
//         "Hi! Welcome to Gfornex Technologies. I'm your AI assistant. How can I help you today?";

//       setMessages([
//         { role: "assistant", content: welcome },
//       ]);

//       speak(welcome);
//     }
//   };

//   const closeAssistant = () => {
//     recognitionRef.current?.stop();
//     window.speechSynthesis.cancel();

//     setIsListening(false);
//     setIsSpeaking(false);
//     setIsOpen(false);
//   };

//   const switchToEnglish = () => {
//     setPreferredLanguage("english");
//     setVoiceWarning("");
//   };

//   return (
//     <>
//       {!isOpen && (
//         <motion.button
//           onClick={startConversation}
//           whileHover={{ scale: 1.08 }}
//           whileTap={{ scale: 0.95 }}
//           className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3 rounded-full bg-red-600 px-5 py-4 text-white shadow-xl"
//         >
//           <MessageCircle size={22} />
//           <span className="font-semibold">Talk to AI</span>
//         </motion.button>
//       )}

//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: 30, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 30 }}
//             className="fixed bottom-5 right-5 z-[9999] flex h-[650px] max-h-[85vh] w-[380px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101014] text-white shadow-2xl"
//           >
//             <div className="flex items-center justify-between border-b border-white/10 p-4">
//               <div>
//                 <h3 className="font-bold">Gfornex AI</h3>
//                 <p className="text-xs text-green-400">
//                   Your virtual assistant
//                 </p>
//               </div>

//               <button onClick={closeAssistant}>
//                 <X />
//               </button>
//             </div>

//             <div className="flex flex-1 flex-col items-center overflow-y-auto p-5">
//               <motion.div
//                 animate={{
//                   scale: isSpeaking ? [1, 1.08, 1] : 1,
//                   boxShadow: isListening
//                     ? "0 0 50px rgba(220,38,38,0.7)"
//                     : "0 0 25px rgba(220,38,38,0.25)",
//                 }}
//                 transition={{
//                   repeat: isSpeaking ? Infinity : 0,
//                   duration: 1,
//                 }}
//                 className="mb-4 mt-2 flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-gradient-to-br from-red-600 to-black"
//               >
//                 <Volume2 size={42} />
//               </motion.div>

//               <h2 className="mb-2 text-xl font-bold">
//                 {isListening
//                   ? "Listening..."
//                   : loading
//                   ? "Thinking..."
//                   : isSpeaking
//                   ? "Speaking..."
//                   : "Hello! Welcome"}
//               </h2>

//               <p className="mb-4 text-center text-xs text-gray-400">
//                 Your Gfornex virtual assistant
//               </p>

//               {voiceWarning && (
//                 <div className="mb-4 w-full rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-3">
//                   <p className="text-xs text-yellow-200">
//                     {voiceWarning}
//                   </p>

//                   <button
//                     onClick={switchToEnglish}
//                     className="mt-3 rounded-lg bg-yellow-500 px-4 py-2 text-xs font-semibold text-black"
//                   >
//                     Switch to English
//                   </button>
//                 </div>
//               )}

//               <div className="w-full space-y-3">
//                 {messages.map((msg, index) => (
//                   <div
//                     key={index}
//                     className={`rounded-xl p-3 text-sm ${
//                       msg.role === "user"
//                         ? "ml-8 bg-red-600/20 text-right"
//                         : "mr-8 bg-white/10"
//                     }`}
//                   >
//                     {msg.content}
//                   </div>
//                 ))}
//                 <div ref={messagesEndRef} />
//               </div>

//               {transcript && (
//                 <p className="mt-4 text-center text-sm text-gray-400">
//                   {transcript}
//                 </p>
//               )}
//             </div>

//             <div className="border-t border-white/10 p-4">
//               <form
//                 onSubmit={(event) => {
//                   event.preventDefault();
//                   handleMessage(input);
//                 }}
//                 className="mb-3 flex items-center gap-2"
//               >
//                 <input
//                   value={input}
//                   onChange={(event) => setInput(event.target.value)}
//                   placeholder="Type your message..."
//                   disabled={loading}
//                   className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-red-500"
//                 />

//                 <button
//                   type="submit"
//                   disabled={loading || !input.trim()}
//                   className="rounded-full bg-red-600 p-3 disabled:opacity-40"
//                 >
//                   <Send size={18} />
//                 </button>
//               </form>

//               <button
//                 onClick={toggleListening}
//                 disabled={loading}
//                 className={`flex w-full items-center justify-center gap-3 rounded-full py-3 font-semibold transition ${
//                   isListening
//                     ? "bg-red-700"
//                     : "bg-red-600 hover:bg-red-500"
//                 } disabled:opacity-50`}
//               >
//                 {loading ? (
//                   <Loader2 className="animate-spin" />
//                 ) : isListening ? (
//                   <MicOff />
//                 ) : (
//                   <Mic />
//                 )}

//                 {loading
//                   ? "Thinking..."
//                   : isListening
//                   ? "Stop Listening"
//                   : "Speak"}
//               </button>

//               <p className="mt-3 text-center text-xs text-gray-500">
//                 Powered by Gfornex AI
//               </p>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default AIAssistant;
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Volume2,
  X,
  MessageCircle,
  Loader2,
  Send,
} from "lucide-react";
import { sendAIMessage } from "../services/aiservices";

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [transcript, setTranscript] = useState("");
  const [input, setInput] = useState("");
  const [voices, setVoices] = useState([]);
  const [preferredLanguage, setPreferredLanguage] = useState("auto");
  const [voiceWarning, setVoiceWarning] = useState("");

  const recognitionRef = useRef(null);
  const historyRef = useRef([]);
  const messagesEndRef = useRef(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoices
    );

    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoices
      );
    };
  }, []);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      const result = event.results[event.results.length - 1];

      setTranscript(result[0].transcript);

      if (result.isFinal) {
        handleMessage(result[0].transcript);
      }
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const cleanTextForSpeech = (text) => {
    return text
      .replace(/```[\s\S]*?```/g, "")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/[#*_~`>|]/g, "")
      .replace(/^\s*[-+]\s+/gm, "")
      .replace(/^\s*\d+\.\s+/gm, "")
      .replace(/[()[\]{}]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  };

  const speak = (text) => {
    window.speechSynthesis.cancel();

    const cleanText = cleanTextForSpeech(text);

    const isTamil = /[\u0B80-\u0BFF]/.test(cleanText);

    const tamilVoice = voices.find(
      (voice) => voice.lang.toLowerCase() === "ta-in"
    ) || voices.find(
      (voice) => voice.lang.toLowerCase().startsWith("ta")
    );

    const englishVoice = voices.find(
      (voice) => voice.lang.toLowerCase() === "en-in"
    ) || voices.find(
      (voice) => voice.lang.toLowerCase().startsWith("en")
    );

    if (isTamil && preferredLanguage !== "english" && !tamilVoice) {
      setVoiceWarning(
        "Tamil voice is not available on your device. Would you like to switch to English voice?"
      );
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);

    const selectedVoice =
      preferredLanguage === "english"
        ? englishVoice
        : isTamil
        ? tamilVoice
        : englishVoice;

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    } else {
      utterance.lang = "en-IN";
    }

    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleMessage = async (message) => {
    if (!message.trim() || loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setTranscript("");
    setInput("");

    setMessages((prev) => [
      ...prev,
      { role: "user", content: message },
    ]);

    try {
      const reply = await sendAIMessage(
        message,
        historyRef.current
      );

      historyRef.current = [
        ...historyRef.current,
        { role: "user", content: message },
        { role: "assistant", content: reply },
      ];

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply },
      ]);

      speak(reply);
    } catch (error) {
      console.error("AI Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry! I'm temporarily unavailable. Please try again.",
        },
      ]);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      return;
    }

    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setTranscript("");

    // Current version uses English input recognition.
    // Tamil input needs Tamil speech recognition configuration.
    recognitionRef.current.lang = "en-IN";

    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch (error) {
      console.error("Microphone error:", error);
    }
  };

  const startConversation = () => {
    setIsOpen(true);

    if (messages.length === 0) {
      const welcome =
        "Hi! Welcome to Gfornex Technologies. I'm your AI assistant. How can I help you today?";

      setMessages([
        { role: "assistant", content: welcome },
      ]);

      speak(welcome);
    }
  };

  const closeAssistant = () => {
    recognitionRef.current?.stop();
    window.speechSynthesis.cancel();

    setIsListening(false);
    setIsSpeaking(false);
    setIsOpen(false);
  };

  const switchToEnglish = () => {
    setPreferredLanguage("english");
    setVoiceWarning("");
  };

  return (
    <>
      {!isOpen && (
        <motion.button
          onClick={startConversation}
          aria-label="Talk to AI"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-4 right-4 z-[9999] flex h-12 w-12 items-center justify-center gap-3 rounded-full bg-red-600 text-white shadow-xl sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:px-5 sm:py-4"
        >
          <MessageCircle size={22} />
          <span className="hidden font-semibold sm:inline">Talk to AI</span>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed inset-x-2 bottom-2 z-[9999] flex h-[75dvh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101014] text-white shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[650px] sm:max-h-[85vh] sm:w-[380px]"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-3 sm:p-4">
              <div>
                <h3 className="font-bold">Gfornex AI</h3>
                <p className="text-xs text-green-400">
                  Your virtual assistant
                </p>
              </div>

              <button
                onClick={closeAssistant}
                aria-label="Close assistant"
                className="p-2"
              >
                <X />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto p-3 sm:p-5">
              <motion.div
                animate={{
                  scale: isSpeaking ? [1, 1.08, 1] : 1,
                  boxShadow: isListening
                    ? "0 0 50px rgba(220,38,38,0.7)"
                    : "0 0 25px rgba(220,38,38,0.25)",
                }}
                transition={{
                  repeat: isSpeaking ? Infinity : 0,
                  duration: 1,
                }}
                className="mb-3 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-gradient-to-br from-red-600 to-black sm:mb-4 sm:mt-2 sm:h-28 sm:w-28"
              >
                <Volume2 className="h-7 w-7 sm:h-10 sm:w-10" />
              </motion.div>

              <h2 className="mb-2 text-base font-bold sm:text-xl">
                {isListening
                  ? "Listening..."
                  : loading
                  ? "Thinking..."
                  : isSpeaking
                  ? "Speaking..."
                  : "Hello! Welcome"}
              </h2>

              <p className="mb-4 hidden text-center text-xs text-gray-400 sm:block">
                Your Gfornex virtual assistant
              </p>

              {voiceWarning && (
                <div className="mb-4 w-full rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-3">
                  <p className="text-xs text-yellow-200">
                    {voiceWarning}
                  </p>

                  <button
                    onClick={switchToEnglish}
                    className="mt-3 rounded-lg bg-yellow-500 px-4 py-2 text-xs font-semibold text-black"
                  >
                    Switch to English
                  </button>
                </div>
              )}

              <div className="w-full space-y-3">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`break-words rounded-xl p-3 text-sm ${
                      msg.role === "user"
                        ? "ml-8 bg-red-600/20 text-right"
                        : "mr-8 bg-white/10"
                    }`}
                  >
                    {msg.content}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {transcript && (
                <p className="mt-4 text-center text-sm text-gray-400">
                  {transcript}
                </p>
              )}
            </div>

            <div className="border-t border-white/10 p-3 sm:p-4">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  handleMessage(input);
                }}
                className="mb-2 flex items-center gap-2 sm:mb-3"
              >
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Type your message..."
                  disabled={loading}
                  className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none placeholder:text-gray-500 focus:border-red-500 sm:text-sm"
                />

                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={loading || !input.trim()}
                  className="rounded-full bg-red-600 p-3 disabled:opacity-40"
                >
                  <Send size={18} />
                </button>
              </form>

              <button
                onClick={toggleListening}
                disabled={loading}
                className={`flex w-full items-center justify-center gap-3 rounded-full py-2.5 font-semibold transition sm:py-3 ${
                  isListening
                    ? "bg-red-700"
                    : "bg-red-600 hover:bg-red-500"
                } disabled:opacity-50`}
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : isListening ? (
                  <MicOff />
                ) : (
                  <Mic />
                )}

                {loading
                  ? "Thinking..."
                  : isListening
                  ? "Stop Listening"
                  : "Speak"}
              </button>

              <p className="mt-2 text-center text-xs text-gray-500 sm:mt-3">
                Powered by Gfornex AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
