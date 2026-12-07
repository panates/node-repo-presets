/* eslint-disable tsdoc/syntax -- `@category` is a TypeDoc tag the TSDoc rule does not know */
import { EventEmitter } from 'node:events';
import type { TcpSocketConnectOpts } from 'node:net';
import { Readable } from 'node:stream';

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

/** Inherits from a class of this package: those members stay. */
export class ChildPool extends Pool {
  /** Resets the pool. */
  reset(): void {}
}

/** Inherits from Node's EventEmitter: only its own members and the constructor stay. */
export class Emitter extends EventEmitter {
  /** Adds a listener for the close event. */
  on(event: 'close', listener: () => void): this;
  on(event: string | symbol, listener: (...args: any[]) => void): this {
    return super.on(event, listener);
  }

  /** Sends a value. */
  send(): void {}
}

/** Inherits from Node's Readable: its properties, methods and statics are left out too. */
export class Rows extends Readable {
  /**
   * The number of rows read.
   *
   * @category Counters
   */
  count = 0;

  /** Closes the stream. */
  close(): void {}
}

/** An interface keeps what it inherits from Node: it lists what a caller may pass. */
export interface ConnectOptions extends TcpSocketConnectOpts {
  /** The database name. */
  database?: string;
}

/** A namespace at the top of the package: written to namespaces/, beside the other kinds. */
export namespace tags {
  /** The default tag. */
  export const initial = 'none';
}
