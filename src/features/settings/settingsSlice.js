import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    language: "hebrew",
    fontSize: 16,
}

const settingsSlice = createSlice({
    name: "settings",
    initialState,
    reducers: {
        toggleLanguage: (state) => {
            state.language = state.language === "hebrew" ? "english" : "hebrew";
        },

        setFontSize: (state, action) => {
            state.fontSize = action.payload;
        },
        resetSettings: () => initialState,
    },
});

export const { toggleLanguage, setFontSize, resetSettings } = settingsSlice.actions;

export default settingsSlice.reducer;