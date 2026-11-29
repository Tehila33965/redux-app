import { useSelector } from "react-redux";

function Button({ hebrewText, englishText, onClick }) {
    const language = useSelector((state) => state.settings.language);
    const fontSize = useSelector((state) => state.settings.fontSize);

    return (
        <button onClick={onClick} style={{ fontSize: `${fontSize}px` }}>
            {language === "hebrew" ? hebrewText : englishText}
        </button>
    );
}

export default Button;