import type { JSXConverters } from "@payloadcms/richtext-lexical/react";
import type { SerializedHeadingNode } from "@payloadcms/richtext-lexical";

export const headingConverter: JSXConverters<SerializedHeadingNode> = {
  heading: ({ node, nodesToJSX }) => {
    const text = nodesToJSX({ nodes: node.children });
    const id = text
      .join("")
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    if (node.tag === "h1") {
      return (
        <h1 className="text-3xl mb-6" id={id}>
          {text}
        </h1>
      );
    } else if (node.tag === "h2") {
      return (
        <h2 className="text-2xl mb-5" id={id}>
          {text}
        </h2>
      );
    } else if (node.tag === "h3") {
      return (
        <h3 className="text-xl mb-2" id={id}>
          {text}
        </h3>
      );
    } else if (node.tag === "h4") {
      return (
        <h4 className="text-lg" id={id}>
          {text}
        </h4>
      );
    } else if (node.tag === "h5") {
      return (
        <h5 className="text-base" id={id}>
          {text}
        </h5>
      );
    } else if (node.tag === "h6") {
      return (
        <h6 className="text-sm" id={id}>
          {text}
        </h6>
      );
    }
  },
};
