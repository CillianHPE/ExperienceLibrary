// Charts for the analysis pages. Chart interiors are drawings, so their coordinates are not spacing tokens.
import { useContext } from 'react';
import { Anchor, Box, Heading, Meter, Text, ThemeContext } from 'grommet';
import { normalizeColor } from 'grommet/utils';

const cell = { padding: '6px 8px', textAlign: 'center' };

// Rows by columns, tinted by the share of a column's screens that contain the row.
// `columns` are { key, label, total }; `rows` are { key, label, href, counts: { [column key]: number } }.
export function Heatmap({ caption, columns, rows, rowHeader, cellLabel }) {
  const theme = useContext(ThemeContext);
  const border = `1px solid ${normalizeColor('border-weak', theme)}`;
  // The first data visualisation colour, made lighter for smaller shares.
  const graph = normalizeColor('dataVis-categorical-10', theme);
  const tint = share => (share === 0 ? undefined : `color-mix(in srgb, ${graph} ${Math.round((0.1 + share * 0.4) * 100)}%, transparent)`);
  return (
    <Box overflow={{ horizontal: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <caption style={{ position: 'absolute', left: -9999 }}>{caption}</caption>
        <thead>
          <tr>
            <th scope="col" style={{ ...cell, textAlign: 'left', borderBottom: border }}><Text size="small" weight={500} color="text-strong">{rowHeader}</Text></th>
            {columns.map(column => (
              <th key={column.key} scope="col" style={{ ...cell, borderBottom: border, verticalAlign: 'bottom', minWidth: 72 }}>
                <Text size="small" weight={500} color="text-strong">{column.label}</Text>
                {column.total !== undefined && <><br /><Text size="xsmall">{column.total} {column.total === 1 ? 'screen' : 'screens'}</Text></>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.key}>
              <th scope="row" style={{ ...cell, textAlign: 'left', borderBottom: border, fontWeight: 'normal', whiteSpace: 'nowrap' }}>
                <Text size="small">{row.href ? <Anchor href={row.href} label={row.label} /> : row.label}</Text>
              </th>
              {columns.map(column => {
                const count = row.counts[column.key] || 0;
                const share = column.total ? count / column.total : Math.min(count / 4, 1);
                return (
                  <td key={column.key} style={{ ...cell, borderBottom: border, background: tint(share) }} aria-label={cellLabel ? cellLabel(row, column, count) : undefined}>
                    <Text size="small" color={count ? 'text-strong' : 'text-weak'}>{count || '·'}</Text>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

// How many ways products do the same thing. `dimension` is { title, question, variants, screens, proposed };
// `examples` are the library's observed screens.
export function Variation({ dimension, examples, products }) {
  const tagged = examples.filter(example => dimension.screens[example.id]);
  const inProducts = products.filter(product => tagged.some(example => example.product === product));
  const uses = (example, variant) => dimension.screens[example.id].includes(variant);
  const seen = dimension.variants.filter(variant => tagged.some(example => uses(example, variant.id)));
  const mixed = inProducts.filter(product => seen.filter(variant => tagged.some(example => example.product === product && uses(example, variant.id))).length > 1);
  const proposed = dimension.variants.find(variant => variant.id === dimension.proposed);
  const matching = tagged.filter(example => uses(example, dimension.proposed)).length;
  const stat = (label, value, detail) => (
    <Box>
      <Text size="small">{label}</Text>
      <Text size="xlarge" weight={500} color="text-strong">{value}</Text>
      {detail && <Text size="small">{detail}</Text>}
    </Box>
  );
  return (
    <Box gap="small">
      <Box>
        <Heading level={3} size="xsmall" margin="none">{dimension.title}</Heading>
        <Text>{dimension.question}</Text>
      </Box>
      <Box direction="row" gap="large" wrap>
        {stat('Different ways seen', seen.length, `across ${tagged.length} screens`)}
        {stat('Products using more than one', `${mixed.length} of ${inProducts.length}`, mixed.length ? mixed.join(', ') : undefined)}
        {proposed && (
          <Box direction="row" align="center" gap="small" responsive={false}>
            <Meter type="circle" round size="xxsmall" thickness="small" max={tagged.length} values={[{ value: matching }]} aria-hidden="true" />
            {stat('Already use the proposed approach', `${matching} of ${tagged.length} screens`, proposed.label)}
          </Box>
        )}
      </Box>
      <Heatmap
        caption={`${dimension.title}: number of screens using each approach, by product`}
        rowHeader="Approach"
        columns={inProducts.map(product => ({ key: product, label: product, total: tagged.filter(example => example.product === product).length }))}
        rows={seen.map(variant => ({
          key: variant.id,
          label: variant.id === dimension.proposed ? `${variant.label} (proposed)` : variant.label,
          counts: Object.fromEntries(inProducts.map(product => [product, tagged.filter(example => example.product === product && uses(example, variant.id)).length])),
        }))}
        cellLabel={(row, column, count) => `${count} of ${column.total} ${column.label} screens: ${row.label}`}
      />
      <Text size="small">Each cell is the number of that product's screens using the approach. A screen can use more than one, so a column can add up to more than its screens.</Text>
      <details>
        <summary><Text size="small">Screens behind each row</Text></summary>
        <Box as="ul" margin={{ vertical: 'xsmall' }} pad={{ left: 'medium' }} gap="3xsmall">
          {seen.map(variant => (
            <li key={variant.id}>
              <Text size="small">
                {variant.label}:{' '}
                {tagged.filter(example => uses(example, variant.id)).map((example, index) => (
                  <span key={example.id}>{index ? ', ' : ''}<Anchor href={`#/examples/${example.id}`} label={`${example.product}: ${example.title}`} /></span>
                ))}
              </Text>
            </li>
          ))}
        </Box>
      </details>
    </Box>
  );
}
