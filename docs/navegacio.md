# Navegació i arquitectura del projecte

## 1. Mapa de carpetes

```text
src/
├── app/
│   ├── adaptadors/
│   │   └── videojoc.adaptador.ts
│   ├── components/
│   │   ├── etiqueta-categoria/
│   │   ├── filtres-videojocs/
│   │   ├── llista-videojocs/
│   │   └── targeta-videojoc/
│   ├── guards/
│   │   ├── autenticacio.guard.ts
│   │   └── autenticacio.guard.spec.ts
│   ├── mocks/
│   │   └── dades-mock.ts
│   ├── models/
│   │   ├── element.model.ts
│   │   └── videojoc-api.model.ts
│   ├── pages/
│   │   ├── administracio/
│   │   ├── cataleg-page/
│   │   ├── detall-videojoc/
│   │   ├── login/
│   │   └── preferits/
│   │       ├── preferits.component.ts
│   │       ├── preferits.component.html
│   │       ├── preferits.component.scss
│   │       ├── preferits.component.spec.ts
│   │       └── preferits.routes.ts
│   ├── services/
│   │   ├── autenticacio.service.ts
│   │   ├── autenticacio.service.spec.ts
│   │   ├── videojocs.service.ts
│   │   └── videojocs.service.spec.ts
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.scss
│   ├── app.component.spec.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── environments/
│   └── environment.ts
├── index.html
├── main.ts
└── styles.scss
```

## 2. Separació de responsabilitats

- pages: conté les pàgines associades a les rutes de l'aplicació.
- components: conté els components reutilitzables de la interfície.
- services: centralitza l'accés a l'API REST i l'autenticació simulada.
- models: defineix les interfícies i els tipus de dades.
- guards: controla l'accés a les rutes protegides.
- adaptadors: transforma les dades rebudes de l'API.
- mocks: conté les dades simulades del catàleg.
- environments: conté la configuració de l'entorn.

## 3. Lazy loading

La secció de Preferits disposa d'un fitxer de rutes propi,
preferits.routes.ts.

Des del fitxer app.routes.ts s'utilitza loadChildren()
per carregar de manera diferida les rutes d'aquesta secció.

Aquesta decisió permet separar la configuració de la secció
de les rutes principals i reduir el codi necessari durant
la càrrega inicial de l'aplicació.

## 4. Preloading

Al fitxer app.config.ts s'ha configurat l'estratègia
withPreloading(PreloadAllModules).

Aquesta estratègia permet precarregar les seccions lazy
en segon pla després de la navegació inicial, millorant
l'experiència de l'usuari en accedir-hi posteriorment.

## 5. Protecció de rutes

La ruta /administracio està protegida mitjançant
autenticacio.guard.ts.

El servei autenticacio.service.ts conserva l'estat
d'autenticació mitjançant un signal.

Si l'usuari no està autenticat, el guard el redirigeix
al login conservant la ruta original amb returnUrl.

## 6. Decisions d'arquitectura

S'ha optat per una arquitectura basada en components
standalone i una separació de responsabilitats per carpetes.

Aquesta organització facilita el manteniment, la reutilització,
les proves i l'ampliació de l'aplicació.

La separació de les rutes de Preferits permet que aquesta
secció pugui evolucionar independentment de la configuració
principal de navegació.