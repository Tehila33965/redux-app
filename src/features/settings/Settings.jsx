import { useState } from "react";

function Settings() {
    const [language, setLanguage] = useState("hebrew");
    const [fontSize, setFontSize] = useState(16);

    return (
        <div style={{ fontSize: `${fontSize}px` }}>
            <h2>{language === "hebrew" ? "הגדרות" : "Settings"}</h2>
            <button onClick={() => setLanguage(language === "hebrew" ? "english" : "hebrew")}>
                {language === "hebrew" ? "שנה לשפה אנגלית" : "Switch to Hebrew"}
            </button>

            <div>
                <label>
                    {language === "hebrew" ? "גודל גופן:" : "Font Size:"}
                </label>

                <input
                    type="range"
                    min="10"
                    max="30"
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                />
            </div>
        </div>
    )
}

export default Settings;