import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <div className="paper">
                <div className="letter">
                    <p>Chúc mừng sinh nhật Việt!</p>
                    <p>
                       Chúc mừng sinh nhật Việt nha mừng ngày mày thêm tuổi mới trưởng thành hơn ( già đi) 🎂 🎆. Chúc mừng mày đã độ đại học và Nam tiến thành công. Mong mày luôn mạnh khỏe, vui vẻ, sống thích nghi được trong đấy  tốt nhé và sẽ đạt được nhiều thành công trong ngành nghề mày chọn (dù ngành ý khó vl) 🥰 🥰🥰.
                    </p>
                    <p>
                      Một lần nữa chúc Việt luôn vững tin tiến về phía trước và thành công trong tương lai không xa!
                      Mong một dịp nào đấy chúng ta có thể gặp lại nhau!
                    </p>
                    <p style={{ textAlign: "right" }}>Nhớ mày</p>
                    <p style={{ textAlign: "right" }}>Lương Đức Thiện</p>
                </div>
            </div>

            <div className="title">
                <p>needs more?</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("/img/thanks-letter.png")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">thanks</span>
                </button>
                <button className="img-button" onClick={() => openPopup("/img/sad-letter.png")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">sad</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("/img/happy-letter.png")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">happy</span>
                </button>
                <button className="img-button" onClick={() => openPopup("/img/cute-letter.png")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">cute</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;
