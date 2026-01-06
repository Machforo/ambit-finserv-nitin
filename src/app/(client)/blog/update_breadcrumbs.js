const fs = require('fs');
const path = require('path');

// Since this script is now in the blog directory, the blog directory is __dirname
const blogDir = __dirname;

function updateFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Only process files with 'const crumbs'
    if (!content.includes('const crumbs = [')) {
        return;
    }

    console.log(`Processing: ${filePath}`);

    // 1. Add useSearchParams to import if not present
    if (!content.includes('useSearchParams')) {
        content = content.replace(
            'import { useRouter } from "next/navigation";',
            'import { useRouter, useSearchParams } from "next/navigation";'
        );
    }

    // 2. Add searchParams logic if not present
    if (!content.includes('const searchParams = useSearchParams();')) {
        // Look for the start of the component function. 
        // Heuristic: looks for "export default function" or "const functionName =" followed by "const router = useRouter();"
        const routerDecl = 'const router = useRouter();';
        if (content.includes(routerDecl)) {
            content = content.replace(
                routerDecl,
                `${routerDecl}\n  const searchParams = useSearchParams();\n  const page = searchParams.get("page") ?? "1";`
            );
        } else {
            console.warn(`Skipping ${filePath}: Could not find 'const router = useRouter();' to inject logic.`);
            return;
        }
    }

    // 3. Update breadcrumbs
    // Target: { label: "Blog", path: "/blog" },
    // Replace with: { label: "Blog", path: `/blog?page=${page}` },
    if (content.includes('{ label: "Blog", path: "/blog" }')) {
        content = content.replace(
            '{ label: "Blog", path: "/blog" }',
            '{ label: "Blog", path: `/blog?page=${page}` }'
        );
    }

    fs.writeFileSync(filePath, content, 'utf8');
}

function processDirectory(directory) {
    const items = fs.readdirSync(directory);
    for (const item of items) {
        // Skip this script itself
        if (item === 'update_breadcrumbs.js') continue;

        const fullPath = path.join(directory, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (item.endsWith('.js')) {
            updateFile(fullPath);
        }
    }
}

try {
    console.log(`Starting batch update in: ${blogDir}`);
    processDirectory(blogDir);
    console.log('Batch update completed successfully.');
} catch (error) {
    console.error('Error during batch update:', error);
}
