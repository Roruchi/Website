const fs = require("fs");
const matter = require("gray-matter");
const yaml = require("js-yaml");
const { DateTime } = require("luxon");

// Core leaves plain dates as strings. Keep explicit !!timestamp values raw for Luxon too.
const sourceDateSchema = yaml.CORE_SCHEMA.withTags(
  yaml.mergeTag,
  yaml.defineScalarTag(yaml.timestampTag.tagName, {
    resolve: (value) => value,
    identify: () => false,
  }),
);

// Read only this page's explicit front matter, never Eleventy's fallback file date.
module.exports = function sourceLastmod(inputPath) {
  if (!inputPath || !fs.existsSync(inputPath)) return "";
  const { data } = matter(fs.readFileSync(inputPath, "utf8"), {
    engines: { yaml: (source) => yaml.load(source, { schema: sourceDateSchema }) },
  });
  const value = data.updated || data.date;
  if (typeof value !== "string") return "";
  const parsed = DateTime.fromISO(value, { zone: "utc" });
  return parsed.isValid ? parsed.toUTC().toISODate() : "";
};
