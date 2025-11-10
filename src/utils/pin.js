import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

// Hash PIN (store in Firestore)
export const hashPin = async (pin) => {
  return await bcrypt.hash(pin, SALT_ROUNDS);
};

// Compare PIN
export const comparePin = async (inputPin, storedHash) => {
  return await bcrypt.compare(inputPin, storedHash);
};
