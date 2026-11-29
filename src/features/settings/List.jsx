import { useSelector } from "react-redux";

function List({ hebrewItems, englishItems }) {
    const language = useSelector((state) => state.settings.language);
    const fontSize = useSelector((state) => state.settings.fontSize);

    const items = language === "hebrew" ? hebrewItems : englishItems;

    return (
        <ul style={{ fontSize: `${fontSize}px` }}>
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );
}

export default List;