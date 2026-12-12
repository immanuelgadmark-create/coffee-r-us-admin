import { vi } from "vitest";

const clone = (value) => JSON.parse(JSON.stringify(value));

export const sampleCoffee = [
  { id: 1, name: "Vanilla Bean", description: "Medium Roast, nutty flavor", origin: "Colombia", price: 10 },
  { id: 2, name: "House Blend", description: "Dark Roast, rich flavor", origin: "Vietnam", price: 12 },
];

export const sampleStore = [
  { id: 1, name: "Coffee R Us", description: "The go to store for your coffee needs", phone_number: "555-5555" },
];

// Replaces the global fetch with a tiny in-memory "server" that understands
// the same routes as json-server: GET, POST, PATCH and DELETE on /coffee.
export function mockApi() {
  let coffee = clone(sampleCoffee);
  let nextId = 3;

  const respond = (body, status = 200) =>
    Promise.resolve({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(body),
    });

  const fetchMock = vi.fn((url, options = {}) => {
    const method = options.method ?? "GET";
    const [, resource, id] = new URL(url).pathname.split("/"); // "/coffee/1" -> coffee, 1

    if (resource === "store_info") return respond(clone(sampleStore));

    if (resource === "coffee") {
      if (method === "GET") return respond(clone(coffee));

      if (method === "POST") {
        const created = { id: nextId++, ...JSON.parse(options.body) };
        coffee.push(created);
        return respond(created, 201);
      }

      if (method === "PATCH") {
        coffee = coffee.map((item) =>
          item.id === Number(id) ? { ...item, ...JSON.parse(options.body) } : item
        );
        return respond(coffee.find((item) => item.id === Number(id)));
      }

      if (method === "DELETE") {
        coffee = coffee.filter((item) => item.id !== Number(id));
        return respond({});
      }
    }

    return respond({}, 404);
  });

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}
