import { m } from 'framer-motion';

type AnimatedMenuIconProps = {
  open: boolean;
  className?: string;
};

export const AnimatedMenuIcon = ({
  open,
  className,
}: AnimatedMenuIconProps) => (
  <m.svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    className={className}
  >
    <m.rect
      x="4"
      y="7"
      width="20"
      height="2"
      rx="1"
      fill="currentColor"
      origin={14}
      animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    />
    <m.rect
      x="4"
      y="13"
      width="20"
      height="2"
      rx="1"
      fill="currentColor"
      animate={open ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.2 }}
    />
    <m.rect
      x="4"
      y="19"
      width="20"
      height="2"
      rx="1"
      fill="currentColor"
      origin={14}
      animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
    />
  </m.svg>
);
