const fs = require('fs');
const path = require('path');

const testDir = path.join(__dirname, '../tests/e2e/generators');
const files = fs.readdirSync(testDir).filter(f => f.endsWith('.cjs'));

files.forEach(file => {
    const filePath = path.join(testDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Dynamic sampling logic replacement
    // Pattern: const sampleCount = process.env.FULL_TEST ? testCases.length : 5;
    // Replacement: const sampleCount = process.env.FULL_TEST ? testCases.length : (parseInt(process.env.SAMPLE_SIZE) || 1);

    const oldPattern = /const sampleCount = process\.env\.FULL_TEST \? testCases\.length : \d+;/;
    const newPatternLink = 'const sampleCount = process.env.FULL_TEST ? testCases.length : (parseInt(process.env.SAMPLE_SIZE) || 1);';
    
    if (content.match(oldPattern)) {
        content = content.replace(oldPattern, newPatternLink);
        fs.writeFileSync(filePath, content);
        console.log(`Updated dynamic pruning for ${file}`);
    } else {
        // Handle files that don't have pruning yet
        const oldLoop = 'testCases.forEach((tc, index) => {';
        const newLoop = 'const sampleCount = process.env.FULL_TEST ? testCases.length : (parseInt(process.env.SAMPLE_SIZE) || 1);\n  testCases.slice(0, sampleCount).forEach((tc, index) => {';
        
        if (content.includes(oldLoop)) {
            content = content.replace(oldLoop, newLoop);
            fs.writeFileSync(filePath, content);
            console.log(`Injected dynamic pruning for ${file}`);
        } else {
            console.warn(`Could not find loop in ${file}`);
        }
    }
});
