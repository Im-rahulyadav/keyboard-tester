import React, { useEffect, useState } from "react";
import { Palette, Monitor, Moon, Sun, Sparkles, Coffee } from "lucide-react";

const THEMES = {
  light: {
    name: "Light",
    icon: Sun,
    bg: "bg-gradient-to-br from-gray-100 to-gray-200",
    containerBg: "bg-white/80 backdrop-blur-sm",
    keyBg: "bg-white hover:bg-gray-50",
    activeBg: "bg-blue-500 text-white",
    textColor: "text-gray-800",
    border: "border-gray-200",
    shadow: "shadow-lg"
  },
  dark: {
    name: "Dark",
    icon: Moon,
    bg: "bg-gradient-to-br from-gray-900 to-black",
    containerBg: "bg-gray-800/80 backdrop-blur-sm",
    keyBg: "bg-gray-700 hover:bg-gray-600",
    activeBg: "bg-purple-600 text-white",
    textColor: "text-gray-100",
    border: "border-gray-600",
    shadow: "shadow-2xl"
  },
  glass: {
    name: "Glass",
    icon: Sparkles,
    bg: "bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500",
    containerBg: "bg-white/20 backdrop-blur-lg",
    keyBg: "bg-white/30 hover:bg-white/40 backdrop-blur-sm",
    activeBg: "bg-white/70 text-gray-800",
    textColor: "text-white",
    border: "border-white/30",
    shadow: "shadow-2xl"
  },
  wood: {
    name: "Wood",
    icon: Coffee,
    bg: "bg-gradient-to-br from-amber-800 to-amber-900",
    containerBg: "bg-amber-100/90 backdrop-blur-sm",
    keyBg: "bg-amber-200 hover:bg-amber-300",
    activeBg: "bg-amber-600 text-white",
    textColor: "text-amber-900",
    border: "border-amber-400",
    shadow: "shadow-xl"
  },
  neon: {
    name: "Neon",
    icon: Monitor,
    bg: "bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900",
    containerBg: "bg-black/80 backdrop-blur-sm",
    keyBg: "bg-gray-800 hover:bg-gray-700 border-cyan-500/30",
    activeBg: "bg-cyan-400 text-black shadow-lg shadow-cyan-400/50",
    textColor: "text-cyan-300",
    border: "border-cyan-500/50",
    shadow: "shadow-2xl shadow-cyan-500/20"
  },
  retro: {
    name: "Retro",
    icon: Palette,
    bg: "bg-gradient-to-br from-orange-300 to-pink-300",
    containerBg: "bg-cream/90 backdrop-blur-sm",
    keyBg: "bg-orange-100 hover:bg-orange-200 border-orange-300",
    activeBg: "bg-pink-500 text-white",
    textColor: "text-orange-900",
    border: "border-orange-300",
    shadow: "shadow-xl"
  }
};

