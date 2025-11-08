import { image } from 'qr-image';
import fs from 'fs';

import inquirer from 'inquirer';



const questions = [
  {
    type: 'input',
    name: 'URL',
    message: 'Type in your URL'
  }
];

inquirer.prompt(questions).then((answers) => {
  const url = answers.URL;
  const qr_svg = image(url);
  qr_svg.pipe(fs.createWriteStream('qr_image.png'));

 fs.writeFile('URL.txt', url, (err) => {
  if (err) throw err;
 });
});


