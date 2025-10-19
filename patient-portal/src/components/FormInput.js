import React from 'react';
import './FormInput.css';

const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  options = null
}) => {
  return (
    <div className="form-input-group">
      <label htmlFor={name} className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      
      {type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={error ? 'form-input error' : 'form-input'}
          required={required}
        >
          {options?.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={error ? 'form-input error' : 'form-input'}
          placeholder={placeholder}
          required={required}
        />
      )}
      
      {error && (
        <span className="form-error">{error}</span>
      )}
    </div>
  );
};

export default FormInput;