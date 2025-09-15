interface SeedUser {
  email: string;
  nombre: string;
  password: string;
  roles: string[];
}

export const initialUsers: SeedUser[] = [
  {
    email: 'juan@example.com',
    nombre: 'Juan Pérez',
    password: 'Abc1234',
    roles: ['user'],
  },
  {
    email: 'maria@example.com',
    nombre: 'María García',
    password: 'Abc1234',
    roles: ['user'],
  },
  {
    email: 'carlos@example.com',
    nombre: 'Carlos López',
    password: 'Abc1234',
    roles: ['user'],
  },
  {
    email: 'ana@example.com',
    nombre: 'Ana Martínez',
    password: 'Abc1234',
    roles: ['user'],
  },
  {
    email: 'luis@example.com',
    nombre: 'Luis Rodríguez',
    password: 'Abc1234',
    roles: ['user'],
  },
  {
    email: 'sofia@example.com',
    nombre: 'Sofía Fernández',
    password: 'Abc1234',
    roles: ['user'],
  },
  {
    email: 'pedro@example.com',
    nombre: 'Pedro Sánchez',
    password: 'Abc1234',
    roles: ['user'],
  },
];

export const adminUser: SeedUser = {
  email: 'admin@example.com',
  nombre: 'Administrador Sistema',
  password: 'Abc1234',
  roles: ['admin'],
};
