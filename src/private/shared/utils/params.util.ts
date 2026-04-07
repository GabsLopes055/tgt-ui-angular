import { HttpParams } from '@angular/common/http';

export const buildPaginationParams = (pagination: {
  [key: string]: any;
}): HttpParams => {
  let params = new HttpParams();

  for (const key in pagination) {
    if (pagination.hasOwnProperty(key)) {
      const nestedKey = `pagination[${key}]`;
      params = params.set(nestedKey, String(pagination[key]));
    }
  }

  return params;
};
