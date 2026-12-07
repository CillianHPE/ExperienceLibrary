import { useContext, useState } from 'react';
import { Anchor, Box, Button, Grid, Image, ResponsiveContext, Text } from 'grommet';
import { LinkNext, LinkPrev } from '@hpe-design/icons-grommet';
import { PageLayout } from '../PageLayout';
import { getExample, imageUrl, sourceUrl, thumbUrl } from '../data/examples';

export function Flow({ flow, initialStep = 0 }) {
  const breakpoint = useContext(ResponsiveContext);
  const [index, setIndex] = useState(initialStep);
  const step = flow.steps[index];
  const example = getExample(step.example);

  return (
    <PageLayout
      title={flow.title}
      subtitle={`${flow.product}. ${flow.description}`}
      actions={<Button secondary label={`Open in ${flow.source.app}`} href={sourceUrl(flow)} target="_blank" rel="noreferrer" />}
    >
      <Grid as="ol" columns={{ count: breakpoint === 'xsmall' ? 2 : Math.min(flow.steps.length, 7), size: 'auto' }} gap="small" margin="none" pad="none" style={{ listStyle: 'none' }}>
        {flow.steps.map((item, position) => (
          <Box as="li" key={item.example}>
            <Button plain fill="horizontal" onClick={() => setIndex(position)} aria-current={position === index ? 'step' : undefined}>
              <Box gap="xsmall">
                <Box
                  className="flow-step-thumb"
                  height="xsmall"
                  round="xsmall"
                  overflow="hidden"
                  background="background-front"
                  border={{ color: position === index ? 'border-selected' : 'border-weak', size: position === index ? 'small' : 'xsmall' }}
                >
                  <Image src={thumbUrl(item.example)} alt="" fit="cover" />
                </Box>
                <Text size="small" weight={position === index ? 'bold' : undefined} color={position === index ? 'text-strong' : undefined}>
                  {position + 1}. {item.label}
                </Text>
              </Box>
            </Button>
          </Box>
        ))}
      </Grid>
      <Box gap="small">
        <Box direction="row" justify="between" align="center" gap="small" wrap>
          <Box>
            <Text size="small" role="status">Step {index + 1} of {flow.steps.length}: {step.label}</Text>
            {flow.wizard
              ? <Text weight={500} color="text-strong">{example.task}</Text>
              : <Anchor href={`#/examples/${example.id}`} label={example.title} />}
          </Box>
          <Box direction="row" gap="xsmall">
            <Button secondary icon={<LinkPrev />} label="Previous" disabled={index === 0} onClick={() => setIndex(index - 1)} />
            <Button secondary icon={<LinkNext />} reverse label="Next" disabled={index === flow.steps.length - 1} onClick={() => setIndex(index + 1)} />
          </Box>
        </Box>
        <Box background="background-front" border={{ color: 'border-weak' }} round="small" overflow="hidden">
          <Image src={imageUrl(example.id)} alt={`${example.title} in ${example.product}`} fill="horizontal" />
        </Box>
      </Box>
    </PageLayout>
  );
}
