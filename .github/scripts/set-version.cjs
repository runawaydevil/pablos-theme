const fs = require('fs');
const path = require('path');

const version = process.argv[2];

if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
    console.error('Usage: node .github/scripts/set-version.cjs <semver>');
    process.exit(1);
}

const files = ['package.json', 'package-lock.json'];

for (const file of files) {
    const filePath = path.join(process.cwd(), file);

    if (!fs.existsSync(filePath)) {
        continue;
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    data.version = version;

    if (data.packages && data.packages['']) {
        data.packages[''].version = version;
    }

    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 4)}\n`);
}

console.log(`Version synchronized to ${version}`);
