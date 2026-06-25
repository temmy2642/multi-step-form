import React from 'react'

  const Button = ({
    children,
    type = "button",
    className = "",
    ...props
}) => {
    return (
        <button
            type={type}
            className={`bg-blue-900 text-white px-7 py-3 rounded-lg font-medium hover:bg-blue-800 transition ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;