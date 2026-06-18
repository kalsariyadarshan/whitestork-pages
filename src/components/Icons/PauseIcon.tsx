const PauseIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 257 386"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} fill-[#002A57]`}
    >
      <path
        d="M87.74 1H9.44C4.77872 1 1 4.77872 1 9.44V376.21C1 380.871 4.77872 384.65 9.44 384.65H87.74C92.4013 384.65 96.18 380.871 96.18 376.21V9.44C96.18 4.77872 92.4013 1 87.74 1Z"
        strokeMiterlimit="10"
      />
      <path
        d="M247.97 1H169.67C165.009 1 161.23 4.77872 161.23 9.44V376.21C161.23 380.871 165.009 384.65 169.67 384.65H247.97C252.631 384.65 256.41 380.871 256.41 376.21V9.44C256.41 4.77872 252.631 1 247.97 1Z"
        strokeMiterlimit="10"
      />
    </svg>
  );
};

export default PauseIcon;
