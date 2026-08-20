import { describe, expect, it, vi } from "vitest";
import { clientIpFrom, isRateLimited } from "./rate-limit";

describe("isRateLimited", () => {
	it("allows up to the limit within a window, then blocks", () => {
		const key = `test:${Math.random()}`;
		for (let i = 0; i < 5; i++) {
			expect(isRateLimited(key, 5, 60_000)).toBe(false);
		}
		expect(isRateLimited(key, 5, 60_000)).toBe(true);
	});

	it("resets after the window elapses", () => {
		vi.useFakeTimers();
		try {
			const key = `test:${Math.random()}`;
			expect(isRateLimited(key, 1, 1_000)).toBe(false);
			expect(isRateLimited(key, 1, 1_000)).toBe(true);
			vi.advanceTimersByTime(1_001);
			expect(isRateLimited(key, 1, 1_000)).toBe(false);
		} finally {
			vi.useRealTimers();
		}
	});
});

describe("clientIpFrom", () => {
	it("prefers x-real-ip, then first x-forwarded-for hop", () => {
		expect(
			clientIpFrom(new Headers({ "x-real-ip": "1.2.3.4" }))
		).toBe("1.2.3.4");
		expect(
			clientIpFrom(new Headers({ "x-forwarded-for": "5.6.7.8, 9.9.9.9" }))
		).toBe("5.6.7.8");
		expect(clientIpFrom(new Headers())).toBe("unknown");
	});
});
