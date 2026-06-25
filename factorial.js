/**
 * Bereken de faculteit van een niet-negatief geheel getal.
 * Retourneert een BigInt voor nauwkeurigheid bij grote waarden.
 * @param {number} n - Niet-negatief geheel getal
 * @returns {bigint}
 */
function factorial(n) {
	if (!Number.isInteger(n)) {
		throw new TypeError('n moet een geheel getal zijn');
	}
	if (n < 0) {
		throw new RangeError('n moet niet-negatief zijn');
	}

	let result = 1n;
	for (let i = 2n; i <= BigInt(n); i++) {
		result *= i;
	}
	return result;
}

module.exports = { factorial, power };

/**
 * Bereken `base ** exp` met BigInt en valideer inputs.
 * @param {number} base
 * @param {number} exp - niet-negatief geheel getal
 * @returns {bigint}
 */
function power(base, exp) {
	if (!Number.isInteger(exp)) {
		throw new TypeError('exp moet een geheel getal zijn');
	}
	if (exp < 0) {
		throw new RangeError('exp moet niet-negatief zijn');
	}

	const b = BigInt(base);
	let result = 1n;
	for (let i = 0; i < exp; i++) {
		result *= b;
	}
	return result;
}

// Interactieve CLI: vraag basis en macht en toon de berekening
if (require.main === module) {
	// If stdin is piped (non-tty) and no argv provided, read two lines from stdin.
	const handleFromStdin = async () => {
		const chunks = [];
		for await (const chunk of process.stdin) chunks.push(String(chunk));
		const input = chunks.join('').trim();
		if (!input) return false;
		const parts = input.split(/\s+/);
		if (parts.length >= 2) {
			const base = Number(parts[0]);
			const exp = Number(parts[1]);
			try {
				if (!Number.isFinite(base) || !Number.isInteger(base)) {
					throw new TypeError('basis moet een geheel getal zijn');
				}
				if (!Number.isFinite(exp) || !Number.isInteger(exp) || exp < 0) {
					throw new TypeError('macht moet een niet-negatief geheel getal zijn');
				}
				const result = power(base, exp);
				if (exp === 0) {
					console.log(`${base}^0 = 1`);
				} else if (exp <= 20) {
					const factors = Array(exp).fill(String(base));
					console.log(`${base}^${exp} = ${factors.join(' * ')} = ${result.toString()}`);
				} else {
					console.log(`${base}^${exp} = ${result.toString()}`);
				}
				return true;
			} catch (err) {
				console.error(err.message);
				process.exit(1);
			}
		}
		return false;
	};

	if (!process.stdin.isTTY && process.argv.length < 4) {
		(async () => {
			const handled = await handleFromStdin();
			if (handled) process.exit(0);
		})();
	}
	// If two command-line args are provided, use them (works well in scripts).
	if (process.argv.length >= 4) {
		const base = Number(process.argv[2]);
		const exp = Number(process.argv[3]);
		try {
			if (!Number.isFinite(base) || !Number.isInteger(base)) {
				throw new TypeError('basis moet een geheel getal zijn');
			}
			if (!Number.isFinite(exp) || !Number.isInteger(exp) || exp < 0) {
				throw new TypeError('macht moet een niet-negatief geheel getal zijn');
			}
			const result = power(base, exp);
			if (exp === 0) {
				console.log(`${base}^0 = 1`);
			} else if (exp <= 20) {
				const factors = Array(exp).fill(String(base));
				console.log(`${base}^${exp} = ${factors.join(' * ')} = ${result.toString()}`);
			} else {
				console.log(`${base}^${exp} = ${result.toString()}`);
			}
		} catch (err) {
			console.error(err.message);
			process.exit(1);
		}
		process.exit(0);
	}

	const readline = require('readline');
	const rl = readline.createInterface({
		input: process.stdin,
		output: process.stdout,
	});

	const question = (q) => new Promise((res) => rl.question(q, res));

	(async () => {
		try {
			const baseStr = await question('Vul een geheel getal in (basis): ');
			const expStr = await question('Vul de macht in (niet-negatief geheel getal): ');
			rl.close();

			const base = Number(baseStr.trim());
			const exp = Number(expStr.trim());

			if (!Number.isFinite(base) || !Number.isInteger(base)) {
				throw new TypeError('basis moet een geheel getal zijn');
			}
			if (!Number.isFinite(exp) || !Number.isInteger(exp) || exp < 0) {
				throw new TypeError('macht moet een niet-negatief geheel getal zijn');
			}

			const result = power(base, exp);

			if (exp === 0) {
				console.log(`${base}^0 = 1`);
			} else if (exp <= 20) {
				const factors = Array(exp).fill(String(base));
				console.log(`${base}^${exp} = ${factors.join(' * ')} = ${result.toString()}`);
			} else {
				console.log(`${base}^${exp} = ${result.toString()}`);
			}
		} catch (err) {
			console.error(err.message);
			process.exit(1);
		}
	})();
}

