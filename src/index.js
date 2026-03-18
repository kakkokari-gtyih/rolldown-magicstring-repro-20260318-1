import MagicString from 'magic-string';
import { RolldownMagicString } from 'rolldown';

const source = '<A>abc™def</A><B></B>';
const offset = source.indexOf('<B') + 2;
const insertedText = ' data-x="1"';

const magic = new MagicString(source);
magic.appendRight(offset, insertedText);

const rolldown = new RolldownMagicString(source);
rolldown.appendRight(offset, insertedText);

console.log('# plain string appendRight after non-ASCII');
console.log(`offset: ${offset}`);
console.log('\nmagic-string:');
console.log(magic.toString());
console.log('\nRolldownMagicString:');
console.log(rolldown.toString());

if (magic.toString() === rolldown.toString()) {
	console.error('\nDid not reproduce the Unicode offset bug in the plain string case.');
	process.exit(1);
}

console.log('\nReproduced: RolldownMagicString misapplies the offset after a non-ASCII character.');
