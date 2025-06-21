import React, { useState, useRef, useEffect } from "react";
import '../style/Otp.css';
const SIZE = 4;
const OtpUi = () => {
    const [otp, setOtp] = useState(new Array(SIZE).fill(""));
    const inputRef = useRef([]);

    useEffect(() => {
        inputRef.current[0].focus();
    }, []);

    function handleOnChange(e, index) {
        if (isNaN(e.target.value)) {
            return;
        } else {
            let newOtp = [...otp];
            newOtp[index] = e.target.value.slice(-1);
            if (index + 1 < SIZE && e.target.value.length) {
                // Here let allow delete element other wise 
                // while delete event will take to next element
                inputRef.current[index + 1].focus()
            };
            setOtp(newOtp);
        }
    };

    function handleKeyPress(e, index) {
        if (!e.target.value.length && e.key === 'Backspace') {
            // Here backspace event is doing both thing changing foucus
            // and backspace event for the input field
            inputRef.current[index - 1]?.focus();
        }
    }
    
    return (
        <div className='otp-ui'>
            {
                otp.map((ele, index) => (
                    <input
                        ref={el => inputRef.current[index] = el}
                        className='otp-ele'
                        key={index}
                        type='text' value={otp[index]}
                        onChange={(e) => handleOnChange(e, index)}
                        onKeyDown={(e) => handleKeyPress(e, index)}
                    />

                ))
            }
        </div>
    )
}

export default OtpUi;