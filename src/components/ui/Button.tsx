import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'outline' | 'ghost';
    children: React.ReactNode;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    children,
    className = '',
    ...props
}) => {
    const baseStyles = "px-6 py-3 rounded text-sm font-medium transition-colors duration-300 flex items-center justify-center cursor-pointer";

    const variants = {
        primary: "bg-[#111] text-white hover:bg-black/80",
        outline: "border border-[#111] text-[#111] hover:bg-[#111] hover:text-white",
        ghost: "text-[#111] hover:bg-gray-100"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
