import { PasswordService } from './password.service';

describe('PasswordService', () => {
  const service = new PasswordService();

  it('should hash passwords with Argon2id and verify matching password', async () => {
    const plain = 'CorrectHorse!Battery99';
    const hash = await service.hash(plain);

    expect(hash.startsWith('$argon2id$')).toBe(true);
    expect(hash).not.toContain(plain);
    await expect(service.verify(hash, plain)).resolves.toBe(true);
    await expect(service.verify(hash, 'WrongPassword!123')).resolves.toBe(false);
  });

  it('should return false safely for malformed hash strings', async () => {
    await expect(service.verify('not-a-valid-hash', 'anything')).resolves.toBe(false);
  });

  it('should execute dummy verification without throwing', async () => {
    await expect(service.verifyDummy('random-password')).resolves.toBeUndefined();
  });
});
