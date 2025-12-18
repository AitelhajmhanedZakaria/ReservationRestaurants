import './Input.css';
import { Search } from 'lucide-react';

const Input = ({
    label,
    type = 'text',
    placeholder,
    icon: Icon,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`input-container ${containerClassName}`}>
            {label && <label className="input-label">{label}</label>}
            <div className="input-wrapper">
                {Icon && (
                    <div className="input-icon">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    type={type}
                    className={`input-field ${Icon ? 'with-icon' : ''} ${className}`}
                    placeholder={placeholder}
                    {...props}
                />
            </div>
        </div>
    );
};

export default Input;
