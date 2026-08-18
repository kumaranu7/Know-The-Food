import assert from "node:assert/strict";
import worker from "../worker/index.js";

const metaResponse = await worker.fetch(new Request("https://foodrating.example/api/catalogue-meta"), {}, {});
assert.equal(metaResponse.status, 200);
const meta = await metaResponse.json();
assert.deepEqual(meta, {
  products: 1000,
  categories: 20,
  sourcedNutrition: 8,
  externalLabReports: 4,
  methodology: "prototype-v0.3",
  database: "embedded",
});

const homeResponse = await worker.fetch(new Request("https://foodrating.example/"), {}, {});
assert.equal(homeResponse.status, 200);
const home = await homeResponse.text();
assert.match(home, /<title>Know The Food — KTF Scores for packaged food<\/title>/);
assert.match(home, /Know the food/);
assert.match(home, /behind the label/);
assert.match(home, /Independent prototype/);
assert.match(home, /KTF Score/);
assert.match(home, /Label sourced/);
assert.match(home, /Independent lab checks/);
assert.doesNotMatch(home, /Starter Project/);

const productResponse = await worker.fetch(new Request("https://foodrating.example/product/nestle-kitkat-4-finger-regular-pack"), {}, {});
assert.equal(productResponse.status, 200);
assert.match(await productResponse.text(), /KitKat 4 Finger/);

const kitkatResponse = await worker.fetch(new Request("https://foodrating.example/api/products/nestle-kitkat-4-finger-regular-pack"), {}, {});
const kitkat = await kitkatResponse.json();
assert.equal(kitkat.score, 1.3);
assert.equal(kitkat.storage, "embedded");
assert.equal(kitkat.nutrition.sugarsG, 35.1);
assert.equal(kitkat.scoreStatus, "fixed-sourced");

const kitkatTrialResponse = await worker.fetch(new Request("https://foodrating.example/api/products/nestle-kitkat-4-finger-trial-pack"), {}, {});
assert.equal((await kitkatTrialResponse.json()).score, kitkat.score, "KitKat score must not change with pack navigation");

const betterChocolateResponse = await worker.fetch(new Request("https://foodrating.example/api/products/entisi-85-plain-dark-bar-regular-pack"), {}, {});
const betterChocolate = await betterChocolateResponse.json();
assert.ok(betterChocolate.score > kitkat.score);
assert.equal(betterChocolate.nutrition.sugarsG, 13.3);

const trustifiedResponse = await worker.fetch(new Request("https://foodrating.example/api/products/cutler-nutrition-total-iso-whey-isolate-regular-pack"), {}, {});
const trustified = await trustifiedResponse.json();
assert.equal(trustified.externalAssessments[0].provider, "Trustified");
assert.equal(trustified.externalAssessments[0].status, "Failed");

console.log("Catalogue and primary routes passed");
