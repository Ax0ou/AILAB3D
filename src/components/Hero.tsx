import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.scss'; // We will create this SCSS file

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const hero = heroRef.current;
        const image = imageRef.current;
        const text = textRef.current;

        if (!hero || !image || !text) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            },
        });

        // Parallax and Scale Effect
        // The image moves slightly slower than scroll (y: '20%') and scales up
        tl.to(image, {
            y: '20%',
            scale: 1.1,
            ease: 'none',
        }, 0);

        // Text moves faster or fades out
        tl.to(text, {
            y: '-50%',
            opacity: 0,
            ease: 'none',
        }, 0);

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <section className="hero" ref={heroRef}>
            <div className="hero__content" ref={textRef}>
                <h1>VENDS<br />DIFFÉREMMENT</h1>
                <div className="hero__buttons">
                    <button className="btn btn--primary">PROGRESSER EN VENTE ↗</button>
                    <button className="btn btn--secondary">DÉLÉGUER MA PROSPECTION ↗</button>
                </div>
            </div>
            <div className="hero__image-wrapper">
                <img
                    ref={imageRef}
                    src="/assets/character.png"
                    alt="Character"
                    className="hero__image"
                />
            </div>
        </section>
    );
}
