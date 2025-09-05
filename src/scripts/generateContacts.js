import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  try {
    const existingContacts = await readContacts();
    const newContacts = Array.from({ length: number }, createFakeContact);
    const allContacts = [...existingContacts, ...newContacts];

    await writeContacts(allContacts);
    console.log(
      `Successfully added ${number} new contacts. Total contacts: ${allContacts.length}`,
    );
  } catch (error) {
    console.error('Error generating contacts:', error);
  }
};

generateContacts(5);
