import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable, of } from 'rxjs';
import { Auth } from '../services/auth';


export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): Observable<boolean | UrlTree> => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return of(true);
  }


  /*
  const token = auth.getToken();
  if (token) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000; // ms
    if (Date.now() < exp) {
      return of(true);
    }
  }
  */

  const tree: UrlTree = router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
  return of(tree);
};
