const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
];

export function startFakeApi() {
  const realFetch = window.fetch;

  window.fetch = async (url, options) => {
    if (url !== '/api/items') {
      return realFetch(url, options);
    }

    if (options && options.method === 'POST') {
      const newItem = { id: items.length + 1, ...JSON.parse(options.body) };
      items.push(newItem);
      return new Response(JSON.stringify(newItem), { status: 201 });
    }

    return new Response(JSON.stringify(items));
  };
}
