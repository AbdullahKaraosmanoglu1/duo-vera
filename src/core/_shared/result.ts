export class Result<T> {
  private constructor(
    public readonly isSuccess: boolean,
    public readonly value?: T,
    public readonly error?: string,
  ) {
    Object.freeze(this);
  }
  static ok<U>(value?: U) {
    return new Result<U>(true, value);
  }
  static fail<U>(message: string) {
    return new Result<U>(false, undefined, message);
  }
  get isFailure() {
    return !this.isSuccess;
  }
}
