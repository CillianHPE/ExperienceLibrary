// Lo-fi graphics for the landing page tiles: a small page outline with grey blocks for content
// and one accent on the part that defines the page type or section. The inside of each drawing is an
// illustration, so its coordinates are not spacing tokens; the padding around it is.
import { useContext } from 'react';
import { Box, ThemeContext } from 'grommet';
import { normalizeColor } from 'grommet/utils';

// A local override of background-contrast (4% tint), which blends into the page's background-back behind these tiles.
const BACKDROP = { light: 'rgba(0, 0, 0, 0.25)', dark: 'rgba(255, 255, 255, 0.25)' };
const W = 120;
const H = 72;

const drawings = {
  home: ({ B, A }) => (
    <>
      <A x="10" y="10" width="44" height="6" />
      <B x="10" y="20" width="64" height="3" />
      {[10, 45, 80].map(x => <B key={x} x={x} y="30" width="30" height="16" />)}
      {[52, 58, 64].map(y => <B key={y} x="10" y={y} width="100" height="3" />)}
    </>
  ),
  dashboard: ({ B, A, line, accent }) => (
    <>
      {[10, 36, 62, 88].map(x => <B key={x} x={x} y="10" width="22" height="12" />)}
      <B x="10" y="27" width="62" height="35" />
      <polyline points="14,54 24,48 34,51 44,40 54,43 68,33" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <B x="76" y="27" width="34" height="35" />
      <circle cx="93" cy="44.5" r="9" fill="none" stroke={line} strokeWidth="4" />
      <path d="M93 35.5 a9 9 0 0 1 9 9" fill="none" stroke={accent} strokeWidth="4" />
    </>
  ),
  'navigation-hub': ({ B, A, S }) => (
    <>
      <S x="10" y="9" width="36" height="4" />
      {[18, 42].flatMap(y => [10, 45, 80].map(x => (
        <g key={`${x}-${y}`}>
          <B x={x} y={y} width="30" height="20" />
          {x === 10 && y === 18 ? <A x={x + 4} y={y + 4} width="6" height="6" /> : <S x={x + 4} y={y + 4} width="6" height="6" />}
          <S x={x + 4} y={y + 13} width="18" height="3" />
        </g>
      )))}
    </>
  ),
  catalog: ({ B, A, S }) => (
    <>
      <S x="10" y="10" width="22" height="3" />
      {[18, 24, 30, 36].map((y, index) => (index === 0 ? <A key={y} x="10" y={y} width="18" height="3" /> : <S key={y} x="10" y={y} width="18" height="3" />))}
      {[10, 38].flatMap(y => [38, 63, 88].map(x => (
        <g key={`${x}-${y}`}>
          <B x={x} y={y} width="22" height="24" />
          <S x={x + 3} y={y + 3} width="16" height="10" />
          <S x={x + 3} y={y + 17} width="12" height="3" />
        </g>
      )))}
    </>
  ),
  'data-collection': ({ B, A, S }) => (
    <>
      <B x="10" y="10" width="40" height="8" />
      <A x="92" y="10" width="18" height="8" />
      <S x="10" y="24" width="100" height="5" />
      {[34, 43, 52, 61].map(y => (
        <g key={y}>
          <B x="10" y={y} width="4" height="4" />
          <B x="18" y={y} width="34" height="4" />
          <B x="58" y={y} width="20" height="4" />
          <B x="86" y={y} width="24" height="4" />
        </g>
      ))}
    </>
  ),
  'record-detail': ({ B, A, S }) => (
    <>
      <S x="10" y="10" width="12" height="3" />
      <A x="10" y="17" width="40" height="6" />
      {[30, 38, 46, 54].map(y => (
        <g key={y}>
          <S x="10" y={y} width="18" height="3" />
          <B x="34" y={y} width="34" height="3" />
        </g>
      ))}
      <B x="78" y="30" width="32" height="32" />
    </>
  ),
  wizard: ({ B, A, S, line, accent }) => (
    <>
      <line x1="20" y1="14" x2="100" y2="14" stroke={line} strokeWidth="1.5" />
      <circle cx="20" cy="14" r="4" fill={accent} />
      <circle cx="60" cy="14" r="4" fill={line} />
      <circle cx="100" cy="14" r="4" fill={line} />
      {[26, 40].map(y => (
        <g key={y}>
          <S x="28" y={y} width="20" height="3" />
          <B x="28" y={y + 5} width="64" height="6" />
        </g>
      ))}
      <B x="60" y="56" width="14" height="7" />
      <A x="78" y="56" width="14" height="7" />
    </>
  ),
  insights: ({ B, A, S }) => (
    <>
      {[[12, 78, true], [24, 60], [36, 46], [48, 30], [60, 18]].map(([y, width, strong]) => (
        <g key={y}>
          <S x="10" y={y + 1} width="16" height="3" />
          {strong ? <A x="32" y={y} width={width} height="5" /> : <B x="32" y={y} width={width} height="5" />}
        </g>
      ))}
    </>
  ),
  focus: ({ B, S, line, accent, front }) => (
    <>
      {[12, 30, 48].map((y, index) => (
        <g key={y}>
          <circle cx="16" cy={y + 6} r="6" fill={index === 0 ? accent : front} stroke={index === 0 ? accent : line} strokeWidth="1.5" />
          <S x="28" y={y + 1} width={[46, 38, 30][index]} height="4" />
          <B x="28" y={y + 8} width={[78, 64, 52][index]} height="3" />
        </g>
      ))}
    </>
  ),
  repaints: ({ B, A, S, line }) => (
    <>
      <rect x="8" y="12" width="44" height="48" rx="3" fill="none" stroke={line} strokeWidth="1.5" strokeDasharray="3 3" />
      <S x="13" y="18" width="34" height="4" />
      <S x="13" y="27" width="14" height="27" />
      <S x="30" y="27" width="17" height="12" />
      <S x="30" y="42" width="17" height="12" />
      <path d="M56 36 h8 m-3 -3 l3 3 l-3 3" fill="none" stroke={line} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="68" y="12" width="44" height="48" rx="3" fill="none" stroke={line} strokeWidth="1.5" />
      <A x="73" y="18" width="20" height="4" />
      <B x="73" y="27" width="34" height="8" />
      <B x="73" y="38" width="16" height="16" />
      <B x="91" y="38" width="16" height="16" />
    </>
  ),
};

// `size` is the container token for the drawing's maximum width.
export function Glyph({ name, size = 'xsmall' }) {
  const theme = useContext(ThemeContext);
  const color = token => normalizeColor(token, theme);
  const line = color('border');
  const accent = color('decorative-brand');
  const front = color('background-front');
  const block = fill => props => <rect rx="1.5" fill={fill} {...props} />;
  const Drawing = drawings[name];
  return (
    <Box flex={false} background={BACKDROP} pad="medium" align="center">
      <Box width={{ max: size }} fill="horizontal">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" aria-hidden="true">
          <rect width={W} height={H} rx="4" fill={front} />
          <Drawing B={block(color('border-weak'))} S={block(line)} A={block(accent)} line={line} accent={accent} front={front} />
        </svg>
      </Box>
    </Box>
  );
}
