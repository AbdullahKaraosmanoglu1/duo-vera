export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public passwordHash: string,
    public name: string,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) {}

  // Domain davranışları

  changeEmail(newEmail: string) {
    this.email = newEmail;
    this.touch();
  }

  changeName(newName: string) {
    this.name = newName;
    this.touch();
  }

  updatePassword(newHash: string) {
    this.passwordHash = newHash;
    this.touch();
  }

  private touch() {
    this.updatedAt = new Date();
  }
}
// Basit bir entity, getter/setter yok
// Domain davranışları (business logic) entity içinde olur
// Validasyonlar, iş kuralları burada yer alır
