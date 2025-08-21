import React, { useState } from "react";
import "./Exercises07.css";

const Exercises07: React.FC = () => {
  const [appState] = useState({
    theme: "dark",
    language: "english",
  });

  const themeStyle =
    appState.theme === "dark" ? "app-container dark" : "app-container light";

  return (
    <div className={themeStyle}>
      <h2>
        {appState.language === "vietnamese" ? "Nền" : "Theme"}:{" "}
        {appState.theme === "dark"
          ? appState.language === "vietnamese"? "Tối": "Dark"
          : appState.language === "vietnamese"? "Sáng": "Light"}
      </h2>
      <h2>
        {appState.language === "vietnamese" ? "Ngôn ngữ" : "Language"}:{" "}
        {appState.language === "vietnamese" ? "Tiếng Việt" : "English"}
      </h2>
    </div>
  );
};

export default Exercises07;
