const fs = require('fs');
const path = require('path');

function htmlToJsx(html) {
    let jsx = html.replace(/class=/g, 'className=');
    jsx = jsx.replace(/for=/g, 'htmlFor=');
    
    // Self close tags
    ['input', 'img', 'br', 'hr', 'link', 'meta'].forEach(tag => {
        const regex = new RegExp(`<${tag}([^>]*?)(?<!/)>`, 'g');
        jsx = jsx.replace(regex, `<${tag}$1 />`);
    });
    
    // Style string to object
    jsx = jsx.replace(/style="([^"]*)"/g, (match, p1) => {
        let styleObj = {};
        p1.split(';').forEach(rule => {
            if (!rule.trim()) return;
            let [key, val] = rule.split(':');
            if(key && val) {
                key = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
                styleObj[key] = val.trim();
            }
        });
        return `style={{${Object.entries(styleObj).map(([k,v])=>`${k}: '${v}'`).join(',')}}}`;
    });
    return jsx;
}

['dashboard', 'catalogo', 'movimientos', 'detalle'].forEach(name => {
    let html = fs.readFileSync(`${name}.html`, 'utf8');
    
    // Extract body content
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/);
    if (!bodyMatch) return;
    
    let content = bodyMatch[1];
    
    // Remove scripts if any
    content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    
    let jsx = htmlToJsx(content);
    
    const componentName = name.charAt(0).toUpperCase() + name.slice(1);
    const fileContent = `import React from 'react';\n\nexport default function ${componentName}() {\n  return (\n    ${jsx}\n  );\n}\n`;
    
    fs.writeFileSync(`src/pages/${componentName}.jsx`, fileContent);
});
