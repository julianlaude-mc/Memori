import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

type ContainerScrollProps = {
  titleComponent: ReactNode;
  children: ReactNode;
};

type HeaderProps = {
  children: ReactNode;
  opacity: MotionValue<number>;
  translate: MotionValue<number>;
  reduceMotion: boolean;
};

type CardProps = {
  children: ReactNode;
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  reduceMotion: boolean;
};

function useMobileLayout() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const checkMobile = () => setIsMobile(mediaQuery.matches);

    checkMobile();
    mediaQuery.addEventListener("change", checkMobile);
    return () => mediaQuery.removeEventListener("change", checkMobile);
  }, []);

  return isMobile;
}

export function ContainerScroll({ titleComponent, children }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileLayout();
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotate = useTransform(scrollYProgress, [0, 0.42, 1], isMobile ? [7, 0, 0] : [16, 0, -1]);
  const scale = useTransform(scrollYProgress, [0, 0.42, 1], isMobile ? [0.97, 1, 0.99] : [0.95, 1, 0.985]);
  const cardTranslate = useTransform(scrollYProgress, [0, 0.42, 1], isMobile ? [22, 0, -8] : [56, 0, -26]);
  const headerTranslate = useTransform(scrollYProgress, [0, 0.42, 1], isMobile ? [16, 0, -12] : [36, 0, -24]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.25, 1], [0.52, 1, 0.92]);

  return (
    <div className="container-scroll" ref={containerRef}>
      <div className="container-scroll-inner">
        <Header opacity={headerOpacity} translate={headerTranslate} reduceMotion={reduceMotion}>
          {titleComponent}
        </Header>
        <Card rotate={rotate} scale={scale} translate={cardTranslate} reduceMotion={reduceMotion}>
          {children}
        </Card>
      </div>
    </div>
  );
}

export function Header({ children, opacity, translate, reduceMotion }: HeaderProps) {
  return (
    <motion.div className="scroll-header" style={reduceMotion ? undefined : { opacity, y: translate }}>
      {children}
    </motion.div>
  );
}

export function Card({ children, rotate, scale, translate, reduceMotion }: CardProps) {
  return (
    <motion.div
      className="scroll-card"
      style={reduceMotion ? undefined : { rotateX: rotate, scale, y: translate }}
    >
      <div className="scroll-card-body">{children}</div>
    </motion.div>
  );
}
