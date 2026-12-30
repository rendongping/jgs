self.onmessage = async function (event) {
  const { userCode, testScript } = event.data;
  const results = [];
  const pendingTests = [];

  function assert(condition, message) {
    if (!condition) throw new Error(message || '断言失败');
  }

  function deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b) return false;
    if (typeof a !== 'object' || a === null || b === null) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every(key => keysB.includes(key) && deepEqual(a[key], b[key]));
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function withTimeout(promise, ms) {
    let timeoutId;
    try {
      return await Promise.race([
        Promise.resolve(promise),
        new Promise((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error(`单题执行超过 ${ms}ms`)), ms);
        }),
      ]);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  function test(name, fn) {
    const pending = (async () => {
      try {
        await withTimeout(Promise.resolve().then(fn), 2000);
        results.push({ name, pass: true });
      } catch (error) {
        results.push({ name, pass: false, error: error?.message || String(error) });
      }
    })();
    pendingTests.push(pending);
    return pending;
  }

  try {
    const fullCode = testScript.replace('{{USER_CODE}}', () => userCode);
    const evaluation = eval(fullCode);
    await Promise.resolve(evaluation);
    await Promise.all(pendingTests);
  } catch (error) {
    results.push({ name: '代码执行', pass: false, error: error?.message || String(error) });
  }

  self.postMessage({
    pass: results.length > 0 && results.every(result => result.pass),
    results,
  });
};
