import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions
vi.mock("./db", () => ({
  addToWaitlist: vi.fn().mockImplementation(async (email: string, source: string) => {
    if (email === "existing@test.com") {
      return { success: false, message: "This email is already on the waitlist." };
    }
    return { success: true, message: "Successfully joined the waitlist!" };
  }),
  getWaitlistCount: vi.fn().mockResolvedValue(42),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("waitlist.join", () => {
  it("successfully adds a new email to the waitlist", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.waitlist.join({
      email: "newuser@test.com",
      source: "neon-haze",
    });

    expect(result).toEqual({
      success: true,
      message: "Successfully joined the waitlist!",
    });
  });

  it("rejects duplicate email addresses", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.waitlist.join({
      email: "existing@test.com",
      source: "neon-haze",
    });

    expect(result).toEqual({
      success: false,
      message: "This email is already on the waitlist.",
    });
  });

  it("validates email format", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.waitlist.join({
        email: "invalid-email",
        source: "neon-haze",
      })
    ).rejects.toThrow();
  });
});

describe("waitlist.count", () => {
  it("returns the current waitlist count", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const count = await caller.waitlist.count();

    expect(count).toBe(42);
  });
});
