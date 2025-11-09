/**
 * A `Lazy<A>` is an action returning an `A` that is evaluted at most once.
 */
export class Lazy<A> {
	private state: { got: false; get: () => A } | { got: true; value: A };

	constructor(get: () => A) {
		this.state = { got: false, get };
	}

	get value(): A {
		if (!this.state.got) this.state = { got: true, value: this.state.get() };
		return this.state.value;
	}
}

/**
 * Memoize a nullary function.
 */
export function once<A>(f: () => A): () => A {
	const l = new Lazy(f);
	function g() {
		return l.value;
	}
	return g;
}
