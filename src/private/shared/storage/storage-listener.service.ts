import { Injectable, OnDestroy } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageListenerService implements OnDestroy {
  constructor() {
    window.addEventListener('storage', this.storageEventListener);
  }
  ngOnDestroy() {
    window.removeEventListener('storage', this.storageEventListener);
  }

  storageEventListener = (event: StorageEvent) => {
    if (event.storageArea === sessionStorage) {
      console.log('Chave alterada:', event.key);
      console.log('Valor antigo:', event.oldValue);
      console.log('Novo valor:', event.newValue);

      if (event.key === 'meuItem' && event.newValue === null) {
        console.log('Item foi removido!');
        // Executa sua ação aqui
      }
    }
  };
}
