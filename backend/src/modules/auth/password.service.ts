import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';

const ARGON2_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 65_536, // 64 MiB
  timeCost: 3,
  parallelism: 1,
} as const;

@Injectable()
export class PasswordService {
  private dummyHashPromise: Promise<string> | null = null;

  async hash(plainText: string): Promise<string> {
    return argon2.hash(plainText, ARGON2_OPTIONS);
  }

  async verify(hash: string, plainText: string): Promise<boolean> {
    try {
      return await argon2.verify(hash, plainText);
    } catch {
      return false;
    }
  }

  /**
   * Executes a constant-work Argon2id verification against a cached dummy hash
   * when an account does not exist, reducing timing side-channels on login.
   */
  async verifyDummy(plainText: string): Promise<void> {
    if (!this.dummyHashPromise) {
      this.dummyHashPromise = this.hash('__skillskuul_dummy_timing_pad__');
    }
    const dummyHash = await this.dummyHashPromise;
    await this.verify(dummyHash, plainText);
  }
}
