const {NlpManager} = require('node-nlp');
const fs = require('fs');
const path = require('path');

let modelpath = '';
if (fs.existsSync(path.join(__dirname, '..', '..', 'intent_detection', 'model.nlp')))
    modelpath = path.join(__dirname, '..', 'resources', 'intent_detection', 'model.nlp');
else modelpath = path.join(__dirname, '..', '..', 'resources', 'intent_detection', 'model.nlp');

async function main() {
    const data = fs.readFileSync(modelpath, 'utf8');
    const manager = new NlpManager({
        languages: ['en'],
        nlu: {log: true },
    });
    manager.import(data);
    const response = await manager.process('en', process.argv[2]);
    console.log(`${response.intent}`);
}

(async function () {
    await main();
})();
