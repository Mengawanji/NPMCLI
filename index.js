#!/usr/bin/env node

// The code above is called a shebang, It tells the system to run the file using NODE JS

// add the chmod +x (chmod: Change mode || +x adds the execute permission to the file)

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import readline from 'node:readline';

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// function to prompt user with default value
const prompt = (question, defaultValue) => {
  return new Promise((resolve) => {
    const displayDefault = defaultValue !== undefined ? ` (${defaultValue})` : '';
    rl.question(`${question}${displayDefault}: `, (answer) => {
      resolve(answer.trim() || defaultValue);
    });
  });
};

// Main function
const main = async () => {
  console.log('This utility will walk you through creating a package.json file.');
  console.log('Press ^C at any time to quit.\n');

  // Get defaults
  const currentDir = path.basename(process.cwd());
  const currentUser = os.userInfo().username;

  // Collect package.json fields
  const pkg = {
    name: await prompt('package name', currentDir),
    version: await prompt('version', '1.0.0'),
    description: await prompt('description', ''),
    main: await prompt('entry point', 'index.js'),
    scripts: {
      test: await prompt('test command', 'jest')
    },
    repository: await prompt('git repository', ''),
    keywords: (await prompt('keywords', '')).split(',').map(k => k.trim()).filter(k => k),
    author: await prompt('author', currentUser),
    license: await prompt('license', 'ISC')
  };

  // Display summary
  console.log('\nAbout to write to package.json:\n');
  console.log(JSON.stringify(pkg, null, 2));

  // Confirm
  const confirmation = await prompt('\nIs this OK?', 'yes');
  if (confirmation.toLowerCase() !== 'yes') {
    console.log('Aborted by user.');
    rl.close();
    return;
  }

  // Write file
  fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
  console.log('package.json created successfully!');
  rl.close();
};


main().catch((err) => {
  console.error('An error occurred:', err);
  rl.close();
  process.exit(1);
});