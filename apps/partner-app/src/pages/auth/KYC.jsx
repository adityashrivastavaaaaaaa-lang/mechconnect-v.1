import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Upload } from 'lucide-react';

const KYC = () => {
    const navigate = useNavigate();
    const [uploading, setUploading] = useState(false);

    // Convert to mock "Uploaded" state
    const [idProof, setIdProof] = useState(null);
    const [cert, setCert] = useState(null);

    const handleUpload = (setter) => {
        setUploading(true);
        setTimeout(() => {
            setter(true);
            setUploading(false);
        }, 1500);
    };

    const handleComplete = () => {
        navigate('/kyc-status');
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white p-6">
            <h1 className="text-3xl font-bold mb-2">Verification</h1>
            <p className="text-text-secondary mb-8">Upload documents to activate your account</p>

            <div className="space-y-4">
                <div className="bg-navy-800 p-6 rounded-xl border border-navy-700">
                    <div className="flex justify-between items-center mb-4">
                        <span className="font-bold">Government ID</span>
                        {idProof && <CheckCircle className="text-success" />}
                    </div>
                    {idProof ? (
                        <div className="p-3 bg-success/10 text-success rounded-lg text-sm font-bold text-center">
                            Uploaded Successfully
                        </div>
                    ) : (
                        <button
                            onClick={() => handleUpload(setIdProof)}
                            disabled={uploading}
                            className="w-full py-3 border-2 border-dashed border-navy-600 rounded-lg flex items-center justify-center gap-2 text-text-secondary hover:border-primary hover:text-white transition-colors"
                        >
                            <Upload size={18} /> {uploading ? 'Uploading...' : 'Upload Aadhar/PAN'}
                        </button>
                    )}
                </div>

                <div className="bg-navy-800 p-6 rounded-xl border border-navy-700">
                    <div className="flex justify-between items-center mb-4">
                        <span className="font-bold">Skill Certificate</span>
                        {cert && <CheckCircle className="text-green-500" />}
                    </div>
                    {cert ? (
                        <div className="p-3 bg-green-500/10 text-green-500 rounded-lg text-sm font-bold text-center">
                            Uploaded Successfully
                        </div>
                    ) : (
                        <button
                            onClick={() => handleUpload(setCert)}
                            disabled={uploading}
                            className="w-full py-3 border-2 border-dashed border-slate-700 rounded-lg flex items-center justify-center gap-2 text-slate-500 hover:border-slate-500 hover:text-slate-300 transition-colors"
                        >
                            <Upload size={18} /> {uploading ? 'Uploading...' : 'Upload Certificate'}
                        </button>
                    )}
                </div>
            </div>

            <button
                onClick={handleComplete}
                disabled={!idProof || !cert}
                className={`w-full py-4 rounded-xl font-bold text-lg mt-8 transition-all ${idProof && cert ? 'bg-success text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-navy-800 text-navy-600'}`}
            >
                Submit for Verification
            </button>
        </div>
    );
};

export default KYC;
