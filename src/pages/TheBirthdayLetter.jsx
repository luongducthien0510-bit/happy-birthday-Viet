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
                    <p>Chúc mừng sinh nhật Dũng!</p>
                    <p>
                       Chúc tuổi mới Dũng luôn khỏe mạnh, tràn đầy sức sống, bớt khô, ngày càng vâm hơn và luôn đạt được những thành tựu, điều tuyệt vời mà bản thân mong muốn. Cũng như mong mẹ Dũng thành công vượt qua bệnh như trước đó để Dũng và gia đình yên tâm sống ngày càng hạnh phúc trong ngôi nhà mới 🥰🥰🥰.
                    </p>
                    <p>
                      Một lần nữa chúc Dũng luôn vui vẻ và ngày càng hạnh phúc!
                    </p>
                    <p style={{ textAlign: "right" }}>Người gửi</p>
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
                <button className="img-button" onClick={() => openPopup("/img/sorry-letter.png")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">sorry</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("/img/happy-letter.png")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">happy</span>
                </button>
                <button className="img-button" onClick={() => openPopup("/img/sad-letter.png")}>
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
