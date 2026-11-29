import { useSelector, useDispatch } from "react-redux";
import { toggleLanguage, setFontSize, resetSettings } from "./settingsSlice";

function Settings() {
    const language = useSelector((state) => state.settings.language);
    const fontSize = useSelector((state) => state.settings.fontSize);
    const dispatch = useDispatch();

    return (
        <div style={{ fontSize: `${fontSize}px` }}>
            <h2>{language === "hebrew" ? "הגדרות" : "Settings"}</h2>
            <button onClick={() => dispatch(toggleLanguage())}>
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
                    onChange={(e) => dispatch(setFontSize(Number(e.target.value)))}
                />
            </div>

            <button onClick={() => dispatch(resetSettings())}>
                {language === "hebrew" ? "איפוס" : "Reset"}
            </button>
        </div>
    )
}

export default Settings;