const KEY_LAYOUT = [
  [
    { code: "Escape", label: "Esc", width: "w-12" },
    { code: "F1", label: "F1", width: "w-10" },
    { code: "F2", label: "F2", width: "w-10" },
    { code: "F3", label: "F3", width: "w-10" },
    { code: "F4", label: "F4", width: "w-10" },
    { code: "F5", label: "F5", width: "w-10" },
    { code: "F6", label: "F6", width: "w-10" },
    { code: "F7", label: "F7", width: "w-10" },
    { code: "F8", label: "F8", width: "w-10" },
    { code: "F9", label: "F9", width: "w-10" },
    { code: "F10", label: "F10", width: "w-10" },
    { code: "F11", label: "F11", width: "w-10" },
    { code: "F12", label: "F12", width: "w-10" }
  ],
  [
    { code: "Backquote", label: "`\n~", width: "w-12" },
    { code: "Digit1", label: "1\n!", width: "w-12" },
    { code: "Digit2", label: "2\n@", width: "w-12" },
    { code: "Digit3", label: "3\n#", width: "w-12" },
    { code: "Digit4", label: "4\n$", width: "w-12" },
    { code: "Digit5", label: "5\n%", width: "w-12" },
    { code: "Digit6", label: "6\n^", width: "w-12" },
    { code: "Digit7", label: "7\n&", width: "w-12" },
    { code: "Digit8", label: "8\n*", width: "w-12" },
    { code: "Digit9", label: "9\n(", width: "w-12" },
    { code: "Digit0", label: "0\n)", width: "w-12" },
    { code: "Minus", label: "-\n_", width: "w-12" },
    { code: "Equal", label: "=\n+", width: "w-12" },
    { code: "Backspace", label: "Backspace", width: "w-20" }
  ],
  [
    { code: "Tab", label: "Tab", width: "w-16" },
    { code: "KeyQ", label: "Q", width: "w-12" },
    { code: "KeyW", label: "W", width: "w-12" },
    { code: "KeyE", label: "E", width: "w-12" },
    { code: "KeyR", label: "R", width: "w-12" },
    { code: "KeyT", label: "T", width: "w-12" },
    { code: "KeyY", label: "Y", width: "w-12" },
    { code: "KeyU", label: "U", width: "w-12" },
    { code: "KeyI", label: "I", width: "w-12" },
    { code: "KeyO", label: "O", width: "w-12" },
    { code: "KeyP", label: "P", width: "w-12" },
    { code: "BracketLeft", label: "[\n{", width: "w-12" },
    { code: "BracketRight", label: "]\n}", width: "w-12" },
    { code: "Backslash", label: "\\\n|", width: "w-16" }
  ],
  [
    { code: "CapsLock", label: "Caps Lock", width: "w-20" },
    { code: "KeyA", label: "A", width: "w-12" },
    { code: "KeyS", label: "S", width: "w-12" },
    { code: "KeyD", label: "D", width: "w-12" },
    { code: "KeyF", label: "F", width: "w-12" },
    { code: "KeyG", label: "G", width: "w-12" },
    { code: "KeyH", label: "H", width: "w-12" },
    { code: "KeyJ", label: "J", width: "w-12" },
    { code: "KeyK", label: "K", width: "w-12" },
    { code: "KeyL", label: "L", width: "w-12" },
    { code: "Semicolon", label: ";\n:", width: "w-12" },
    { code: "Quote", label: "'\n\"", width: "w-12" },
    { code: "Enter", label: "Enter", width: "w-20" }
  ],
  [
    { code: "ShiftLeft", label: "Shift", width: "w-24" },
    { code: "KeyZ", label: "Z", width: "w-12" },
    { code: "KeyX", label: "X", width: "w-12" },
    { code: "KeyC", label: "C", width: "w-12" },
    { code: "KeyV", label: "V", width: "w-12" },
    { code: "KeyB", label: "B", width: "w-12" },
    { code: "KeyN", label: "N", width: "w-12" },
    { code: "KeyM", label: "M", width: "w-12" },
    { code: "Comma", label: ",\n<", width: "w-12" },
    { code: "Period", label: ".\n>", width: "w-12" },
    { code: "Slash", label: "/\n?", width: "w-12" },
    { code: "ShiftRight", label: "Shift", width: "w-24" }
  ],
  [
    { code: "ControlLeft", label: "Ctrl", width: "w-16" },
    { code: "MetaLeft", label: "Win", width: "w-14" },
    { code: "AltLeft", label: "Alt", width: "w-14" },
    { code: "Space", label: "Space", width: "w-80" },
    { code: "AltRight", label: "Alt", width: "w-14" },
    { code: "ContextMenu", label: "Menu", width: "w-14" },
    { code: "ControlRight", label: "Ctrl", width: "w-16" }
  ],
  [
    { code: "ArrowUp", label: "↑", width: "w-12" }
  ],
  [
    { code: "ArrowLeft", label: "←", width: "w-12" },
    { code: "ArrowDown", label: "↓", width: "w-12" },
    { code: "ArrowRight", label: "→", width: "w-12" }
  ]
];

