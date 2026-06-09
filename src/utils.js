export async function replaceAsync(str, regex, asyncFn) {
  const promises = [];

  str.replace(regex, (match, ...args) => {
    const promise = asyncFn(match, ...args);
    promises.push(promise);
  });

  const data = await Promise.all(promises);
  return str.replace(regex, () => data.shift());
}

export function findAttrValue(attrs, attrName) {
  for (let i = 0, len = attrs.length; i < len; i++) {
    if (attrs[i].name.toLowerCase() === attrName) {
      return attrs[i].value;
    }
  }
}

export function hasAttr(attrs, attrName) {
  return findAttrValue(attrs, attrName) !== undefined;
}
