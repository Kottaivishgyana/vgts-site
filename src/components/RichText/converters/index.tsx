import type { DefaultNodeTypes } from "@payloadcms/richtext-lexical";
import type { JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { headingConverter } from "./headingConverter";

type NodeTypes = DefaultNodeTypes;

export const jsxConverter: JSXConvertersFunction<NodeTypes> = ({
  defaultConverters,
}) => ({
  ...defaultConverters,
  ...headingConverter,
  root: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    return <>{children}</>;
  },
  paragraph: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    return <>{children}</>;
  },
  linebreak: () => <br />,
  blocks: {},
});
