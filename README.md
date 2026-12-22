# Expo tree shaking removes the declaration of a write-only export

`lib.js` exports a `let` that it assigns but never reads:

```js
export let assignedOnly;

export function init() {
  assignedOnly = 'ok';
  return 'init() ran';
}
```

With tree shaking on, the declaration is removed but the assignment stays, so
the release app crashes at launch:

```
ReferenceError: Property 'assignedOnly' doesn't exist
```

`.env` turns on `EXPO_UNSTABLE_METRO_OPTIMIZE_GRAPH` and
`EXPO_UNSTABLE_TREE_SHAKING`. The rest is Expo's blank template, cut down.

## See it in the bundle

```sh
npm ci
npm run export
grep -rn assignedOnly dist
```

Expected: a declaration and an assignment in each bundle.
Actual: only `assignedOnly = 'ok';`.

## See it crash

```sh
npm run ios:release # or: npm run android:release
```

Expected: the app shows "init() ran".
Actual: a blank screen and the error above in the device log.

Delete `.env` and repeat either step to see the expected result.
