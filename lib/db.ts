import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Cloudflare Workers + D1. 바인딩(env.DB)은 요청 컨텍스트에서만 꺼낼 수 있어서
// 모듈 로드 시점에 클라이언트를 만들 수 없다 → 기존 코드의 `prisma.xxx` 호출을 그대로 살리려고
// Proxy 로 감싸, 실제 접근하는 순간 그 D1 바인딩에 붙은 클라이언트를 돌려준다.
// ⚠️ D1 어댑터는 트랜잭션($transaction)을 지원하지 않는다 — 쓰지 말 것.
const clients = new WeakMap<object, PrismaClient>();

function client(): PrismaClient {
  const { env } = getCloudflareContext();
  const db = (env as unknown as { DB: ConstructorParameters<typeof PrismaD1>[0] }).DB;
  let c = clients.get(db);
  if (!c) {
    c = new PrismaClient({ adapter: new PrismaD1(db) });
    clients.set(db, c);
  }
  return c;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, key) {
    const c = client();
    const value = Reflect.get(c, key, c);
    return typeof value === "function" ? value.bind(c) : value;
  },
});
