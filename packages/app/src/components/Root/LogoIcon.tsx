/**
 * Marca do portal: bloco arredondado com o símbolo "</>".
 * Desenho próprio — substitua pelo logo da sua empresa se tiver um.
 */
const LogoIcon = ({
  size = 32,
  color = 'currentColor',
  background = 'transparent',
}: {
  size?: number;
  color?: string;
  background?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="9" fill={color} />
    <path
      d="M12 10.5 6.5 16l5.5 5.5M20 10.5l5.5 5.5-5.5 5.5M17.6 9l-3.2 14"
      fill="none"
      stroke={background}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LogoIcon;
