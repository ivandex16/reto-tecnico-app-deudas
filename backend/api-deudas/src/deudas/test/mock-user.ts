// Definir la estructura del mock sin importar la entidad real
export interface MockUser {
  id: string;
  email: string;
  password: string;
  isActive: boolean;
  roles: string[];
  deudas: any[];
  checkPassword: () => Promise<boolean>;
}

// Crear el mock
export const mockUser: MockUser = {
  id: 'test-user-id',
  email: 'test@test.com',
  password: 'hashedPassword',
  isActive: true,
  roles: ['user'],
  deudas: [],
  checkPassword: jest.fn().mockResolvedValue(true),
};
