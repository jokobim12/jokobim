import { motion, useScroll, useTransform } from 'framer-motion';
import './BeachParallaxBg.css';

function BeachParallaxBg({ containerRef }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Dramatic 3D scroll-driven camera dolly parallax
  // Layer 1 (Back - Beach): deeply anchored distant horizon
  const beachY = useTransform(scrollYProgress, [0, 1], [0, 380]);
  const beachScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);

  // Layer 2 (Midground - Tall Palm Trees): rises, zooms, and parts left/right in 3D
  const treesY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const treesScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const leftTreeX = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const rightTreeX = useTransform(scrollYProgress, [0, 1], [0, 110]);

  // Layer 3 (Foreground - Low Lush Grass): closest plane, rushes up & zooms strongest
  const grassY = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const grassScale = useTransform(scrollYProgress, [0, 1], [1, 1.32]);

  return (
    <div className="beach-parallax-bg" aria-hidden="true">
      {/* Layer 1 (Back): Full-bleed Beach & Sky */}
      <motion.div
        className="parallax-layer layer-beach"
        style={{ y: beachY, scale: beachScale }}
      >
        <img
          src="/beach/layer-2-sea.jpg"
          alt=""
          className="beach-bg-img"
          draggable="false"
        />
      </motion.div>

      {/* Soft daylight veil so Hero text stays crisp */}
      <div className="beach-readability-veil" />

      {/* Layer 2 (Midground): Tall Framing Palm Trees clearly towering above the grass */}
      <motion.div
        className="parallax-layer layer-trees"
        style={{ y: treesY, scale: treesScale }}
      >
        <motion.img
          src="/beach/palm-right.png"
          alt=""
          className="palm-tree palm-tree-left"
          style={{ x: leftTreeX, scaleX: -1 }}
          draggable="false"
        />
        <motion.img
          src="/beach/palm-right.png"
          alt=""
          className="palm-tree palm-tree-right"
          style={{ x: rightTreeX }}
          draggable="false"
        />
      </motion.div>

      {/* Layer 3 (Foreground): Seamless Overlapping Lush Grass Bank along bottom edge */}
      <motion.div
        className="parallax-layer layer-grass"
        style={{ y: grassY, scale: grassScale }}
      >
        <div className="grass-bank-row">
          <img src="/beach/grass-fg.png" alt="" className="grass-segment" draggable="false" />
          <img src="/beach/grass-fg.png" alt="" className="grass-segment grass-flip" draggable="false" />
          <img src="/beach/grass-fg.png" alt="" className="grass-segment" draggable="false" />
          <img src="/beach/grass-fg.png" alt="" className="grass-segment grass-flip" draggable="false" />
        </div>
      </motion.div>

      {/* Smooth Seamless White Gradient Merge into Next Section */}
      <div className="beach-bottom-fade" />
    </div>
  );
}

export default BeachParallaxBg;
