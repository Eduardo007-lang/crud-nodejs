export function extractQueryParams(query) {
  return query
    .substr(1)
    .split("&")
    .reduce((queryParams, param) => {
      const [key, value] = param.split("=");

      if (key) {
        queryParams[key] = value ? decodeURIComponent(value.replace(/\+/g, " ")) : "";
      }

      return queryParams;
    }, {});
}
