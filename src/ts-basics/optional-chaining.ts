// 07-optional-chaining-validator.ts
type NotificationSettings = {
  notifications?: boolean | null;
};

type UserProfile = {
  id: string;
  settings?: NotificationSettings | null; // optional property on a type alias
};

function isNotifiedSafe(user: UserProfile | null | undefined): boolean {
  const value = user?.settings?.notifications;
  return typeof value === "boolean" ? value : false;
}

// Practice cases:
const validTrue: UserProfile = { id: "u1", settings: { notifications: true } };
const validFalse: UserProfile = { id: "u2", settings: { notifications: false } };
const nullSetting: UserProfile = { id: "u3", settings: { notifications: null } };
const missingSettings: UserProfile = { id: "u4" };

console.log({
  validTrue: isNotifiedSafe(validTrue),           // true
  validFalse: isNotifiedSafe(validFalse),         // false
  nullSetting: isNotifiedSafe(nullSetting),       // false
  missingSettings: isNotifiedSafe(missingSettings), // false
});
