import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [cursorState, setCursorState] = useState('default');
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 200 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveMouse = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Logic to detect interactive elements
            const target = e.target;
            const isClickable = target.closest('button, a, .clickable, video, input');
            const isCorner = target.closest('.corner-handle'); // We can add this class to page corners later

            if (isCorner) setCursorState('flip');
            else if (isClickable) setCursorState('hover');
            else setCursorState('default');
        };

        window.addEventListener('mousemove', moveMouse);
        return () => window.removeEventListener('mousemove', moveMouse);
    }, []);

    const variants = {
        default: {
            width: 12,
            height: 12,
            backgroundColor: '#38bdf8',
            border: 'none'
        },
        hover: {
            width: 48,
            height: 48,
            backgroundColor: 'transparent',
            border: '2px solid #38bdf8'
        },
        flip: {
            width: 32,
            height: 32,
            backgroundColor: '#ffffff',
            rotate: 45,
            borderRadius: '4px'
        }
    };

    return (
        <motion.div
            className="fixed top-0 left-0 rounded-full pointer-events-none z-[2000] mix-blend-difference hidden lg:block"
            style={{
                x: cursorX,
                y: cursorY,
                translateX: '-50%',
                translateY: '-50%',
            }}
            animate={cursorState}
            variants={variants}
            transition={{ type: 'spring', ...springConfig }}
        />
    );
};

export default CustomCursor;
