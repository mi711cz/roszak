"use strict";

const fs = require("fs");
const path = require("path");

const siteRoot = path.resolve(__dirname, "..", "_site");
const routes = [
  ["Home", "index.html"],
  ["Über Uns", "about/index.html"],
  ["Kontakt", "contact/index.html"],
  ["Kategorien", "categories/index.html"],
  ["Impressum", "impressum/index.html"],
  ["Leistungen", "leistungen/index.html"],
  ["Referenzen", "referenzen/index.html"],
  ["404", "404.html"]
];

let failed = false;

for (const [name, relativePath] of routes) {
  const filePath = path.join(siteRoot, relativePath);
  if (!fs.existsSync(filePath)) {
    console.error(`FAIL ${name}: missing ${relativePath}`);
    failed = true;
    continue;
  }

  const html = fs.readFileSync(filePath, "utf8");
  if (!html.includes("<title>") && !html.includes("Roszak") && !html.includes("Page not found")) {
    console.error(`FAIL ${name}: rendered HTML is missing expected site content`);
    failed = true;
    continue;
  }

  console.log(`PASS ${name}: /${relativePath}`);
}

const formHtml = fs.readFileSync(path.resolve(__dirname, "..", "_includes", "form.html"), "utf8");
if (!formHtml.includes("https://formspree.io/{{site.email}}")) {
  console.error("FAIL Kontakt: Formspree submission endpoint changed or is missing");
  failed = true;
} else {
  console.log("PASS Kontakt: Formspree submission endpoint preserved");
}

const homeHtml = fs.readFileSync(path.join(siteRoot, "index.html"), "utf8");
for (const [description, expected] of [
  ["German document language", 'lang="de"'],
  ["homepage tagline", "Ihr freundlicher und professioneller Partner rund um Fliesen und Trockenbau"],
  ["contact call-to-action", 'href="/contact/"'],
  ["accessible mobile menu button", 'aria-controls="primary-navigation"']
]) {
  if (!homeHtml.includes(expected)) {
    console.error(`FAIL Homepage: missing ${description}`);
    failed = true;
  } else {
    console.log(`PASS Homepage: ${description}`);
  }
}

for (const [page, expectedLabel] of [
  ["index.html", "Home"],
  ["about/index.html", "Über Uns"],
  ["contact/index.html", "Kontakt"],
  ["impressum/index.html", "Impressum"]
]) {
  const html = fs.readFileSync(path.join(siteRoot, page), "utf8");
  const activeLink = html.match(/<a\b[^>]*class="header__link[^"]*"[^>]*aria-current="page"[^>]*>(.*?)<\/a>/s);
  const activeLabel = activeLink && activeLink[1].replace(/<[^>]+>/g, "").trim();
  if (activeLabel !== expectedLabel) {
    console.error(`FAIL Navigation: ${page} should mark "${expectedLabel}" as current`);
    failed = true;
  } else {
    console.log(`PASS Navigation: ${page} marks "${expectedLabel}" as current`);
  }
}

const referencesHtml = fs.readFileSync(path.join(siteRoot, "referenzen/index.html"), "utf8");
for (const image of [
  "sleek_sm.jpg",
  "bad2_sm.jpg",
  "trockenb_sm.jpg",
  "trockenb2_sm.jpg",
  "bad3_1_sm.jpg",
  "bad3_2_sm.jpg"
]) {
  const imagePath = `/assets/img/posts/${image}`;
  if (!referencesHtml.includes(imagePath) || !fs.existsSync(path.join(siteRoot, imagePath))) {
    console.error(`FAIL Referenzen: missing local image ${image}`);
    failed = true;
  } else {
    console.log(`PASS Referenzen: local image ${image}`);
  }
}

for (const asset of ["assets/css/main.css", "assets/js/bundle.js"]) {
  if (!fs.existsSync(path.join(siteRoot, asset))) {
    console.error(`FAIL Asset: missing ${asset}`);
    failed = true;
  } else {
    console.log(`PASS Asset: ${asset}`);
  }
}

if (failed) {
  process.exit(1);
}

console.log("All static-site smoke checks passed.");
