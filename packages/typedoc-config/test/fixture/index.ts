/** Left out of the exports on purpose: the validation test expects a warning for it. */
interface Hidden {
  value: number;
}

export class Pool {
  /**
   * Closes the pool.
   *
   * @deprecated Use {@link Pool.end}.
   */
  close(): void {}

  /** Ends the pool. */
  end(): void {}

  /** Disposes the pool. */
  async [Symbol.asyncDispose](): Promise<void> {}

  /** Runs a query. */
  query(): Hidden {
    return { value: 1 };
  }
}

/** @deprecated Use {@link Pool}. */
export class OldPool {}