export default function KeyboardTester() {
  const [active, setActive] = useState(null);
  const [last, setLast] = useState(null);
  const [caps, setCaps] = useState(false);
  const [theme, setTheme] = useState("light");
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const currentTheme = THEMES[theme];

  useEffect(() => {
    function updateCaps(e) {
      if (e.getModifierState) {
        setCaps(e.getModifierState("CapsLock"));
      }
    }

    function down(e) {
      const code = e.code || (e.key && `Key${e.key.toUpperCase()}`);
      setActive(code);
      setLast({ code, key: e.key, time: Date.now() });
      updateCaps(e);
    }

    function up(e) {
      updateCaps(e);
      setTimeout(() => setActive(null), 150);
    }

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  function handleClick(key) {
    setActive(key.code);
    setLast({ code: key.code, key: key.label, time: Date.now(), clicked: true });
    if (key.code === "CapsLock") setCaps((s) => !s);
    setTimeout(() => setActive(null), 200);
  }

  return (
    <div className={`min-h-screen w-full flex flex-col p-4 transition-all duration-700 ${currentTheme.bg}`}>
      <div className="w-full h-full flex-1 flex flex-col">
        {/* Header */}
        <div className="text-center mb-4 mt-2">
          <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${currentTheme.textColor}`}>
            Keyboard Tester
          </h1>
          <p className={`text-base md:text-lg opacity-80 ${currentTheme.textColor}`}>
            Test your keyboard with style
          </p>
        </div>

        {/* Theme Selector */}
        <div className="flex justify-center mb-4">
          <div className="relative">
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg ${currentTheme.containerBg} ${currentTheme.textColor} ${currentTheme.border} border transition-all duration-300 hover:scale-105 ${currentTheme.shadow}`}
            >
              <currentTheme.icon size={18} />
              <span className="font-medium text-sm">{currentTheme.name} Theme</span>
            </button>
            
            {showThemeMenu && (
              <div className={`absolute top-full mt-2 ${currentTheme.containerBg} rounded-lg ${currentTheme.border} border ${currentTheme.shadow} z-10 min-w-48`}>
                {Object.entries(THEMES).map(([key, t]) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setTheme(key);
                        setShowThemeMenu(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-white/20 transition-colors first:rounded-t-lg last:rounded-b-lg ${currentTheme.textColor} ${theme === key ? 'bg-white/30' : ''}`}
                    >
                      <Icon size={18} />
                      <span className="font-medium">{t.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Main Container */}
        <div className={`flex-1 flex flex-col rounded-2xl ${currentTheme.containerBg} ${currentTheme.border} border p-4 md:p-6 transition-all duration-700 ${currentTheme.shadow}`}>
          {/* Instructions */}
          <div className={`mb-4 text-center ${currentTheme.textColor} opacity-90 text-sm md:text-base`}>
            Press any key on your physical keyboard or click the keys below
          </div>

          {/* Status Display */}
          <div className="mb-4 flex items-center justify-center gap-4">
            <div className={`px-3 py-2 rounded-lg ${currentTheme.keyBg} ${currentTheme.border} border transition-all duration-300`}>
              <div className={`text-xs ${currentTheme.textColor} opacity-70 mb-1`}>Last Key</div>
              <div className={`font-mono text-sm ${currentTheme.textColor} font-medium`}>
                {last ? `${last.code}${last.key ? ` (${last.key})` : ''}` : '—'}
              </div>
            </div>
            <div className={`px-3 py-2 rounded-lg ${currentTheme.keyBg} ${currentTheme.border} border transition-all duration-300`}>
              <div className={`text-xs ${currentTheme.textColor} opacity-70 mb-1`}>Caps Lock</div>
              <div className={`font-mono text-sm font-medium ${caps ? 'text-green-500' : currentTheme.textColor}`}>
                {caps ? 'ON' : 'OFF'}
              </div>
            </div>
          </div>

          {/* Keyboard Layout */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="space-y-1 md:space-y-2">
              {KEY_LAYOUT.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1 justify-center items-center">
                  {row.map((k) => {
                    const isActive = active === k.code;
                    const isCapsKey = k.code === 'CapsLock' && caps;
                    return (
                      <button
                        key={k.code}
                        onClick={() => handleClick(k)}
                        className={`
                          select-none text-xs leading-none whitespace-pre flex items-center justify-center h-10 md:h-12 rounded-lg border transition-all duration-200 transform hover:scale-105 active:scale-95 font-medium
                          ${k.width || 'w-10 md:w-12'}
                          ${isActive ? currentTheme.activeBg : currentTheme.keyBg}
                          ${isActive ? 'scale-95 shadow-inner' : currentTheme.shadow}
                          ${isCapsKey ? 'ring-2 ring-green-400' : ''}
                          ${currentTheme.border}
                          ${isActive ? '' : currentTheme.textColor}
                        `}
                        title={`${k.code}${k.label !== k.code ? ` - ${k.label}` : ''}`}
                      >
                        <div className="text-center leading-tight" style={{ whiteSpace: 'pre-line' }}>
                          {k.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className={`mt-4 text-center text-xs ${currentTheme.textColor} opacity-60`}>
            Theme: {currentTheme.name} • Click the theme button above to switch styles
          </div>
        </div>
      </div>
    </div>
  );
}