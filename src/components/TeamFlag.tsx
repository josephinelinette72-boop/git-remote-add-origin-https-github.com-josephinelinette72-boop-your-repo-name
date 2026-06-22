interface TeamFlagProps {
  code: string;
  name: string;
  size?: number;
}

export function TeamFlag({ code, name, size = 32 }: TeamFlagProps) {
  return (
    <img
      src={`https://flagcdn.com/w${size * 2}/${code}.png`}
      alt={`${name} flag`}
      width={size}
      height={Math.round(size * 0.75)}
      className="team-flag"
      loading="lazy"
    />
  );
}
