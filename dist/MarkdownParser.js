"use strict";
const blogpostMarkdown = `# control

*humans should focus on bigger problems*

## Setup

\`\`\`bash
git clone git@github.com:anysphere/control
\`\`\`

\`\`\`bash
./init.sh
\`\`\`

## Folder structure

**The most important folders are:**

1. \`vscode\`: this is our fork of vscode, as a submodule.
2. \`milvus\`: this is where our Rust server code lives.
3. \`schema\`: this is our Protobuf definitions for communication between the client and the server.

Each of the above folders should contain fairly comprehensive README files; please read them. If something is missing, or not working, please add it to the README!

Some less important folders:

1. \`release\`: this is a collection of scripts and guides for releasing various things.
2. \`infra\`: infrastructure definitions for the on-prem deployment.
3. \`third_party\`: where we keep our vendored third party dependencies.

## Miscellaneous things that may or may not be useful

##### Where to find rust-proto definitions

They are in a file called \`aiserver.v1.rs\`. It might not be clear where that file is. Run \`rg --files --no-ignore bazel-out | rg aiserver.v1.rs\` to find the file.

## Releasing

Within \`vscode/\`:

- Bump the version
- Then:

\`\`\`
git checkout build-todesktop
git merge main
git push origin build-todesktop
\`\`\`

- Wait for 14 minutes for gulp and ~30 minutes for todesktop
- Go to todesktop.com, test the build locally and hit release
`;
let currentContainer = null;
// Do not edit this method
function runStream() {
    currentContainer = document.getElementById('markdownContainer');
    // this randomly split the markdown into tokens between 2 and 20 characters long
    // simulates the behavior of an ml model thats giving you weirdly chunked tokens
    const tokens = [];
    let remainingMarkdown = blogpostMarkdown;
    while (remainingMarkdown.length > 0) {
        const tokenLength = Math.floor(Math.random() * 18) + 2;
        const token = remainingMarkdown.slice(0, tokenLength);
        tokens.push(token);
        remainingMarkdown = remainingMarkdown.slice(tokenLength);
    }
    const toCancel = setInterval(() => {
        const token = tokens.shift();
        if (token) {
            addToken(token);
        }
        else {
            clearInterval(toCancel);
        }
    }, 20);
}
/*
Please edit the addToken method to support at least inline codeblocks and codeblocks. Feel free to add any other methods you need.
This starter code does token streaming with no styling right now. Your job is to write the parsing logic to make the styling work.

Note: don't be afraid of using globals for state. For this challenge, speed is preferred over cleanliness.
 */
// Global state for parsing
let buffer = '';
let inInlineCode = false;
let inCodeBlock = false;
let currentElement = null;
let pendingBackticks = '';
function addToken(token) {
    if (!currentContainer)
        return;
    buffer += token;
    let i = 0;
    while (i < buffer.length) {
        const char = buffer[i];
        if (char === '`') {
            // Count consecutive backticks starting from current position
            let backtickCount = 0;
            let j = i;
            while (j < buffer.length && buffer[j] === '`') {
                backtickCount++;
                j++;
            }
            // If we're at the end of buffer and might have incomplete backticks, wait for more
            if (j === buffer.length && backtickCount < 3) {
                // Keep the backticks in buffer for next token
                break;
            }
            if (backtickCount >= 3) {
                // Handle code block (triple backticks)
                if (inCodeBlock) {
                    // End code block
                    inCodeBlock = false;
                    currentElement = null;
                }
                else if (!inInlineCode) {
                    // Start code block
                    inCodeBlock = true;
                    currentElement = document.createElement('pre');
                    currentElement.style.backgroundColor = '#f0f0f0';
                    currentElement.style.padding = '10px';
                    currentElement.style.border = '1px solid #ccc';
                    currentElement.style.fontFamily = 'monospace';
                    currentElement.style.whiteSpace = 'pre-wrap';
                    currentContainer.appendChild(currentElement);
                }
                else {
                    // We're in inline code, treat as regular text
                    appendText('`');
                    i++;
                    continue;
                }
                i = j; // Skip all the backticks
            }
            else if (backtickCount === 1) {
                // Handle inline code (single backtick)
                if (inInlineCode && !inCodeBlock) {
                    // End inline code
                    inInlineCode = false;
                    currentElement = null;
                }
                else if (!inCodeBlock) {
                    // Start inline code
                    inInlineCode = true;
                    currentElement = document.createElement('code');
                    currentElement.style.backgroundColor = '#f8f8f8';
                    currentElement.style.padding = '2px 4px';
                    currentElement.style.border = '1px solid #ddd';
                    currentElement.style.fontFamily = 'monospace';
                    currentContainer.appendChild(currentElement);
                }
                else {
                    // We're in a code block, treat as regular text
                    appendText(char);
                    i++;
                    continue;
                }
                i++; // Skip the single backtick
            }
            else {
                // Multiple backticks (2), treat as regular text
                appendText(buffer.slice(i, j));
                i = j;
            }
        }
        else {
            appendText(char);
            i++;
        }
    }
    // Keep unprocessed part of buffer
    buffer = buffer.slice(i);
}
function appendText(text) {
    if (currentElement) {
        // We're inside a code element
        currentElement.textContent += text;
    }
    else {
        // Regular text - check if we can append to last text node
        const lastChild = currentContainer.lastChild;
        if (lastChild && lastChild.nodeType === Node.TEXT_NODE) {
            lastChild.textContent += text;
        }
        else {
            const textNode = document.createTextNode(text);
            currentContainer.appendChild(textNode);
        }
    }
}
//# sourceMappingURL=MarkdownParser.js.map