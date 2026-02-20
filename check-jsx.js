const fs = require('fs');
const acorn = require('acorn');
const acornJsx = require('acorn-jsx');
const Parser = acorn.Parser.extend(acornJsx());

const check = (file) => {
    try {
        const content = fs.readFileSync(file, 'utf8');
        Parser.parse(content, { ecmaVersion: 'latest', sourceType: 'module' });
        console.log(`${file}: OK`);
    } catch (e) {
        console.error(`${file}: ERROR`, e.message);
        console.error(`At: ${e.loc?.line}:${e.loc?.column}`);
    }
};

check('client/src/pages/CooperatorDashboard.jsx');
check('client/src/pages/UrbanDashboard.jsx');
check('client/src/App.jsx');
check('client/src/components/Navbar.jsx');
