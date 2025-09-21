import axios from "axios";

const getNumberOfContacts = async () => {
  try {
    const res = await axios.get("http://localhost:8000/numberOfContacts");
    return res.data.items;
  } catch (error) {
    console.error(error);
    return 0;
  }
};

const addContactToCount = async () => {
  try {
    const res = await axios.patch("http://localhost:8000/numberOfContacts", {
      items: (await getNumberOfContacts()) + 1,
    });
    return res.data.items + 1;
  } catch (error) {
    console.error(error);
    return 0;
  }
};

const getContacts = async ({
  start,
  end,
  gender,
  favorite,
  sortBy,
  order,
  name,
}: {
  start?: number;
  end?: number;
  gender?: "Male" | "Female" | null;
  favorite?: boolean | null;
  sortBy?: "name" | "age";
  order?: "asc" | "desc";
  name?: string;
}) => {
  try {
    const params: {
      _start?: number;
      _end?: number;
      gender?: "Male" | "Female" | null;
      favorite?: boolean | null;
      _sort?: string;
      name_like?: string;
    } = {};

    if (typeof start === "number") params._start = start;
    if (typeof end === "number") params._end = end;
    if (gender) params.gender = gender;
    if (typeof favorite === "boolean") params.favorite = favorite ? true : null;
    if (sortBy) params._sort = order === "desc" ? `-${sortBy}` : sortBy;
    if (name && name.trim() !== "") params.name_like = name.trim();

    console.log("Fetching contacts with params:", params);
    const response = await axios.get("http://localhost:8000/contacts", {
      params,
    });

    console.log("Fetched contacts:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return [];
  }
};

const createContact = async (contact: {
  name: string;
  age: number;
  email: string;
  phone: string;
  address: string | null;
  birthday: string | null;
}) => {
  try {
    const response = await axios.post(
      "http://localhost:8000/contacts",
      contact
    );
    await addContactToCount();
    return response.data;
  } catch (error) {
    console.error("Error creating contact:", error);
    throw error;
  }
};

const updateContact = async (contact: {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: string;
  address: string | null;
  birthday: string;
  favorite: boolean;
}) => {
  try {
    const response = await axios.patch(
      `http://localhost:8000/contacts/${contact.id}`,
      contact
    );
    return response.data;
  } catch (error) {
    console.error("Error updating contact:", error);
    throw error;
  }
};

export { getNumberOfContacts, getContacts, createContact, updateContact };
