import { Box } from "@mui/material";
import PropTypes from "prop-types";
import React from "react";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";

const SANITIZE_SCHEMA = {
  ...defaultSchema,
  tagNames: [
    "p",
    "br",
    "b",
    "strong",
    "i",
    "em",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "ul",
    "ol",
    "li",
    "a",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
  ],
  attributes: {
    ...defaultSchema.attributes,
    "*": ["className"],
  },
};

const MARKDOWN_COMPONENTS = {
  table: ({ node: _node, ...props }) => (
    <Box
      component="div"
      role="region"
      aria-label="Scrollable table"
      tabIndex={0}
      sx={{
        maxInlineSize: "100%",
        overflowX: "auto",
        overscrollBehaviorX: "contain",
        WebkitOverflowScrolling: "touch",
        my: 1.5,
        "& table": {
          borderCollapse: "collapse",
          width: "100%",
        },
        "& th, & td": {
          border: "1px solid",
          borderColor: "divider",
          px: 1.5,
          py: 1,
          textAlign: "left",
        },
        "& th": {
          fontWeight: 700,
          backgroundColor: "action.hover",
        },
      }}
    >
      <table {...props} />
    </Box>
  ),
};

function MarkdownRenderer({ children }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, SANITIZE_SCHEMA]]}
      components={MARKDOWN_COMPONENTS}
    >
      {children}
    </Markdown>
  );
}

MarkdownRenderer.propTypes = {
  children: PropTypes.string,
};

export default React.memo(MarkdownRenderer);
