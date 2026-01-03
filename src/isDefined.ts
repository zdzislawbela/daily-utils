type Maybe<T> = T | null | undefined;

export function isDefined<T>(value: Maybe<T>): value is T {
  return value !== undefined && value !== null;
}
