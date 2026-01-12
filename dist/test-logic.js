"use strict";
// Simple test to verify the markdown parsing logic
// This simulates the DOM environment for testing
// Mock DOM elements
class MockElement {
    constructor(tagName) {
        this.tagName = tagName;
        this.textContent = '';
        this.style = {};
        this.children = [];
    }
    appendChild(child) {
        this.children.push(child);
    }
}
class MockTextNode {
    constructor(text) {
        this.nodeType = 3; // TEXT_NODE
        this.textContent = text;
    }
}
// Mock document
global.document = {
    createElement: (tagName) => new MockElement(tagName),
    createTextNode: (text) => new MockTextNode(text),
    getElementById: (id) => new MockElement('div')
};
global.Node = {
    TEXT_NODE: 3
};
// Load the compiled JavaScript
const fs = require('fs');
const jsCode = fs.readFileSync('./dist/MarkdownParser.js', 'utf8');
// Remove the source map comment and execute
const codeWithoutSourceMap = jsCode.replace(/\/\/# sourceMappingURL=.*$/, '');
eval(codeWithoutSourceMap);
// Test function
function testMarkdownParsing() {
    console.log('Testing Markdown Parser...\n');
    // Test 1: Simple inline code
    console.log('Test 1: Inline code');
    currentContainer = new MockElement('div');
    buffer = '';
    inInlineCode = false;
    inCodeBlock = false;
    currentElement = null;
    const tokens1 = ['Here is ', '`code`', ' text'];
    tokens1.forEach(token => addToken(token));
    console.log('Result:', currentContainer.children.map(child => child.tagName ? `<${child.tagName}>${child.textContent}</${child.tagName}>` : child.textContent).join(''));
    // Test 2: Code block
    console.log('\nTest 2: Code block');
    currentContainer = new MockElement('div');
    buffer = '';
    inInlineCode = false;
    inCodeBlock = false;
    currentElement = null;
    const tokens2 = ['Here is\n```\n', 'function test() {\n', '  return true;\n', '}\n```\n', 'end'];
    tokens2.forEach(token => addToken(token));
    console.log('Result:', currentContainer.children.map(child => child.tagName ? `<${child.tagName}>${child.textContent}</${child.tagName}>` : child.textContent).join(''));
    // Test 3: Mixed content
    console.log('\nTest 3: Mixed content');
    currentContainer = new MockElement('div');
    buffer = '';
    inInlineCode = false;
    inCodeBlock = false;
    currentElement = null;
    const tokens3 = ['Text with ', '`inline`', ' and ```\nblock\n```', ' more text'];
    tokens3.forEach(token => addToken(token));
    console.log('Result:', currentContainer.children.map(child => child.tagName ? `<${child.tagName}>${child.textContent}</${child.tagName}>` : child.textContent).join(''));
    console.log('\nAll tests completed!');
}
testMarkdownParsing();
//# sourceMappingURL=test-logic.js.map