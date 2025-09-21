import type { Contact } from "../interface/index";

export const groupContactsByInitial = (contacts: Contact[]) => {
  return contacts.reduce(
    (acc: Record<string, Contact[]>, contact) => {
      const letter = contact.name[0];
      if (!acc[letter]) acc[letter] = [];
      acc[letter].push(contact);
      return acc;
    },
    {} as Record<string, Contact[]>
  );
};
