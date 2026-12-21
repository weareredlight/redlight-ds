// The components of the Figma design system, shown in the Design tab of their stories
// (@storybook/addon-designs). Pass the node id of the component set, from its Figma link.

const FIGMA_FILE = 'https://www.figma.com/design/DnBNWstPfeVtmJNqI29ORj/Design-System'

export const figmaDesign = (nodeId: string, name?: string) => ({
  type: 'figma' as const,
  url: `${FIGMA_FILE}?node-id=${nodeId.replace(':', '-')}`,
  ...(name && { name }),
})
