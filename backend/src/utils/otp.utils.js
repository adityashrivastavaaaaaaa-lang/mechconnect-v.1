exports.generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.verifyOTP = (inputOtp, sentOtp) => {
    return inputOtp === sentOtp;
};
