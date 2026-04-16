import Dexie from 'dexie';

export const db = new Dexie('CAManthanDB');

db.version(1).stores({
  users: '++id, email, password, role',
  tasks: '++id, title, assignedTo, status, priority, dueDate, company'
});

// Initialize with a default admin if none exists
export const initDB = async () => {
  const adminExists = await db.users.where('role').equals('Admin').first();
  if (!adminExists) {
    await db.users.add({
      name: 'Admin User',
      email: 'admin@ca.com',
      password: 'admin', // In a real app, use hashing!
      role: 'Admin'
    });
    console.log('Default admin created');
  }
};
