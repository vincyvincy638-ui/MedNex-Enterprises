import { HttpInterceptorFn } from '@angular/common/http';

export const tenantInterceptor: HttpInterceptorFn = (req, next) => {

  const tenant = localStorage.getItem('tenant');

  if (tenant) {
    req = req.clone({
      setHeaders: {
        'X-Tenant': tenant
      }
    });
  }

  return next(req);
};