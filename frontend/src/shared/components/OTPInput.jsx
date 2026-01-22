import React, { useRef, useEffect } from 'react';

const OTPInput = ({ length = 6, value = '', onChange, onComplete }) => {
    const inputRefs = useRef([]);
    const otp = value.split('').concat(new Array(length).fill('')).slice(0, length);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index, e) => {
        const inputValue = e.target.value;
        if (isNaN(inputValue)) return;

        const newOtp = [...otp];
        newOtp[index] = inputValue.substring(inputValue.length - 1);
        const combinedOtp = newOtp.join('');

        if (onChange) {
            onChange(combinedOtp.replace(/\s/g, ''));
        }

        // Submit trigger
        if (combinedOtp.replace(/\s/g, '').length === length && onComplete) {
            onComplete(combinedOtp.replace(/\s/g, ''));
        }

        // Focus next
        if (inputValue && index < length - 1 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleClick = (index) => {
        inputRefs.current[index].setSelectionRange(1, 1);
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            const newOtp = [...otp];
            newOtp[index - 1] = '';
            if (onChange) {
                onChange(newOtp.join('').replace(/\s/g, ''));
            }
            inputRefs.current[index - 1].focus();
        }
        if (e.key === 'Enter' && value.length === length && onComplete) {
            onComplete(value);
        }
    };

    return (
        <div className="flex gap-2 justify-center my-6">
            {otp.map((val, index) => (
                <input
                    key={index}
                    ref={(input) => (inputRefs.current[index] = input)}
                    type="text"
                    value={val}
                    onChange={(e) => handleChange(index, e)}
                    onClick={() => handleClick(index)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-14 bg-slate-100 border-2 border-slate-300 rounded-xl text-center text-xl font-bold focus:border-primary focus:bg-white focus:outline-none transition-all"
                />
            ))}
        </div>
    );
};

export default OTPInput;
