import { useState} from "react";
import {validatingzip} from '../utils/Validation';

const AddLocation = ({isOpen, onClose,onSubmit})=>{

    const [zipCode, setZipCode] = useState('');
    const [errors,setErrors] = useState({});
    const [isLoading,setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        const zipError = validatingzip(zipCode);
        if(zipError){
            setErrors({zipCode:zipError});
            return;
        }

        setIsLoading(true);
        try{
            await onSubmit(zipCode);
            setZipCode('');
            onClose();
        }
        catch(error){
            setErrors({submit: error.message});
        }
        finally{
            setIsLoading(false);
        }
    };

    if(!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2 className="modal-title">Add Location</h2>
                    <button onClick={onClose} className="modal-close-btn">
                      ✕
                    </button>
                </div>
                <div>
                    <div className="form-group">
                        <label className="form-label">
                            PIN code
                        </label>
                        <input type="text" value={zipCode} onChange={(e)=> setZipCode(e.target.value)} className="form-input" placeholder="Enter 6-digit pin code" maxLength={6} />
                        {errors.zipCode && (
                            <p className="error-message">{errors.zipCode}</p>
                        )}
                    </div>
                    <div className="form-group">
                        <label className="form-label">
                            Country
                        </label>
                        <input type="text" value = "India" disabled className="form-input" />

                    </div>
                    {errors.submit && (
                        <p className="submit-error">{errors.submit}</p>
                    )}
                    <div className="button-group">
                        <button type="button" onClick={onClose} className="btn btn-cancel"> Cancel </button>
                        <button type="button" onClick={handleSubmit} className="btn btn-primary">
                            {isLoading ? 'Adding Location' : 'Add Location'}
                        </button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default AddLocation;
