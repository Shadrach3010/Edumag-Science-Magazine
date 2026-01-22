import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const BackgroundParticles = () => {
    const particles = useMemo(() => {
        return Array.from({ length: 40 }).map((_, i) => ({
            id: i,
            size: Math.random() * 4 + 1,
            x: Math.random() * 100,
            y: Math.random() * 100,
            duration: Math.random() * 20 + 10,
            delay: Math.random() * 5
        }));
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((p, i) => (
                <motion.div
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{
                        y: ['-10%', '110%'],
                        opacity: [0, 0.5, 0],
                        x: [`${p.x}%`, `${p.x + (Math.random() * 10 - 5)}%`]
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        left: `${p.x}%`,
                        width: p.size,
                        height: p.size,
                        backgroundColor: i % 2 === 0 ? '#38bdf8' : '#ffffff',
                        borderRadius: '50%',
                        filter: 'blur(1px)',
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundParticles;
