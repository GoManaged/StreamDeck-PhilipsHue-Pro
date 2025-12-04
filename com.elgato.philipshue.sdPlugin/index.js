
       
        import { fileURLToPath } from 'url';
        import { createRequire as topLevelCreateRequire } from 'module';
        import { getCertificateHash } from './utils/security-utils.js';
        import { storeCertificateFingerprint } from './utils/certificate-store.js';
        const require = topLevelCreateRequire(import.meta.url);
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined")
    return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/dotenv/package.json
var require_package = __commonJS({
  "node_modules/dotenv/package.json"(exports, module) {
    module.exports = {
      name: "dotenv",
      version: "16.4.7",
      description: "Loads environment variables from .env file",
      main: "lib/main.js",
      types: "lib/main.d.ts",
      exports: {
        ".": {
          types: "./lib/main.d.ts",
          require: "./lib/main.js",
          default: "./lib/main.js"
        },
        "./config": "./config.js",
        "./config.js": "./config.js",
        "./lib/env-options": "./lib/env-options.js",
        "./lib/env-options.js": "./lib/env-options.js",
        "./lib/cli-options": "./lib/cli-options.js",
        "./lib/cli-options.js": "./lib/cli-options.js",
        "./package.json": "./package.json"
      },
      scripts: {
        "dts-check": "tsc --project tests/types/tsconfig.json",
        lint: "standard",
        pretest: "npm run lint && npm run dts-check",
        test: "tap run --allow-empty-coverage --disable-coverage --timeout=60000",
        "test:coverage": "tap run --show-full-coverage --timeout=60000 --coverage-report=lcov",
        prerelease: "npm test",
        release: "standard-version"
      },
      repository: {
        type: "git",
        url: "git://github.com/motdotla/dotenv.git"
      },
      funding: "https://dotenvx.com",
      keywords: [
        "dotenv",
        "env",
        ".env",
        "environment",
        "variables",
        "config",
        "settings"
      ],
      readmeFilename: "README.md",
      license: "BSD-2-Clause",
      devDependencies: {
        "@types/node": "^18.11.3",
        decache: "^4.6.2",
        sinon: "^14.0.1",
        standard: "^17.0.0",
        "standard-version": "^9.5.0",
        tap: "^19.2.0",
        typescript: "^4.8.4"
      },
      engines: {
        node: ">=12"
      },
      browser: {
        fs: false
      }
    };
  }
});

// node_modules/dotenv/lib/main.js
var require_main = __commonJS({
  "node_modules/dotenv/lib/main.js"(exports, module) {
    var fs7 = __require("fs");
    var path6 = __require("path");
    var os3 = __require("os");
    var crypto = __require("crypto");
    var packageJson = require_package();
    var version2 = packageJson.version;
    var LINE = /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/mg;
    function parse(src) {
      const obj = {};
      let lines = src.toString();
      lines = lines.replace(/\r\n?/mg, "\n");
      let match;
      while ((match = LINE.exec(lines)) != null) {
        const key = match[1];
        let value = match[2] || "";
        value = value.trim();
        const maybeQuote = value[0];
        value = value.replace(/^(['"`])([\s\S]*)\1$/mg, "$2");
        if (maybeQuote === '"') {
          value = value.replace(/\\n/g, "\n");
          value = value.replace(/\\r/g, "\r");
        }
        obj[key] = value;
      }
      return obj;
    }
    function _parseVault(options) {
      const vaultPath = _vaultPath(options);
      const result = DotenvModule.configDotenv({ path: vaultPath });
      if (!result.parsed) {
        const err = new Error(`MISSING_DATA: Cannot parse ${vaultPath} for an unknown reason`);
        err.code = "MISSING_DATA";
        throw err;
      }
      const keys = _dotenvKey(options).split(",");
      const length = keys.length;
      let decrypted;
      for (let i = 0; i < length; i++) {
        try {
          const key = keys[i].trim();
          const attrs = _instructions(result, key);
          decrypted = DotenvModule.decrypt(attrs.ciphertext, attrs.key);
          break;
        } catch (error3) {
          if (i + 1 >= length) {
            throw error3;
          }
        }
      }
      return DotenvModule.parse(decrypted);
    }
    function _log(message) {
      console.log(`[dotenv@${version2}][INFO] ${message}`);
    }
    function _warn(message) {
      console.log(`[dotenv@${version2}][WARN] ${message}`);
    }
    function _debug(message) {
      console.log(`[dotenv@${version2}][DEBUG] ${message}`);
    }
    function _dotenvKey(options) {
      if (options && options.DOTENV_KEY && options.DOTENV_KEY.length > 0) {
        return options.DOTENV_KEY;
      }
      if (process.env.DOTENV_KEY && process.env.DOTENV_KEY.length > 0) {
        return process.env.DOTENV_KEY;
      }
      return "";
    }
    function _instructions(result, dotenvKey) {
      let uri;
      try {
        uri = new URL(dotenvKey);
      } catch (error3) {
        if (error3.code === "ERR_INVALID_URL") {
          const err = new Error("INVALID_DOTENV_KEY: Wrong format. Must be in valid uri format like dotenv://:key_1234@dotenvx.com/vault/.env.vault?environment=development");
          err.code = "INVALID_DOTENV_KEY";
          throw err;
        }
        throw error3;
      }
      const key = uri.password;
      if (!key) {
        const err = new Error("INVALID_DOTENV_KEY: Missing key part");
        err.code = "INVALID_DOTENV_KEY";
        throw err;
      }
      const environment = uri.searchParams.get("environment");
      if (!environment) {
        const err = new Error("INVALID_DOTENV_KEY: Missing environment part");
        err.code = "INVALID_DOTENV_KEY";
        throw err;
      }
      const environmentKey = `DOTENV_VAULT_${environment.toUpperCase()}`;
      const ciphertext = result.parsed[environmentKey];
      if (!ciphertext) {
        const err = new Error(`NOT_FOUND_DOTENV_ENVIRONMENT: Cannot locate environment ${environmentKey} in your .env.vault file.`);
        err.code = "NOT_FOUND_DOTENV_ENVIRONMENT";
        throw err;
      }
      return { ciphertext, key };
    }
    function _vaultPath(options) {
      let possibleVaultPath = null;
      if (options && options.path && options.path.length > 0) {
        if (Array.isArray(options.path)) {
          for (const filepath of options.path) {
            if (fs7.existsSync(filepath)) {
              possibleVaultPath = filepath.endsWith(".vault") ? filepath : `${filepath}.vault`;
            }
          }
        } else {
          possibleVaultPath = options.path.endsWith(".vault") ? options.path : `${options.path}.vault`;
        }
      } else {
        possibleVaultPath = path6.resolve(process.cwd(), ".env.vault");
      }
      if (fs7.existsSync(possibleVaultPath)) {
        return possibleVaultPath;
      }
      return null;
    }
    function _resolveHome(envPath) {
      return envPath[0] === "~" ? path6.join(os3.homedir(), envPath.slice(1)) : envPath;
    }
    function _configVault(options) {
      _log("Loading env from encrypted .env.vault");
      const parsed = DotenvModule._parseVault(options);
      let processEnv = process.env;
      if (options && options.processEnv != null) {
        processEnv = options.processEnv;
      }
      DotenvModule.populate(processEnv, parsed, options);
      return { parsed };
    }
    function configDotenv(options) {
      const dotenvPath = path6.resolve(process.cwd(), ".env");
      let encoding = "utf8";
      const debug = Boolean(options && options.debug);
      if (options && options.encoding) {
        encoding = options.encoding;
      } else {
        if (debug) {
          _debug("No encoding is specified. UTF-8 is used by default");
        }
      }
      let optionPaths = [dotenvPath];
      if (options && options.path) {
        if (!Array.isArray(options.path)) {
          optionPaths = [_resolveHome(options.path)];
        } else {
          optionPaths = [];
          for (const filepath of options.path) {
            optionPaths.push(_resolveHome(filepath));
          }
        }
      }
      let lastError;
      const parsedAll = {};
      for (const path7 of optionPaths) {
        try {
          const parsed = DotenvModule.parse(fs7.readFileSync(path7, { encoding }));
          DotenvModule.populate(parsedAll, parsed, options);
        } catch (e) {
          if (debug) {
            _debug(`Failed to load ${path7} ${e.message}`);
          }
          lastError = e;
        }
      }
      let processEnv = process.env;
      if (options && options.processEnv != null) {
        processEnv = options.processEnv;
      }
      DotenvModule.populate(processEnv, parsedAll, options);
      if (lastError) {
        return { parsed: parsedAll, error: lastError };
      } else {
        return { parsed: parsedAll };
      }
    }
    function config2(options) {
      if (_dotenvKey(options).length === 0) {
        return DotenvModule.configDotenv(options);
      }
      const vaultPath = _vaultPath(options);
      if (!vaultPath) {
        _warn(`You set DOTENV_KEY but you are missing a .env.vault file at ${vaultPath}. Did you forget to build it?`);
        return DotenvModule.configDotenv(options);
      }
      return DotenvModule._configVault(options);
    }
    function decrypt(encrypted, keyStr) {
      const key = Buffer.from(keyStr.slice(-64), "hex");
      let ciphertext = Buffer.from(encrypted, "base64");
      const nonce = ciphertext.subarray(0, 12);
      const authTag = ciphertext.subarray(-16);
      ciphertext = ciphertext.subarray(12, -16);
      try {
        const aesgcm = crypto.createDecipheriv("aes-256-gcm", key, nonce);
        aesgcm.setAuthTag(authTag);
        return `${aesgcm.update(ciphertext)}${aesgcm.final()}`;
      } catch (error3) {
        const isRange = error3 instanceof RangeError;
        const invalidKeyLength = error3.message === "Invalid key length";
        const decryptionFailed = error3.message === "Unsupported state or unable to authenticate data";
        if (isRange || invalidKeyLength) {
          const err = new Error("INVALID_DOTENV_KEY: It must be 64 characters long (or more)");
          err.code = "INVALID_DOTENV_KEY";
          throw err;
        } else if (decryptionFailed) {
          const err = new Error("DECRYPTION_FAILED: Please check your DOTENV_KEY");
          err.code = "DECRYPTION_FAILED";
          throw err;
        } else {
          throw error3;
        }
      }
    }
    function populate(processEnv, parsed, options = {}) {
      const debug = Boolean(options && options.debug);
      const override = Boolean(options && options.override);
      if (typeof parsed !== "object") {
        const err = new Error("OBJECT_REQUIRED: Please check the processEnv argument being passed to populate");
        err.code = "OBJECT_REQUIRED";
        throw err;
      }
      for (const key of Object.keys(parsed)) {
        if (Object.prototype.hasOwnProperty.call(processEnv, key)) {
          if (override === true) {
            processEnv[key] = parsed[key];
          }
          if (debug) {
            if (override === true) {
              _debug(`"${key}" is already defined and WAS overwritten`);
            } else {
              _debug(`"${key}" is already defined and was NOT overwritten`);
            }
          }
        } else {
          processEnv[key] = parsed[key];
        }
      }
    }
    var DotenvModule = {
      configDotenv,
      _configVault,
      _parseVault,
      config: config2,
      decrypt,
      parse,
      populate
    };
    module.exports.configDotenv = DotenvModule.configDotenv;
    module.exports._configVault = DotenvModule._configVault;
    module.exports._parseVault = DotenvModule._parseVault;
    module.exports.config = DotenvModule.config;
    module.exports.decrypt = DotenvModule.decrypt;
    module.exports.parse = DotenvModule.parse;
    module.exports.populate = DotenvModule.populate;
    module.exports = DotenvModule;
  }
});

// node_modules/dotenv/lib/env-options.js
var require_env_options = __commonJS({
  "node_modules/dotenv/lib/env-options.js"(exports, module) {
    var options = {};
    if (process.env.DOTENV_CONFIG_ENCODING != null) {
      options.encoding = process.env.DOTENV_CONFIG_ENCODING;
    }
    if (process.env.DOTENV_CONFIG_PATH != null) {
      options.path = process.env.DOTENV_CONFIG_PATH;
    }
    if (process.env.DOTENV_CONFIG_DEBUG != null) {
      options.debug = process.env.DOTENV_CONFIG_DEBUG;
    }
    if (process.env.DOTENV_CONFIG_OVERRIDE != null) {
      options.override = process.env.DOTENV_CONFIG_OVERRIDE;
    }
    if (process.env.DOTENV_CONFIG_DOTENV_KEY != null) {
      options.DOTENV_KEY = process.env.DOTENV_CONFIG_DOTENV_KEY;
    }
    module.exports = options;
  }
});

// node_modules/dotenv/lib/cli-options.js
var require_cli_options = __commonJS({
  "node_modules/dotenv/lib/cli-options.js"(exports, module) {
    var re = /^dotenv_config_(encoding|path|debug|override|DOTENV_KEY)=(.+)$/;
    module.exports = function optionMatcher(args) {
      return args.reduce(function(acc, cur) {
        const matches = cur.match(re);
        if (matches) {
          acc[matches[1]] = matches[2];
        }
        return acc;
      }, {});
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/misc.js
var require_misc = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/misc.js"(exports, module) {
    "use strict";
    var os3 = __require("os");
    var util = __require("util");
    var remove_colors_re = /\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g;
    module.exports.fqdn = function(...labels) {
      const name = labels.join(".");
      return name.substr(-1) === "." ? name : name + ".";
    };
    module.exports.hostname = function() {
      return os3.hostname().replace(/.local\.?$/, "");
    };
    module.exports.parse = function(fullname) {
      const obj = {};
      if (!!~fullname.indexOf("._tcp.") || !!~fullname.indexOf("._udp.")) {
        obj.protocol = !!~fullname.indexOf("._tcp.") ? "_tcp" : "_udp";
        const parts = fullname.split(obj.protocol).map((part) => part.split(".").filter((p) => !!p));
        obj.domain = parts[1].join(".");
        obj.service = parts[0].pop();
        if (parts[0].slice(-1)[0] === "_sub") {
          obj.subtype = parts[0].slice(0, -1).join(".");
        } else {
          obj.instance = parts[0].join(".");
        }
      } else if (fullname.match(/local$|local\.$/)) {
        obj.instance = fullname.split(".local").shift();
        obj.domain = "local";
      }
      return obj;
    };
    module.exports.pad = function(value, len, fill = " ") {
      const str = String(value);
      const needed = len - str.length;
      return needed > 0 ? str + fill.repeat(needed) : str;
    };
    module.exports.padStart = function(value, len, fill = " ") {
      const str = String(value);
      const needed = len - str.length;
      return needed > 0 ? fill.repeat(needed) + str : str;
    };
    function visualPad(str, num2) {
      const needed = num2 - str.replace(remove_colors_re, "").length;
      return needed > 0 ? str + " ".repeat(needed) : str;
    }
    function alignRecords(...groups) {
      const colWidths = [];
      let result;
      result = groups.map((records) => {
        return records.map((record) => {
          const parts = record.toParts();
          parts.forEach((part, i) => {
            const len = part.replace(remove_colors_re, "").length;
            if (!colWidths[i])
              colWidths[i] = 0;
            if (len > colWidths[i])
              colWidths[i] = len;
          });
          return parts;
        });
      });
      result = result.map((records) => records.map((recordParts) => recordParts.map((part, i) => visualPad(part, colWidths[i])).join(" ")));
      return result;
    }
    module.exports.alignRecords = alignRecords;
    module.exports.makeRawTXT = function(obj) {
      const result = {};
      Object.keys(obj).filter((key) => obj[key] !== false).forEach((key) => {
        let value = obj[key];
        if (typeof value === "number") {
          value = value.toString();
        }
        result[key] = typeof value === "string" ? Buffer.alloc(value.length, value) : value;
      });
      return result;
    };
    module.exports.makeReadableTXT = function(obj) {
      const result = {};
      Object.keys(obj).filter((key) => obj[key] !== false).forEach((key) => {
        let value = obj[key];
        if (typeof value === "number") {
          value = value.toString();
        }
        result[key] = Buffer.isBuffer(value) ? value.toString() : value;
      });
      return result;
    };
    module.exports.defaults = function(obj, defaults8) {
      Object.keys(defaults8).forEach((key) => {
        if (!obj.hasOwnProperty(key))
          obj[key] = defaults8[key];
      });
    };
    module.exports.random = function(min5, max5) {
      return Math.random() * (max5 - min5) + min5;
    };
    module.exports.color = function(str, color = "white", bright = false) {
      const colors = {
        black: 30,
        red: 31,
        green: 32,
        yellow: 33,
        blue: 34,
        magenta: 35,
        cyan: 36,
        white: 37,
        grey: 90
        // bright black
      };
      const code = (colors[color] || 37) + (bright ? 60 : 0);
      return `\x1B[${code}m${str}\x1B[0m`;
    };
    module.exports.bg = function(str, color = "white", bright = false) {
      const colors = {
        black: 40,
        red: 41,
        green: 42,
        yellow: 43,
        blue: 44,
        magenta: 45,
        cyan: 46,
        white: 47,
        grey: 100
        // bright black
      };
      const code = (colors[color] || 40) + (bright ? 60 : 0);
      return `\x1B[${code}m${str}\x1B[0m`;
    };
    module.exports.truncate = function(str, len, end = "\u2026") {
      return str.length < len ? str : str.slice(0, len) + end;
    };
    function stringify(arg = "", type = "") {
      if (type === "%s" || type === "%d") {
        return String(arg);
      }
      if (type === "%r") {
        if (Array.isArray(arg) && arg.every((record) => "toParts" in record)) {
          return "\n" + alignRecords(arg).map((group) => group.join("\n")).join("\n");
        }
        return String(arg);
      }
      if (typeof arg === "object") {
        const str = util.inspect(arg, { colors: true });
        return str.match("\n") ? `
${str}
` : str;
      }
      return String(arg);
    }
    module.exports.format = function(msg, ...args) {
      const hasFormatters = typeof msg === "string" && msg.match(/%[a-z]/);
      let output = hasFormatters && args.length ? msg.replace(/%([a-z])/g, (type) => stringify(args.shift(), type)) : stringify(msg);
      if (args.length)
        output += " ";
      output += args.map((arg) => stringify(arg)).join(" ");
      output = output.replace(/\n$/, "");
      output = output.replace(/\n/g, "\n    ");
      return output;
    };
    module.exports.map_n = function(fn, n) {
      const results = [];
      for (let i = 0; i < n; i++) {
        results.push(fn());
      }
      return results;
    };
    module.exports.after_n = function(fn, n) {
      let count = n;
      return (...args) => {
        count--;
        if (count <= 0)
          return fn(...args);
      };
    };
    module.exports.equals = function equals(a, b) {
      if (a === b)
        return true;
      if (typeof a !== "undefined" && typeof b === "undefined")
        return false;
      if (typeof a === "undefined" && typeof b !== "undefined")
        return false;
      if (Array.isArray(a) !== Array.isArray(b)) {
        return false;
      }
      if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length)
          return false;
        for (let i = 0; i < a.length; i++) {
          if (!equals(a[i], b[i]))
            return false;
        }
        return true;
      }
      if (a instanceof Object && b instanceof Object) {
        const a_keys = Object.keys(a);
        const b_keys = Object.keys(b);
        if (a_keys.length !== b_keys.length) {
          return false;
        }
        return a_keys.every((key) => equals(a[key], b[key]));
      }
      return false;
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/debug.js
var require_debug = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/debug.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    var enabledNamespaces = [];
    var disabledNamespaces = [];
    var enabledVerbose = [];
    var disabledVerbose = [];
    var colors = ["blue", "green", "magenta", "yellow", "cyan", "red"];
    var colorsIndex = 0;
    var noop2 = () => {
    };
    noop2.verbose = noop2;
    noop2.v = noop2;
    noop2.isEnabled = false;
    noop2.verbose.isEnabled = false;
    noop2.v.isEnabled = false;
    var logger = console.log;
    if (process.env.DEBUG) {
      process.env.DEBUG.replace(/\*/g, ".*?").split(",").filter((s) => !!s).forEach((namespace) => {
        namespace.substr(0, 1) === "-" ? disabledNamespaces.push(namespace.substr(1)) : enabledNamespaces.push(namespace);
      });
    }
    if (process.env.VERBOSE) {
      process.env.VERBOSE.replace(/\*/g, ".*?").split(",").filter((s) => !!s).forEach((namespace) => {
        namespace.substr(0, 1) === "-" ? disabledVerbose.push(namespace.substr(1)) : enabledVerbose.push(namespace);
      });
    }
    function namespaceIsEnabled(name) {
      if (!enabledNamespaces.length)
        return false;
      function matches(namespace) {
        return name.match(new RegExp(`^${namespace}$`));
      }
      if (disabledNamespaces.some(matches))
        return false;
      if (enabledNamespaces.some(matches))
        return true;
      return false;
    }
    function namespaceIsVerbose(name) {
      if (!enabledVerbose.length)
        return false;
      function matches(namespace) {
        return name.match(new RegExp(`^${namespace}$`));
      }
      if (disabledVerbose.some(matches))
        return false;
      if (enabledVerbose.some(matches))
        return true;
      return false;
    }
    function timestamp2() {
      const now = /* @__PURE__ */ new Date();
      const time = [misc.padStart(now.getHours(), 2, "0"), misc.padStart(now.getMinutes(), 2, "0"), misc.padStart(now.getSeconds(), 2, "0"), misc.padStart(now.getMilliseconds(), 3, "0")];
      return `[${time.join(":")}]`;
    }
    module.exports = function debug(namespace) {
      if (!namespaceIsEnabled(namespace))
        return noop2;
      let shortname = namespace.replace("dnssd:", "");
      if (shortname.length > 10)
        shortname = shortname.substr(0, 9) + "\u2026";
      if (shortname.length < 10)
        shortname = misc.pad(shortname, 10);
      const color = colors[colorsIndex++ % colors.length];
      const prefix2 = misc.color("\u2022" + shortname, color);
      function logFn(msg, ...args) {
        let output = `${prefix2} ${misc.color(timestamp2(), "grey")} `;
        output += misc.format(msg, ...args);
        logger(output);
      }
      logFn.isEnabled = true;
      if (namespaceIsVerbose(namespace)) {
        logFn.verbose = logFn;
        logFn.v = logFn;
        logFn.verbose.isEnabled = true;
        logFn.v.isEnabled = true;
      } else {
        logFn.verbose = noop2;
        logFn.v = noop2;
      }
      return logFn;
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/customError.js
var require_customError = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/customError.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    module.exports.create = function createErrorType(errorType) {
      function CustomError(message, ...args) {
        this.name = errorType;
        this.message = misc.format(message, ...args);
        Error.captureStackTrace(this, CustomError);
      }
      CustomError.prototype = Object.create(Error.prototype);
      CustomError.prototype.constructor = CustomError;
      return CustomError;
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/validate.js
var require_validate = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/validate.js"(exports, module) {
    "use strict";
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var ValidationError = require_customError().create("ValidationError");
    function isNumeric(value) {
      return !Number.isNaN(parseFloat(value)) && Number.isFinite(value);
    }
    var validate = module.exports = {};
    validate.protocol = function protocol(str) {
      if (typeof str !== "string") {
        throw new ValidationError("Protocol must be a string, got %s", typeof str);
      }
      if (str === "" || str !== "_tcp" && str !== "_udp") {
        throw new ValidationError("Protocol must be _tcp or _udp, got '%s'", str);
      }
    };
    validate.serviceName = function serviceName(str) {
      if (typeof str !== "string") {
        throw new ValidationError("Service name must be a string, got %s", typeof str);
      }
      if (!str) {
        throw new ValidationError("Service name can't be an empty string");
      }
      if (!/^_/.test(str)) {
        throw new ValidationError("Service '%s' must start with '_'", str);
      }
      if (Buffer.byteLength(str) > 16) {
        debug("Service '%s' is > 15 bytes", str);
      }
      if (!/^_[A-Za-z0-9]/.test(str) || !/[A-Za-z0-9]*$/.test(str)) {
        throw new ValidationError("Service '%s' must start and end with a letter or digit", str);
      }
      if (!/^_[A-Za-z0-9-]+$/.test(str)) {
        throw new ValidationError("Service '%s' should be only letters, digits, and hyphens", str);
      }
      if (/--/.test(str)) {
        throw new ValidationError("Service '%s' must not have consecutive hyphens", str);
      }
      if (!/[A-Za-z]/.test(str)) {
        throw new ValidationError("Service '%s' must have at least 1 letter", str);
      }
    };
    validate.label = function label(str, name = "label") {
      if (typeof str !== "string") {
        throw new ValidationError("%s name must be a string, got %s", name, typeof str);
      }
      if (!str) {
        throw new ValidationError("%s name can't be an empty string", name);
      }
      if (/[\x00-\x1F]|\x7F/.test(str)) {
        throw new ValidationError("%s name '%s' can't contain control chars", name, str);
      }
      if (Buffer.byteLength(str) > 63) {
        throw new ValidationError("%s must be <= 63 bytes. %s is %d", name, str, Buffer.byteLength(str));
      }
    };
    validate.port = function port2(num2) {
      if (!Number.isInteger(num2) || num2 <= 0 || num2 > 65535) {
        throw new ValidationError("Port must be an integer between 0 and 65535, got %s", num2);
      }
    };
    validate.txt = function txt(obj) {
      let sizeTotal = 0;
      const keys = /* @__PURE__ */ new Set();
      if (typeof obj !== "object") {
        throw new ValidationError("TXT must be an object");
      }
      Object.keys(obj).forEach((key) => {
        const value = obj[key];
        let size = Buffer.byteLength(key);
        if (Buffer.byteLength(key) > 9) {
          throw new ValidationError("Key '%s' in TXT is > 9 chars", key);
        }
        if (!!~key.indexOf("=")) {
          throw new ValidationError("Key '%s' in TXT contains a '='", key);
        }
        if (!/^[ -~]*$/.test(key)) {
          throw new ValidationError("Key '%s' in TXT is not printable ascii", key);
        }
        if (keys.has(key.toLowerCase())) {
          throw new ValidationError("Key '%s' in TXT occurs more than once. (case insensitive)", key);
        }
        keys.add(key.toLowerCase());
        if (typeof value !== "string" && typeof value !== "boolean" && !isNumeric(value) && !Buffer.isBuffer(value)) {
          throw new ValidationError("TXT values must be a string, buffer, number, or boolean. got %s", typeof value);
        }
        if (typeof value !== "boolean") {
          size += Buffer.isBuffer(value) ? value.length : Buffer.byteLength(value.toString());
          size += 2;
        }
        sizeTotal += size;
        if (size > 255) {
          throw new ValidationError("Each key/value in TXT must be < 255 bytes");
        }
        if (sizeTotal > 1300) {
          throw new ValidationError("TXT record is > 1300 bytes.");
        }
      });
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/ServiceType.js
var require_ServiceType = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/ServiceType.js"(exports, module) {
    "use strict";
    var validate = require_validate();
    var ValidationError = require_customError().create("ValidationError");
    var ServiceType = class _ServiceType {
      constructor(...args) {
        const input = args.length === 1 ? args[0] : args;
        this.name = null;
        this.protocol = null;
        this.subtypes = [];
        this.isEnumerator = false;
        const type = typeof input;
        if (type === "string")
          this._fromString(input);
        else if (Array.isArray(input))
          this._fromArray(input);
        else if (type === "object")
          this._fromObj(input);
        else {
          throw new ValidationError("Argument must be string, obj, or array. got %s", type);
        }
        this._validate();
      }
      /**
       * Creates a new ServiceType with tcp protocol
       * Ex:
       *   ServiceType.tcp('_http')
       *   ServiceType.tcp('_http', 'sub1', 'sub2')
       *   ServiceType.tcp(['_http', 'sub1', 'sub2'])
       *
       * @param  {string|array|...string} arguments
       * @return {ServiceType}
       */
      static tcp(...args) {
        const input = [].concat(...args);
        input.splice(1, 0, "_tcp");
        return new _ServiceType(input);
      }
      /**
       * Creates a new ServiceType with udp protocol
       * Ex:
       *   ServiceType.tcp('_sleep-proxy,sub1,sub2')
       *   ServiceType.tcp('_sleep-proxy', 'sub1', 'sub2')
       *   ServiceType.tcp(['_sleep-proxy', 'sub1', 'sub2'])
       *
       * @param  {string|array|...string} [arguments]
       * @return {ServiceType}
       */
      static udp(...args) {
        const input = [].concat(...args);
        input.splice(1, 0, "_udp");
        return new _ServiceType(input);
      }
      /**
       * Creates a new service enumerator
       * @return {ServiceType}
       */
      static all() {
        return new _ServiceType("_services._dns-sd._udp");
      }
      /**
       * Parse a string into service parts
       * Ex:
       *   '_http._tcp'
       *   '_http._tcp,mysubtype,anothersub'
       */
      _fromString(str) {
        const parts = str.replace(/^[ ,]+|[ ,]+$/g, "").split(",").map((s) => s.trim());
        this.name = parts[0].split(".").slice(0, -1).join(".");
        this.protocol = parts[0].split(".").slice(-1)[0];
        this.subtypes = parts.slice(1);
      }
      /**
       * Parse an array into service parts
       * Ex:
       *   ['_http', '_tcp', ['mysubtype', 'anothersub']]
       *   ['_http', '_tcp', 'mysubtype', 'anothersub']
       */
      _fromArray([name, protocol, ...subtypes]) {
        this._fromObj({
          name,
          protocol,
          subtypes: [].concat(...subtypes)
        });
      }
      /**
       * Parse an object into service parts
       * Ex: {
       *   name:     '_http',
       *   protocol: '_tcp',
       *   subtypes: ['mysubtype', 'anothersub'],
       * }
       */
      _fromObj({ name, protocol, subtypes = [] }) {
        this.name = name;
        this.protocol = protocol;
        this.subtypes = Array.isArray(subtypes) ? subtypes : [subtypes];
      }
      /**
       * Validates service name, protocol, and subtypes. Throws if any of them
       * are invalid.
       */
      _validate() {
        if (typeof this.name !== "string") {
          throw new ValidationError("Service name must be a string, got %s", typeof this.name);
        }
        if (!this.name) {
          throw new ValidationError("Service name can't be empty");
        }
        if (typeof this.protocol !== "string") {
          throw new ValidationError("Protocol must be a string, got %s", typeof this.protocol);
        }
        if (!this.protocol) {
          throw new ValidationError("Protocol can't be empty");
        }
        if (this.name.substr(0, 1) !== "_")
          this.name = "_" + this.name;
        if (this.protocol.substr(0, 1) !== "_")
          this.protocol = "_" + this.protocol;
        if (this.name === "_services._dns-sd" && this.protocol === "_udp") {
          this.isEnumerator = true;
          this.subtypes = [];
          return;
        }
        validate.serviceName(this.name);
        validate.protocol(this.protocol);
        this.subtypes.forEach((subtype) => validate.label(subtype, "Subtype"));
      }
      /**
       * A string representation of the service
       * ex: '_http._tcp,sub1,sub2'
       */
      toString() {
        return this.subtypes.length ? this.name + "." + this.protocol + "," + this.subtypes.join(",") : this.name + "." + this.protocol;
      }
    };
    module.exports = ServiceType;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/EventEmitter.js
var require_EventEmitter = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/EventEmitter.js"(exports, module) {
    "use strict";
    var EventEmitter12 = __require("events").EventEmitter;
    function Emitter2(options = {}) {
      this._eventContexts = /* @__PURE__ */ new Map();
      this.setMaxListeners(options.maxListeners || 0);
    }
    Emitter2.prototype = Object.create(EventEmitter12.prototype);
    Emitter2.prototype.constructor = Emitter2;
    Emitter2.prototype.using = function(context) {
      const emitter = this;
      const contextSpecific = {
        on(event, fn) {
          const listener = fn.bind(context);
          const listeners = emitter._eventContexts.get(context) || /* @__PURE__ */ new Map();
          listeners.set(listener, event);
          emitter._eventContexts.set(context, listeners);
          emitter.on(event, listener);
          return contextSpecific;
        },
        once(event, fn) {
          const listener = fn.bind(context);
          const listeners = emitter._eventContexts.get(context) || /* @__PURE__ */ new Map();
          listeners.set(listener, event);
          emitter._eventContexts.set(context, listeners);
          emitter.once(event, listener);
          return contextSpecific;
        }
      };
      return contextSpecific;
    };
    Emitter2.prototype.off = function(event, fn) {
      this.removeListener(event, fn);
      return this;
    };
    Emitter2.prototype.removeListenersCreatedBy = function(context) {
      const listeners = this._eventContexts.get(context) || [];
      listeners.forEach((event, fn) => this.off(event, fn));
      this._eventContexts.delete(context);
      return this;
    };
    module.exports = Emitter2;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/hash.js
var require_hash = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/hash.js"(exports, module) {
    "use strict";
    function stringify(val) {
      if (typeof val === "string")
        return JSON.stringify(val.toLowerCase());
      if (Array.isArray(val))
        return `[${val.map(stringify)}]`;
      if (typeof val === "object" && `${val}` === "[object Object]") {
        const str = Object.keys(val).sort().map((key) => stringify(key) + ":" + stringify(val[key])).join(",");
        return `{${str}}`;
      }
      return JSON.stringify(val);
    }
    function djb2(str) {
      let hash = 5381;
      let i = str.length;
      while (i)
        hash = hash * 33 ^ str.charCodeAt(--i);
      return (hash >>> 0).toString(16);
    }
    module.exports = function hash(...args) {
      return djb2(stringify(args));
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/BufferWrapper.js
var require_BufferWrapper = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/BufferWrapper.js"(exports, module) {
    "use strict";
    var BufferWrapper = class {
      /**
       * @param {Buffer}  [buffer]
       * @param {integer} [position]
       */
      constructor(buffer2, position = 0) {
        this.buffer = buffer2 || Buffer.alloc(512);
        this.position = position;
      }
      readUInt8() {
        const value = this.buffer.readUInt8(this.position);
        this.position += 1;
        return value;
      }
      writeUInt8(value) {
        this._checkLength(1);
        this.buffer.writeUInt8(value, this.position);
        this.position += 1;
      }
      readUInt16BE() {
        const value = this.buffer.readUInt16BE(this.position);
        this.position += 2;
        return value;
      }
      writeUInt16BE(value) {
        this._checkLength(2);
        this.buffer.writeUInt16BE(value, this.position);
        this.position += 2;
      }
      readUInt32BE() {
        const value = this.buffer.readUInt32BE(this.position);
        this.position += 4;
        return value;
      }
      writeUInt32BE(value) {
        this._checkLength(4);
        this.buffer.writeUInt32BE(value, this.position);
        this.position += 4;
      }
      readUIntBE(len) {
        const value = this.buffer.readUIntBE(this.position, len);
        this.position += len;
        return value;
      }
      writeUIntBE(value, len) {
        this._checkLength(len);
        this.buffer.writeUIntBE(value, this.position, len);
        this.position += len;
      }
      readString(len) {
        const str = this.buffer.toString("utf8", this.position, this.position + len);
        this.position += len;
        return str;
      }
      writeString(str) {
        const len = Buffer.byteLength(str);
        this._checkLength(len);
        this.buffer.write(str, this.position);
        this.position += len;
      }
      /**
       * Returns a sub portion of the wrapped buffer
       * @param  {integer} len
       * @return {Buffer}
       */
      read(len) {
        const buf = Buffer.alloc(len).fill(0);
        this.buffer.copy(buf, 0, this.position);
        this.position += len;
        return buf;
      }
      /**
       * Writes another buffer onto the wrapped buffer
       * @param {Buffer} buffer
       */
      add(buffer2) {
        this._checkLength(buffer2.length);
        buffer2.copy(this.buffer, this.position);
        this.position += buffer2.length;
      }
      seek(position) {
        this.position = position;
      }
      skip(len) {
        this.position += len;
      }
      tell() {
        return this.position;
      }
      remaining() {
        return this.buffer.length - this.position;
      }
      unwrap() {
        return this.buffer.slice(0, this.position);
      }
      _checkLength(len) {
        const needed = len - this.remaining();
        const amount = needed > 512 ? needed * 1.5 : 512;
        if (needed > 0)
          this._grow(amount);
      }
      _grow(amount) {
        this.buffer = Buffer.concat([this.buffer, Buffer.alloc(amount).fill(0)]);
      }
      indexOf(needle) {
        const haystack = this.buffer.slice(0, this.position);
        if (!haystack.length || !needle.length)
          return -1;
        if (needle.length > haystack.length)
          return -1;
        if (typeof Buffer.prototype.indexOf === "function") {
          return haystack.indexOf(needle);
        }
        const maxIndex = haystack.length - needle.length;
        let index = 0;
        let pos = 0;
        for (; index <= maxIndex; index++, pos = 0) {
          while (haystack[index + pos] === needle[pos]) {
            if (++pos === needle.length)
              return index;
          }
        }
        return -1;
      }
      /**
       * Reads a fully qualified domain name from the buffer following the dns
       * message format / compression style.
       *
       * Basic:
       * Each label is preceded by an uint8 specifying the length of the label,
       * finishing with a 0 which indicates the root label.
       *
       * +---+------+---+--------+---+-----+---+
       * | 3 | wwww | 6 | google | 3 | com | 0 |  -->  www.google.com.
       * +---+------+---+--------+---+-----+---+
       *
       * Compression:
       * A pointer is used to point to the location of the previously written labels.
       * If a length byte is > 192 (0xC0) then it means its a pointer to other
       * labels and not a length marker. The pointer is 2 octets long.
       *
       * +---+------+-------------+
       * | 3 | wwww | 0xC000 + 34 |  -->  www.google.com.
       * +---+------+-------------+
       *                       ^-- the "google.com." part can be found @ offset 34
       *
       * @return {string}
       */
      readFQDN() {
        const labels = [];
        let len, farthest;
        while (this.remaining() >= 0 && (len = this.readUInt8())) {
          if (len < 192) {
            labels.push(this.readString(len));
          } else {
            const position = (len << 8) + this.readUInt8() - 49152;
            if (!farthest)
              farthest = this.position;
            this.seek(position);
          }
        }
        if (farthest)
          this.seek(farthest);
        return labels.join(".") + ".";
      }
      /**
       * Writes a fully qualified domain name
       * Same rules as readFQDN above. Does compression.
       *
       * @param {string} name
       */
      writeFQDN(name) {
        const labels = name.split(".").filter((s) => !!s).map((label) => {
          const len = Buffer.byteLength(label);
          const buf = Buffer.alloc(1 + len);
          buf.writeUInt8(len, 0);
          buf.write(label, 1);
          return buf;
        });
        labels.push(Buffer.alloc(1));
        const compressed = this._getCompressedLabels(labels);
        compressed.forEach((label) => this.add(label));
      }
      /**
       * Finds a compressed version of given labels within the buffer
       *
       * Checks if a sub section has been written before, starting with all labels
       * and removing the first label on each successive search until a match (index)
       * is found, or until NO match is found.
       *
       * Ex:
       *
       * 1st pass: Instance._service._tcp.local
       * 2nd pass: _service._tcp.local
       * 3rd pass: _tcp.local
       *            ^-- found "_tcp.local" @ 34, try to compress more
       *
       * 4th pass: Instance._service.[0xC000 + 34]
       * 5th pass: _service.[0xC000 + 34]
       *            ^-- found "_service.[0xC000 + 34]" @ 52, try to compress more
       *
       * 6th pass: Instance.[0xC000 + 52]
       *
       * Nothing else found, returns [Instance, 0xC000+52]
       *
       * @param  {Buffer[]} labels
       * @return {Buffer[]} - compressed version
       */
      _getCompressedLabels(labels) {
        const copy = [...labels];
        const wrapper = this;
        function compress(lastPointer) {
          copy.forEach((label, index) => {
            if (lastPointer && label === lastPointer)
              return;
            if (label.length === 1 && label[0] === 0)
              return;
            const subset = copy.slice(index);
            const pos = wrapper.indexOf(Buffer.concat(subset));
            if (!!~pos) {
              const pointer = Buffer.alloc(2);
              pointer.writeUInt16BE(49152 + pos, 0);
              copy.splice(index, copy.length - index);
              copy.push(pointer);
              compress(pointer);
            }
          });
        }
        compress();
        return copy;
      }
    };
    module.exports = BufferWrapper;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/constants.js
var require_constants = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/constants.js"(exports, module) {
    "use strict";
    module.exports.RType = {
      A: 1,
      PTR: 12,
      TXT: 16,
      AAAA: 28,
      SRV: 33,
      NSEC: 47,
      ANY: 255
    };
    module.exports.RClass = {
      IN: 1,
      ANY: 255
    };
    module.exports.RNums = {
      1: "A",
      12: "PTR",
      16: "TXT",
      28: "AAAA",
      33: "SRV",
      47: "NSEC",
      255: "ANY"
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/ResourceRecord.js
var require_ResourceRecord = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/ResourceRecord.js"(exports, module) {
    "use strict";
    var hash = require_hash();
    var misc = require_misc();
    var BufferWrapper = require_BufferWrapper();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RClass = require_constants().RClass;
    var RType = require_constants().RType;
    var RNums = require_constants().RNums;
    var ResourceRecord = class _ResourceRecord {
      constructor(fields) {
        if (this.constructor === _ResourceRecord)
          throw new Error("Abstract only!");
        if (!fields || !fields.name)
          throw new Error("Record must have a name");
        this.name = fields.name;
        this.rrtype = fields.rrtype || RType[this.constructor.name];
        this.rrclass = fields.rrclass || RClass.IN;
        if ("ttl" in fields)
          this.ttl = fields.ttl;
        if ("isUnique" in fields)
          this.isUnique = fields.isUnique;
        this.additionals = fields.additionals || [];
      }
      /**
       * Parse a record from a buffer. Starts reading the wrapped buffer at w/e
       * position its at when fromBuffer is called.
       *
       * @param  {BufferWrapper} wrapper
       * @return {ResourceRecord}
       */
      static fromBuffer(wrapper) {
        const name = wrapper.readFQDN();
        const rrtype = wrapper.readUInt16BE();
        const rrclass = wrapper.readUInt16BE();
        const ttl = wrapper.readUInt32BE();
        const fields = {
          name,
          rrtype,
          rrclass: rrclass & ~32768,
          isUnique: !!(rrclass & 32768),
          ttl
        };
        if (rrtype === RType.A)
          return new _ResourceRecord.A(fields, wrapper);
        if (rrtype === RType.PTR)
          return new _ResourceRecord.PTR(fields, wrapper);
        if (rrtype === RType.TXT)
          return new _ResourceRecord.TXT(fields, wrapper);
        if (rrtype === RType.AAAA)
          return new _ResourceRecord.AAAA(fields, wrapper);
        if (rrtype === RType.SRV)
          return new _ResourceRecord.SRV(fields, wrapper);
        if (rrtype === RType.NSEC)
          return new _ResourceRecord.NSEC(fields, wrapper);
        return new _ResourceRecord.Unknown(fields, wrapper);
      }
      /**
       * Makes a couple hashes of record properties so records can get compared
       * easier.
       */
      _makehashes() {
        this.namehash = hash(this.name, this.rrtype, this.rrclass);
        this.rdatahash = this._hashRData();
        this.hash = hash(this.namehash, this.rdatahash);
      }
      /**
       * Writes the record to a wrapped buffer at the wrapper's current position.
       * @param {BufferWrapper} wrapper
       */
      writeTo(wrapper) {
        const classField = this.isUnique ? this.rrclass | 32768 : this.rrclass;
        wrapper.writeFQDN(this.name);
        wrapper.writeUInt16BE(this.rrtype);
        wrapper.writeUInt16BE(classField);
        wrapper.writeUInt32BE(this.ttl);
        const rdataLenPos = wrapper.tell();
        wrapper.skip(2);
        this._writeRData(wrapper);
        const rdataLen = wrapper.tell() - rdataLenPos - 2;
        wrapper.buffer.writeUInt16BE(rdataLen, rdataLenPos);
      }
      /**
       * Checks if this record conflicts with another. Records conflict if they
       * 1) are both unique (shared record sets can't conflict)
       * 2) have the same name/type/class
       * 3) but have different rdata
       *
       * @param  {ResourceRecord} record
       * @return {boolean}
       */
      conflictsWith(record) {
        const hasConflict = this.isUnique && record.isUnique && this.namehash === record.namehash && this.rdatahash !== record.rdatahash;
        if (hasConflict) {
          debug("Found conflict: \nRecord: %s\nIncoming: %s", this, record);
        }
        return hasConflict;
      }
      /**
       * Checks if this record can answer the question. Record names are compared
       * case insensitively.
       *
       * @param  {QueryRecord} question
       * @return {boolean}
       */
      canAnswer(question) {
        return (this.rrclass === question.qclass || question.qclass === RClass.ANY) && (this.rrtype === question.qtype || question.qtype === RType.ANY) && this.name.toUpperCase() === question.name.toUpperCase();
      }
      /**
       * Records are equal if name/type/class and rdata are the same
       */
      equals(record) {
        return this.hash === record.hash;
      }
      /**
       * Determines which record is lexicographically later. Used to determine
       * which probe wins when two competing probes are sent at the same time.
       * (see https://tools.ietf.org/html/rfc6762#section-8.2)
       *
       * means comparing, in order,
       * - rrclass
       * - rrtype
       * - rdata, byte by byte
       *
       * Rdata has to be written to a buffer first and then compared.
       * The cache flush bit has to be excluded as well when comparing
       * rrclass.
       *
       *  1 = this record comes later than the other record
       * -1 = this record comes earlier than the other record
       *  0 = records are equal
       *
       * @param  {ResourceRecord} record
       * @return {number}
       */
      compare(record) {
        if (this.equals(record))
          return 0;
        if (this.rrclass > record.rrclass)
          return 1;
        if (this.rrclass < record.rrclass)
          return -1;
        if (this.rrtype > record.rrtype)
          return 1;
        if (this.rrtype < record.rrtype)
          return -1;
        const rdata_1 = new BufferWrapper();
        const rdata_2 = new BufferWrapper();
        this._writeRData(rdata_1);
        record._writeRData(rdata_2);
        return rdata_1.unwrap().compare(rdata_2.unwrap());
      }
      /**
       * Test if a record matches some properties. String values are compared
       * case insensitively.
       *
       * Ex:
       * > const isMatch = record.matches({name: 'test.', priority: 12})
       *
       * @param  {object} properties
       * @return {boolean}
       */
      matches(properties) {
        return Object.keys(properties).map((key) => [key, properties[key]]).every(([key, value]) => {
          return typeof this[key] === "string" && typeof value === "string" ? this[key].toUpperCase() === value.toUpperCase() : misc.equals(this[key], value);
        });
      }
      /**
       * Returns a clone of the record, making a new object
       */
      clone() {
        const type = this.constructor.name;
        const fields = this;
        return new _ResourceRecord[type](fields);
      }
      /**
       * If anything changes on a record it needs to be re-hashed. Otherwise
       * all the comparisons won't work with the new changes.
       *
       * Bad:  record.target = 'new.local.';
       * Good: record.updateWith(() => {record.target = 'new.local.'});
       *
       */
      updateWith(fn) {
        fn(this);
        this._makehashes();
      }
      /**
       * Records with reserved names shouldn't be goodbye'd
       *
       * _services._dns-sd._udp.<domain>.
       *         b._dns-sd._udp.<domain>.
       *        db._dns-sd._udp.<domain>.
       *         r._dns-sd._udp.<domain>.
       *        dr._dns-sd._udp.<domain>.
       *        lb._dns-sd._udp.<domain>.
       */
      canGoodbye() {
        const name = this.name.toLowerCase();
        return name.indexOf("._dns-sd._udp.") === -1;
      }
      /**
       * Breaks up the record into an array of parts. Used in misc.alignRecords
       * so stuff can get printed nicely in columns. Only ever used in debugging.
       */
      toParts() {
        const parts = [];
        const type = this.constructor.name === "Unknown" ? this.rrtype : this.constructor.name;
        const ttl = this.ttl === 0 ? misc.color(this.ttl, "red") : String(this.ttl);
        parts.push(this.name);
        parts.push(this.ttl === 0 ? misc.color(type, "red") : misc.color(type, "blue"));
        parts.push(ttl);
        parts.push(String(this._getRDataStr()));
        if (this.isUnique)
          parts.push(misc.color("(flush)", "grey"));
        return parts;
      }
      toString() {
        return this.toParts().join(" ");
      }
    };
    var A = class extends ResourceRecord {
      /**
       * @param  {object} fields
       * @param  {BufferWrapper} [wrapper] - only used by the .fromBuffer method
       */
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 120, isUnique: true });
        this.address = fields.address || "";
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const _len = wrapper.readUInt16BE();
        const n1 = wrapper.readUInt8();
        const n2 = wrapper.readUInt8();
        const n3 = wrapper.readUInt8();
        const n4 = wrapper.readUInt8();
        this.address = `${n1}.${n2}.${n3}.${n4}`;
      }
      _writeRData(wrapper) {
        this.address.split(".").forEach((str) => {
          const n = parseInt(str, 10);
          wrapper.writeUInt8(n);
        });
      }
      _hashRData() {
        return hash(this.address);
      }
      _getRDataStr() {
        return this.address;
      }
    };
    ResourceRecord.A = A;
    var PTR = class extends ResourceRecord {
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 4500, isUnique: false });
        this.PTRDName = fields.PTRDName || "";
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const _len = wrapper.readUInt16BE();
        this.PTRDName = wrapper.readFQDN();
      }
      _writeRData(wrapper) {
        wrapper.writeFQDN(this.PTRDName);
      }
      _hashRData() {
        return hash(this.PTRDName);
      }
      _getRDataStr() {
        return this.PTRDName;
      }
    };
    ResourceRecord.PTR = PTR;
    var TXT = class extends ResourceRecord {
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 4500, isUnique: true });
        this.txtRaw = misc.makeRawTXT(fields.txt || {});
        this.txt = misc.makeReadableTXT(fields.txt || {});
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const rdataLength = wrapper.readUInt16BE();
        const end = wrapper.tell() + rdataLength;
        let len;
        while (wrapper.tell() < end && (len = wrapper.readUInt8())) {
          let key = "";
          let chr, value;
          while (len-- > 0 && (chr = wrapper.readString(1)) !== "=") {
            key += chr;
          }
          if (len > 0)
            value = wrapper.read(len);
          else if (chr === "=")
            value = null;
          else
            value = true;
          this.txtRaw[key] = value;
          this.txt[key] = Buffer.isBuffer(value) ? value.toString() : value;
        }
      }
      _writeRData(wrapper) {
        if (!Object.keys(this.txtRaw).length) {
          return wrapper.writeUInt8(0);
        }
        Object.keys(this.txtRaw).forEach((key) => {
          const value = this.txtRaw[key];
          const str = value === true ? key : key + "=";
          let len = Buffer.byteLength(str);
          if (Buffer.isBuffer(value))
            len += value.length;
          wrapper.writeUInt8(len);
          wrapper.writeString(str);
          if (Buffer.isBuffer(value))
            wrapper.add(value);
        });
      }
      _hashRData() {
        return hash(this.txtRaw);
      }
      _getRDataStr() {
        return misc.truncate(JSON.stringify(this.txt), 30);
      }
    };
    ResourceRecord.TXT = TXT;
    var AAAA = class extends ResourceRecord {
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 120, isUnique: true });
        this.address = fields.address || "";
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const _len = wrapper.readUInt16BE();
        const raw = wrapper.read(16);
        const parts = [];
        for (let i = 0; i < raw.length; i += 2) {
          parts.push(raw.readUInt16BE(i).toString(16));
        }
        this.address = parts.join(":").replace(/(^|:)0(:0)*:0(:|$)/, "$1::$3").replace(/:{3,4}/, "::");
      }
      _writeRData(wrapper) {
        function expandIPv6(str) {
          let ip = str;
          const ipv4_match = ip.match(/(.*:)([0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$)/);
          if (ipv4_match) {
            ip = ipv4_match[1];
            const ipv4 = ipv4_match[2].match(/[0-9]+/g);
            for (let i = 0; i < 4; i++) {
              ipv4[i] = parseInt(ipv4[i], 10).toString(16);
            }
            ip += ipv4[0] + ipv4[1] + ":" + ipv4[2] + ipv4[3];
          }
          ip = ip.replace(/^:|:$/g, "");
          const ipv6 = ip.split(":");
          for (let i = 0; i < ipv6.length; i++) {
            if (ipv6[i] === "") {
              ipv6[i] = new Array(9 - ipv6.length).fill(0).join(":");
            }
          }
          return ipv6.join(":");
        }
        expandIPv6(this.address).split(":").forEach((str) => {
          const u16 = parseInt(str, 16);
          wrapper.writeUInt16BE(u16);
        });
      }
      _hashRData() {
        return hash(this.address);
      }
      _getRDataStr() {
        return this.address;
      }
    };
    ResourceRecord.AAAA = AAAA;
    var SRV = class extends ResourceRecord {
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 120, isUnique: true });
        this.target = fields.target || "";
        this.port = fields.port || 0;
        this.priority = fields.priority || 0;
        this.weight = fields.weight || 0;
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const _len = wrapper.readUInt16BE();
        this.priority = wrapper.readUInt16BE();
        this.weight = wrapper.readUInt16BE();
        this.port = wrapper.readUInt16BE();
        this.target = wrapper.readFQDN();
      }
      _writeRData(wrapper) {
        wrapper.writeUInt16BE(this.priority);
        wrapper.writeUInt16BE(this.weight);
        wrapper.writeUInt16BE(this.port);
        wrapper.writeFQDN(this.target);
      }
      _hashRData() {
        return hash(this.priority, this.weight, this.port, this.target);
      }
      _getRDataStr() {
        return `${this.target} ${this.port} P:${this.priority} W:${this.weight}`;
      }
    };
    ResourceRecord.SRV = SRV;
    var NSEC = class extends ResourceRecord {
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 120, isUnique: true });
        this.existing = (fields.existing || []).sort((a, b) => a - b);
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const rdataLength = wrapper.readUInt16BE();
        const rdataEnd = wrapper.tell() + rdataLength;
        const _name = wrapper.readFQDN();
        const block = wrapper.readUInt8();
        const len = wrapper.readUInt8();
        if (block !== 0 || len > 32)
          return wrapper.seek(rdataEnd);
        for (let maskNum = 0; maskNum < len; maskNum++) {
          const mask = wrapper.readUInt8(1);
          if (mask === 0)
            continue;
          for (let bit = 0; bit < 8; bit++) {
            if (mask & 1 << bit) {
              const rrtype = 8 * maskNum + (7 - bit);
              this.existing.push(rrtype);
            }
          }
        }
      }
      _writeRData(wrapper) {
        const rrtypes = [...new Set(this.existing)].filter((x) => x <= 255);
        const len = !rrtypes.length ? 0 : Math.ceil(Math.max(...rrtypes) / 8);
        const masks = Array(len).fill(0);
        rrtypes.forEach((rrtype) => {
          const index = ~~(rrtype / 8);
          const bit = 7 - rrtype % 8;
          masks[index] |= 1 << bit;
        });
        wrapper.writeFQDN(this.name);
        wrapper.writeUInt8(0);
        wrapper.writeUInt8(len);
        masks.forEach((mask) => wrapper.writeUInt8(mask));
      }
      _hashRData() {
        return hash(this.existing);
      }
      _getRDataStr() {
        return this.existing.map((rrtype) => RNums[rrtype] || rrtype).join(", ");
      }
    };
    ResourceRecord.NSEC = NSEC;
    var Unknown = class extends ResourceRecord {
      constructor(fields, wrapper) {
        super(fields);
        misc.defaults(this, { ttl: 120, isUnique: true });
        this.rdata = fields.rdata || Buffer.alloc(0);
        if (wrapper)
          this._readRData(wrapper);
        this._makehashes();
      }
      _readRData(wrapper) {
        const rdataLength = wrapper.readUInt16BE();
        this.RData = wrapper.read(rdataLength);
      }
      _writeRData(wrapper) {
        wrapper.add(this.RData);
      }
      _hashRData() {
        return hash(this.RData);
      }
      _getRDataStr() {
        function ascii(chr) {
          return /[ -~]/.test(chr) ? chr : misc.color(".", "grey");
        }
        const chars = this.RData.toString().split("");
        const str = chars.slice(0, 30).map(ascii).join("");
        return chars.length <= 30 ? str : str + "\u2026";
      }
    };
    ResourceRecord.Unknown = Unknown;
    module.exports = ResourceRecord;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/QueryRecord.js
var require_QueryRecord = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/QueryRecord.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    var hash = require_hash();
    var RClass = require_constants().RClass;
    var RType = require_constants().RType;
    var RNums = require_constants().RNums;
    var QueryRecord = class _QueryRecord {
      constructor(fields) {
        this.name = fields.name;
        this.qtype = fields.qtype || RType.ANY;
        this.qclass = fields.qclass || RClass.IN;
        this.QU = fields.QU || false;
        this.hash = hash(this.name, this.qtype, this.qclass);
        this.namehash = this.hash;
      }
      /**
       * @param  {BufferWrapper} wrapper
       * @return {QueryRecord}
       */
      static fromBuffer(wrapper) {
        const fields = {};
        fields.name = wrapper.readFQDN();
        fields.qtype = wrapper.readUInt16BE();
        const classBit = wrapper.readUInt16BE();
        fields.qclass = classBit & ~32768;
        fields.QU = !!(classBit & 32768);
        return new _QueryRecord(fields);
      }
      /**
       * @param {BufferWrapper} wrapper
       */
      writeTo(wrapper) {
        const classField = this.QU ? this.qclass | 32768 : this.qclass;
        wrapper.writeFQDN(this.name);
        wrapper.writeUInt16BE(this.qtype);
        wrapper.writeUInt16BE(classField);
      }
      /**
       * Check if a query recrod is the exact same as this one (ANY doesn't count)
       */
      equals(queryRecord) {
        return this.hash === queryRecord.hash;
      }
      /**
       * Breaks up the record into an array of parts. Used in misc.alignRecords
       * so stuff can get printed nicely in columns. Only ever used in debugging.
       */
      toParts() {
        const type = RNums[this.qtype] || this.qtype;
        return [this.name, misc.color(type, "blue"), this.QU ? misc.color("QU", "yellow") : "QM"];
      }
      toString() {
        return this.toParts().join(" ");
      }
    };
    module.exports = QueryRecord;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/RecordCollection.js
var require_RecordCollection = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/RecordCollection.js"(exports, module) {
    "use strict";
    var RecordCollection = class _RecordCollection {
      /**
       * @param {ResorceRecord[]} [records] - optional starting records
       */
      constructor(records) {
        this.size = 0;
        this._records = {};
        if (records)
          this.addEach(records);
      }
      has(record) {
        return Object.hasOwnProperty.call(this._records, record.hash);
      }
      hasEach(records) {
        return records.every((record) => this.has(record));
      }
      hasAny(records) {
        return !!this.intersection(records).size;
      }
      /**
       * Retrieves the equivalent record from the collection
       *
       * Eg, for two equivalent records A and B:
       *   A !== B                  - different objects
       *   A.equals(B) === true     - but equivalent records
       *
       *   collection.add(A)
       *   collection.get(B) === A  - returns object A, not B
       */
      get(record) {
        return this.has(record) ? this._records[record.hash] : void 0;
      }
      add(record) {
        if (!this.has(record)) {
          this._records[record.hash] = record;
          this.size++;
        }
      }
      addEach(records) {
        records.forEach((record) => this.add(record));
      }
      delete(record) {
        if (this.has(record)) {
          delete this._records[record.hash];
          this.size--;
        }
      }
      clear() {
        this._records = {};
        this.size = 0;
      }
      rebuild() {
        const records = this.toArray();
        this.clear();
        this.addEach(records);
      }
      toArray() {
        return Object.values(this._records);
      }
      forEach(fn, context) {
        this.toArray().forEach(fn.bind(context));
      }
      /**
       * @return {RecordCollection} - a new record collection
       */
      filter(fn, context) {
        return new _RecordCollection(this.toArray().filter(fn.bind(context)));
      }
      /**
       * @return {RecordCollection} - a new record collection
       */
      reject(fn, context) {
        return this.filter((r) => !fn.call(context, r));
      }
      /**
       * @return {ResourceRecords[]} - array, not a new record collection
       */
      map(fn, context) {
        return this.toArray().map(fn.bind(context));
      }
      reduce(fn, acc, context) {
        return this.toArray().reduce(fn.bind(context), acc);
      }
      some(fn, context) {
        return this.toArray().some(fn.bind(context));
      }
      every(fn, context) {
        return this.toArray().every(fn.bind(context));
      }
      /**
       * @param  {RecordCollection|ResourceRecords[]} values - array or collection
       * @return {boolean}
       */
      equals(values) {
        const otherSet = values instanceof _RecordCollection ? values : new _RecordCollection(values);
        if (this.size !== otherSet.size)
          return false;
        return this.every((record) => otherSet.has(record));
      }
      /**
       * Returns a new RecordCollection containing the values of this collection
       * minus the records contained in the other record collection
       *
       * @param  {RecordCollection|ResourceRecords[]} values
       * @return {RecordCollection}
       */
      difference(values) {
        const otherSet = values instanceof _RecordCollection ? values : new _RecordCollection(values);
        return this.reject((record) => otherSet.has(record));
      }
      /**
       * Returns a new RecordCollection containing the values that exist in both
       * this collection and in the other record collection
       *
       * @param  {RecordCollection|ResourceRecords[]} values
       * @return {RecordCollection}
       */
      intersection(values) {
        const otherSet = values instanceof _RecordCollection ? values : new _RecordCollection(values);
        return this.filter((record) => otherSet.has(record));
      }
      /**
       * Checks if a group of records conflicts in any way with this set.
       * Returns all records that are conflicts out of the given values.
       *
       * Records that occur in both sets are ignored when check for conflicts.
       * This is to deal with a scenario like this:
       *
       * If this set has:
       *   A 'host.local' 1.1.1.1
       *   A 'host.local' 2.2.2.2
       *
       * And incoming set look like:
       *   A 'host.local' 1.1.1.1
       *   A 'host.local' 2.2.2.2
       *   A 'host.local' 3.3.3.3  <------ extra record
       *
       * That extra record shouldn't be a conflict with 1.1.1.1 or 2.2.2.2,
       * its probably bonjour telling us that there's more addresses that
       * can be used that we're not currently using.
       *
       * @param  {RecordCollection|ResourceRecords[]} values
       * @return {ResourceRecords[]}
       */
      getConflicts(values) {
        let otherSet = values instanceof _RecordCollection ? values : new _RecordCollection(values);
        const thisSet = this.difference(otherSet);
        otherSet = otherSet.difference(this);
        const conflicts = otherSet.filter((otherRecord) => thisSet.some((thisRecord) => thisRecord.conflictsWith(otherRecord)));
        return conflicts.toArray();
      }
    };
    module.exports = RecordCollection;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Packet.js
var require_Packet = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Packet.js"(exports, module) {
    "use strict";
    var os3 = __require("os");
    var util = __require("util");
    var misc = require_misc();
    var QueryRecord = require_QueryRecord();
    var ResourceRecord = require_ResourceRecord();
    var BufferWrapper = require_BufferWrapper();
    var RecordCollection = require_RecordCollection();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var Packet = class _Packet {
      /**
       * @param  {Buffer} [buffer] - optional buffer to parse
       * @param  {Object} [origin] - optional msg info
       */
      constructor(buffer2, origin = {}) {
        this.header = {
          ID: 0,
          QR: 0,
          OPCODE: 0,
          AA: 0,
          TC: 0,
          RD: 0,
          RA: 0,
          Z: 0,
          AD: 0,
          CD: 0,
          RCODE: 0,
          QDCount: 0,
          ANCount: 0,
          NSCount: 0,
          ARCount: 0
        };
        this.questions = [];
        this.answers = [];
        this.authorities = [];
        this.additionals = [];
        this.origin = {
          address: origin.address,
          port: origin.port
        };
        if (buffer2) {
          try {
            this.parseBuffer(buffer2);
          } catch (err) {
            debug(`Packet parse error: ${err} 
${err.stack}`);
            this.isValid = () => false;
          }
        }
      }
      parseBuffer(buffer2) {
        const wrapper = new BufferWrapper(buffer2);
        const readQuestion = () => QueryRecord.fromBuffer(wrapper);
        const readRecord = () => ResourceRecord.fromBuffer(wrapper);
        this.header = this.parseHeader(wrapper);
        this.questions = misc.map_n(readQuestion, this.header.QDCount);
        this.answers = misc.map_n(readRecord, this.header.ANCount);
        this.authorities = misc.map_n(readRecord, this.header.NSCount);
        this.additionals = misc.map_n(readRecord, this.header.ARCount);
      }
      /**
       * Header:
       * +----+----+----+----+----+----+----+----+----+----+----+----+----+----+----+----+
       * | 1  | 2  | 3  | 4  | 5  | 6  | 7  | 8  | 9  | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
       * +----+----+----+----+----+----+----+----+----+----+----+----+----+----+----+----+
       * |                                 Identifier                                    |
       * +----+-------------------+----+----+----+----+----+----+----+-------------------+
       * | QR |      OPCODE       | AA | TC | RD | RA | Z  | AD | CD |       RCODE       |
       * +----+-------------------+----+----+----+----+----+----+----+-------------------+
       * |                        QDCount (Number of questions)                          |
       * +-------------------------------------------------------------------------------+
       * |                      ANCount (Number of answer records)                       |
       * +-------------------------------------------------------------------------------+
       * |                     NSCount (Number of authority records)                     |
       * +-------------------------------------------------------------------------------+
       * |                    ARCount (Number of additional records)                     |
       * +-------------------------------------------------------------------------------+
       *
       * For mDNS, RD, RA, Z, AD and CD MUST be zero on transmission, and MUST be ignored
       * on reception. Responses with OPCODEs or RCODEs =/= 0 should be silently ignored.
       */
      parseHeader(wrapper) {
        const header = {};
        header.ID = wrapper.readUInt16BE();
        const flags = wrapper.readUInt16BE();
        header.QR = (flags & 1 << 15) >> 15;
        header.OPCODE = (flags & 15 << 11) >> 11;
        header.AA = (flags & 1 << 10) >> 10;
        header.TC = (flags & 1 << 9) >> 9;
        header.RD = 0;
        header.RA = 0;
        header.Z = 0;
        header.AD = 0;
        header.CD = 0;
        header.RCODE = flags & 15;
        header.QDCount = wrapper.readUInt16BE();
        header.ANCount = wrapper.readUInt16BE();
        header.NSCount = wrapper.readUInt16BE();
        header.ARCount = wrapper.readUInt16BE();
        return header;
      }
      toBuffer() {
        const wrapper = new BufferWrapper();
        const writeRecord = (record) => record.writeTo(wrapper);
        this.writeHeader(wrapper);
        this.questions.forEach(writeRecord);
        this.answers.forEach(writeRecord);
        this.authorities.forEach(writeRecord);
        this.additionals.forEach(writeRecord);
        return wrapper.unwrap();
      }
      writeHeader(wrapper) {
        const flags = 0 + (this.header.QR << 15) + (this.header.OPCODE << 11) + (this.header.AA << 10) + (this.header.TC << 9) + (this.header.RD << 8) + (this.header.RA << 7) + (this.header.Z << 6) + (this.header.AD << 5) + (this.header.CD << 4) + this.header.RCODE;
        wrapper.writeUInt16BE(this.header.ID);
        wrapper.writeUInt16BE(flags);
        wrapper.writeUInt16BE(this.questions.length);
        wrapper.writeUInt16BE(this.answers.length);
        wrapper.writeUInt16BE(this.authorities.length);
        wrapper.writeUInt16BE(this.additionals.length);
      }
      setQuestions(questions) {
        this.questions = questions;
        this.header.QDCount = this.questions.length;
      }
      setAnswers(answers) {
        this.answers = answers;
        this.header.ANCount = this.answers.length;
      }
      setAuthorities(authorities) {
        this.authorities = authorities;
        this.header.NSCount = this.authorities.length;
      }
      setAdditionals(additionals) {
        this.additionals = additionals;
        this.header.ARCount = this.additionals.length;
      }
      setResponseBit() {
        this.header.QR = 1;
        this.header.AA = 1;
      }
      isValid() {
        return this.header.OPCODE === 0 && this.header.RCODE === 0 && (!this.isAnswer() || this.header.AA === 1);
      }
      isEmpty() {
        return this.isAnswer() ? !this.answers.length : !this.questions.length;
      }
      isLegacy() {
        return !!this.origin.port && this.origin.port !== 5353;
      }
      isLocal() {
        return !!this.origin.address && [].concat(...Object.values(os3.networkInterfaces())).some(({ address }) => address === this.origin.address);
      }
      isProbe() {
        return !!(!this.header.QR && this.authorities.length);
      }
      isQuery() {
        return !!(!this.header.QR && !this.authorities.length);
      }
      isAnswer() {
        return !!this.header.QR;
      }
      equals(other) {
        return misc.equals(this.header, other.header) && new RecordCollection(this.questions).equals(other.questions) && new RecordCollection(this.answers).equals(other.answers) && new RecordCollection(this.additionals).equals(other.additionals) && new RecordCollection(this.authorities).equals(other.authorities);
      }
      split() {
        const one = new _Packet();
        const two = new _Packet();
        one.header = Object.assign({}, this.header);
        two.header = Object.assign({}, this.header);
        if (this.isQuery()) {
          one.header.TC = 1;
          one.setQuestions(this.questions);
          two.setQuestions([]);
          one.setAnswers(this.answers.slice(0, Math.ceil(this.answers.length / 2)));
          two.setAnswers(this.answers.slice(Math.ceil(this.answers.length / 2)));
        }
        if (this.isAnswer()) {
          one.setAnswers(this.answers.slice(0, Math.ceil(this.answers.length / 2)));
          two.setAnswers(this.answers.slice(Math.ceil(this.answers.length / 2)));
          one.setAdditionals([].concat(...one.answers.map((a) => a.additionals)));
          two.setAdditionals([].concat(...two.answers.map((a) => a.additionals)));
        }
        return [one, two];
      }
      /**
       * Makes a nice string for looking at packets. Makes something like:
       *
       * ANSWER
       * ├─┬ Questions[2]
       * │ └── record.local. ANY  QM
       * ├─┬ Answer RRs[1]
       * │ └── record.local. A ...
       * ├─┬ Authority RRs[1]
       * │ └── record.local. A ...
       * └─┬ Additional RRs[1]
       *   └── record.local. A ...
       */
      toString() {
        let str = "";
        if (this.isAnswer())
          str += misc.bg(" ANSWER ", "blue", true) + "\n";
        if (this.isProbe())
          str += misc.bg(" PROBE ", "magenta", true) + "\n";
        if (this.isQuery())
          str += misc.bg(" QUERY ", "yellow", true) + "\n";
        const recordGroups = [];
        const aligned = misc.alignRecords(this.questions, this.answers, this.authorities, this.additionals);
        if (this.questions.length)
          recordGroups.push(["Questions", aligned[0]]);
        if (this.answers.length)
          recordGroups.push(["Answer RRs", aligned[1]]);
        if (this.authorities.length)
          recordGroups.push(["Authority RRs", aligned[2]]);
        if (this.additionals.length)
          recordGroups.push(["Additional RRs", aligned[3]]);
        recordGroups.forEach(([name, records], i) => {
          const isLastSection = i === recordGroups.length - 1;
          str += util.format("    %s\u2500\u252C %s [%s]\n", isLastSection ? "\u2514" : "\u251C", name, records.length);
          records.forEach((record, j) => {
            const isLastRecord = j === records.length - 1;
            str += util.format("    %s %s\u2500\u2500 %s\n", isLastSection ? " " : "\u2502", isLastRecord ? "\u2514" : "\u251C", record);
          });
        });
        return str;
      }
    };
    module.exports = Packet;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/sleep.js
var require_sleep = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/sleep.js"(exports, module) {
    "use strict";
    var EventEmitter12 = require_EventEmitter();
    var sleep = new EventEmitter12();
    var frequency = 60 * 1e3;
    var fudge = 5 * 1e3;
    var last = Date.now();
    var interval = setInterval(function checkSleep() {
      const now = Date.now();
      const expected = last + frequency;
      last = now;
      if (now > expected + fudge)
        sleep.emit("wake");
    }, frequency);
    interval.unref();
    module.exports = sleep;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/TimerContainer.js
var require_TimerContainer = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/TimerContainer.js"(exports, module) {
    "use strict";
    var counter = 0;
    var uniqueId = () => ++counter;
    var TimerContainer = class {
      /**
       * Optional context. If used timer functions will be applied with it.
       * @param {object} [context]
       */
      constructor(context) {
        this._context = context;
        this._timers = {};
        this._lazyTimers = {};
      }
      has(id) {
        return this._timers.hasOwnProperty(id) || this._lazyTimers.hasOwnProperty(id);
      }
      count() {
        return Object.keys(this._timers).length + Object.keys(this._lazyTimers).length;
      }
      /**
       * Set a normal timeout (like plain setTimeout)
       *
       * @param {string}   [id] - optional id for timer (so it can be cleared by id later)
       * @param {function} fn
       * @param {number}   delay
       */
      set(...args) {
        const delay = args.pop();
        const fn = args.pop();
        const id = args.length ? args.pop() : uniqueId();
        if (this._timers[id])
          this.clear(id);
        this._timers[id] = setTimeout(() => {
          delete this._timers[id];
          fn.call(this._context);
        }, delay);
      }
      /**
       * Set a 'lazy' timeout that won't call it's fn if the timer fires later
       * than expected. (Won't fire after waking from sleep.)
       *
       * @param {string}   [id] - optional id for timer (so it can be cleared by id later)
       * @param {function} fn
       * @param {number}   delay
       */
      setLazy(...args) {
        const delay = args.pop();
        const fn = args.pop();
        const id = args.length ? args.pop() : uniqueId();
        const finish = Date.now() + delay + 5 * 1e3;
        if (this._lazyTimers[id])
          this.clear(id);
        this._lazyTimers[id] = setTimeout(() => {
          delete this._lazyTimers[id];
          if (Date.now() < finish)
            fn.call(this._context);
        }, delay);
      }
      /**
       * Clear specific timer or clear all
       * @param {string} [id] - specific timer to clear
       */
      clear(id) {
        if (!id) {
          Object.keys(this._timers).forEach((timer) => this.clear(timer));
          Object.keys(this._lazyTimers).forEach((timer) => this.clear(timer));
        }
        if (this._timers.hasOwnProperty(id)) {
          clearTimeout(this._timers[id]);
          delete this._timers[id];
        }
        if (this._lazyTimers.hasOwnProperty(id)) {
          clearTimeout(this._lazyTimers[id]);
          delete this._lazyTimers[id];
        }
      }
    };
    module.exports = TimerContainer;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/StateMachine.js
var require_StateMachine = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/StateMachine.js"(exports, module) {
    "use strict";
    var events2 = __require("events");
    var has = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);
    var StateMachine = class {
      constructor(states) {
        this.state = "";
        this.prevState = "";
        this.states = states;
        const emitter = new events2.EventEmitter();
        this.emit = emitter.emit.bind(emitter);
        this.once = emitter.once.bind(emitter);
        this.on = emitter.on.bind(emitter);
        this.off = emitter.removeListener.bind(emitter);
      }
      _apply(state, fn, ...args) {
        if (has(this.states, state) && has(this.states[state], fn)) {
          this.states[state][fn].call(this, ...args);
        }
      }
      transition(to, ...args) {
        if (!has(this.states, to)) {
          throw new Error(`Can't transition, state ${to} doesn't exist!`);
        }
        this.prevState = this.state;
        this.state = to;
        this._apply(this.prevState, "exit");
        this._apply(this.state, "enter", ...args);
      }
      handle(input, ...args) {
        this._apply(this.state, input, ...args);
      }
    };
    module.exports = StateMachine;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Probe.js
var require_Probe = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Probe.js"(exports, module) {
    "use strict";
    var Packet = require_Packet();
    var QueryRecord = require_QueryRecord();
    var EventEmitter12 = require_EventEmitter();
    var RecordCollection = require_RecordCollection();
    var TimerContainer = require_TimerContainer();
    var sleep = require_sleep();
    var misc = require_misc();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var counter = 0;
    var uniqueId = () => `id#${++counter}`;
    function Probe(intf, offswitch) {
      EventEmitter12.call(this);
      this._id = uniqueId();
      debug(`Creating new probe (${this._id})`);
      this._interface = intf;
      this._offswitch = offswitch;
      this._questions = new RecordCollection();
      this._authorities = new RecordCollection();
      this._bridgeable = new RecordCollection();
      this._isStopped = false;
      this._numProbesSent = 0;
      this._timers = new TimerContainer(this);
      intf.using(this).on("answer", this._onAnswer).on("probe", this._onProbe).on("error", this.stop);
      offswitch.using(this).once("stop", this.stop);
      sleep.using(this).on("wake", this.stop);
    }
    Probe.prototype = Object.create(EventEmitter12.prototype);
    Probe.prototype.constructor = Probe;
    Probe.prototype.add = function(args) {
      const records = Array.isArray(args) ? args : [args];
      records.forEach((record) => {
        this._authorities.add(record);
        this._questions.add(new QueryRecord({ name: record.name }));
      });
      return this;
    };
    Probe.prototype.bridgeable = function(bridgeable) {
      this._bridgeable = new RecordCollection(bridgeable);
      return this;
    };
    Probe.prototype.start = function() {
      if (this._isStopped)
        return;
      this._timers.setLazy("next-probe", this._send, misc.random(0, 250));
      return this;
    };
    Probe.prototype.stop = function() {
      if (this._isStopped)
        return;
      debug(`Probe stopped (${this._id})`);
      this._isStopped = true;
      this._timers.clear();
      this._interface.removeListenersCreatedBy(this);
      this._offswitch.removeListenersCreatedBy(this);
      sleep.removeListenersCreatedBy(this);
    };
    Probe.prototype._restart = function() {
      this._numProbesSent = 0;
      this._timers.clear();
      this._send();
    };
    Probe.prototype._send = function() {
      const packet = this._makePacket();
      this._numProbesSent++;
      debug(`Sending probe #${this._numProbesSent}/3 (${this._id})`);
      this._interface.send(packet);
      this._timers.setLazy("next-probe", () => {
        this._numProbesSent === 3 ? this._complete() : this._send();
      }, 250);
    };
    Probe.prototype._complete = function(completedEarly) {
      debug(`Probe (${this._id}) complete, early: ${!!completedEarly}`);
      this.stop();
      this.emit("complete", completedEarly);
    };
    Probe.prototype._makePacket = function() {
      const packet = new Packet();
      packet.setQuestions(this._questions.toArray());
      packet.setAuthorities(this._authorities.toArray());
      return packet;
    };
    Probe.prototype._onAnswer = function(packet) {
      if (this._isStopped)
        return;
      const incoming = new RecordCollection([...packet.answers, ...packet.additionals]);
      if (incoming.hasEach(this._authorities)) {
        debug(`All probe records found in answer, completing early (${this._id})`);
        return this._complete(true);
      }
      const conflicts = this._authorities.getConflicts(incoming);
      const hasConflict = conflicts.length && !this._bridgeable.hasEach(conflicts);
      if (hasConflict) {
        debug(`Found conflict on incoming records (${this._id})`);
        this.stop();
        this.emit("conflict");
      }
    };
    Probe.prototype._onProbe = function(packet) {
      if (this._isStopped)
        return;
      debug(`Checking probe for conflicts (${this._id})`);
      if (packet.isLocal()) {
        return debug(`Local probe, ignoring (${this._id})`);
      }
      const local = {};
      const incoming = {};
      const has = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);
      this._authorities.toArray().forEach((r) => {
        const key = r.name.toUpperCase();
        if (has(local, key))
          local[key].push(r);
        else
          local[key] = [r];
      });
      packet.authorities.forEach((r) => {
        const key = r.name.toUpperCase();
        if (has(local, key)) {
          if (has(incoming, key))
            incoming[key].push(r);
          else
            incoming[key] = [r];
        }
      });
      Object.keys(local).forEach((key) => {
        local[key] = local[key].sort((a, b) => a.rrtype - b.rrtype);
      });
      Object.keys(incoming).forEach((key) => {
        incoming[key] = incoming[key].sort((a, b) => a.rrtype - b.rrtype);
      });
      const hasConflict = Object.keys(local).some((name) => {
        if (!incoming[name])
          return false;
        return this._recordsHaveConflict(local[name], incoming[name]);
      });
      if (hasConflict) {
        this._timers.clear();
        this._timers.setLazy("restart", this._restart, 1e3);
      }
    };
    Probe.prototype._recordsHaveConflict = function(records, incomingRecords) {
      debug("Checking for lexicographic conflicts with other probe:");
      let hasConflict = false;
      const pairs = [];
      for (let i = 0; i < Math.max(records.length, incomingRecords.length); i++) {
        pairs.push([records[i], incomingRecords[i]]);
      }
      pairs.forEach(([record, incoming]) => {
        debug("Comparing: %s", record);
        debug("     with: %s", incoming);
        if (typeof record === "undefined") {
          hasConflict = true;
          return false;
        }
        if (typeof incoming === "undefined") {
          hasConflict = false;
          return false;
        }
        const comparison = record.compare(incoming);
        if (comparison === -1) {
          hasConflict = true;
          return false;
        }
        if (comparison === 1) {
          hasConflict = false;
          return false;
        }
      });
      debug("Lexicographic conflict %s", hasConflict ? "found" : "not found");
      return hasConflict;
    };
    module.exports = Probe;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Response.js
var require_Response = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Response.js"(exports, module) {
    "use strict";
    var Packet = require_Packet();
    var EventEmitter12 = require_EventEmitter();
    var RecordCollection = require_RecordCollection();
    var TimerContainer = require_TimerContainer();
    var sleep = require_sleep();
    var misc = require_misc();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RType = require_constants().RType;
    var ONE_SECOND = 1e3;
    var counter = 0;
    var uniqueId = () => `id#${++counter}`;
    function MulticastResponse(intf, offswitch) {
      EventEmitter12.call(this);
      this._id = uniqueId();
      debug(`Creating new response (${this._id})`);
      this._intf = intf;
      this._offswitch = offswitch;
      this._answers = new RecordCollection();
      this._isStopped = false;
      this._repeats = 1;
      this._delay = 0;
      this._isDefensive = false;
      this._next = ONE_SECOND;
      this._timers = new TimerContainer(this);
      intf.using(this).on("answer", this._onAnswer).once("error", this.stop);
      sleep.using(this).on("wake", this.stop);
      offswitch.using(this).once("stop", this.stop);
    }
    MulticastResponse.prototype = Object.create(EventEmitter12.prototype);
    MulticastResponse.prototype.constructor = MulticastResponse;
    MulticastResponse.prototype.add = function(arg) {
      const records = Array.isArray(arg) ? arg : [arg];
      this._delay = records.some((record) => !record.isUnique) ? misc.random(20, 120) : 0;
      this._answers.addEach(records);
      return this;
    };
    MulticastResponse.prototype.repeat = function(num2) {
      this._repeats = num2;
      return this;
    };
    MulticastResponse.prototype.defensive = function(bool) {
      this._isDefensive = !!bool;
      return this;
    };
    MulticastResponse.prototype.start = function() {
      const delay = this._isDefensive ? 0 : this._delay;
      this._queuedPacket = this._makePacket();
      this._timers.setLazy("next-response", this._send, delay);
      return this;
    };
    MulticastResponse.prototype.stop = function() {
      if (this._isStopped)
        return;
      debug(`Response stopped (${this._id})`);
      this._isStopped = true;
      this._timers.clear();
      this._intf.removeListenersCreatedBy(this);
      this._offswitch.removeListenersCreatedBy(this);
      sleep.removeListenersCreatedBy(this);
      this.emit("stopped");
    };
    MulticastResponse.prototype._send = function() {
      this._repeats--;
      debug(`Sending response, ${this._repeats} repeats left (${this._id})`);
      const packet = this._suppressRecents(this._queuedPacket);
      this._intf.send(packet, null, () => {
        if (this._repeats <= 0)
          this.stop();
      });
      if (this._repeats > 0) {
        this._queuedPacket = this._makePacket();
        this._timers.setLazy("next-response", this._send, this._next);
        this._next *= 2;
      }
    };
    MulticastResponse.prototype._makePacket = function() {
      const packet = new Packet();
      const additionals = new RecordCollection();
      this._answers.forEach((answer) => {
        additionals.addEach(answer.additionals);
      });
      packet.setResponseBit();
      packet.setAnswers(this._answers.toArray());
      packet.setAdditionals(additionals.difference(this._answers).toArray());
      return packet;
    };
    MulticastResponse.prototype._suppressRecents = function(packet) {
      const range = this._isDefensive ? 0.25 : 1;
      const answers = packet.answers.filter((record) => !this._intf.hasRecentlySent(record, range));
      const suppressed = packet.answers.filter((a) => !~answers.indexOf(a));
      if (suppressed.length) {
        debug("Suppressing recently sent (%s): %r", this._id, suppressed);
        packet.setAnswers(answers);
      }
      return packet;
    };
    MulticastResponse.prototype._onAnswer = function(packet) {
      if (this._isStopped)
        return;
      if (packet.isLocal())
        return;
      const incoming = packet.answers.filter((answer) => answer.ttl !== 0);
      const outgoing = this._queuedPacket.answers;
      const answers = new RecordCollection(outgoing).difference(incoming).toArray();
      const suppressed = outgoing.filter((out) => !~answers.indexOf(out));
      if (suppressed.length) {
        debug("Suppressing duplicate answers (%s): %r", this._id, suppressed);
        this._queuedPacket.setAnswers(answers);
      }
    };
    function GoodbyeResponse(intf, offswitch) {
      MulticastResponse.call(this, intf, offswitch);
      debug("\u2514\u2500 a goodbye response");
    }
    GoodbyeResponse.prototype = Object.create(MulticastResponse.prototype);
    GoodbyeResponse.constructor = GoodbyeResponse;
    GoodbyeResponse.prototype._makePacket = function() {
      const packet = new Packet();
      const answers = this._answers.map((record) => {
        const clone = record.clone();
        clone.ttl = 0;
        return clone;
      });
      packet.setResponseBit();
      packet.setAnswers(answers);
      return packet;
    };
    GoodbyeResponse.prototype._suppressRecents = (p) => p;
    GoodbyeResponse.prototype._onAnswer = () => {
    };
    function UnicastResponse(intf, offswitch) {
      EventEmitter12.call(this);
      this._id = uniqueId();
      debug(`Creating a new unicast response (${this._id})`);
      this._intf = intf;
      this._offswitch = offswitch;
      this._answers = new RecordCollection();
      this._timers = new TimerContainer(this);
      this._delay = 0;
      this._isDefensive = false;
      this._destination = {};
      this._isLegacy = false;
      this._headerID = null;
      this._questions = null;
      intf.using(this).once("error", this.stop);
      offswitch.using(this).once("stop", this.stop);
      sleep.using(this).on("wake", this.stop);
    }
    UnicastResponse.prototype = Object.create(EventEmitter12.prototype);
    UnicastResponse.prototype.constructor = UnicastResponse;
    UnicastResponse.prototype.add = function(arg) {
      const records = Array.isArray(arg) ? arg : [arg];
      this._delay = records.some((record) => !record.isUnique) ? misc.random(20, 120) : 0;
      this._answers.addEach(records);
      return this;
    };
    UnicastResponse.prototype.defensive = function(bool) {
      this._isDefensive = !!bool;
      return this;
    };
    UnicastResponse.prototype.respondTo = function(packet) {
      this._destination.port = packet.origin.port;
      this._destination.address = packet.origin.address;
      if (packet.isLegacy()) {
        debug(`preparing legacy response (${this._id})`);
        this._isLegacy = true;
        this._headerID = packet.header.ID;
        this._questions = packet.questions;
        this._questions.forEach((question) => {
          question.QU = false;
        });
      }
      return this;
    };
    UnicastResponse.prototype.start = function() {
      const packet = this._makePacket();
      const delay = this._isDefensive || this._isLegacy ? 0 : this._delay;
      this._timers.setLazy(() => {
        debug(`Sending unicast response (${this._id})`);
        this._intf.send(packet, this._destination, () => this.stop());
      }, delay);
      return this;
    };
    UnicastResponse.prototype.stop = function() {
      if (this._isStopped)
        return;
      debug(`Unicast response stopped (${this._id})`);
      this._isStopped = true;
      this._timers.clear();
      this._intf.removeListenersCreatedBy(this);
      this._offswitch.removeListenersCreatedBy(this);
      sleep.removeListenersCreatedBy(this);
      this.emit("stopped");
    };
    UnicastResponse.prototype._makePacket = function() {
      const packet = new Packet();
      let answers = this._answers.toArray();
      let additionals = answers.reduce((result, answer) => result.concat(answer.additionals), []).filter((add) => !~answers.indexOf(add));
      additionals = [...new Set(additionals)];
      function legacyify(record) {
        const clone = record.clone();
        clone.isUnique = false;
        clone.ttl = 10;
        return clone;
      }
      if (this._isLegacy) {
        packet.header.ID = this._headerID;
        packet.setQuestions(this._questions);
        answers = answers.filter((record) => record.rrtype !== RType.NSEC).map(legacyify);
        additionals = additionals.filter((record) => record.rrtype !== RType.NSEC).map(legacyify);
      }
      packet.setResponseBit();
      packet.setAnswers(answers);
      packet.setAdditionals(additionals);
      return packet;
    };
    module.exports = {
      Multicast: MulticastResponse,
      Goodbye: GoodbyeResponse,
      Unicast: UnicastResponse
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Responder.js
var require_Responder = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Responder.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    var EventEmitter12 = require_EventEmitter();
    var RecordCollection = require_RecordCollection();
    var TimerContainer = require_TimerContainer();
    var StateMachine = require_StateMachine();
    var Probe = require_Probe();
    var Response = require_Response();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RType = require_constants().RType;
    var ONE_SECOND = 1e3;
    var counter = 0;
    var uniqueId = () => `id#${++counter}`;
    var ConflictCounter = class {
      constructor() {
        this._count = 0;
        this._timer = null;
      }
      count() {
        return this._count;
      }
      increment() {
        this._count++;
        clearTimeout(this._timer);
        this._timer = setTimeout(() => {
          this._count = 0;
        }, 15 * ONE_SECOND);
        this._timer.unref();
      }
      clear() {
        this._count = 0;
        clearTimeout(this._timer);
      }
    };
    var responderStates = {
      probing: {
        enter() {
          debug(`Now probing for: ${this._fullname}`);
          const onSuccess = (early) => {
            this.transition("responding", early);
          };
          const onFail = () => {
            this.transition("conflict");
          };
          if (!this._timers.has("timeout")) {
            this._timers.set("timeout", () => {
              this.transition("stopped", new Error("Could not probe within 1 min"));
            }, 60 * ONE_SECOND);
          }
          if (this._conflicts.count() >= 15) {
            debug(`Too many conflicts, slowing probe down. (${this._id})`);
            this._timers.set("delayed-probe", () => {
              this._sendProbe(onSuccess, onFail);
            }, 5 * ONE_SECOND);
            return;
          }
          this._sendProbe(onSuccess, onFail);
        },
        // If records get updated mid-probe we need to restart the probing process
        update() {
          this.states.probing.exit.call(this);
          this.states.probing.enter.call(this);
        },
        // Stop any active probes, not needed anymore
        // Stop probes that were being throttled due to repeated conflicts
        exit() {
          this._stopActives();
          this._timers.clear("delayed-probe");
        }
      },
      responding: {
        enter(skipAnnounce) {
          debug(`Done probing, now responding for "${this._fullname}" (${this._id})`);
          this._timers.clear("timeout");
          if (!skipAnnounce)
            this._sendAnnouncement(3);
          else
            debug(`Skipping announcement. (${this._id})`);
          this.emit("probingComplete");
        },
        // Only listen to these interface events in the responding state:
        probe(packet) {
          this._onProbe(packet);
        },
        query(packet) {
          this._onQuery(packet);
        },
        answer(packet) {
          this._onAnswer(packet);
        },
        // stop any active announcements / responses before announcing changes
        update() {
          this._stopActives();
          this._sendAnnouncement();
        },
        // stop any active announcements / responses before changing state
        exit() {
          this._stopActives();
        }
      },
      // Records get renamed on conflict, nothing else happens, no events fire.
      // Mostly is its own state for the convenience of having other exit &
      // enter handlers called.
      conflict: {
        enter() {
          debug(`Had a conflict with "${this._instance}", renaming. (${this._id})`);
          const oldName = this._instance;
          const newName = this._rename(oldName);
          const oldFull = this._fullname;
          const newFull = this._fullname.replace(oldName, newName);
          this._instance = newName;
          this._fullname = newFull;
          function rename(record) {
            record.updateWith(() => {
              if (record.name === oldFull)
                record.name = newFull;
              if (record.PTRDName === oldFull)
                record.PTRDName = newFull;
            });
          }
          this._records.forEach(rename);
          this._bridgeable.forEach(rename);
          this._bridgeable.rebuild();
          this._conflicts.increment();
          this.transition("probing");
          this.emit("rename", newName);
        }
      },
      // Sends TTL=0 goodbyes for all records. Uses a callback that fires once all
      // goodbyes have been sent. Transitions to stopped when done.
      goodbying: {
        enter(callback) {
          const finish = () => {
            this.transition("stopped");
            callback();
          };
          if (this.prevState !== "responding")
            finish();
          else
            this._sendGoodbye(finish);
        },
        exit() {
          this._stopActives();
        }
      },
      // Terminal state. Cleans up any existing timers and stops listening to
      // interfaces. Emits any errors, like from probing timeouts.
      stopped: {
        enter(err) {
          debug(`Responder stopping (${this._id})`);
          this._timers.clear();
          this._conflicts.clear();
          this._stopActives();
          this._removeListeners();
          if (err)
            this.emit("error", err);
          this.transition = () => debug("Responder is stopped! Can't transition.");
        }
      }
    };
    var Responder = class extends StateMachine {
      constructor(intf, records, bridgeable) {
        super(responderStates);
        this._id = uniqueId();
        debug("Creating new responder (%s) using: %r", this._id, records);
        const uniques = [...new Set(records.filter((r) => r.isUnique).map((r) => r.name))];
        if (!uniques.length)
          throw Error("No unique names in record set");
        if (uniques.length > 1)
          throw Error("Too many unique names in record set");
        this._interface = intf;
        this._records = records;
        this._bridgeable = new RecordCollection(bridgeable);
        this._fullname = uniques[0];
        this._instance = misc.parse(this._fullname).instance;
        if (!this._instance)
          throw Error("No instance name found in records");
        this._timers = new TimerContainer(this);
        this._conflicts = new ConflictCounter();
        this._offswitch = new EventEmitter12();
      }
      start() {
        debug(`Starting responder (${this._id})`);
        this._addListeners();
        this.transition("probing");
      }
      // Immediately stops the responder (no goodbyes)
      stop() {
        debug(`Stopping responder (${this._id})`);
        this.transition("stopped");
      }
      // Sends goodbyes before stopping
      goodbye(onComplete) {
        if (this.state === "stopped") {
          debug("Responder already stopped!");
          return onComplete();
        }
        debug(`Goodbying on responder (${this._id})`);
        this.transition("goodbying", onComplete);
      }
      /**
       * Updates all records that match the rrtype.
       *
        // updates should only consist of updated rdata, no name changes
        // (which means no shared records will be changed, and no goodbyes)
        * @param {integer}  rrtype - rrtype to be updated
       * @param {function} fn     - function to call that does the updating
       */
      updateEach(rrtype, fn) {
        debug(`Updating rtype ${rrtype} records. (${this._id})`);
        this._records.filter((record) => record.rrtype === rrtype).forEach((record) => record.updateWith(fn));
        this._bridgeable.filter((record) => record.rrtype === rrtype).forEach((record) => record.updateWith(fn));
        this._bridgeable.rebuild();
        this.handle("update");
      }
      /**
       * Get all records being used on an interface
       * (important because records could change with renaming)
       * @return {ResourceRecords[]}
       */
      getRecords() {
        return this._records;
      }
      _addListeners() {
        this._interface.using(this).on("probe", (packet) => this.handle("probe", packet)).on("query", (packet) => this.handle("query", packet)).on("answer", (packet) => this.handle("answer", packet)).once("error", (err) => this.transition("stopped", err));
      }
      _removeListeners() {
        this._interface.removeListenersCreatedBy(this);
      }
      /**
       * Stop any active probes, announcements, or goodbyes (all outgoing stuff uses
       * the same offswitch)
       */
      _stopActives() {
        debug(`Sending stop signal to actives. (${this._id})`);
        this._offswitch.emit("stop");
      }
      /**
       * Probes records on each interface, call onSuccess when all probes have
       * completed successfully or calls onFail as soon as one probes fails. Probes
       * may finish early in some situations. If they do, onSuccess is called with
       * `true` to indicate that.
       */
      _sendProbe(onSuccess, onFail) {
        debug(`Sending probes for "${this._fullname}". (${this._id})`);
        if (this.state === "stopped")
          return debug("... already stopped!");
        const records = this._records.filter((record) => record.isUnique);
        if (records.every((record) => this._interface.cache.has(record))) {
          debug("All records found in cache, skipping probe...");
          return onSuccess(true);
        }
        if (records.some((record) => this._interface.cache.hasConflictWith(record))) {
          debug("Conflict found in cache, renaming...");
          return onFail();
        }
        new Probe(this._interface, this._offswitch).add(records).bridgeable(this._bridgeable).once("conflict", onFail).once("complete", onSuccess).start();
      }
      /**
       * Send unsolicited announcements out when
       * - done probing
       * - changing rdata on a verified records (like TXTs)
       * - defensively correcting issues (TTL=0's, bridged records)
       */
      _sendAnnouncement(num2 = 1) {
        debug(`Sending ${num2} announcements for "${this._fullname}". (${this._id})`);
        if (this.state === "stopped")
          return debug("... already stopped!");
        new Response.Multicast(this._interface, this._offswitch).add(this._records).repeat(num2).start();
      }
      _sendGoodbye(onComplete) {
        debug(`Sending goodbyes for "${this._fullname}". (${this._id})`);
        if (this.state === "stopped")
          return debug("... already stopped!");
        const records = this._records.filter((record) => record.canGoodbye());
        new Response.Goodbye(this._interface, this._offswitch).add(records).once("stopped", onComplete).start();
      }
      /**
       * "Instance" -> "Instance (2)"
       * "Instance (2)" -> "Instance (3)", etc.
       */
      _rename(label) {
        const re = /\((\d+)\)$/;
        function nextSuffix(match, n) {
          const next = parseInt(n, 10) + 1;
          return `(${next})`;
        }
        return re.test(label) ? label.replace(re, nextSuffix) : label + " (2)";
      }
      /**
       * Handles incoming probes from an interface. Only ever gets used in the
       * `responding` state. Sends out multicast and/or unicast responses if any of
       * the probe records conflict with what this responder is currently using.
       */
      _onProbe(packet) {
        const intf = this._interface;
        const name = this._fullname;
        const records = this._records;
        const multicast = [];
        const unicast = [];
        packet.questions.forEach((question) => {
          const shouldAnswer = question.name.toUpperCase() === name.toUpperCase();
          let answered = false;
          records.forEach((record) => {
            if (!record.canAnswer(question))
              return;
            if (question.QU && intf.hasRecentlySent(record, record.ttl / 4)) {
              unicast.push(record);
              answered = true;
            } else {
              multicast.push(record);
              answered = true;
            }
          });
          if (shouldAnswer && !answered) {
            multicast.push(records.find((r) => r.rrtype === RType.NSEC && r.name === name));
          }
        });
        if (multicast.length) {
          debug(`Defending name with a multicast response. (${this._id})`);
          new Response.Multicast(intf, this._offswitch).defensive(true).add(multicast).start();
        }
        if (unicast.length) {
          debug(`Defending name with a unicast response. (${this._id})`);
          new Response.Unicast(intf, this._offswitch).respondTo(packet).defensive(true).add(unicast).start();
        }
      }
      /**
       * Handles incoming queries from an interface. Only ever gets used in the
       * `responding` state. Sends out multicast and/or unicast responses if any of
       * the responders records match the questions.
       */
      _onQuery(packet) {
        const intf = this._interface;
        const name = this._fullname;
        const records = this._records;
        const knownAnswers = new RecordCollection(packet.answers);
        const multicast = [];
        const unicast = [];
        const suppressed = [];
        packet.questions.forEach((question) => {
          const shouldAnswer = question.name.toUpperCase() === name.toUpperCase();
          let answered = false;
          records.forEach((record) => {
            if (!record.canAnswer(question))
              return;
            const knownAnswer = knownAnswers.get(record);
            if (knownAnswer && knownAnswer.ttl > record.ttl / 2) {
              suppressed.push(record);
              answered = true;
            } else if (packet.isLegacy()) {
              unicast.push(record);
              answered = true;
            } else if (question.QU && intf.hasRecentlySent(record, record.ttl / 4)) {
              unicast.push(record);
              answered = true;
            } else {
              multicast.push(record);
              answered = true;
            }
          });
          if (shouldAnswer && !answered) {
            multicast.push(records.find((r) => r.rrtype === RType.NSEC && r.name === name));
          }
        });
        if (suppressed.length) {
          debug("Suppressing known answers (%s): %r", this._id, suppressed);
        }
        if (multicast.length) {
          debug(`Answering question with a multicast response. (${this._id})`);
          new Response.Multicast(intf, this._offswitch).add(multicast).start();
        }
        if (unicast.length) {
          debug(`Answering question with a unicast response. (${this._id})`);
          new Response.Unicast(intf, this._offswitch).respondTo(packet).add(unicast).start();
        }
      }
      /**
       * Handles incoming answer packets from an interface. Only ever gets used in
       * the `responding` state, meaning it will also have to handle packets that
       * originated from the responder itself as they get looped back through the
       * interfaces.
       *
       * The handler watches for:
       * - Conflicting answers, which would force the responder to re-probe
       * - Bad goodbyes that need to be fixed / re-announced
       * - Bridged packets that make the responder re-announce
       *
       * Bridged packets need special attention here because they cause problems.
       * (See: https://tools.ietf.org/html/rfc6762#section-14)
       *
       * Scenario: both wifi and ethernet are connected on a machine. This responder
       * uses A/AAAA records for each interface, but they have different addresses.
       * Because the interfaces are bridged, wifi packets get heard on ethernet and
       * vice versa. The responder would normally freak out because the wifi A/AAAA
       * records conflict with the ethernet A/AAAA records, causing a never ending
       * spiral of conflicts/probes/death. The solution is to check if records got
       * bridged before freaking out. The second problem is that the wifi records
       * will then clobber anything on the ethernet, flushing the ethernet records
       * from their caches (flush records get deleted in 1s, remember). To correct
       * this, when we detect our packets getting bridged back to us we need to
       * re-announce our records. This will restore the records in everyone's caches
       * and prevent them from getting deleted (that 1s thing). In response to the
       * re-announced (and bridged) ethernet records, the responder will try to
       * re-announce the wifi records, but this cycle will be stopped because
       * records are limited to being sent once ever 1 second. Its kind of a mess.
       *
       * Note, we don't need to worry about handling our own goodbye records
       * because there is no _onAnswer handler in the `goodbying` state.
       */
      _onAnswer(packet) {
        const records = new RecordCollection(this._records);
        const incoming = new RecordCollection([...packet.answers, ...packet.additionals]);
        const shouldFix = incoming.filter((record) => record.ttl === 0).hasAny(records);
        if (shouldFix) {
          debug(`Fixing goodbyes, re-announcing records. (${this._id})`);
          return this._sendAnnouncement();
        }
        const conflicts = records.getConflicts(incoming);
        if (conflicts.length) {
          if (this._bridgeable.hasEach(conflicts)) {
            debug(`Bridged packet detected, re-announcing records. (${this._id})`);
            return this._sendAnnouncement();
          }
          debug(`Found conflict on incoming records, re-probing. (${this._id})`);
          return this.transition("probing");
        }
      }
    };
    module.exports = Responder;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/ExpiringRecordCollection.js
var require_ExpiringRecordCollection = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/ExpiringRecordCollection.js"(exports, module) {
    "use strict";
    var EventEmitter12 = require_EventEmitter();
    var TimerContainer = require_TimerContainer();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var ONE_SECOND = 1e3;
    var ExpiringRecordCollection = class extends EventEmitter12 {
      /**
       * @param {ResourceRecord[]} [records] - optional starting records
       * @param {string} [description]       - optional description for debugging
       */
      constructor(records, description) {
        super();
        this._desc = description;
        this._records = {};
        this._related = {};
        this._insertionTime = {};
        this._timerContainers = {};
        this.size = 0;
        if (records)
          this.addEach(records);
      }
      /**
       * Adds record. Re-added records refresh TTL expiration timers.
       * @param {ResourceRecord} record
       */
      add(record) {
        const id = record.hash;
        const group = record.namehash;
        if (record.ttl === 0)
          return this.setToExpire(record);
        debug.v("#add(): %s", record);
        debug.v(`    to: ${this._desc}`);
        if (!this._records[id])
          this.size++;
        if (!this._related[group])
          this._related[group] = /* @__PURE__ */ new Set();
        if (this._timerContainers[id])
          this._timerContainers[id].clear();
        this._records[id] = record;
        this._related[group].add(id);
        this._insertionTime[id] = Date.now();
        this._timerContainers[id] = new TimerContainer();
        this._schedule(record);
      }
      addEach(records) {
        records.forEach((record) => this.add(record));
      }
      has(record) {
        return Object.hasOwnProperty.call(this._records, record.hash);
      }
      /**
       * Checks if a record was added to the collection within a given range
       *
       * @param  {ResourceRecord} record
       * @param  {number}         range - in *seconds*
       * @return {boolean}
       */
      hasAddedWithin(record, range) {
        const then = this._insertionTime[record.hash];
        return Number(parseFloat(then)) === then && range * ONE_SECOND >= Date.now() - then;
      }
      /**
       * Returns a *clone* of originally added record that matches requested record.
       * The clone's TTL is reduced to the current TTL. A clone is used so the
       * original record's TTL isn't modified.
       *
       * @param  {ResourceRecord} record
       * @return {ResourceRecord|undefined}
       */
      get(record) {
        if (!this.has(record))
          return void 0;
        const then = this._insertionTime[record.hash];
        const elapsed = ~~((Date.now() - then) / ONE_SECOND);
        const clone = record.clone();
        clone.ttl -= elapsed;
        return clone;
      }
      /**
       * @emits 'expired' w/ the expiring record
       */
      delete(record) {
        if (!this.has(record))
          return;
        const id = record.hash;
        const group = record.namehash;
        this.size--;
        this._timerContainers[id].clear();
        delete this._records[id];
        delete this._insertionTime[id];
        delete this._timerContainers[id];
        if (this._related[group])
          this._related[group].delete(id);
        debug.v("deleting: %s", record);
        debug.v(`    from: ${this._desc}`);
        this.emit("expired", record);
      }
      /**
       * Deletes all records, clears all timers, resets size to 0
       */
      clear() {
        debug.v("#clear()");
        this.removeAllListeners();
        Object.values(this._timerContainers).forEach((timers) => timers.clear());
        this.size = 0;
        this._records = {};
        this._related = {};
        this._insertionTime = {};
        this._timerContainers = {};
      }
      /**
       * Sets record to be deleted in 1s, but doesn't immediately delete it
       */
      setToExpire(record) {
        if (!this.has(record))
          return;
        if (this._timerContainers[record.hash].count() === 1)
          return;
        debug.v("#setToExpire(): %s", record);
        debug.v(`            on: ${this._desc}`);
        this._timerContainers[record.hash].clear();
        this._timerContainers[record.hash].set(() => this.delete(record), ONE_SECOND);
      }
      /**
       * Flushes any other records that have the same name, class, and type
       * from the collection *if* the records have been in the collection
       * longer than 1s.
       */
      flushRelated(record) {
        if (!record.isUnique)
          return;
        this._getRelatedRecords(record.namehash).forEach((related) => {
          if (related.equals(record))
            return;
          if (!this.hasAddedWithin(related, 1))
            this.setToExpire(related);
        });
      }
      /**
       * Records with original TTLs (not reduced ttl clones)
       */
      toArray() {
        return Object.values(this._records);
      }
      /**
       * Checks if collection contains any other records with the same name, type,
       * and class but different rdata. Non-unique records always return false & a
       * record can't conflict with itself
       *
       * @param  {ResourceRecord} record
       * @return {boolean}
       */
      hasConflictWith(record) {
        if (!record.isUnique)
          return false;
        return !!this._getRelatedRecords(record.namehash).filter((related) => !related.equals(record)).length;
      }
      /**
       * Finds any records in collection that matches name, type, and class of a
       * given query. Rejects any records with a TTL below the cutoff percentage.
       * Returns clones of records to prevent changes to original objects.
       *
       * @param  {QueryRecord} query
       * @param  {number}      [cutoff] - percentage, 0.0 - 1.0
       * @return {ResourceRecords[]}
       */
      find(query, cutoff = 0.25) {
        debug.v(`#find(): "${query.name}" type: ${query.qtype}`);
        debug.v(`     in: ${this._desc}`);
        return this._filterTTL(this._getRelatedRecords(query.namehash), cutoff);
      }
      /**
       * Gets all any records in collection with a TTL above the cutoff percentage.
       * Returns clones of records to prevent changes to original objects.
       *
       * @param  {number} [cutoff] - percentage, 0.0 - 1.0
       * @return {ResouceRecords[]}
       */
      getAboveTTL(cutoff = 0.25) {
        debug.v(`#getAboveTTL(): %${cutoff * 100}`);
        return this._filterTTL(this.toArray(), cutoff);
      }
      /**
       * Gets records that have same name, type, and class.
       */
      _getRelatedRecords(namehash) {
        return this._related[namehash] && this._related[namehash].size ? [...this._related[namehash]].map((id) => this._records[id]) : [];
      }
      /**
       * Filters given records by their TTL.
       * Returns clones of records to prevent changes to original objects.
       *
       * @param  {ResouceRecords[]} records
       * @param  {number}           cutoff - percentage, 0.0 - 1.0
       * @return {ResouceRecords[]}
       */
      _filterTTL(records, cutoff) {
        return records.reduce((result, record) => {
          const then = this._insertionTime[record.hash];
          const elapsed = ~~((Date.now() - then) / ONE_SECOND);
          const percent = (record.ttl - elapsed) / record.ttl;
          debug.v("\u2514\u2500\u2500 %s @ %d%", record, ~~(percent * 100));
          if (percent >= cutoff) {
            const clone = record.clone();
            clone.ttl -= elapsed;
            result.push(clone);
          }
          return result;
        }, []);
      }
      /**
       * Sets expiration/reissue timers for a record.
       *
       * Sets expiration at end of TTL.
       * Sets reissue events at 80%, 85%, 90%, 95% of records TTL, plus a random
       * extra 0-2%. (see rfc)
       *
       * @emits 'reissue' w/ the record that needs to be refreshed
       *
       * @param {ResouceRecords} record
       */
      _schedule(record) {
        const id = record.hash;
        const ttl = record.ttl * ONE_SECOND;
        const expired = () => this.delete(record);
        const reissue = () => this.emit("reissue", record);
        const random2 = (min5, max5) => Math.random() * (max5 - min5) + min5;
        this._timerContainers[id].setLazy(reissue, ttl * random2(0.8, 0.82));
        this._timerContainers[id].setLazy(reissue, ttl * random2(0.85, 0.87));
        this._timerContainers[id].setLazy(reissue, ttl * random2(0.9, 0.92));
        this._timerContainers[id].setLazy(reissue, ttl * random2(0.95, 0.97));
        this._timerContainers[id].set(expired, ttl);
      }
    };
    module.exports = ExpiringRecordCollection;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Mutex.js
var require_Mutex = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Mutex.js"(exports, module) {
    "use strict";
    var Mutex = class {
      constructor() {
        this._queue = [];
        this.locked = false;
      }
      lock(fn) {
        const unlock = () => {
          const nextFn = this._queue.shift();
          if (nextFn)
            nextFn(unlock);
          else
            this.locked = false;
        };
        if (!this.locked) {
          this.locked = true;
          fn(unlock);
        } else {
          this._queue.push(fn);
        }
      }
    };
    module.exports = Mutex;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/hex.js
var require_hex = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/hex.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    function chunk(arr, size) {
      let i = 0;
      let j = 0;
      const chunked = new Array(Math.ceil(arr.length / size));
      while (i < arr.length) {
        chunked[j++] = arr.slice(i, i += size);
      }
      return chunked;
    }
    module.exports.view = function view(buffer2) {
      const lines = chunk(buffer2, 16);
      let lastCharacterWasPtr = false;
      return lines.map((octets) => {
        const hexChars = [];
        const asciiChars = [];
        octets.forEach((octet) => {
          let ascii = String.fromCharCode(octet);
          let hex = misc.padStart(octet.toString(16), 2, "0");
          const isPrintableAscii = /[ -~]/.test(ascii);
          const currentCharIsPtr = octet >= 192;
          if (currentCharIsPtr || lastCharacterWasPtr) {
            hex = misc.color(hex, "magenta", true);
            ascii = misc.color(".", "white", true);
          } else if (isPrintableAscii) {
            hex = misc.color(hex, "blue");
          } else {
            ascii = misc.color(".", "grey");
          }
          hexChars.push(hex);
          asciiChars.push(ascii);
          lastCharacterWasPtr = currentCharIsPtr;
        });
        while (hexChars.length < 16)
          hexChars.push("  ");
        return hexChars.join(" ") + "  " + asciiChars.join("");
      }).join("\n");
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/NetworkInterface.js
var require_NetworkInterface = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/NetworkInterface.js"(exports, module) {
    "use strict";
    var os3 = __require("os");
    var dgram2 = __require("dgram");
    var Packet = require_Packet();
    var EventEmitter12 = require_EventEmitter();
    var ExpiringRecordCollection = require_ExpiringRecordCollection();
    var Mutex = require_Mutex();
    var misc = require_misc();
    var hex = require_hex();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var MDNS_PORT = 5353;
    var MDNS_ADDRESS = { IPv4: "224.0.0.251", IPv6: "FF02::FB" };
    function isLocal(ip) {
      if (!!~ip.indexOf(":")) {
        return /^::1$/.test(ip) || /^fe80/i.test(ip) || /^fc[0-9a-f]{2}/i.test(ip) || /^fd[0-9a-f]{2}/i.test(ip);
      }
      const parts = ip.split(".").map((n) => parseInt(n, 10));
      return parts[0] === 10 || parts[0] === 192 && parts[1] === 168 || parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31;
    }
    function isIPv43(ip) {
      return /(?:[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$)/.test(ip);
    }
    function findInterfaceName(address) {
      const interfaces = os3.networkInterfaces();
      return Object.keys(interfaces).find((name) => interfaces[name].some((addr) => addr.address === address));
    }
    var activeInterfaces = {};
    function NetworkInterface(name, address) {
      this._id = name || "INADDR_ANY";
      this._multicastAddr = address;
      debug("Creating new NetworkInterface on `%s`", this._id);
      EventEmitter12.call(this);
      this._usingMe = 0;
      this._isBound = false;
      this._sockets = [];
      this._mutex = new Mutex();
      this.cache = new ExpiringRecordCollection([], `${this._id}'s cache`);
      this._history = new ExpiringRecordCollection([], `${this._id}'s history`);
      this._buffers = [];
    }
    NetworkInterface.prototype = Object.create(EventEmitter12.prototype);
    NetworkInterface.prototype.constructor = NetworkInterface;
    NetworkInterface.get = function get(specific = "") {
      if (!specific) {
        if (!activeInterfaces.any) {
          activeInterfaces.any = new NetworkInterface();
        }
        return activeInterfaces.any;
      }
      let name;
      let address;
      if (isIPv43(specific)) {
        name = findInterfaceName(specific);
        address = specific;
      } else {
        if (!os3.networkInterfaces()[specific]) {
          throw new Error(`Can't find an interface named '${specific}'`);
        }
        name = specific;
        address = os3.networkInterfaces()[name].find((a) => a.family === "IPv4").address;
      }
      if (!name || !address) {
        throw new Error(`Interface matching '${specific}' not found`);
      }
      if (!activeInterfaces[name]) {
        activeInterfaces[name] = new NetworkInterface(name, address);
      }
      return activeInterfaces[name];
    };
    NetworkInterface.getLoopback = function getLoopback() {
      const interfaces = os3.networkInterfaces();
      return Object.keys(interfaces).find((name) => {
        const addresses = interfaces[name];
        return addresses.every((address) => address.internal);
      });
    };
    NetworkInterface.prototype.bind = function() {
      return new Promise((resolve, reject) => {
        this._usingMe++;
        this._mutex.lock((unlock) => {
          if (this._isBound) {
            unlock();
            resolve();
            return;
          }
          this._bindSocket().then(() => {
            debug(`Interface ${this._id} now bound`);
            this._isBound = true;
            unlock();
            resolve();
          }).catch((err) => {
            this._usingMe--;
            reject(err);
            unlock();
          });
        });
      });
    };
    NetworkInterface.prototype._bindSocket = function() {
      let isPending = true;
      const promise = new Promise((resolve, reject) => {
        const socket = dgram2.createSocket({ type: "udp4", reuseAddr: true });
        socket.on("error", (err) => {
          if (isPending)
            reject(err);
          else
            this._onError(err);
        });
        socket.on("close", () => {
          this._onError(new Error("Socket closed unexpectedly"));
        });
        socket.on("message", (msg, rinfo) => {
          this._onMessage(msg, rinfo);
        });
        socket.on("listening", () => {
          const sinfo = socket.address();
          debug(`${this._id} listening on ${sinfo.address}:${sinfo.port}`);
          socket.setMulticastLoopback(true);
          socket.setTTL(255);
          if (this._multicastAddr)
            socket.setMulticastInterface(this._multicastAddr);
          const addresses = [].concat(...Object.values(os3.networkInterfaces())).filter((addr) => addr.family === "IPv4").map((addr) => addr.address);
          [...new Set(addresses)].forEach((address) => {
            try {
              socket.addMembership(MDNS_ADDRESS.IPv4, address);
            } catch (e) {
              console.log("OUCH! - could not add membership to interface " + address, e);
            }
          });
          this._sockets.push(socket);
          resolve();
        });
        socket.bind({ address: "0.0.0.0", port: MDNS_PORT });
      });
      return promise.then(() => {
        isPending = false;
      });
    };
    NetworkInterface.prototype._onMessage = function(msg, origin) {
      if (debug.verbose.isEnabled) {
        debug.verbose("Incoming message on interface %s from %s:%s \n\n%s\n\n", this._id, origin.address, origin.port, hex.view(msg));
      }
      const packet = new Packet(msg, origin);
      if (debug.isEnabled) {
        const index = this._buffers.findIndex((buf) => msg.equals(buf));
        const { address, port: port2 } = origin;
        if (index !== -1) {
          this._buffers.splice(index, 1);
          debug(`${address}:${port2} -> ${this._id} *** Ours: 

<-- ${packet}

`);
        } else {
          debug(`${address}:${port2} -> ${this._id} 

<-- ${packet}

`);
        }
      }
      if (!packet.isValid())
        return debug("Bad packet, ignoring");
      if (packet.isAnswer() && origin.port === 5353) {
        this._addToCache(packet);
        this.emit("answer", packet);
      }
      if (packet.isProbe() && origin.port === 5353) {
        this.emit("probe", packet);
      }
      if (packet.isQuery()) {
        this.emit("query", packet);
      }
    };
    NetworkInterface.prototype._addToCache = function(packet) {
      debug("Adding records to interface (%s) cache", this._id);
      const incomingRecords = [...packet.answers, ...packet.additionals];
      incomingRecords.forEach((record) => {
        if (record.isUnique)
          this.cache.flushRelated(record);
        this.cache.add(record);
      });
    };
    NetworkInterface.prototype.hasRecentlySent = function(record, range = 1) {
      return this._history.hasAddedWithin(record, range);
    };
    NetworkInterface.prototype.send = function(packet, destination, callback) {
      if (!this._isBound) {
        debug("Interface not bound yet, can't send");
        return callback && callback();
      }
      if (packet.isEmpty()) {
        debug("Packet is empty, not sending");
        return callback && callback();
      }
      if (destination && !isLocal(destination.address)) {
        debug(`Destination ${destination.address} not link-local, not sending`);
        return callback && callback();
      }
      if (packet.isAnswer() && !destination) {
        debug.verbose("Adding outgoing multicast records to history");
        this._history.addEach([...packet.answers, ...packet.additionals]);
      }
      const done = callback && misc.after_n(callback, this._sockets.length);
      const buf = packet.toBuffer();
      this._sockets.forEach((socket) => {
        const family = socket.address().family;
        const port2 = destination ? destination.port : MDNS_PORT;
        const address = destination ? destination.address : MDNS_ADDRESS[family];
        if (destination && family === "IPv4" && !isIPv43(address) || destination && family === "IPv6" && isIPv43(address)) {
          debug(`Mismatched sockets, (${family} to ${destination.address}), skipping`);
          return;
        }
        if (debug.isEnabled && this._buffers.length < 10)
          this._buffers.push(buf);
        debug("%s (%s) -> %s:%s\n\n--> %s\n\n", this._id, family, address, port2, packet);
        socket.send(buf, 0, buf.length, port2, address, (err) => {
          if (!err)
            return done && done();
          if (err.code !== "EMSGSIZE")
            return this._onError(err);
          debug("Packet too big to send, splitting");
          packet.split().forEach((half) => {
            this.send(half, destination, callback);
          });
        });
      });
    };
    NetworkInterface.prototype.stopUsing = function() {
      this._usingMe--;
      if (this._usingMe <= 0)
        this.stop();
    };
    NetworkInterface.prototype.stop = function() {
      debug(`Shutting down ${this._id}...`);
      this._sockets.forEach((socket) => {
        socket.removeAllListeners();
        try {
          socket.close();
        } catch (e) {
        }
      });
      this.cache.clear();
      this._history.clear();
      this._usingMe = 0;
      this._isBound = false;
      this._sockets = [];
      this._buffers = [];
      debug("Done.");
    };
    NetworkInterface.prototype._onError = function(err) {
      debug(`${this._id} had an error: ${err}
${err.stack}`);
      this.stop();
      this.emit("error", err);
    };
    module.exports = NetworkInterface;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Advertisement.js
var require_Advertisement = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Advertisement.js"(exports, module) {
    "use strict";
    var os3 = __require("os");
    var misc = require_misc();
    var validate = require_validate();
    var ServiceType = require_ServiceType();
    var EventEmitter12 = require_EventEmitter();
    var ResourceRecord = require_ResourceRecord();
    var QueryRecord = require_QueryRecord();
    var Packet = require_Packet();
    var sleep = require_sleep();
    var Responder = require_Responder();
    var NetworkInterface = require_NetworkInterface();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RType = require_constants().RType;
    var STATE = { STOPPED: "stopped", STARTED: "started" };
    function Advertisement(type, port2, options = {}) {
      if (!(this instanceof Advertisement)) {
        return new Advertisement(type, port2, options);
      }
      EventEmitter12.call(this);
      const serviceType2 = !(type instanceof ServiceType) ? new ServiceType(type) : type;
      validate.port(port2);
      if (options.txt)
        validate.txt(options.txt);
      if (options.name)
        validate.label(options.name, "Instance");
      if (options.host)
        validate.label(options.host, "Hostname");
      this.serviceName = serviceType2.name;
      this.protocol = serviceType2.protocol;
      this.subtypes = options.subtypes ? options.subtypes : serviceType2.subtypes;
      this.port = port2;
      this.instanceName = options.name || misc.hostname();
      this.hostname = options.host || misc.hostname();
      this.txt = options.txt || {};
      this._domain = "local";
      this._id = misc.fqdn(this.instanceName, this.serviceName, this.protocol, "local");
      debug(`Creating new advertisement for "${this._id}" on ${port2}`);
      this.state = STATE.STOPPED;
      this._interface = NetworkInterface.get(options.interface);
      this._defaultAddresses = null;
      this._hostnameResponder = null;
      this._serviceResponder = null;
      this.hostTTL = options.hostTTL || 120;
      this.serviceTTL = options.serviceTTL || 120;
    }
    Advertisement.prototype = Object.create(EventEmitter12.prototype);
    Advertisement.prototype.constructor = Advertisement;
    Advertisement.prototype.start = function(callback) {
      if (this.state === STATE.STARTED) {
        debug("Advertisement already started!");
        return this;
      }
      debug(`Starting advertisement "${this._id}"`);
      this.state = STATE.STARTED;
      sleep.using(this).on("wake", this._restart);
      this._interface.using(this).once("error", this._onError);
      this._interface.bind().then(() => this._getDefaultID()).then(() => this._advertiseHostname()).then(() => this._advertiseService()).catch((err) => this._onError(err)).then((err) => {
        if (callback) {
          return callback(err, this.state);
        }
      });
      return this;
    };
    Advertisement.prototype.stop = function(forceImmediate, callback) {
      debug(`Stopping advertisement "${this._id}"...`);
      this.state = STATE.STOPPED;
      const shutdown = () => {
        this._hostnameResponder = null;
        this._serviceResponder = null;
        this._interface.removeListenersCreatedBy(this);
        this._interface.stopUsing();
        sleep.removeListenersCreatedBy(this);
        debug("Stopped.");
        callback && callback();
        this.emit("stopped");
      };
      let numResponders = 0;
      if (this._serviceResponder)
        numResponders++;
      if (this._hostnameResponder)
        numResponders++;
      const done = misc.after_n(shutdown, numResponders);
      if (forceImmediate || !numResponders) {
        this._serviceResponder && this._serviceResponder.stop();
        this._hostnameResponder && this._hostnameResponder.stop();
        shutdown();
      } else {
        this._serviceResponder && this._serviceResponder.goodbye(done);
        this._hostnameResponder && this._hostnameResponder.goodbye(done);
      }
    };
    Advertisement.prototype.updateTXT = function(txtObj) {
      validate.txt(txtObj);
      if (this._serviceResponder == null) {
        debug("ServiceResponder not ready");
        return;
      }
      setImmediate(() => {
        this._serviceResponder.updateEach(RType.TXT, (record) => {
          record.txtRaw = misc.makeRawTXT(txtObj);
          record.txt = misc.makeReadableTXT(txtObj);
        });
      });
    };
    Advertisement.prototype._onError = function(err) {
      debug(`Error on "${this._id}", shutting down. Got: 
${err}`);
      this.stop(true);
      this.emit("error", err);
      return err;
    };
    Advertisement.prototype._restart = function() {
      if (this.state !== STATE.STARTED)
        return debug("Not yet started, skipping");
      debug(`Waking from sleep, restarting "${this._id}"`);
      this._serviceResponder && this._serviceResponder.stop();
      this._hostnameResponder && this._hostnameResponder.stop();
      this._hostnameResponder = null;
      this._serviceResponder = null;
      this._getDefaultID().then(() => this._advertiseHostname()).then(() => this._advertiseService()).catch((err) => this._onError(err));
    };
    Advertisement.prototype._getDefaultID = function() {
      debug(`Trying to find the default route (${this._id})`);
      return new Promise((resolve, reject) => {
        const self = this;
        const question = new QueryRecord({ name: misc.fqdn(this.hostname, this._domain) });
        const queryPacket = new Packet();
        queryPacket.setQuestions([question]);
        this._interface.on("query", function handler(packet) {
          if (packet.isLocal() && packet.equals(queryPacket)) {
            self._defaultAddresses = Object.values(os3.networkInterfaces()).find((intf) => intf.some(({ address }) => address === packet.origin.address));
            if (self._defaultAddresses) {
              self._interface.off("query", handler);
              resolve();
            }
          }
        });
        this._interface.send(queryPacket);
        setTimeout(() => reject(new Error("Timed out getting default route")), 500);
      });
    };
    Advertisement.prototype._advertiseHostname = function() {
      const interfaces = Object.values(os3.networkInterfaces());
      const records = this._makeAddressRecords(this._defaultAddresses);
      const bridgeable = [].concat(...interfaces.map((i) => this._makeAddressRecords(i)));
      return new Promise((resolve, reject) => {
        const responder = new Responder(this._interface, records, bridgeable);
        this._hostnameResponder = responder;
        responder.on("rename", this._onHostRename.bind(this));
        responder.once("probingComplete", resolve);
        responder.once("error", reject);
        responder.start();
      });
    };
    Advertisement.prototype._onHostRename = function(hostname) {
      debug(`Hostname renamed to "${hostname}" on interface records`);
      const target = misc.fqdn(hostname, this._domain);
      this.hostname = hostname;
      if (this._serviceResponder) {
        this._serviceResponder.updateEach(RType.SRV, (record) => {
          record.target = target;
        });
      }
      this.emit("hostRenamed", target);
    };
    Advertisement.prototype._advertiseService = function() {
      const records = this._makeServiceRecords();
      const responder = new Responder(this._interface, records);
      this._serviceResponder = responder;
      responder.on("rename", (instance) => {
        debug(`Service instance had to be renamed to "${instance}"`);
        this._id = misc.fqdn(instance, this.serviceName, this.protocol, "local");
        this.instanceName = instance;
        this.emit("instanceRenamed", instance);
      });
      responder.once("probingComplete", () => {
        debug(`Probed successfully, "${this._id}" now active`);
        this.emit("active");
      });
      responder.once("error", this._onError.bind(this));
      responder.start();
    };
    Advertisement.prototype._makeAddressRecords = function(addresses) {
      const name = misc.fqdn(this.hostname, this._domain);
      const As = addresses.filter(({ family }) => family === "IPv4").map(({ address }) => new ResourceRecord.A({ name, address, ttl: this.hostTTL }));
      const AAAAs = addresses.filter(({ family }) => family === "IPv6").filter(({ address }) => address.substr(0, 6).toLowerCase() === "fe80::").map(({ address }) => new ResourceRecord.AAAA({ name, address, ttl: this.hostTTL }));
      const types = [];
      if (As.length)
        types.push(RType.A);
      if (AAAAs.length)
        types.push(RType.AAAA);
      const NSEC = new ResourceRecord.NSEC({
        name,
        ttl: this.hostTTL,
        existing: types
      });
      As.forEach((A) => {
        A.additionals = AAAAs.length ? [...AAAAs, NSEC] : [NSEC];
      });
      AAAAs.forEach((AAAA) => {
        AAAA.additionals = As.length ? [...As, NSEC] : [NSEC];
      });
      return [...As, ...AAAAs, NSEC];
    };
    Advertisement.prototype._makeServiceRecords = function() {
      const records = [];
      const interfaceRecords = this._hostnameResponder.getRecords();
      const enumerator = misc.fqdn("_services._dns-sd._udp", this._domain);
      const registration = misc.fqdn(this.serviceName, this.protocol, this._domain);
      const serviceName = misc.fqdn(this.instanceName, registration);
      const NSEC = new ResourceRecord.NSEC({
        name: serviceName,
        existing: [RType.SRV, RType.TXT],
        ttl: this.hostTTL
      });
      const SRV = new ResourceRecord.SRV({
        name: serviceName,
        target: misc.fqdn(this.hostname, this._domain),
        port: this.port,
        additionals: [NSEC, ...interfaceRecords],
        ttl: this.serviceTTL
      });
      const TXT = new ResourceRecord.TXT({
        name: serviceName,
        additionals: [NSEC],
        txt: this.txt,
        ttl: this.serviceTTL
      });
      records.push(SRV);
      records.push(TXT);
      records.push(NSEC);
      records.push(new ResourceRecord.PTR({
        name: registration,
        PTRDName: serviceName,
        additionals: [SRV, TXT, NSEC, ...interfaceRecords],
        ttl: this.serviceTTL
      }));
      records.push(new ResourceRecord.PTR({
        name: enumerator,
        PTRDName: registration,
        ttl: this.serviceTTL
      }));
      this.subtypes.forEach((subType) => {
        records.push(new ResourceRecord.PTR({
          name: misc.fqdn(subType, "_sub", registration),
          PTRDName: serviceName,
          additionals: [SRV, TXT, NSEC, ...interfaceRecords],
          ttl: this.serviceTTL
        }));
      });
      return records;
    };
    module.exports = Advertisement;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Query.js
var require_Query = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Query.js"(exports, module) {
    "use strict";
    var EventEmitter12 = require_EventEmitter();
    var RecordCollection = require_RecordCollection();
    var ExpiringRecordCollection = require_ExpiringRecordCollection();
    var TimerContainer = require_TimerContainer();
    var Packet = require_Packet();
    var QueryRecord = require_QueryRecord();
    var sleep = require_sleep();
    var misc = require_misc();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var ONE_SECOND = 1e3;
    var ONE_HOUR = 60 * 60 * 1e3;
    var counter = 0;
    var uniqueId = () => `id#${++counter}`;
    function Query(intf, offswitch) {
      EventEmitter12.call(this);
      this._id = uniqueId();
      debug(`Creating a new query (${this._id})`);
      this._intf = intf;
      this._offswitch = offswitch;
      this._originals = [];
      this._questions = new RecordCollection();
      this._knownAnswers = new ExpiringRecordCollection([], `Query ${this._id}`);
      this._isStopped = false;
      this._delay = misc.random(20, 120);
      this._ignoreCache = false;
      this._isContinuous = true;
      this._timeoutDelay = null;
      this._next = ONE_SECOND;
      this._queuedPacket = null;
      this._timers = new TimerContainer(this);
      intf.using(this).once("error", this.stop);
      offswitch.using(this).once("stop", this.stop);
      intf.cache.using(this).on("expired", this._removeKnownAnswer);
      sleep.using(this).on("wake", this._restart);
    }
    Query.prototype = Object.create(EventEmitter12.prototype);
    Query.prototype.constructor = Query;
    Query.prototype.setTimeout = function(timeout3) {
      this._timeoutDelay = timeout3;
      return this;
    };
    Query.prototype.continuous = function(bool) {
      this._isContinuous = !!bool;
      return this;
    };
    Query.prototype.ignoreCache = function(bool) {
      this._ignoreCache = !!bool;
      return this;
    };
    Query.prototype.add = function(args) {
      const questions = Array.isArray(args) ? args : [args];
      this._originals = [...questions];
      questions.forEach((question) => {
        this._questions.add(new QueryRecord(question));
      });
      return this;
    };
    Query.prototype.start = function() {
      if (!this._ignoreCache)
        this._checkCache();
      if (!this._questions.size) {
        debug(`All answers found in cache, ending early (${this._id})`);
        this.stop();
        return this;
      }
      this._intf.using(this).on("answer", this._onAnswer).on("query", this._onQuery);
      this._queuedPacket = this._makePacket();
      this._timers.setLazy("next-query", () => {
        if (this._timeoutDelay)
          this._startTimer();
        this._send();
      }, this._delay);
      return this;
    };
    Query.prototype.stop = function() {
      if (this._isStopped)
        return;
      debug(`Query stopped (${this._id})`);
      this._isStopped = true;
      this._timers.clear();
      this._knownAnswers.clear();
      this._intf.removeListenersCreatedBy(this);
      this._offswitch.removeListenersCreatedBy(this);
      this._intf.cache.removeListenersCreatedBy(this);
      sleep.removeListenersCreatedBy(this);
    };
    Query.prototype._restart = function() {
      if (this._isStopped)
        return;
      debug(`Just woke up, restarting query (${this._id})`);
      this._timers.clear();
      this._questions.clear();
      this._knownAnswers.clear();
      this._originals.forEach((question) => {
        this._questions.add(new QueryRecord(question));
      });
      this._next = ONE_SECOND;
      this._send();
    };
    Query.prototype._send = function() {
      debug(`Sending query (${this._id})`);
      const packet = this._addKnownAnswers(this._queuedPacket);
      if (!packet.isEmpty())
        this._intf.send(packet);
      else
        debug(`No questions to send, suppressing empty packet (${this._id})`);
      if (this._isContinuous) {
        this._queuedPacket = this._makePacket();
        this._timers.setLazy("next-query", this._send, this._next);
        this._next = Math.min(this._next * 2, ONE_HOUR);
      }
    };
    Query.prototype._makePacket = function() {
      const packet = new Packet();
      packet.setQuestions(this._questions.toArray());
      return packet;
    };
    Query.prototype._addKnownAnswers = function(packet) {
      const knownAnswers = this._knownAnswers.getAboveTTL(0.5);
      knownAnswers.forEach((answer) => {
        answer.isUnique = false;
      });
      packet.setAnswers(knownAnswers);
      return packet;
    };
    Query.prototype._removeKnownAnswer = function(record) {
      if (this._knownAnswers.has(record)) {
        debug(`Removing expired record from query's known answer list (%s): 
%s`, this._id, record);
        this._knownAnswers.delete(record);
      }
    };
    Query.prototype._onAnswer = function(packet) {
      if (this._isStopped)
        return;
      const incomingRecords = [...packet.answers, ...packet.additionals];
      incomingRecords.forEach((record) => {
        this._questions.forEach((question) => {
          if (!record.canAnswer(question))
            return;
          debug("Answer found in response (Query %s): \n%s", this._id, record);
          if (record.isUnique)
            this._questions.delete(question);
          else
            this._knownAnswers.add(record);
          this.emit("answer", record, incomingRecords.filter((r) => r !== record));
        });
      });
      if (!this._isContinuous || !this._questions.size)
        this.stop();
    };
    Query.prototype._onQuery = function(packet) {
      if (this._isStopped)
        return;
      if (packet.isLocal())
        return;
      if (packet.answers.length)
        return;
      const incoming = packet.questions.filter((q) => q.QU === false);
      const outgoing = this._queuedPacket.questions.filter((q) => q.QU === false);
      const questions = new RecordCollection(outgoing).difference(incoming).toArray();
      const suppressed = outgoing.filter((out) => !~questions.indexOf(out));
      if (suppressed.length) {
        debug("Suppressing duplicate questions (%s): %r", this._id, suppressed);
        this._queuedPacket.setQuestions(questions);
      }
    };
    Query.prototype._checkCache = function() {
      this._questions.forEach((question) => {
        const answers = this._intf.cache.find(question);
        answers.forEach((record) => {
          debug("Answer found in cache (Query %s): \n%s", this._id, record);
          if (record.isUnique)
            this._questions.delete(question);
          else
            this._knownAnswers.add(record);
          this.emit("answer", record, answers.filter((a) => a !== record));
        });
      });
    };
    Query.prototype._startTimer = function() {
      this._timers.set("timeout", () => {
        debug(`Query timeout (${this._id})`);
        this.emit("timeout");
        this.stop();
      }, this._timeoutDelay);
    };
    module.exports = Query;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/ServiceResolver.js
var require_ServiceResolver = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/ServiceResolver.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    var EventEmitter12 = require_EventEmitter();
    var QueryRecord = require_QueryRecord();
    var Query = require_Query();
    var TimerContainer = require_TimerContainer();
    var StateMachine = require_StateMachine();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RType = require_constants().RType;
    var resovlverStates = {
      unresolved: {
        enter() {
          debug("Service is unresolved");
          this._timers.set("timeout", () => {
            debug("Resolver timed out.");
            this.transition("stopped");
          }, 10 * 1e3);
          this._queryForMissing();
        },
        incomingRecords(records) {
          const wasUpdated = this._processRecords(records);
          if (this.isResolved())
            this.transition("resolved");
          else if (wasUpdated)
            this._queryForMissing();
        },
        reissue(record) {
          this._batchReissue(record);
        },
        exit() {
          this._cancelQueries();
          this._timers.clear("timeout");
        }
      },
      resolved: {
        enter() {
          debug("Service is resolved");
          this.emit("resolved");
        },
        incomingRecords(records) {
          const wasUpdated = this._processRecords(records);
          if (!this.isResolved())
            this.transition("unresolved");
          else if (wasUpdated)
            this.emit("updated");
        },
        reissue(record) {
          this._batchReissue(record);
        },
        exit() {
          this._cancelQueries();
        }
      },
      stopped: {
        enter() {
          debug(`Stopping resolver "${this.fullname}"`);
          this._cancelQueries();
          this._removeListeners();
          this.emit("down");
          this.transition = () => debug("Service is down! Can't transition.");
        }
      }
    };
    var ServiceResolver = class extends StateMachine {
      constructor(fullname, intf) {
        debug(`Creating new resolver for "${fullname}"`);
        super(resovlverStates);
        this.fullname = fullname;
        this._interface = intf;
        const parts = misc.parse(fullname);
        this.instance = parts.instance;
        this.serviceType = parts.service;
        this.protocol = parts.protocol;
        this.domain = parts.domain;
        this.ptrname = misc.fqdn(this.serviceType, this.protocol, this.domain);
        this.addresses = [];
        this.target = null;
        this.port = null;
        this.txt = null;
        this.txtRaw = null;
        this._service = {};
        this._changed = false;
        this._offswitch = new EventEmitter12();
        this._batch = [];
        this._timers = new TimerContainer(this);
      }
      /**
       * Starts the resolver and parses optional starting records
       * @param {ResourceRecords[]} records
       */
      start(records) {
        debug("Starting resolver");
        this._addListeners();
        if (records) {
          debug.verbose("Adding initial records: %r", records);
          this._processRecords(records);
        }
        this.isResolved() ? this.transition("resolved") : this.transition("unresolved");
      }
      stop() {
        debug("Stopping resolver");
        this.transition("stopped");
      }
      /**
       * Returns the service that has been resolved. Always returns the same obj
       * reference so they can be included in sets/maps or be compared however.
       *
       * addresses/txt/txtRaw are all cloned so any accidental changes to them
       * won't cause problems within the resolver.
       *
       * Ex: {
       *   fullname : 'Instance (2)._http._tcp.local.',
       *   name     : 'Instance (2)',
       *   type     : {name: 'http', protocol: 'tcp'},
       *   domain   : 'local',
       *   host     : 'target.local.',
       *   port     : 8888,
       *   addresses: ['192.168.1.1', '::1'],
       *   txt      : {key: 'value'},
       *   txtRaw   : {key: <Buffer 76 61 6c 75 65>},
       * }
       *
       * @return {object}
       */
      service() {
        const serviceType2 = this.serviceType.replace(/^_/, "");
        const protocol = this.protocol.replace(/^_/, "");
        this._service.fullname = this.fullname;
        this._service.name = this.instance;
        this._service.type = { name: serviceType2, protocol };
        this._service.domain = this.domain;
        this._service.host = this.target;
        this._service.port = this.port;
        this._service.addresses = this.addresses.slice();
        this._service.txt = this.txt ? Object.assign({}, this.txt) : {};
        this._service.txtRaw = this.txtRaw ? Object.assign({}, this.txtRaw) : {};
        return this._service;
      }
      isResolved() {
        return !!this.addresses.length && !!this.target && !!this.port && !!this.txtRaw;
      }
      /**
       * Listen to new answers coming to the interfaces. Do stuff when interface
       * caches report that a record needs to be refreshed or when it expires.
       * Stop on interface errors.
       */
      _addListeners() {
        this._interface.using(this).on("answer", this._onAnswer).once("error", (err) => this.transition("stopped", err));
        this._interface.cache.using(this).on("reissue", this._onReissue).on("expired", this._onExpired);
      }
      _removeListeners() {
        this._interface.removeListenersCreatedBy(this);
        this._interface.cache.removeListenersCreatedBy(this);
      }
      _onAnswer(packet) {
        this.handle("incomingRecords", [...packet.answers, ...packet.additionals]);
      }
      /**
       * As cached records go stale they need to be refreshed. The cache will ask
       * for updates to records as they reach 80% 85% 90% and 95% of their TTLs.
       * This listens to all reissue events from the cache and checks if the record
       * is relevant to this resolver. If it is, the fsm will handle it based on
       * what state its currently in.
       *
       * If the SRV record needs to be updated the PTR is queried too. Some dumb
       * responders seem more likely to answer the PTR question.
       */
      _onReissue(record) {
        const isRelevant = record.matches({ name: this.fullname }) || record.matches({ name: this.ptrname, PTRDName: this.fullname }) || record.matches({ name: this.target });
        const isSRV = record.matches({ rrtype: RType.SRV, name: this.fullname });
        if (isRelevant) {
          this.handle("reissue", record);
        }
        if (isSRV) {
          this.handle("reissue", { name: this.ptrname, rrtype: RType.PTR });
        }
      }
      /**
       * Check records as they expire from the cache. This how the resolver learns
       * that a service has died instead of from goodbye records with TTL=0's.
       * Goodbye's only tell the cache to purge the records in 1s and the resolver
       * should ignore those.
       */
      _onExpired(record) {
        const isDown = record.matches({ rrtype: RType.SRV, name: this.fullname }) || record.matches({ rrtype: RType.PTR, name: this.ptrname, PTRDName: this.fullname });
        const isAddress = record.matches({ rrtype: RType.A, name: this.target }) || record.matches({ rrtype: RType.AAAA, name: this.target });
        const isTXT = record.matches({ rrtype: RType.TXT, name: this.fullname });
        if (isDown) {
          debug("Service expired, resolver going down. (%s)", record);
          this.transition("stopped");
        }
        if (isAddress) {
          debug("Address record expired, removing. (%s)", record);
          this.addresses = this.addresses.filter((add) => add !== record.address);
          if (!this.addresses.length)
            this.transition("unresolved");
        }
        if (isTXT) {
          debug("TXT record expired, removing. (%s)", record);
          this.txt = null;
          this.txtRaw = null;
          this.transition("unresolved");
        }
      }
      /**
       * Checks incoming records for changes or updates. Returns true if anything
       * happened.
       *
       * @param  {ResourceRecord[]} incoming
       * @return {boolean}
       */
      _processRecords(incoming) {
        this._changed = false;
        const records = incoming.filter((record) => record.ttl > 0);
        if (!records.length)
          return false;
        const findOne = (params) => records.find((record) => record.matches(params));
        const findAll = (params) => records.filter((record) => record.matches(params));
        const SRV = findOne({ rrtype: RType.SRV, name: this.fullname });
        const TXT = findOne({ rrtype: RType.TXT, name: this.fullname });
        if (SRV)
          this._processSRV(SRV);
        if (TXT)
          this._processTXT(TXT);
        if (!this.target)
          return this._changed;
        const As = findAll({ rrtype: RType.A, name: this.target });
        const AAAAs = findAll({ rrtype: RType.AAAA, name: this.target });
        if (As.length)
          As.forEach((A) => this._processAddress(A));
        if (AAAAs.length)
          AAAAs.forEach((AAAA) => this._processAddress(AAAA));
        return this._changed;
      }
      _processSRV(record) {
        if (this.port !== record.port) {
          this.port = record.port;
          this._changed = true;
        }
        if (this.target !== record.target) {
          this.target = record.target;
          this.addresses = [];
          this._changed = true;
        }
      }
      _processTXT(record) {
        if (!misc.equals(this.txtRaw, record.txtRaw)) {
          this.txtRaw = record.txtRaw;
          this.txt = record.txt;
          this._changed = true;
        }
      }
      _processAddress(record) {
        if (this.addresses.indexOf(record.address) === -1) {
          this.addresses.push(record.address);
          this._changed = true;
        }
      }
      /**
       * Tries to get info that is missing and needed for the service to resolve.
       * Checks the interface caches first and then sends out queries for whatever
       * is still missing.
       */
      _queryForMissing() {
        debug("Getting missing records");
        const questions = [];
        if (!this.target)
          questions.push({ name: this.fullname, qtype: RType.SRV });
        if (!this.txtRaw)
          questions.push({ name: this.fullname, qtype: RType.TXT });
        if (this.target && !this.addresses.length) {
          questions.push({ name: this.target, qtype: RType.A });
          questions.push({ name: this.target, qtype: RType.AAAA });
        }
        this._checkCache(questions);
        if (questions.length)
          this._sendQueries(questions);
      }
      /**
       * Checks the cache for missing records. Tells the fsm to handle new records
       * if it finds anything
       */
      _checkCache(questions) {
        debug("Checking cache for needed records");
        const answers = [];
        questions.forEach((question, index) => {
          const results = this._interface.cache.find(new QueryRecord(question));
          if (results && results.length) {
            questions.splice(index, 1);
            answers.push(...results);
          }
        });
        answers.length && this.handle("incomingRecords", answers);
      }
      /**
       * Sends queries out on each interface for needed records. Queries are
       * continuous, they keep asking until they get the records or until they
       * are stopped by the resolver with `this._cancelQueries()`.
       */
      _sendQueries(questions) {
        debug("Sending queries for needed records");
        this._cancelQueries();
        new Query(this._interface, this._offswitch).ignoreCache(true).add(questions).start();
      }
      /**
       * Reissue events from the cache are slightly randomized for each record's TTL
       * (80-82%, 85-87% of the TTL, etc) so reissue queries are batched here to
       * prevent a bunch of outgoing queries from being sent back to back 10ms apart.
       */
      _batchReissue(record) {
        debug("Batching record for reissue %s", record);
        this._batch.push(record);
        if (!this._timers.has("batch")) {
          this._timers.setLazy("batch", () => {
            this._sendReissueQuery(this._batch);
            this._batch = [];
          }, 1 * 1e3);
        }
      }
      /**
       * Asks for updates to records. Only sends one query out (non-continuous).
       */
      _sendReissueQuery(records) {
        debug("Reissuing query for cached records: %r", records);
        const questions = records.map(({ name, rrtype }) => ({ name, qtype: rrtype }));
        new Query(this._interface, this._offswitch).continuous(false).ignoreCache(true).add(questions).start();
      }
      _cancelQueries() {
        debug("Sending stop signal to active queries & canceling batched");
        this._offswitch.emit("stop");
        this._timers.clear("batch");
      }
    };
    module.exports = ServiceResolver;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/Browser.js
var require_Browser = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/Browser.js"(exports, module) {
    "use strict";
    var misc = require_misc();
    var ServiceType = require_ServiceType();
    var EventEmitter12 = require_EventEmitter();
    var ServiceResolver = require_ServiceResolver();
    var NetworkInterface = require_NetworkInterface();
    var Query = require_Query();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RType = require_constants().RType;
    var STATE = { STOPPED: "stopped", STARTED: "started" };
    function Browser(type, options = {}) {
      if (!(this instanceof Browser))
        return new Browser(type, options);
      EventEmitter12.call(this);
      const serviceType2 = type instanceof ServiceType ? type : new ServiceType(type);
      if (serviceType2.subtypes.length > 1) {
        throw new Error("Too many subtypes. Can only browse one at a time.");
      }
      this._id = serviceType2.toString();
      debug(`Creating new browser for "${this._id}"`);
      this._resolvers = {};
      this._serviceTypes = {};
      this._protocol = serviceType2.protocol;
      this._serviceName = serviceType2.name;
      this._subtype = serviceType2.subtypes[0];
      this._isWildcard = serviceType2.isEnumerator;
      this._domain = options.domain || "local.";
      this._maintain = "maintain" in options ? options.maintain : true;
      this._resolve = "resolve" in options ? options.resolve : true;
      this._interface = NetworkInterface.get(options.interface);
      this._state = STATE.STOPPED;
      this._offswitch = new EventEmitter12();
    }
    Browser.prototype = Object.create(EventEmitter12.prototype);
    Browser.prototype.constructor = Browser;
    Browser.prototype.start = function() {
      if (this._state === STATE.STARTED) {
        debug("Browser already started!");
        return this;
      }
      debug(`Starting browser for "${this._id}"`);
      this._state = STATE.STARTED;
      this._interface.using(this).once("error", this._onError);
      this._interface.bind().then(() => this._startQuery()).catch((err) => this._onError(err));
      return this;
    };
    Browser.prototype.stop = function() {
      debug(`Stopping browser for "${this._id}"`);
      this._interface.removeListenersCreatedBy(this);
      this._interface.stopUsing();
      debug("Sending stop signal to active queries");
      this._offswitch.emit("stop");
      this.removeAllListeners("serviceDown");
      Object.values(this._resolvers).forEach((resolver) => resolver.stop());
      this._state = STATE.STOPPED;
      this._resolvers = {};
      this._serviceTypes = {};
    };
    Browser.prototype.list = function() {
      if (this._isWildcard) {
        return Object.values(this._serviceTypes);
      }
      return Object.values(this._resolvers).filter((resolver) => resolver.isResolved()).map((resolver) => resolver.service());
    };
    Browser.prototype._onError = function(err) {
      debug(`Error on "${this._id}", shutting down. Got: 
${err}`);
      this.stop();
      this.emit("error", err);
    };
    Browser.prototype._startQuery = function() {
      let name = misc.fqdn(this._serviceName, this._protocol, this._domain);
      if (this._subtype)
        name = misc.fqdn(this._subtype, "_sub", name);
      const question = { name, qtype: RType.PTR };
      const answerHandler = this._isWildcard ? this._addServiceType.bind(this) : this._addService.bind(this);
      new Query(this._interface, this._offswitch).add(question).on("answer", answerHandler).start();
    };
    Browser.prototype._addServiceType = function(answer) {
      const name = answer.PTRDName;
      if (this._state === STATE.STOPPED)
        return debug.v("Already stopped, ignoring");
      if (answer.ttl === 0)
        return debug.v("TTL=0, ignoring");
      if (this._serviceTypes[name])
        return debug.v("Already found, ignoring");
      debug(`Found new service type: "${name}"`);
      let { service, protocol } = misc.parse(name);
      service = service.replace(/^_/, "");
      protocol = protocol.replace(/^_/, "");
      const serviceType2 = { name: service, protocol };
      this._serviceTypes[name] = serviceType2;
      this.emit("serviceUp", serviceType2);
    };
    Browser.prototype._addService = function(answer, additionals) {
      const name = answer.PTRDName;
      if (this._state === STATE.STOPPED)
        return debug.v("Already stopped, ignoring");
      if (answer.ttl === 0)
        return debug.v("TTL=0, ignoring");
      if (this._resolvers[name])
        return debug.v("Already found, ignoring");
      debug(`Found new service: "${name}"`);
      if (!this._resolve) {
        this.emit("serviceUp", misc.parse(name).instance);
        return;
      }
      const resolver = new ServiceResolver(name, this._interface);
      this._resolvers[name] = resolver;
      resolver.once("resolved", () => {
        debug("Service up");
        if (!this._maintain) {
          resolver.stop();
          this._resolvers[name] = null;
        } else {
          resolver.once("down", () => this.emit("serviceDown", resolver.service()));
        }
        this.emit("serviceUp", resolver.service());
      });
      resolver.on("updated", () => {
        debug("Service updated");
        this.emit("serviceChanged", resolver.service());
      });
      resolver.once("down", () => {
        debug("Service down");
        delete this._resolvers[name];
      });
      resolver.start(additionals);
    };
    module.exports = Browser;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/DisposableInterface.js
var require_DisposableInterface = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/DisposableInterface.js"(exports, module) {
    "use strict";
    var os3 = __require("os");
    var dgram2 = __require("dgram");
    var NetworkInterface = require_NetworkInterface();
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var DisposableInterface = class _DisposableInterface extends NetworkInterface {
      constructor(name, addresses) {
        debug(`Creating new DisposableInterface on ${name}:`);
        super(name);
        this._addresses = addresses;
      }
      /**
       * Creates/returns DisposableInterfaces from a name or names of interfaces.
       * Always returns an array of em.
       * @static
       *
       * Ex:
       * > const interfaces = DisposableInterface.createEach('eth0');
       * > const interfaces = DisposableInterface.createEach(['eth0', 'wlan0']);
       *
       * @param  {string|string[]} args
       * @return {DisposableInterface[]}
       */
      static create(name) {
        const addresses = [{ adderss: "0.0.0.0", family: "IPv4" }];
        return name ? new _DisposableInterface(name, os3.networkInterfaces()[name]) : new _DisposableInterface("INADDR_ANY", addresses);
      }
      /**
       * Checks if the names are interfaces that exist in os.networkInterfaces()
       * @static
       *
       * @param  {string|string[]} arg - interface name/names
       * @return {boolean}
       */
      static isValidName(name) {
        if (!name || typeof name !== "string")
          return false;
        return !!~Object.keys(os3.networkInterfaces()).indexOf(name);
      }
      bind() {
        return Promise.all(this._addresses.map((addr) => this._bindSocket(addr))).then(() => {
          debug(`Interface ${this._id} now bound`);
          this._isBound = true;
        });
      }
      _bindSocket(address) {
        let isPending = true;
        const promise = new Promise((resolve, reject) => {
          const socketType = address.family === "IPv6" ? "udp6" : "udp4";
          const socket = dgram2.createSocket({ type: socketType });
          socket.on("error", (err) => {
            if (isPending)
              reject(err);
            else
              this._onError(err);
          });
          socket.on("close", () => {
            this._onError(new Error("Socket closed unexpectedly"));
          });
          socket.on("message", this._onMessage.bind(this));
          socket.on("listening", () => {
            const sinfo = socket.address();
            debug(`${this._id} listening on ${sinfo.address}:${sinfo.port}`);
            this._sockets.push(socket);
            resolve();
          });
          socket.bind({ address: address.address });
        });
        return promise.then(() => {
          isPending = false;
        });
      }
    };
    module.exports = DisposableInterface;
  }
});

// node_modules/@gravitysoftware/dnssd/lib/resolve.js
var require_resolve = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/resolve.js"(exports, module) {
    "use strict";
    var Query = require_Query();
    var ServiceResolver = require_ServiceResolver();
    var DisposableInterface = require_DisposableInterface();
    var EventEmitter12 = require_EventEmitter();
    var ValidationError = require_customError().create("ValidationError");
    var filename = __require("path").basename(__filename);
    var debug = require_debug()(`dnssd:${filename}`);
    var RType = require_constants().RType;
    function runQuery(name, qtype, options = {}) {
      debug(`Resolving ${name}, type: ${qtype}`);
      const timeout3 = options.timeout || 2e3;
      const question = { name, qtype };
      const intf = DisposableInterface.create(options.interface);
      const killswitch = new EventEmitter12();
      return new Promise((resolve, reject) => {
        function stop() {
          killswitch.emit("stop");
          intf.stop();
        }
        function sendQuery() {
          new Query(intf, killswitch).continuous(false).setTimeout(timeout3).add(question).once("answer", (answer, related) => {
            stop();
            resolve({ answer, related });
          }).once("timeout", () => {
            stop();
            reject(new Error("Resolve query timed out"));
          }).start();
        }
        intf.bind().then(sendQuery).catch(reject);
      });
    }
    function resolveAny(name, type, options = {}) {
      let qtype;
      if (typeof name !== "string") {
        throw new ValidationError("Name must be a string, got %s", typeof name);
      }
      if (!name.length) {
        throw new ValidationError("Name can't be empty");
      }
      if (typeof type === "string")
        qtype = RType[type.toUpperCase()];
      if (Number.isInteger(type))
        qtype = type;
      if (!qtype || qtype <= 0 || qtype > 65535) {
        throw new ValidationError('Unknown query type, got "%s"', type);
      }
      if (typeof options !== "object") {
        throw new ValidationError("Options must be an object, got %s", typeof options);
      }
      if (options.interface && !DisposableInterface.isValidName(options.interface)) {
        throw new ValidationError(`Interface "${options.interface}" doesn't exist`);
      }
      if (name.substr(-1) !== ".")
        name += ".";
      return runQuery(name, qtype, options);
    }
    function resolve4(name, opts) {
      return resolveAny(name, "A", opts).then((result) => result.answer.address);
    }
    function resolve6(name, opts) {
      return resolveAny(name, "AAAA", opts).then((result) => result.answer.address);
    }
    function resolveSRV(name, opts) {
      return resolveAny(name, "SRV", opts).then((result) => ({ target: result.answer.target, port: result.answer.port }));
    }
    function resolveTXT(name, opts) {
      return resolveAny(name, "TXT", opts).then((result) => ({ txt: result.answer.txt, txtRaw: result.answer.txtRaw }));
    }
    function resolveService(name, options = {}) {
      debug(`Resolving service: ${name}`);
      const timeout3 = options.timeout || 2e3;
      if (typeof name !== "string") {
        throw new ValidationError("Name must be a string, got %s", typeof name);
      }
      if (!name.length) {
        throw new ValidationError("Name can't be empty");
      }
      if (typeof options !== "object") {
        throw new ValidationError("Options must be an object, got %s", typeof options);
      }
      if (options.interface && !DisposableInterface.isValidName(options.interface)) {
        throw new ValidationError(`Interface "${options.interface}" doesn't exist`);
      }
      if (name.substr(-1) !== ".")
        name += ".";
      const intf = DisposableInterface.create(options.interface);
      const resolver = new ServiceResolver(name, intf);
      function stop() {
        resolver.stop();
        intf.stop();
      }
      function startResolver() {
        return new Promise((resolve, reject) => {
          const timer = setTimeout(() => {
            reject(new Error("Resolve service timed out"));
            stop();
          }, timeout3);
          resolver.once("resolved", () => {
            resolve(resolver.service());
            stop();
            clearTimeout(timer);
          });
          resolver.start();
        });
      }
      return intf.bind().then(startResolver);
    }
    module.exports = {
      resolve: resolveAny,
      resolve4,
      resolve6,
      resolveSRV,
      resolveTXT,
      resolveService
    };
  }
});

// node_modules/@gravitysoftware/dnssd/lib/index.js
var require_lib = __commonJS({
  "node_modules/@gravitysoftware/dnssd/lib/index.js"(exports, module) {
    "use strict";
    var Advertisement = require_Advertisement();
    var Browser = require_Browser();
    var ServiceType = require_ServiceType();
    var validate = require_validate();
    var resolve = require_resolve();
    var NetworkInterface = require_NetworkInterface();
    module.exports = {
      Advertisement,
      Browser,
      ServiceType,
      tcp: ServiceType.tcp,
      udp: ServiceType.udp,
      all: ServiceType.all,
      validate,
      resolve: resolve.resolve,
      resolveA: resolve.resolveA,
      resolveAAAA: resolve.resolveAAAA,
      resolveSRV: resolve.resolveSRV,
      resolveTXT: resolve.resolveTXT,
      resolveService: resolve.resolveService
    };
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws2, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws2.on("message", function message(msg, isBinary) {
        const data2 = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data2))
          ws2.pause();
      });
      ws2.once("error", function error3(err) {
        if (duplex.destroyed)
          return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws2.once("close", function close() {
        if (duplex.destroyed)
          return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws2.readyState === ws2.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws2.once("error", function error3(err2) {
          called = true;
          callback(err2);
        });
        ws2.once("close", function close() {
          if (!called)
            callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy)
          ws2.terminate();
      };
      duplex._final = function(callback) {
        if (ws2.readyState === ws2.CONNECTING) {
          ws2.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws2._socket === null)
          return;
        if (ws2._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted)
            duplex.destroy();
        } else {
          ws2._socket.once("finish", function finish() {
            callback();
          });
          ws2.close();
        }
      };
      duplex._read = function() {
        if (ws2.isPaused)
          ws2.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws2.readyState === ws2.CONNECTING) {
          ws2.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws2.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/constants.js
var require_constants2 = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob)
      BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
      kListener: Symbol("kListener"),
      kStatusCode: Symbol("status-code"),
      kWebSocket: Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { EMPTY_BUFFER } = require_constants2();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0)
        return EMPTY_BUFFER;
      if (list.length === 1)
        return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer2, mask) {
      for (let i = 0; i < buffer2.length; i++) {
        buffer2[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data2) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data2))
        return data2;
      let buf;
      if (data2 instanceof ArrayBuffer) {
        buf = new FastBuffer(data2);
      } else if (ArrayBuffer.isView(data2)) {
        buf = new FastBuffer(data2.buffer, data2.byteOffset, data2.byteLength);
      } else {
        buf = Buffer.from(data2);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48)
            _mask(source, mask, output, offset, length);
          else
            bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer2, mask) {
          if (buffer2.length < 32)
            _unmask(buffer2, mask);
          else
            bufferUtil.unmask(buffer2, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = Symbol("kDone");
    var kRun = Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency)
          return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants2();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = Symbol("permessage-deflate");
    var kTotalLength = Symbol("total-length");
    var kCallback = Symbol("callback");
    var kBuffers = Symbol("buffers");
    var kError = Symbol("error");
    var zlibLimiter;
    var PerMessageDeflate = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       * @param {Boolean} [isServer=false] Create the instance in either server or
       *     client mode
       * @param {Number} [maxPayload=0] The maximum allowed message length
       */
      constructor(options, isServer, maxPayload) {
        this._maxPayload = maxPayload | 0;
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._isServer = !!isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && !params.client_max_window_bits) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                const num2 = +value;
                if (!Number.isInteger(num2) || num2 < 8 || num2 > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num2;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              const num2 = +value;
              if (!Number.isInteger(num2) || num2 < 8 || num2 > 15) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = num2;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data2, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data2, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data2, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data2, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data2, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data2);
        if (fin)
          this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data3 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data3);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data2, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data2);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data3 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data3 = new FastBuffer(data3.buffer, data3.byteOffset, data3.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data3);
        });
      }
    };
    module.exports = PerMessageDeflate;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants2();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants2();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO)
          return cb();
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length)
          return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored)
          cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        const buf = this.consume(2);
        if ((buf[0] & 48) !== 0) {
          const error3 = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error3);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate.extensionName]) {
          const error3 = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error3);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error3 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error3);
            return;
          }
          if (!this._fragmented) {
            const error3 = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error3);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error3 = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error3);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error3 = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error3);
            return;
          }
          if (compressed) {
            const error3 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error3);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error3 = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error3);
            return;
          }
        } else {
          const error3 = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error3);
          return;
        }
        if (!this._fin && !this._fragmented)
          this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error3 = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error3);
            return;
          }
        } else if (this._masked) {
          const error3 = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error3);
          return;
        }
        if (this._payloadLength === 126)
          this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127)
          this._state = GET_PAYLOAD_LENGTH_64;
        else
          this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num2 = buf.readUInt32BE(0);
        if (num2 > Math.pow(2, 53 - 32) - 1) {
          const error3 = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error3);
          return;
        }
        this._payloadLength = num2 * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error3 = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error3);
            return;
          }
        }
        if (this._masked)
          this._state = GET_MASK;
        else
          this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data2 = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data2 = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data2, this._mask);
          }
        }
        if (this._opcode > 7) {
          this.controlMessage(data2, cb);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data2, cb);
          return;
        }
        if (data2.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data2);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data2, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
        perMessageDeflate.decompress(data2, this._fin, (err, buf) => {
          if (err)
            return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error3 = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error3);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO)
            this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data2;
          if (this._binaryType === "nodebuffer") {
            data2 = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data2 = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data2 = new Blob(fragments);
          } else {
            data2 = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data2, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data2, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error3 = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error3);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data2, cb) {
        if (this._opcode === 8) {
          if (data2.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data2.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error3 = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error3);
              return;
            }
            const buf = new FastBuffer(
              data2.buffer,
              data2.byteOffset + 2,
              data2.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error3 = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error3);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data2);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data2);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix2, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix2 ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var PerMessageDeflate = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants2();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data2, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data2 === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data2 = Buffer.from(data2);
            dataLength = data2.length;
          }
        } else {
          dataLength = data2.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1)
          target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask)
          return [target, data2];
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (skipMasking)
          return [target, data2];
        if (merge) {
          applyMask(data2, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data2, mask, data2, 0, dataLength);
        return [target, data2];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data2, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data2 === void 0 || !data2.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data2);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data2 === "string") {
            buf.write(data2, 2);
          } else {
            buf.set(data2, 2);
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data2, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data2 === "string") {
          byteLength = Buffer.byteLength(data2);
          readOnly = false;
        } else if (isBlob(data2)) {
          byteLength = data2.size;
          readOnly = false;
        } else {
          data2 = toBuffer(data2);
          byteLength = data2.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data2)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data2, false, options, cb]);
          } else {
            this.getBlobData(data2, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data2, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data2, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data2, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data2 === "string") {
          byteLength = Buffer.byteLength(data2);
          readOnly = false;
        } else if (isBlob(data2)) {
          byteLength = data2.size;
          readOnly = false;
        } else {
          data2 = toBuffer(data2);
          byteLength = data2.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data2)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data2, false, options, cb]);
          } else {
            this.getBlobData(data2, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data2, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data2, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data2, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data2 === "string") {
          byteLength = Buffer.byteLength(data2);
          readOnly = false;
        } else if (isBlob(data2)) {
          byteLength = data2.size;
          readOnly = false;
        } else {
          data2 = toBuffer(data2);
          byteLength = data2.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin)
          this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data2)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data2, this._compress, opts, cb]);
          } else {
            this.getBlobData(data2, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data2, this._compress, opts, cb]);
        } else {
          this.dispatch(data2, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data2 = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data2, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data2, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data2, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data2, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data2, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {Buffer[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function")
        cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function")
          callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants2();
    var kCode = Symbol("kCode");
    var kData = Symbol("kData");
    var kError = Symbol("kError");
    var kMessage = Symbol("kMessage");
    var kReason = Symbol("kReason");
    var kTarget = Symbol("kTarget");
    var kType = Symbol("kType");
    var kWasClean = Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data2, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data2 : data2.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error3) {
            const event = new ErrorEvent("error", {
              error: error3,
              message: error3.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0)
        dest[name] = [elem];
      else
        dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1)
              start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1)
              end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1)
              end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1)
              start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1)
              end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1)
              end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1)
              start = i;
            else if (!mustUnescape)
              mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1)
                start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1)
              start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1)
              end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1)
              end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1)
        end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension) => {
        let configurations = extensions[extension];
        if (!Array.isArray(configurations))
          configurations = [configurations];
        return configurations.map((params) => {
          return [extension].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values))
                values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter12 = __require("events");
    var https = __require("https");
    var http = __require("http");
    var net2 = __require("net");
    var tls = __require("tls");
    var { randomBytes, createHash } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants2();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var closeTimeout = 30 * 1e3;
    var kAborted = Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket3 = class _WebSocket extends EventEmitter12 {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            protocols = [];
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              protocols = [];
            } else {
              protocols = [protocols];
            }
          }
          initAsClient(this, address, protocols, options);
        } else {
          this._autoPong = options.autoPong;
          this._isServer = true;
        }
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type))
          return;
        this._binaryType = type;
        if (this._receiver)
          this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket)
          return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout)
          socket.setTimeout(0);
        if (socket.setNoDelay)
          socket.setNoDelay();
        if (head.length > 0)
          socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate.extensionName]) {
          this._extensions[PerMessageDeflate.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data2) {
        if (this.readyState === _WebSocket.CLOSED)
          return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._readyState = _WebSocket.CLOSING;
        this._sender.close(code, data2, !this._isServer, (err) => {
          if (err)
            return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data2, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data2 === "function") {
          cb = data2;
          data2 = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data2 === "number")
          data2 = data2.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data2, cb);
          return;
        }
        if (mask === void 0)
          mask = !this._isServer;
        this._sender.ping(data2 || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data2, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data2 === "function") {
          cb = data2;
          data2 = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data2 === "number")
          data2 = data2.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data2, cb);
          return;
        }
        if (mask === void 0)
          mask = !this._isServer;
        this._sender.pong(data2 || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain)
          this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data2, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data2 === "number")
          data2 = data2.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data2, cb);
          return;
        }
        const opts = {
          binary: typeof data2 !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data2 || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED)
          return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket3, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket3.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket3, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket3.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket3, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket3.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket3, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket3.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket3.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket3.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute])
              return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function")
            return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket3.prototype.addEventListener = addEventListener;
    WebSocket3.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket3;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        protocolVersion: protocolVersions[1],
        maxPayload: 100 * 1024 * 1024,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      websocket._autoPong = opts.autoPong;
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch (e) {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:") {
        parsedUrl.protocol = "ws:";
      } else if (parsedUrl.protocol === "https:") {
        parsedUrl.protocol = "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate(
          opts.perMessageDeflate !== true ? opts.perMessageDeflate : {},
          false,
          opts.maxPayload
        );
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        opts.auth = `${parsedUrl.username}:${parsedUrl.password}`;
      }
      if (isIpcUrl) {
        const parts = opts.path.split(":");
        opts.socketPath = parts[0];
        opts.path = parts[1];
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost)
              delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        req = websocket._req = request(opts);
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted])
          return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location2 = res.headers.location;
        const statusCode = res.statusCode;
        if (location2 && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location2, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location2}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket3.CONNECTING)
          return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt)
          websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket3.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net2.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net2.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket3.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data2, cb) {
      if (data2) {
        const length = isBlob(data2) ? data2.size : toBuffer(data2).length;
        if (websocket._socket)
          websocket._sender._bufferedBytes += length;
        else
          websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeMessage = reason;
      websocket._closeCode = code;
      if (websocket._socket[kWebSocket] === void 0)
        return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005)
        websocket.close();
      else
        websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused)
        websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data2, isBinary) {
      this[kWebSocket].emit("message", data2, isBinary);
    }
    function receiverOnPing(data2) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong)
        websocket.pong(data2, !this._isServer, NOOP);
      websocket.emit("ping", data2);
    }
    function receiverOnPong(data2) {
      this[kWebSocket].emit("pong", data2);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket3.CLOSED)
        return;
      if (websocket.readyState === WebSocket3.OPEN) {
        websocket._readyState = WebSocket3.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket3.CLOSING;
      let chunk;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && (chunk = websocket._socket.read()) !== null) {
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket3.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket3.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1)
            start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1)
            end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1)
            end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter12 = __require("events");
    var http = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension = require_extension();
    var PerMessageDeflate = require_permessage_deflate();
    var subprotocol = require_subprotocol();
    var WebSocket3 = require_websocket();
    var { GUID, kWebSocket } = require_constants2();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter12 {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket3,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true)
          options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server)
          return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb)
          this.once("close", cb);
        if (this._state === CLOSING)
          return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path)
            return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version2 = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version2 !== 8 && version2 !== 13) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate(
            this.options.perMessageDeflate,
            true,
            this.options.maxPayload
          );
          try {
            const offers = extension.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate.extensionName]);
              extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version2 === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info))
            return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable)
          return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING)
          return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws2 = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws2._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate.extensionName]) {
          const params = extensions[PerMessageDeflate.extensionName].params;
          const value = extension.format({
            [PerMessageDeflate.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws2._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws2.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws2);
          ws2.on("close", () => {
            this.clients.delete(ws2);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws2, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map))
        server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message);
      }
    }
  }
});

// node_modules/ws/wrapper.mjs
var wrapper_exports = {};
__export(wrapper_exports, {
  Receiver: () => import_receiver.default,
  Sender: () => import_sender.default,
  WebSocket: () => import_websocket.default,
  WebSocketServer: () => import_websocket_server.default,
  createWebSocketStream: () => import_stream.default,
  default: () => wrapper_default
});
var import_stream, import_receiver, import_sender, import_websocket, import_websocket_server, wrapper_default;
var init_wrapper = __esm({
  "node_modules/ws/wrapper.mjs"() {
    import_stream = __toESM(require_stream(), 1);
    import_receiver = __toESM(require_receiver(), 1);
    import_sender = __toESM(require_sender(), 1);
    import_websocket = __toESM(require_websocket(), 1);
    import_websocket_server = __toESM(require_websocket_server(), 1);
    wrapper_default = import_websocket.default;
  }
});

// node_modules/is-buffer/index.js
var require_is_buffer = __commonJS({
  "node_modules/is-buffer/index.js"(exports, module) {
    module.exports = function(obj) {
      return obj != null && (isBuffer(obj) || isSlowBuffer(obj) || !!obj._isBuffer);
    };
    function isBuffer(obj) {
      return !!obj.constructor && typeof obj.constructor.isBuffer === "function" && obj.constructor.isBuffer(obj);
    }
    function isSlowBuffer(obj) {
      return typeof obj.readFloatLE === "function" && typeof obj.slice === "function" && isBuffer(obj.slice(0, 0));
    }
  }
});

// node_modules/kind-of/index.js
var require_kind_of = __commonJS({
  "node_modules/kind-of/index.js"(exports, module) {
    var isBuffer = require_is_buffer();
    var toString = Object.prototype.toString;
    module.exports = function kindOf(val) {
      if (typeof val === "undefined") {
        return "undefined";
      }
      if (val === null) {
        return "null";
      }
      if (val === true || val === false || val instanceof Boolean) {
        return "boolean";
      }
      if (typeof val === "string" || val instanceof String) {
        return "string";
      }
      if (typeof val === "number" || val instanceof Number) {
        return "number";
      }
      if (typeof val === "function" || val instanceof Function) {
        return "function";
      }
      if (typeof Array.isArray !== "undefined" && Array.isArray(val)) {
        return "array";
      }
      if (val instanceof RegExp) {
        return "regexp";
      }
      if (val instanceof Date) {
        return "date";
      }
      var type = toString.call(val);
      if (type === "[object RegExp]") {
        return "regexp";
      }
      if (type === "[object Date]") {
        return "date";
      }
      if (type === "[object Arguments]") {
        return "arguments";
      }
      if (type === "[object Error]") {
        return "error";
      }
      if (isBuffer(val)) {
        return "buffer";
      }
      if (type === "[object Set]") {
        return "set";
      }
      if (type === "[object WeakSet]") {
        return "weakset";
      }
      if (type === "[object Map]") {
        return "map";
      }
      if (type === "[object WeakMap]") {
        return "weakmap";
      }
      if (type === "[object Symbol]") {
        return "symbol";
      }
      if (type === "[object Int8Array]") {
        return "int8array";
      }
      if (type === "[object Uint8Array]") {
        return "uint8array";
      }
      if (type === "[object Uint8ClampedArray]") {
        return "uint8clampedarray";
      }
      if (type === "[object Int16Array]") {
        return "int16array";
      }
      if (type === "[object Uint16Array]") {
        return "uint16array";
      }
      if (type === "[object Int32Array]") {
        return "int32array";
      }
      if (type === "[object Uint32Array]") {
        return "uint32array";
      }
      if (type === "[object Float32Array]") {
        return "float32array";
      }
      if (type === "[object Float64Array]") {
        return "float64array";
      }
      return "object";
    };
  }
});

// node_modules/rename-keys/index.js
var require_rename_keys = __commonJS({
  "node_modules/rename-keys/index.js"(exports, module) {
    (function() {
      "use strict";
      function rename(obj, fn) {
        if (typeof fn !== "function") {
          return obj;
        }
        var res = {};
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            res[fn(key, obj[key]) || key] = obj[key];
          }
        }
        return res;
      }
      if (typeof module !== "undefined" && module.exports) {
        module.exports = rename;
      } else {
        if (typeof define === "function" && define.amd) {
          define([], function() {
            return rename;
          });
        } else {
          window.rename = rename;
        }
      }
    })();
  }
});

// node_modules/deep-rename-keys/index.js
var require_deep_rename_keys = __commonJS({
  "node_modules/deep-rename-keys/index.js"(exports, module) {
    "use strict";
    var typeOf = require_kind_of();
    var rename = require_rename_keys();
    module.exports = function renameDeep(obj, cb) {
      var type = typeOf(obj);
      if (type !== "object" && type !== "array") {
        throw new Error("expected an object");
      }
      var res = [];
      if (type === "object") {
        obj = rename(obj, cb);
        res = {};
      }
      for (var key in obj) {
        if (obj.hasOwnProperty(key)) {
          var val = obj[key];
          if (typeOf(val) === "object" || typeOf(val) === "array") {
            res[key] = renameDeep(val, cb);
          } else {
            res[key] = val;
          }
        }
      }
      return res;
    };
  }
});

// node_modules/eventemitter3/index.js
var require_eventemitter3 = __commonJS({
  "node_modules/eventemitter3/index.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    var prefix2 = "~";
    function Events2() {
    }
    if (Object.create) {
      Events2.prototype = /* @__PURE__ */ Object.create(null);
      if (!new Events2().__proto__)
        prefix2 = false;
    }
    function EE(fn, context, once) {
      this.fn = fn;
      this.context = context;
      this.once = once || false;
    }
    function EventEmitter12() {
      this._events = new Events2();
      this._eventsCount = 0;
    }
    EventEmitter12.prototype.eventNames = function eventNames() {
      var names = [], events2, name;
      if (this._eventsCount === 0)
        return names;
      for (name in events2 = this._events) {
        if (has.call(events2, name))
          names.push(prefix2 ? name.slice(1) : name);
      }
      if (Object.getOwnPropertySymbols) {
        return names.concat(Object.getOwnPropertySymbols(events2));
      }
      return names;
    };
    EventEmitter12.prototype.listeners = function listeners(event, exists) {
      var evt = prefix2 ? prefix2 + event : event, available = this._events[evt];
      if (exists)
        return !!available;
      if (!available)
        return [];
      if (available.fn)
        return [available.fn];
      for (var i = 0, l = available.length, ee = new Array(l); i < l; i++) {
        ee[i] = available[i].fn;
      }
      return ee;
    };
    EventEmitter12.prototype.emit = function emit2(event, a1, a2, a3, a4, a5) {
      var evt = prefix2 ? prefix2 + event : event;
      if (!this._events[evt])
        return false;
      var listeners = this._events[evt], len = arguments.length, args, i;
      if (listeners.fn) {
        if (listeners.once)
          this.removeListener(event, listeners.fn, void 0, true);
        switch (len) {
          case 1:
            return listeners.fn.call(listeners.context), true;
          case 2:
            return listeners.fn.call(listeners.context, a1), true;
          case 3:
            return listeners.fn.call(listeners.context, a1, a2), true;
          case 4:
            return listeners.fn.call(listeners.context, a1, a2, a3), true;
          case 5:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
          case 6:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
        }
        for (i = 1, args = new Array(len - 1); i < len; i++) {
          args[i - 1] = arguments[i];
        }
        listeners.fn.apply(listeners.context, args);
      } else {
        var length = listeners.length, j;
        for (i = 0; i < length; i++) {
          if (listeners[i].once)
            this.removeListener(event, listeners[i].fn, void 0, true);
          switch (len) {
            case 1:
              listeners[i].fn.call(listeners[i].context);
              break;
            case 2:
              listeners[i].fn.call(listeners[i].context, a1);
              break;
            case 3:
              listeners[i].fn.call(listeners[i].context, a1, a2);
              break;
            case 4:
              listeners[i].fn.call(listeners[i].context, a1, a2, a3);
              break;
            default:
              if (!args)
                for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
              listeners[i].fn.apply(listeners[i].context, args);
          }
        }
      }
      return true;
    };
    EventEmitter12.prototype.on = function on(event, fn, context) {
      var listener = new EE(fn, context || this), evt = prefix2 ? prefix2 + event : event;
      if (!this._events[evt])
        this._events[evt] = listener, this._eventsCount++;
      else if (!this._events[evt].fn)
        this._events[evt].push(listener);
      else
        this._events[evt] = [this._events[evt], listener];
      return this;
    };
    EventEmitter12.prototype.once = function once(event, fn, context) {
      var listener = new EE(fn, context || this, true), evt = prefix2 ? prefix2 + event : event;
      if (!this._events[evt])
        this._events[evt] = listener, this._eventsCount++;
      else if (!this._events[evt].fn)
        this._events[evt].push(listener);
      else
        this._events[evt] = [this._events[evt], listener];
      return this;
    };
    EventEmitter12.prototype.removeListener = function removeListener(event, fn, context, once) {
      var evt = prefix2 ? prefix2 + event : event;
      if (!this._events[evt])
        return this;
      if (!fn) {
        if (--this._eventsCount === 0)
          this._events = new Events2();
        else
          delete this._events[evt];
        return this;
      }
      var listeners = this._events[evt];
      if (listeners.fn) {
        if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
          if (--this._eventsCount === 0)
            this._events = new Events2();
          else
            delete this._events[evt];
        }
      } else {
        for (var i = 0, events2 = [], length = listeners.length; i < length; i++) {
          if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
            events2.push(listeners[i]);
          }
        }
        if (events2.length)
          this._events[evt] = events2.length === 1 ? events2[0] : events2;
        else if (--this._eventsCount === 0)
          this._events = new Events2();
        else
          delete this._events[evt];
      }
      return this;
    };
    EventEmitter12.prototype.removeAllListeners = function removeAllListeners(event) {
      var evt;
      if (event) {
        evt = prefix2 ? prefix2 + event : event;
        if (this._events[evt]) {
          if (--this._eventsCount === 0)
            this._events = new Events2();
          else
            delete this._events[evt];
        }
      } else {
        this._events = new Events2();
        this._eventsCount = 0;
      }
      return this;
    };
    EventEmitter12.prototype.off = EventEmitter12.prototype.removeListener;
    EventEmitter12.prototype.addListener = EventEmitter12.prototype.on;
    EventEmitter12.prototype.setMaxListeners = function setMaxListeners() {
      return this;
    };
    EventEmitter12.prefixed = prefix2;
    EventEmitter12.EventEmitter = EventEmitter12;
    if ("undefined" !== typeof module) {
      module.exports = EventEmitter12;
    }
  }
});

// node_modules/xml-lexer/dist/lexer.js
var require_lexer = __commonJS({
  "node_modules/xml-lexer/dist/lexer.js"(exports, module) {
    "use strict";
    function _defineProperty(obj, key, value) {
      if (key in obj) {
        Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
      } else {
        obj[key] = value;
      }
      return obj;
    }
    var EventEmitter12 = require_eventemitter3();
    var noop2 = function noop3() {
    };
    var State = {
      data: "state-data",
      cdata: "state-cdata",
      tagBegin: "state-tag-begin",
      tagName: "state-tag-name",
      tagEnd: "state-tag-end",
      attributeNameStart: "state-attribute-name-start",
      attributeName: "state-attribute-name",
      attributeNameEnd: "state-attribute-name-end",
      attributeValueBegin: "state-attribute-value-begin",
      attributeValue: "state-attribute-value"
    };
    var Action2 = {
      lt: "action-lt",
      gt: "action-gt",
      space: "action-space",
      equal: "action-equal",
      quote: "action-quote",
      slash: "action-slash",
      char: "action-char",
      error: "action-error"
    };
    var Type = {
      text: "text",
      openTag: "open-tag",
      closeTag: "close-tag",
      attributeName: "attribute-name",
      attributeValue: "attribute-value"
    };
    var charToAction = {
      " ": Action2.space,
      "	": Action2.space,
      "\n": Action2.space,
      "\r": Action2.space,
      "<": Action2.lt,
      ">": Action2.gt,
      '"': Action2.quote,
      "'": Action2.quote,
      "=": Action2.equal,
      "/": Action2.slash
    };
    var getAction = function getAction2(char) {
      return charToAction[char] || Action2.char;
    };
    var create = function create2(options) {
      var _State$data, _State$tagBegin, _State$tagName, _State$tagEnd, _State$attributeNameS, _State$attributeName, _State$attributeNameE, _State$attributeValue, _State$attributeValue2, _lexer$stateMachine;
      options = Object.assign({ debug: false }, options);
      var lexer = new EventEmitter12();
      var state = State.data;
      var data2 = "";
      var tagName = "";
      var attrName = "";
      var attrValue = "";
      var isClosing = "";
      var openingQuote = "";
      var emit2 = function emit3(type, value) {
        if (tagName[0] === "?" || tagName[0] === "!") {
          return;
        }
        var event = { type, value };
        if (options.debug) {
          console.log("emit:", event);
        }
        lexer.emit("data", event);
      };
      lexer.stateMachine = (_lexer$stateMachine = {}, _defineProperty(_lexer$stateMachine, State.data, (_State$data = {}, _defineProperty(_State$data, Action2.lt, function() {
        if (data2.trim()) {
          emit2(Type.text, data2);
        }
        tagName = "";
        isClosing = false;
        state = State.tagBegin;
      }), _defineProperty(_State$data, Action2.char, function(char) {
        data2 += char;
      }), _State$data)), _defineProperty(_lexer$stateMachine, State.cdata, _defineProperty({}, Action2.char, function(char) {
        data2 += char;
        if (data2.substr(-3) === "]]>") {
          emit2(Type.text, data2.slice(0, -3));
          data2 = "";
          state = State.data;
        }
      })), _defineProperty(_lexer$stateMachine, State.tagBegin, (_State$tagBegin = {}, _defineProperty(_State$tagBegin, Action2.space, noop2), _defineProperty(_State$tagBegin, Action2.char, function(char) {
        tagName = char;
        state = State.tagName;
      }), _defineProperty(_State$tagBegin, Action2.slash, function() {
        tagName = "";
        isClosing = true;
      }), _State$tagBegin)), _defineProperty(_lexer$stateMachine, State.tagName, (_State$tagName = {}, _defineProperty(_State$tagName, Action2.space, function() {
        if (isClosing) {
          state = State.tagEnd;
        } else {
          state = State.attributeNameStart;
          emit2(Type.openTag, tagName);
        }
      }), _defineProperty(_State$tagName, Action2.gt, function() {
        if (isClosing) {
          emit2(Type.closeTag, tagName);
        } else {
          emit2(Type.openTag, tagName);
        }
        data2 = "";
        state = State.data;
      }), _defineProperty(_State$tagName, Action2.slash, function() {
        state = State.tagEnd;
        emit2(Type.openTag, tagName);
      }), _defineProperty(_State$tagName, Action2.char, function(char) {
        tagName += char;
        if (tagName === "![CDATA[") {
          state = State.cdata;
          data2 = "";
          tagName = "";
        }
      }), _State$tagName)), _defineProperty(_lexer$stateMachine, State.tagEnd, (_State$tagEnd = {}, _defineProperty(_State$tagEnd, Action2.gt, function() {
        emit2(Type.closeTag, tagName);
        data2 = "";
        state = State.data;
      }), _defineProperty(_State$tagEnd, Action2.char, noop2), _State$tagEnd)), _defineProperty(_lexer$stateMachine, State.attributeNameStart, (_State$attributeNameS = {}, _defineProperty(_State$attributeNameS, Action2.char, function(char) {
        attrName = char;
        state = State.attributeName;
      }), _defineProperty(_State$attributeNameS, Action2.gt, function() {
        data2 = "";
        state = State.data;
      }), _defineProperty(_State$attributeNameS, Action2.space, noop2), _defineProperty(_State$attributeNameS, Action2.slash, function() {
        isClosing = true;
        state = State.tagEnd;
      }), _State$attributeNameS)), _defineProperty(_lexer$stateMachine, State.attributeName, (_State$attributeName = {}, _defineProperty(_State$attributeName, Action2.space, function() {
        state = State.attributeNameEnd;
      }), _defineProperty(_State$attributeName, Action2.equal, function() {
        emit2(Type.attributeName, attrName);
        state = State.attributeValueBegin;
      }), _defineProperty(_State$attributeName, Action2.gt, function() {
        attrValue = "";
        emit2(Type.attributeName, attrName);
        emit2(Type.attributeValue, attrValue);
        data2 = "";
        state = State.data;
      }), _defineProperty(_State$attributeName, Action2.slash, function() {
        isClosing = true;
        attrValue = "";
        emit2(Type.attributeName, attrName);
        emit2(Type.attributeValue, attrValue);
        state = State.tagEnd;
      }), _defineProperty(_State$attributeName, Action2.char, function(char) {
        attrName += char;
      }), _State$attributeName)), _defineProperty(_lexer$stateMachine, State.attributeNameEnd, (_State$attributeNameE = {}, _defineProperty(_State$attributeNameE, Action2.space, noop2), _defineProperty(_State$attributeNameE, Action2.equal, function() {
        emit2(Type.attributeName, attrName);
        state = State.attributeValueBegin;
      }), _defineProperty(_State$attributeNameE, Action2.gt, function() {
        attrValue = "";
        emit2(Type.attributeName, attrName);
        emit2(Type.attributeValue, attrValue);
        data2 = "";
        state = State.data;
      }), _defineProperty(_State$attributeNameE, Action2.char, function(char) {
        attrValue = "";
        emit2(Type.attributeName, attrName);
        emit2(Type.attributeValue, attrValue);
        attrName = char;
        state = State.attributeName;
      }), _State$attributeNameE)), _defineProperty(_lexer$stateMachine, State.attributeValueBegin, (_State$attributeValue = {}, _defineProperty(_State$attributeValue, Action2.space, noop2), _defineProperty(_State$attributeValue, Action2.quote, function(char) {
        openingQuote = char;
        attrValue = "";
        state = State.attributeValue;
      }), _defineProperty(_State$attributeValue, Action2.gt, function() {
        attrValue = "";
        emit2(Type.attributeValue, attrValue);
        data2 = "";
        state = State.data;
      }), _defineProperty(_State$attributeValue, Action2.char, function(char) {
        openingQuote = "";
        attrValue = char;
        state = State.attributeValue;
      }), _State$attributeValue)), _defineProperty(_lexer$stateMachine, State.attributeValue, (_State$attributeValue2 = {}, _defineProperty(_State$attributeValue2, Action2.space, function(char) {
        if (openingQuote) {
          attrValue += char;
        } else {
          emit2(Type.attributeValue, attrValue);
          state = State.attributeNameStart;
        }
      }), _defineProperty(_State$attributeValue2, Action2.quote, function(char) {
        if (openingQuote === char) {
          emit2(Type.attributeValue, attrValue);
          state = State.attributeNameStart;
        } else {
          attrValue += char;
        }
      }), _defineProperty(_State$attributeValue2, Action2.gt, function(char) {
        if (openingQuote) {
          attrValue += char;
        } else {
          emit2(Type.attributeValue, attrValue);
          data2 = "";
          state = State.data;
        }
      }), _defineProperty(_State$attributeValue2, Action2.slash, function(char) {
        if (openingQuote) {
          attrValue += char;
        } else {
          emit2(Type.attributeValue, attrValue);
          isClosing = true;
          state = State.tagEnd;
        }
      }), _defineProperty(_State$attributeValue2, Action2.char, function(char) {
        attrValue += char;
      }), _State$attributeValue2)), _lexer$stateMachine);
      var step = function step2(char) {
        if (options.debug) {
          console.log(state, char);
        }
        var actions = lexer.stateMachine[state];
        var action = actions[getAction(char)] || actions[Action2.error] || actions[Action2.char];
        action(char);
      };
      lexer.write = function(str) {
        var len = str.length;
        for (var i = 0; i < len; i++) {
          step(str[i]);
        }
      };
      return lexer;
    };
    module.exports = {
      State,
      Action: Action2,
      Type,
      create
    };
  }
});

// node_modules/xml-reader/dist/reader.js
var require_reader = __commonJS({
  "node_modules/xml-reader/dist/reader.js"(exports, module) {
    "use strict";
    var EventEmitter12 = require_eventemitter3();
    var Lexer = require_lexer();
    var Type = Lexer.Type;
    var NodeType = {
      element: "element",
      text: "text"
    };
    var createNode = function createNode2(params) {
      return Object.assign({
        name: "",
        type: NodeType.element,
        value: "",
        parent: null,
        attributes: {},
        children: []
      }, params);
    };
    var create = function create2(options) {
      options = Object.assign({
        stream: false,
        parentNodes: true,
        doneEvent: "done",
        tagPrefix: "tag:",
        emitTopLevelOnly: false,
        debug: false
      }, options);
      var lexer = void 0, rootNode = void 0, current = void 0, attrName = void 0;
      var reader = new EventEmitter12();
      var handleLexerData = function handleLexerData2(data2) {
        switch (data2.type) {
          case Type.openTag:
            if (current === null) {
              current = rootNode;
              current.name = data2.value;
            } else {
              var node = createNode({
                name: data2.value,
                parent: current
              });
              current.children.push(node);
              current = node;
            }
            break;
          case Type.closeTag:
            var parent = current.parent;
            if (!options.parentNodes) {
              current.parent = null;
            }
            if (current.name !== data2.value) {
              break;
            }
            if (options.stream && parent === rootNode) {
              rootNode.children = [];
              current.parent = null;
            }
            if (!options.emitTopLevelOnly || parent === rootNode) {
              reader.emit(options.tagPrefix + current.name, current);
              reader.emit("tag", current.name, current);
            }
            if (current === rootNode) {
              lexer.removeAllListeners("data");
              reader.emit(options.doneEvent, current);
              rootNode = null;
            }
            current = parent;
            break;
          case Type.text:
            if (current) {
              current.children.push(createNode({
                type: NodeType.text,
                value: data2.value,
                parent: options.parentNodes ? current : null
              }));
            }
            break;
          case Type.attributeName:
            attrName = data2.value;
            current.attributes[attrName] = "";
            break;
          case Type.attributeValue:
            current.attributes[attrName] = data2.value;
            break;
        }
      };
      reader.reset = function() {
        lexer = Lexer.create({ debug: options.debug });
        lexer.on("data", handleLexerData);
        rootNode = createNode();
        current = null;
        attrName = "";
        reader.parse = lexer.write;
      };
      reader.reset();
      return reader;
    };
    var parseSync = function parseSync2(xml, options) {
      options = Object.assign({}, options, { stream: false, tagPrefix: ":" });
      var reader = create(options);
      var res = void 0;
      reader.on("done", function(ast) {
        res = ast;
      });
      reader.parse(xml);
      return res;
    };
    module.exports = {
      parseSync,
      create,
      NodeType
    };
  }
});

// node_modules/svgson/dist/svgson.cjs.js
var require_svgson_cjs = __commonJS({
  "node_modules/svgson/dist/svgson.cjs.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var rename = require_deep_rename_keys();
    var xmlReader = require_reader();
    var parseInput = function parseInput2(input) {
      var parsed = xmlReader.parseSync("<root>".concat(input, "</root>"), {
        parentNodes: false
      });
      var isValid = parsed.children && parsed.children.length > 0 && parsed.children.every(function(node) {
        return node.name === "svg";
      });
      if (isValid) {
        return parsed.children.length === 1 ? parsed.children[0] : parsed.children;
      } else {
        throw Error("nothing to parse");
      }
    };
    var camelize3 = function camelize4(node) {
      return rename(node, function(key) {
        if (!notCamelcase(key)) {
          return toCamelCase(key);
        }
        return key;
      });
    };
    var toCamelCase = function toCamelCase2(prop) {
      return prop.replace(/[-|:]([a-z])/gi, function(all, letter) {
        return letter.toUpperCase();
      });
    };
    var notCamelcase = function notCamelcase2(prop) {
      return /^(data|aria)(-\w+)/.test(prop);
    };
    var escapeText = function escapeText2(text) {
      if (text) {
        var str = String(text);
        return /[&<>]/.test(str) ? "<![CDATA[".concat(str.replace(/]]>/, "]]]]><![CDATA[>"), "]]>") : str;
      }
      return "";
    };
    var escapeAttr = function escapeAttr2(attr) {
      return String(attr).replace(/&/g, "&amp;").replace(/'/g, "&apos;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    };
    var svgsonSync = function svgsonSync2(input) {
      var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref$transformNode = _ref.transformNode, transformNode = _ref$transformNode === void 0 ? function(node) {
        return node;
      } : _ref$transformNode, _ref$camelcase = _ref.camelcase, camelcase = _ref$camelcase === void 0 ? false : _ref$camelcase;
      var applyFilters = function applyFilters2(input2) {
        var n;
        n = transformNode(input2);
        if (camelcase) {
          n = camelize3(n);
        }
        return n;
      };
      return applyFilters(parseInput(input));
    };
    function svgson2() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      return new Promise(function(resolve, reject) {
        try {
          var res = svgsonSync.apply(void 0, args);
          resolve(res);
        } catch (e) {
          reject(e);
        }
      });
    }
    var stringify = function stringify2(_ast) {
      var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref$transformAttr = _ref.transformAttr, transformAttr = _ref$transformAttr === void 0 ? function(key, value, escape) {
        return "".concat(key, '="').concat(escape(value), '"');
      } : _ref$transformAttr, _ref$transformNode = _ref.transformNode, transformNode = _ref$transformNode === void 0 ? function(node) {
        return node;
      } : _ref$transformNode, _ref$selfClose = _ref.selfClose, selfClose = _ref$selfClose === void 0 ? true : _ref$selfClose;
      if (Array.isArray(_ast)) {
        return _ast.map(function(ast2) {
          return stringify2(ast2, {
            transformAttr,
            selfClose,
            transformNode
          });
        }).join("");
      }
      var ast = transformNode(_ast);
      if (ast.type === "text") {
        return escapeText(ast.value);
      }
      var attributes = "";
      for (var attr in ast.attributes) {
        var attrStr = transformAttr(attr, ast.attributes[attr], escapeAttr, ast.name);
        attributes += attrStr ? " ".concat(attrStr) : "";
      }
      return ast.children && ast.children.length > 0 || !selfClose ? "<".concat(ast.name).concat(attributes, ">").concat(stringify2(ast.children, {
        transformAttr,
        transformNode,
        selfClose
      }), "</").concat(ast.name, ">") : "<".concat(ast.name).concat(attributes, "/>");
    };
    exports.default = svgson2;
    exports.parse = svgson2;
    exports.parseSync = svgsonSync;
    exports.stringify = stringify;
  }
});

// src/utils/exceptions.js
import fs from "fs";
var logFile = "__unhandledExceptions.log";
var toLocalISOString = (d) => {
  const offset = d.getTimezoneOffset() * 6e4;
  return new Date(d.getTime() - offset).toISOString().slice(0, -1);
};
var write = (msg) => {
  fs.writeFile(logFile, toLocalISOString(/* @__PURE__ */ new Date()) + "  " + msg + "\n", { "flag": "a" }, function(err) {
    if (err) {
      return console.error(err);
    }
  });
};
var toConsole = (...args) => {
  console.log(...args);
};
process.on("uncaughtException", (err) => {
  write("uncaughtException");
  toConsole("+++ Uncaught exception:", err);
});
process.on("unhandledRejection", (err) => {
  write("unhandledRejection");
  toConsole("+++ Unhandled Rejection:", err);
});
process.on("warning", (err) => {
  write("warning");
  toConsole("+++ Warning:", err);
});
process.on("uncaughtExceptionMonitor", (error3, origin) => {
  const str = `+++ uncaughtExceptionMonitor -> origin: ${origin}
${error3.message}
${error3.stack}
`;
  write(str);
  toConsole("+++ uncaughtExceptionMonitor", { error: error3, origin });
});
function crash() {
  throw new Error("Crash test");
}
function crashAsync() {
  setTimeout(() => {
    crash();
  }, 500);
}
console?.warn("+++ DEBUG: Exceptions module loaded");

// node_modules/dotenv/config.js
(function() {
  require_main().config(
    Object.assign(
      {},
      require_env_options(),
      require_cli_options()(process.argv)
    )
  );
})();

// src/lib/prototypes.js
if (!String.prototype.lox) {
  String.prototype.lox = function() {
    var a = String(this);
    try {
      a = $localizedStrings[a] || a;
    } catch (b) {
    }
    return a;
  };
}
if (!String.prototype.truncateMiddle) {
  String.prototype.truncateMiddle = function j(p = 20, o = "...") {
    if (p >= this.length) {
      return this;
    }
    var q = Math.floor(p) / 2;
    return this.substring(0, q) + o + this.substring(this.length - (p - q));
  };
}
if (!Array.prototype.findInRange) {
  Array.prototype.findInRange = function(callback, fromIndex, toIndex = 0) {
    const maxIndex = Math.min(toIndex, this.length - 1);
    for (let i = fromIndex || 0; i <= maxIndex; i++) {
      if (callback(this[i], i, this)) {
        return this[i];
      }
    }
  };
}
if (!Array.prototype.findFrom) {
  Array.prototype.findFrom = function(callback, fromIndex, numItems) {
    fromIndex = fromIndex || 0;
    return this.findInRange(callback, fromIndex, fromIndex + (numItems || this.length - fromIndex));
  };
}

// src/config.js
import fs3 from "node:fs";
import path2 from "node:path";

// src/utils/utils.js
import fs2, { readFile as rFile } from "fs";
import path from "path";
import { spawn, exec } from "child_process";
var timestamp = () => {
  const date = /* @__PURE__ */ new Date();
  return date.toISOString();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  const milliseconds = date.getMilliseconds().toString().padStart(3, "0");
  return `${hours}:${minutes}:${seconds}:${milliseconds}`;
};
var timestampString = () => {
};
timestampString.toString = function() {
  return timestamp();
};
var isToday = (s) => {
  if (false === "string")
    return false;
  const d = new Date(s);
  if (isNaN(d))
    return false;
  const targetMs = d.setHours(0, 0, 0, 0);
  const today = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0);
  return Math.abs(today - targetMs) < 864e5;
};
var url2 = new URL(import.meta.url);
var dbg = console.log.bind(console, `%c[${url2.searchParams.get("name") || "World"}] `, `color:${url2.searchParams.get("clr") || "#FF3300"}`);
var dbgConsole = (LOG_PREFIX = "DEBUG", tagClr = "#999999", type = "log", includeTimeStamp = false) => {
  if (isNaN(tagClr)) {
    if (includeTimeStamp) {
      return console[type].bind(console, ` %s %c[${LOG_PREFIX}] `, timestampString, `color:${tagClr};`);
    }
    return console[type].bind(console, `%c[${LOG_PREFIX}] `, `color:${tagClr};`);
  }
  const s = `\x1B[${tagClr}m[${LOG_PREFIX}]\x1B[0m`;
  return console[type].bind(console, s);
};
var debounce = (callback, delay = 150, leading = false, msg = "") => {
  let timer;
  return (...args) => {
    if (leading && !timer) {
      callback(...args);
      timer = setTimeout(() => {
        timer = null;
      }, delay);
      return;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
      timer = null;
    }, delay);
  };
};
var getProp = (jsn, str, defaultValue, sep = ".") => {
  const arr = str.split(sep);
  return arr.reduce((obj, key) => obj && obj.hasOwnProperty(key) && obj.key !== null ? obj[key] : defaultValue, jsn);
};
var setProp = (obj, propertyPath, value) => {
  const [head, ...rest] = propertyPath.split(".");
  if (!obj[head])
    obj[head] = {};
  !rest.length ? obj[head] = value : setProp(obj[head], rest.join("."), value);
  return obj;
};
var removeProp = (obj, propertyPath) => {
  const [head, ...rest] = propertyPath.split(".");
  if (!obj[head])
    return;
  if (!rest.length) {
    delete obj[head];
  } else {
    removeProp(obj[head], rest.join("."));
  }
  return obj;
};
var objectHelper = {
  get(what, defaultValue) {
    if (!what)
      return this;
    return this.getProp(what, defaultValue);
  },
  getProp(str, defaultValue, sep = ".") {
    return getProp(this, str, defaultValue, sep);
  },
  set(what, value) {
    if (typeof what === "object") {
      Object.entries(what).forEach(([key, value2]) => this.setProp(key, value2));
    } else if (typeof what === "string") {
      this.setProp(what, value);
    }
    return this;
  },
  setProp(propertyPath, value) {
    return setProp(this, propertyPath, value);
  },
  removeProp(propertyPath) {
    return removeProp(this, propertyPath);
  }
};
var memoize = (fn) => {
  const cache = /* @__PURE__ */ new Map();
  const cached = function(val) {
    return cache.has(val) ? cache.get(val) : cache.set(val, fn.call(this, val)) && cache.get(val);
  };
  cached.cache = cache;
  return cached;
};
var memoizeProxy = (fn) => new Proxy(fn, {
  cache: /* @__PURE__ */ new Map(),
  apply(target, thisArg, argArray) {
    let cacheKey = argArray.toString();
    if (!this.cache.has(cacheKey))
      this.cache.set(cacheKey, target.apply(thisArg, argArray));
    return this.cache.get(cacheKey);
  }
});
var isIPv4 = (address) => /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(address);
var addressOfService = (service) => {
  if (!Array.isArray(service?.addresses)) {
    console.log("Error: service.addresses is not an array", service);
    return void 0;
  }
  return service.addresses.find(isIPv4);
};
var quickProxy = (obj, onChange) => {
  return new Proxy(obj, {
    set(target, property, value, receiver) {
      const oldValue = target[property];
      target[property] = value;
      if (onChange && value !== oldValue) {
        onChange(property, value, oldValue);
      }
      return true;
    }
  });
};
var debouncedProxy = (state, emitterFn2, debounce_period = 200) => {
  let changes = [];
  if (typeof emitterFn2 !== "function") {
    console.warn("Invalid emitter function");
    emitterFn2 = () => {
    };
  }
  const __emit = (values) => {
    emitterFn2(values || state);
    changes = [];
  };
  const _emit = debounce_period > 0 ? debounce(__emit, debounce_period) : __emit;
  const proxy = quickProxy(state, (property, value, oldValue) => {
    changes.push({ property, value, oldValue });
    _emit({ state, changes });
  });
  return proxy;
};
var minmax = (v = 0, min5 = 0, max5 = 100) => Math.min(max5, Math.max(min5, v));
var cycle = (idx, max5) => idx > max5 ? 0 : idx < 0 ? max5 : idx;
var percentOfRange = (value, min5 = 0, max5 = 100) => {
  return parseInt((max5 - min5) * (value / 100) + min5);
};
var isStringWithMinimumLength = (str, minLength) => {
  return typeof str === "string" && str.length >= minLength;
};
var trimString = (s) => typeof s === "string" ? s.trim() : s;
var spliceStringByChar = (str, char) => {
  const idx = str.indexOf(char);
  return idx > -1 ? [str.slice(0, idx), str.slice(idx + 1)] : [str];
};
var capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
var camelize = (str) => str?.replace(/[_|-]./g, (m) => m[1].toUpperCase()) || str;
var utoa = (data2) => {
  return btoa(unescape(encodeURIComponent(data2)));
};
globalThis.utoa = utoa;
var randomString = (len = 8, prefix2) => (prefix2 || "") + [...Array(len)].map((i) => (~~(Math.random() * 36)).toString(36)).join("");
var randomId = (len = 2, sep = "-") => [...Array(len)].map(randomString).join(sep);
var randomColor = () => "#" + ((1 << 24) * Math.random() | 0).toString(16).padStart(6, 0);
var readJsonFile = async (filePath, inFs = fs2) => {
  return new Promise((resolve, reject) => {
    inFs.readFile(filePath, "utf8", (err, data2) => {
      if (err) {
        reject(err);
      } else {
        try {
          const json = JSON.parse(data2);
          resolve(json);
        } catch (err2) {
          reject(err2);
        }
      }
    });
  });
};
var wait = (wait2) => new Promise((fn) => setTimeout(fn, wait2));
var pSBC = (p, c0, c1, l) => {
  let r, g, b, P, f, t, h, m = Math.round, a = typeof c1 == "string";
  if (typeof p != "number" || p < -1 || p > 1 || typeof c0 != "string" || c0[0] != "r" && c0[0] != "#" || c1 && !a)
    return null;
  h = c0.length > 9, h = a ? c1.length > 9 ? true : c1 == "c" ? !h : false : h, f = pSBC.pSBCr(c0), P = p < 0, t = c1 && c1 != "c" ? pSBC.pSBCr(c1) : P ? { r: 0, g: 0, b: 0, a: -1 } : { r: 255, g: 255, b: 255, a: -1 }, p = P ? p * -1 : p, P = 1 - p;
  if (!f || !t)
    return null;
  if (l)
    r = m(P * f.r + p * t.r), g = m(P * f.g + p * t.g), b = m(P * f.b + p * t.b);
  else
    r = m((P * f.r ** 2 + p * t.r ** 2) ** 0.5), g = m((P * f.g ** 2 + p * t.g ** 2) ** 0.5), b = m((P * f.b ** 2 + p * t.b ** 2) ** 0.5);
  a = f.a, t = t.a, f = a >= 0 || t >= 0, a = f ? a < 0 ? t : t < 0 ? a : a * P + t * p : 0;
  if (h)
    return "rgb" + (f ? "a(" : "(") + r + "," + g + "," + b + (f ? "," + m(a * 1e3) / 1e3 : "") + ")";
  else
    return "#" + (4294967296 + r * 16777216 + g * 65536 + b * 256 + (f ? m(a * 255) : 0)).toString(16).slice(1, f ? void 0 : -2);
};
pSBC.pSBCr = (d) => {
  const i = parseInt;
  let n = d.length, x = {};
  if (n > 9) {
    const [r, g, b, a] = d = d.split(",");
    n = d.length;
    if (n < 3 || n > 4)
      return null;
    x.r = i(r[3] == "a" ? r.slice(5) : r.slice(4)), x.g = i(g), x.b = i(b), x.a = a ? parseFloat(a) : -1;
  } else {
    if (n == 8 || n == 6 || n < 4)
      return null;
    if (n < 6)
      d = "#" + d[1] + d[1] + d[2] + d[2] + d[3] + d[3] + (n > 4 ? d[4] + d[4] : "");
    d = i(d.slice(1), 16);
    if (n == 9 || n == 5)
      x.r = d >> 24 & 255, x.g = d >> 16 & 255, x.b = d >> 8 & 255, x.a = Math.round((d & 255) / 0.255) / 1e3;
    else
      x.r = d >> 16, x.g = d >> 8 & 255, x.b = d & 255, x.a = -1;
  }
  return x;
};
var toObject = (arr = [], key = "id") => {
  return arr.reduce((acc, item) => {
    acc[item[key]] = item;
    return acc;
  }, {});
};
var getPluginFolderPath = () => {
  const currentFolderPath = import.meta.url;
  const idx = currentFolderPath.split(path.sep).findIndex((folder) => folder.endsWith(".sdPlugin"));
  return currentFolderPath.split(path.sep).slice(0, idx + 1).join(path.sep);
};
var isInstalled = async (filePath, rootPath = getPluginFolderPath()) => {
  if (!filePath) {
    console.error("No file path provided!");
    return Promise.resolve(false);
  }
  return fs2.promises.access(path.join(filePath, rootPath)).then(() => true).catch(() => false);
};
var isAFolder = async (folderPath) => {
  return fs2.promises.stat(folderPath).then((stat) => stat.isDirectory()).catch(() => false);
};
var openFolder = (folderPath, callback) => {
  if (!folderPath) {
    return;
  }
  if (!fs2.existsSync(folderPath)) {
    dbg("Folder does not exist:", folderPath);
    return;
  }
  ;
  if (!fs2.lstatSync(folderPath).isDirectory()) {
    dbg("Not a folder:", folderPath);
    return;
  }
  isAFolder(folderPath).then((isFolder) => {
    if (!isFolder) {
      dbg("Not a folder:", folderPath);
      return;
    }
    let command = process.platform === "win32" ? "explorer" : "open";
    return exec(`${command} "${folderPath}"`, callback);
  });
};

// src/config.js
var data;
var error2;
var configFiles = ["./config.json", "../config.json"];
var dirName = process.cwd();
for (let configFile of configFiles) {
  const f = path2.resolve(dirName, configFile);
  if (fs3.existsSync(f)) {
    data = fs3.readFileSync(f, "utf8");
    break;
  } else {
    console.log("Config file not found: " + f);
    error2 = new Error("CONFIG file not found" + f);
  }
}
var config = {
  error: error2
};
if (data) {
  try {
    const jsn = JSON.parse(data);
    Object.assign(config, jsn);
  } catch (e) {
    error2 = new Error("CONFIG is not JSON", { cause: e });
  }
} else {
  error2 = new Error("CONFIG is empty or not found");
}
Object.setPrototypeOf(config, objectHelper);
if (error2) {
  console.log("config", config, error2);
}

// src/utils/ELGPingService.js
import net from "net";
var timeSince = (start) => (Number(process.hrtime.bigint() - start) * 1e-6).toFixed(2);
var isIPv42 = (address) => /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(address);
var activePings = {};
function pingWithOptions(options, callback) {
  if (typeof options !== "object") {
    options = { address: options };
  }
  if (!options?.address) {
    if (Array.isArray(options.addresses)) {
      options.address = options.addresses.find(isIPv42);
    }
  }
  return ping(options.address, options, callback);
}
async function ping(addr, options, callback) {
  let { address, port: port2, host, timeout: timeout3 } = options;
  address = addr || host || "127.0.0.1";
  port2 = parseInt(port2 ?? 80);
  timeout3 = parseInt(timeout3 || 5e3);
  const id = `${address}:${port2}`;
  if (activePings.hasOwnProperty(id)) {
    return activePings[id];
  }
  const promisedPing = new Promise((resolve) => {
    const socket = new net.Socket();
    const start = process.hrtime.bigint();
    const returnResolved = (result) => {
      if (callback && typeof callback === "function")
        callback(result);
      resolve(result);
      delete activePings[id];
    };
    const finalize = (ok, err = null, timedout = false) => {
      socket.destroy();
      returnResolved({
        time: `${timeSince(start)} ms`,
        address,
        host,
        port: port2,
        ok,
        err,
        timedout
      });
    };
    socket.connect(port2, address, () => {
      finalize(true);
    });
    socket.on("error", (e) => {
      finalize(false, e);
    });
    socket.setTimeout(timeout3, () => {
      finalize(false, { message: "Ping Timeout" }, true);
    });
  });
  activePings[id] = promisedPing;
  return promisedPing;
}

// src/utils/ELGDevicePinger.js
var DevicePinger = class {
  interval = null;
  _updateTimer = 5e3;
  _callback = null;
  response = {
    ok: false,
    err: {
      message: ""
    }
  };
  constructor(options) {
    this.options = options;
    if (!options.address)
      throw new Error("DevicePinger: address is required");
    if (options.updateTimer > 0)
      this._updateTimer = options.updateTimer;
  }
  async monitor(options = this.options) {
    return this.response = await pingWithOptions(options);
  }
  async probe(cb) {
    const tempOptions = { ...this.options, timeout: this.options.initialTimeout || 500 };
    const response = await pingWithOptions(tempOptions);
    if (cb && typeof cb === "function")
      cb(response);
    return response;
  }
  get isAlive() {
    return this.response.ok == true;
  }
  get error() {
    return this.response.err;
  }
  get updateTimer() {
    return this._updateTimer;
  }
  set updateTimer(value) {
    if (value !== this._updateTimer) {
      this._updateTimer = value;
    }
  }
  restart() {
    if (this.interval) {
      console.log("DevicePinger: restarting", this.options);
      this.stop();
      this.start(this._callback);
    }
    ;
  }
  async start(cb) {
    if (this.interval)
      return;
    this._callback = cb;
    if (this.options.initialTimeout) {
      const tempOptions = { ...this.options, timeout: this.options.initialTimeout };
      const response = await this.monitor(tempOptions);
      if (cb && typeof cb === "function")
        cb(response);
    }
    this.interval = setInterval(() => {
      this.monitor().then((response) => {
        if (cb && typeof cb === "function")
          cb(response);
      });
    }, this.updateTimer);
  }
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
};

// src/utils/QuickLogger.js
import path3 from "node:path";
import fs4 from "node:fs";
import { EOL } from "node:os";

// config_quicklogger.json
var config_quicklogger_default = {
  _info: "use the 'use' property to enable logging and define your loggers.",
  _info_showMatches: "set to true to only apply dbg to the found matches, false to hide found matches.",
  use: "noclientrequests",
  showMatches: false,
  includeTimeStamps: true,
  logToFile: true,
  empty: {},
  padElements: 24,
  noclientrequests: {
    xxPhilipsHueClient: "startsWith",
    PhilipsHueMessageParser: "startsWith",
    Discovery: "startsWith"
  },
  logbridge2: {
    "001788fffe21beba": "includes",
    "ping monitor": "includes",
    PhilipsHue: "eq",
    TextScrollerAction: "startsWith"
  },
  loggers: {
    ToggleAction: "startsWith",
    AdjustBrightnessAction: "startsWith",
    TextScrollerAction: "startsWith",
    Registration: "startsWith",
    PhilipsHue: "eq",
    "index.js": "startsWith"
  },
  loggers2: {
    "AdjustBrightnessAction 37c2b7806f9024b638388a6f095b2bf9": "startsWith",
    PhilipsHueBridge: "startsWith",
    PhilipsHueClient: "startsWith"
  },
  loggersForTesting: {
    PhilipsHueAction: "debug",
    ToggleAction: "startsWith",
    "PhilipsHueBridge ecb5fafffe907972": "debug",
    StreamDeckAction: "debug",
    QuickLogger: "debug",
    AdjustBrightnessAction: "startsWith",
    ecb5fafffe907972: "endsWith",
    nigeriaPhone: "regex : ^(\\+?234|0)[789]\\d{9}$",
    someCharacters: "regex : \\bignoreme\\b",
    weekdays: "regex:^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)",
    elgato: "regex:^(https?://)?([a-z0-9]+([-.]{1}[a-z0-9]+)*.[a-z]{2,5})(:[0-9]{1,5})?(/.*)?$"
  }
};

// src/utils/QuickLogger.js
var createFileNameFromCurrentDirectory = () => {
  const pathname = process.argv.slice(1)[0];
  const pathArr = pathname.split(path3.sep);
  const __dirname = pathArr[pathArr.length - 2];
  return __dirname.substring(0, __dirname.indexOf(".sdPlugin"));
};
var getAppDataLogFolderForPlatform = {
  win32: () => process.env.APPDATA ? path3.join(process.env.APPDATA, "..", "Roaming", "Elgato", "StreamDeck", "logs") : os.tmpdir(),
  darwin: () => process.env.HOME ? path3.join(process.env.HOME, "Library", "Logs", "ElgatoStreamDeck") : os.tmpdir()
};
var getAppDataLogFolder = () => {
  return getAppDataLogFolderForPlatform[process.platform]();
};
var createLogPath = (options = {}) => {
  const suffix = ".log";
  const fileName = options.fileName && options.fileName.length > 0 ? options.fileName : createFileNameFromCurrentDirectory();
  const fileNameIncludingSuffix = `${fileName}${0}${suffix}`;
  const singleLogFileOnly = false;
  const appdataLogFolder = getAppDataLogFolder();
  const folderPath = path3.normalize(appdataLogFolder);
  const filePath = path3.join(appdataLogFolder, fileNameIncludingSuffix);
  if (!fs4.existsSync(folderPath)) {
    fs4.mkdirSync(folderPath, { recursive: true }, (err) => {
      console.error(err);
    });
  } else if (singleLogFileOnly && fs4.existsSync(filePath)) {
    fs4.unlink(filePath, (err) => {
      console.log("Logfile was deleted.");
    });
  }
  return {
    folderPath,
    fileName,
    filePath
  };
};
var getIndexedFilesFromFolder = ({ folderPath, fileName }) => {
  return fs4.readdirSync(folderPath, { withFileTypes: true }).reduce((acc, dirEntry) => {
    if (dirEntry.isDirectory() || !dirEntry.name.startsWith(fileName)) {
      return acc;
    }
    const index = parseInt(dirEntry.name.replace(fileName, "").split(".")[0]);
    if (!isNaN(index)) {
      acc.push({
        path: path3.join(folderPath, dirEntry.name),
        index
      });
    }
    ;
    return acc;
  }, []).sort((a, b) => a.index - b.index);
};
var rotateLogFiles = ({ folderPath, fileName }) => {
  const maxIndex = 9;
  if (!fs4.existsSync(folderPath)) {
    fs4.mkdirSync(folderPath);
    return;
  }
  const fileArray = getIndexedFilesFromFolder({ folderPath, fileName });
  Object.keys(fileArray).reverse().forEach((key) => {
    try {
      const file = fileArray[key];
      if (file) {
        if (file.index >= maxIndex) {
          fs4.rmSync(file.path, { force: true });
        } else {
          fs4.renameSync(file.path, path3.join(folderPath, `${fileName}${file.index + 1}.log`));
        }
      }
    } catch (err) {
      console.error(err.message);
    }
  });
};
var QuickLoggerClass = class {
  loaded = false;
  noop = () => {
  };
  noops = {
    dbg: () => {
    },
    dbgerr: () => {
    },
    dbginfo: () => {
    },
    dbglog: () => {
    }
  };
  loggers = {};
  logObj = {};
  logFilePath = "";
  showMatches = false;
  includeTimeStamps = true;
  defaultLoggers = "ignoreLoggers";
  logToConsole = false;
  consolelog = null;
  logToFile = true;
  totalSize = 0;
  maxFileSize = 50 * 1024 * 1024;
  // 50 MB
  constructor(options = {}) {
    this.configPath = options.configPath || "config_quicklogger.json";
    this.logObj = createLogPath(options);
    this.logFilePath = this.logObj.filePath;
    this.logFileNames = getIndexedFilesFromFolder(this.logObj);
    this.config = config_quicklogger_default;
    if (!options.ignoreConfig)
      this.mergeConfig(config_quicklogger_default);
    this.init();
    this.applyLogger(this, "QuickLogger");
    this.info();
  }
  info() {
    const config2 = { showMatches: this.showMatches, logToFile: this.logToFile, loggers: this.loggers };
    this.dbg("Config file loaded", JSON.stringify(config2, null, 2));
    return config2;
  }
  // stringify(obj) {
  //     const opts = {
  //         showHidden: false,
  //         depth: null
  //     };
  //     obj[ inspect.custom ] = function(depth) {
  //         return Object.entries(obj).filter(([ key ]) => !(key.startsWith('#') || key.startsWith('_') || key.startsWith('$')));
  //         // const newObject = {};
  //         // for(let key in obj) {
  //         //     if(!(key.startsWith('_') || key.startsWith('$'))) {
  //         //         newObject[ key ] = obj[ key ];
  //         //     } else {
  //         //         console.log('stripping key', key, depth);
  //         //     }
  //         // }
  //         // return inspect(newObject, opts);
  //         // return newObject;
  //     };
  //     return inspect(obj, opts);
  // }
  async init() {
    if (!this.isValidPath()) {
      this.loggers = {};
      this.loaded = Promise.resolve(false);
      return;
    }
    ;
    if (this.logToFile) {
      rotateLogFiles(this.logObj);
    }
  }
  mergeConfig(jsn) {
    const useTheseLoggers = jsn.hasOwnProperty("use") ? jsn.use : this.defaultLoggers;
    this.loggers = jsn.hasOwnProperty(useTheseLoggers) ? jsn[useTheseLoggers] : {};
    this.showMatches = jsn.hasOwnProperty("showMatches") ? jsn.showMatches === true : false;
    this.logToFile = jsn.hasOwnProperty("logToFile") ? jsn.logToFile === true : true;
  }
  setDebug(activate) {
    const noop2 = activate === true ? () => {
    } : (...args) => {
      console.log("[***ignored***]", ...args);
    };
    this.noops = {
      dbg: noop2,
      dbgerr: noop2,
      dbginfo: noop2,
      dbglog: noop2
    };
  }
  findMatches(dbgName, key, value) {
    const [probe, regex] = spliceStringByChar(value, ":").map(trimString);
    let hasMatch = false;
    switch (probe) {
      case "regex":
        hasMatch = dbgName.match(regex) !== null;
        break;
      case "startsWith":
        hasMatch = dbgName.startsWith(key);
        break;
      case "endsWith":
        hasMatch = dbgName.endsWith(key);
        break;
      case "includes":
        hasMatch = dbgName.includes(key);
        break;
      case "eq":
        hasMatch = dbgName == key;
        break;
      case "neq":
        hasMatch = dbgName != key;
        break;
      default:
        break;
    }
    return {
      hasMatch: hasMatch !== false,
      reason: probe
    };
  }
  /**
   * Create loggers using a given name and color
   * @param { string } dbgName - prefix for the debug message (shown in brackets)
   * @param { string | number } dbgColor - color for the debug message (shown in color)
   * @param { number } [errorStyle]  - style for the error message (shown in style)
   * @returns { {dbg: function, dbgerr: function} } object- an object containing two functions: dbg and dbgerr
   * @param { function } object.dbg function to log a debug message
   * @param { function } object.dbgerr function to log an error message
   * @example
   * const { dbg, dbgerr } = QuickLogger.createLogger('QuickLogger');
  * dbg('test');
  * dbgerr('testerr');
   * errorStyles:
   * 0 - no style
   * 1 - bold
   * 2 - dark
   * 3 - italic
   * 4 - underline
   * 5 - blink (slow)
   * 6 - blink (fast)
   * 8 - hidden
   * 9 - strikethrough
  */
  createLogger(dbgName, dbgColor, errorStyle) {
    const dbgNameArr = dbgName.split(" ");
    let padChars = Math.max(this.config.padElements, 12);
    let dbgNamePadded = dbgName;
    if (dbgNameArr.length > 1) {
      dbgNamePadded = dbgNameArr.map((d) => d.padEnd(padChars, " ")).join(" ");
    } else {
      dbgNamePadded = dbgName.padEnd(padChars * 2 + 1, " ");
    }
    const sendValues = (positive = false, reason = "", key = "") => {
      if (positive) {
        if (this.logToFile) {
          return {
            dbg: (...args) => this.sendToFile(`[${dbgNamePadded}]`, args),
            dbgerr: (...args) => this.sendToFile(`[${dbgNamePadded}::ERROR ]`, args),
            dbginfo: (...args) => this.sendToFile(`[${dbgNamePadded}::INFO ]`, args),
            dbglog: dbgConsole(dbgNamePadded, dbgColor ?? randomColor(), "log"),
            dbgall: (...args) => {
              this.sendToFile(`[${dbgNamePadded}]`, args);
              return console.log.bind(console, ...args);
            }
          };
        }
        return {
          dbg: dbgConsole(dbgNamePadded, dbgColor ?? randomColor(), "log", this.includeTimeStamps),
          dbgerr: dbgConsole(`${dbgNamePadded}::ERROR`, errorStyle ?? 3, "error", this.includeTimeStamps),
          dbginfo: dbgConsole(`${dbgNamePadded}::INFO`, errorStyle ?? 3, "info", this.includeTimeStamps),
          dbglog: dbgConsole(dbgNamePadded, dbgColor ?? randomColor(), "log"),
          dbgall: (...args) => {
            console.log(...args);
            return this.sendToFile(`[${dbgNamePadded}]`, args);
          }
        };
      } else {
        this.dbg(`** ignore ${dbgNamePadded} ${reason.length ? " - reason: " + reason : ""} ${key} **`);
        return this.noops;
      }
    };
    for (let [key, value] of Object.entries(this.loggers)) {
      const found = this.findMatches(dbgName, key, value);
      if (found.hasMatch) {
        return sendValues(this.showMatches, found.reason, key);
      }
    }
    return sendValues(!this.showMatches);
  }
  async createLoggerAsync(dbgName, dbgColor, errorStyle) {
    return this.loaded.then(() => {
      return this.createLogger(dbgName, dbgColor, errorStyle);
    });
  }
  /**
   * Apply the loggers to an object (or other class)
   * @param {object} targetObject - the object to apply the debug functions to
   * @param { string } dbgName - prefix for the debug message (shown in brackets)
   * @param { string | number } dbgColor - color for the debug message (shown in color)
   * @param { number } [errorStyle]  - style for the error message (shown in style)
   * @returns { {dbg: function, dbgerr: function} } object- an object containing two functions: dbg and dbgerr
   * @link QuickLoggerClass.createLogger
   */
  applyLogger(targetObject, dbgName, dbgColor, errorStyle) {
    if (!this.isValidType(targetObject)) {
      throw new Error("QuickLogger:applyLogger:targetObject must be an object");
    }
    const { dbg: dbg5, dbgerr: dbgerr3, dbginfo, dbglog: dbglog2, dbgall } = this.createLogger(dbgName, dbgColor, errorStyle);
    targetObject.dbg = dbg5;
    targetObject.dbgerr = dbgerr3;
    targetObject.dbginfo = dbginfo;
    targetObject.dbglog = dbglog2;
    targetObject.dbgall = dbgall;
    return this;
  }
  isValidType(targetObject) {
    return typeof targetObject === "object" && targetObject !== null;
  }
  isValidPath() {
    if (typeof this.configPath !== "string") {
      throw new Error("QuickLogger:configPath must be a string! " + typeof this.configPath);
    }
    if (this.configPath.length < "x.json".length) {
      throw new Error("QuickLogger:configPath is too short! " + this.configPath);
    }
    if (!this.configPath.endsWith(".json")) {
      throw new Error("QuickLogger:configPath must end with.json! " + this.configPath);
    }
    return true;
  }
  wrapMessage(args) {
    const replacer = () => {
      var stack = [], keys = [];
      return function(key, value) {
        if (stack.length > 0) {
          var thisPos = stack.indexOf(this);
          ~thisPos ? stack.splice(thisPos + 1) : stack.push(this);
          ~thisPos ? keys.splice(thisPos, Infinity, key) : keys.push(key);
          if (~stack.indexOf(value))
            value = "[Circular ~]";
        } else
          stack.push(value);
        if (!(key.startsWith("#") || key.startsWith("_") || key.startsWith("$"))) {
          return value;
        }
        return void 0;
      };
    };
    return args.map((arg) => typeof arg === "object" ? JSON.stringify(arg, replacer(), 2) : arg).join(" ");
    return args.map((arg) => typeof arg === "object" ? this.stringify(arg, null, 2) : arg).join(" ");
  }
  sendToFile(heading = "", args) {
    const content = this.wrapMessage(args);
    this.totalSize += content.length;
    fs4.writeFileSync(this.logFilePath, `${this.includeTimeStamps ? timestamp() : ""} ${heading} ${content}${EOL}`, { flag: "a+" }, (err) => {
      if (err) {
        console.error(err);
      }
    });
    if (this.totalSize >= this.maxFileSize) {
      rotateLogFiles(this.logObj);
      this.totalSize = 0;
    }
  }
  writeFileToFolder(filePath, content = "", callback) {
    const folderPath = path3.dirname(filePath);
    const fileName = path3.basename(filePath);
    fs4.mkdirSync(folderPath, { recursive: true });
    fs4.writeFile(filePath, content, { flag: "a+" }, (err) => {
      if (callback) {
        callback({
          ok: !err,
          error: err,
          name: fileName,
          path: folderPath
        });
      }
    });
  }
  writeFile(fileName, content, callback) {
    if (!fileName) {
      return;
    }
    ;
    const folderPath = this.logObj.folderPath;
    const filePath = folderPath + "/" + fileName;
    this.writeFileToFolder(filePath, content, callback);
  }
};
var QuickLogger = new QuickLoggerClass();
if (process.env.QUICKLOGGER === "testing") {
  QuickLogger.loaded.then(() => {
    const x = new QuickLoggerTests();
  });
  class QuickLoggerTests {
    constructor() {
      const showMatches = QuickLogger.showMatches;
      const postfix = showMatches ? " (showMatches was true)" : " (showMatches was false)";
      ["Registration", "AndyTest", "ToggleAction12345", "PhilipsHueAction", "QuickLogger", "AdjustBrightnessAction 0612", "PhilipsHueBridge 001788fffe21beba", "PhilipsHueBridge ecb5fafffe907972"].forEach((dbgName) => {
        const { dbg: dbg5, dbgerr: dbgerr3, dbginfo } = QuickLogger.createLogger(dbgName);
        dbg5("testing: " + dbgName + postfix);
        dbginfo("testinfo: " + dbgName + postfix);
        dbgerr3("testerr: " + dbgName + postfix);
      });
      QuickLogger.applyLogger(this, "GoodLogger");
      this.dbg("testing: GoodLogger");
      this.dbginfo("testinfo: GoodLogger");
      this.dbgerr("testerr: GoodLogger");
      QuickLogger.applyLogger(this, "+2348123456789");
      this.dbg("nigeria number " + postfix);
      this.dbgerr("nigeria number in dbgerr." + postfix);
      QuickLogger.applyLogger(this, "Message ignoreme TEST");
      this.dbg("ignoreme message " + postfix);
      this.dbgerr("ignoreme message" + postfix);
      QuickLogger.applyLogger(this, "Wednesday");
      this.dbg("Wednesday " + postfix);
      this.dbgerr("Wednesday in dbgerr " + postfix);
      QuickLogger.applyLogger(this, "https://www.elgato.com");
      this.dbg("URLS " + postfix);
      this.dbgerr("URLS in dbgerr " + postfix);
      QuickLogger.applyLogger(this, "CIRCULAR");
      const circular = {
        a: "foo",
        x: "_foo",
        y: "$bar",
        z: "#foo",
        _z: "should be hidden",
        $also: "should be hidden",
        ["#private"]: "should be hidden"
      };
      circular.b = "bar";
      circular.c = circular.a;
      circular.d = circular;
      this.dbg("hello", circular);
    }
  }
}

// src/utils/ELGEventEmitter.js
var ELGEventEmitter = class _ELGEventEmitter {
  constructor(id, debug = false) {
    const eventList = /* @__PURE__ */ new Map();
    const ALLEVENTS = "*";
    eventList.hasWildcard = function(name, data2) {
      for (const [key, value] of this) {
        if (key !== ALLEVENTS && key.includes(ALLEVENTS) && new RegExp(`^${key.split(/\*+/).join(".*")}$`).test(name)) {
          if (data2)
            value.pub(data2, name);
          else
            return true;
        }
      }
    };
    this.on = (name, fn) => {
      if (!eventList.has(name))
        eventList.set(name, _ELGEventEmitter.pubSub());
      return eventList.get(name).sub(fn);
    };
    this.has = (name) => eventList.has(name);
    this.hasMatch = (name) => eventList.has(name) || eventList.hasWildcard(name);
    this.emit = (name, data2, ...values) => {
      eventList.has(name) && eventList.get(name).pub(data2, ...values);
      eventList.has(ALLEVENTS) && eventList.get(ALLEVENTS).pub(data2, ...values);
      eventList.hasWildcard(name, data2);
    };
    this.eventList = eventList;
    return this;
  }
  static pubSub() {
    const subscribers = /* @__PURE__ */ new Set();
    const sub = (fn) => {
      subscribers.add(fn);
      return () => {
        subscribers.delete(fn);
      };
    };
    const pub = (data2, ...values) => subscribers.forEach((fn) => fn(data2, ...values));
    return Object.freeze({ pub, sub });
  }
};

// src/utils/os-network-interfaces.js
import os2 from "os";
var getNetworkinterfaces = (filterFn = () => true, includeInterfaceKey = false) => {
  const networkInterfaces = os2.networkInterfaces();
  if (includeInterfaceKey) {
    return Object.entries(networkInterfaces).map(([key, iface]) => iface.filter(filterFn).map((o) => (o.name = key) && o)).reduce((a, b) => a.concat(b));
  }
  return Object.values(networkInterfaces).map((iface) => iface.filter(filterFn)).reduce((a, b) => a.concat(b));
};
var getExternalNetworkInterfaces = (includeInterfaceKey = false) => {
  const filterFn = (o) => !o.internal && o.family === "IPv4";
  return getNetworkinterfaces(filterFn, includeInterfaceKey);
};
var getAvailableNetworkAddresses = () => getExternalNetworkInterfaces().map((o) => o.address);

// src/utils/ELGDeviceMonitor.js
var devicePingerEvents = new ELGEventEmitter("devicesEvent");
var emit = devicePingerEvents.emit;
var devicePingerResults = /* @__PURE__ */ new Map();
var Logger = {};
QuickLogger.applyLogger(Logger, `DeviceMonitor`);
Logger.info = Logger.dbg;
var returnWithErrorMsg = (msg) => {
  Logger.info("DeviceMonitor error:", msg);
};
var logDevicePingerResults = (prefix2 = "DeviceMonitor:", iterable = devicePingerResults) => {
  Logger.info(prefix2, Array.from(iterable, ([key, value]) => ({ key, value: value["response"] })));
};
var getDevicePingerResults = (prop = "response") => Array.from(devicePingerResults, ([key, value]) => ({ key, value: value[prop] }));
var isAlive = (address) => devicePingerResults.has(address) && devicePingerResults.get(address).isAlive === true;
var emitterFn = (values) => {
  emit("device_changed", values);
  emit(values.address, values);
};
var addIPAddress = async (address, port2 = 443, emit_debounced, startDelay) => {
  if (!isIPv4(address))
    return returnWithErrorMsg("Invalid IP address");
  Logger.info("addIPAddress:", address, port2, emit_debounced, startDelay);
  if (!devicePingerResults.has(address)) {
    const state = { time: "", address, port: port2, ok: void 0, timedout: false };
    const proxy = debouncedProxy(state, emitterFn, emit_debounced, 200);
    const devicePinger = new DevicePinger({ address, port: port2, initialTimeout: 500, updateTimer: 5e3 });
    devicePingerResults.set(address, devicePinger);
    Logger.info("Starting DeviceMonitor...", address);
    devicePinger.start((response) => {
      Object.assign(proxy, { ok: response.ok, timedout: response.timedout });
    });
  } else {
    Logger.info("Device already exists:", address);
  }
};
var removeIPAddress = (address) => {
  if (!isIPv4(address))
    return returnWithErrorMsg("Invalid IP address");
  if (devicePingerResults.has(address)) {
    devicePingerResults.get(address).stop();
    devicePingerResults.delete(address);
  }
};
var register = (options) => {
  const { ip, port: port2, emit_debounced } = options;
  Logger.info("Registering:", ip, port2, emit_debounced);
  addIPAddress(ip, port2, emit_debounced);
};
var destroyAllDevicePingers = () => {
  devicePingerResults.forEach((value, key) => {
    value.stop();
    value = null;
    devicePingerResults.delete(key);
  });
};
var getChanges = (data2, log3) => {
  const { state, changes } = data2;
  Logger.info("Device changed:", state?.address);
  return changes?.map((change, i) => {
    const { property, value, oldValue } = change;
    if (log3)
      Logger.info(`changes[${i + 1}]: property ${property}`, oldValue, "=>", value);
  });
};
devicePingerEvents.on("device_changed", (data2) => {
  getChanges(data2, true);
});
var DeviceMonitor = {
  register,
  devicePingerEvents,
  addIPAddress,
  removeIPAddress,
  devicePingerResults,
  destroyAllDevicePingers,
  getDevicePingerResults,
  isAlive,
  // isOnline,
  logDevicePingerResults,
  on: devicePingerEvents.on,
  getExternalNetworkInterfaces,
  getAvailableNetworkAddresses,
  get isOnline() {
    return getAvailableNetworkAddresses().length > 0;
  },
  get ipAddresses() {
    return getAvailableNetworkAddresses();
  }
};

// src/discovery/Discovery.js
import { EventEmitter as EventEmitter4 } from "node:events";

// src/discovery/dnssd.js
var import_dnssd = __toESM(require_lib(), 1);
import EventEmitter from "node:events";

// src/discovery/service-type.js
var serviceType = "_hue._tcp";

// src/discovery/dnssd.js
var Dnssd = class extends EventEmitter {
  timeout = 6;
  serviceType = serviceType;
  constructor() {
    super();
    this.browser = null;
    this.bridges = [];
  }
  get started() {
    return this.browser?._state === "started";
  }
  discover({ serviceType: serviceType2, timeout: timeout3 }) {
    if (typeof serviceType2 === "string") {
      this.serviceType = serviceType2;
    }
    if (typeof timeout3 === "number" && timeout3 > 0) {
      this.timeout = timeout3;
    }
    return new Promise((resolve, reject) => this.start(resolve, reject));
  }
  start(resolve, reject) {
    if (this.started)
      return;
    this.browser = new import_dnssd.default.Browser(this.serviceType).on("serviceUp", (service) => {
      const bridgeip = addressOfService(service);
      const outService = {
        bridgeid: service.txt.bridgeid,
        bridgeip
      };
      this.emit("serviceUp", outService);
      this.bridges[bridgeip] = outService;
    }).on("serviceDown", (service) => console.log("Service down: ", service)).start();
    setTimeout(() => this.stop(resolve, reject), this.timeout * 1e3);
  }
  /* eslint-disable-line no-unused-vars */
  stop(resolve, reject) {
    if (!this.started)
      return;
    this.browser.removeAllListeners("serviceDown");
    Object.values(this.browser._resolvers).forEach((resolver) => resolver && resolver.stop());
    this.browser.stop();
    resolve(
      Object.keys(this.bridges).map((b) => this.bridges[b])
    );
  }
};

// src/discovery/upnp.js
import dgram from "node:dgram";
import EventEmitter2 from "node:events";
var SSDP_ADDRESS = "239.255.255.250";
var SSDP_PORT = 1900;
var SSDP_SEARCH_TARGET = "upnp:rootdevice";
var SOURCE_INTERFACE = "0.0.0.0";
var SOURCE_PORT = 0;
var Upnp = class extends EventEmitter2 {
  timeout = 6;
  constructor() {
    super();
    this.bridges = [];
  }
  discover({ timeout: timeout3 }) {
    if (typeof timeout3 === "number" && timeout3 > 0) {
      this.timeout = timeout3;
    }
    return new Promise((resolve, reject) => {
      this.start(resolve, reject);
    });
  }
  start(resolve, reject) {
    this.socket = dgram.createSocket("udp4");
    this.socket.on("error", (err) => {
      this.handleError(err);
    });
    this.socket.on("listening", () => {
      this.broadcast();
    });
    this.socket.on("message", (message, _remoteInfo) => {
      this.handleMessage(message);
    });
    this.socket.bind(SOURCE_PORT, SOURCE_INTERFACE);
    setTimeout(() => this.stop(resolve, reject), this.timeout * 1e3);
  }
  /**
   *  SSDP discovery broadcast
   */
  broadcast() {
    let query = Buffer.from(
      [
        "M-SEARCH * HTTP/1.1",
        `HOST: ${SSDP_ADDRESS}:${SSDP_PORT}`,
        'MAN: "sddp:discover"',
        `MX: ${this.timeout}`,
        `ST: ${SSDP_SEARCH_TARGET}`,
        ""
      ].join("\r\n")
    );
    this.socket.send(query, 0, query.length, SSDP_PORT, SSDP_ADDRESS);
  }
  /**
   * Handle incoming message
   * @param {mixed} message Message received
   * @example
   * HTTP/1.1 200 OK
   * HOST: 239.255.255.250:1900
   * EXT:
   * CACHE-CONTROL: max-age=100
   * LOCATION: http://192.168.178.31:80/description.xml
   * SERVER: Hue/1.0 UPnP/1.0 IpBridge/1.60.0
   * hue-bridgeid: 001788FFFE21BEBA
   * ST: uuid:2f402f80-da50-11e1-9b23-00178821beba
   * USN: uuid:2f402f80-da50-11e1-9b23-00178821beba
   */
  handleMessage(inMessage) {
    const message = inMessage.toString();
    let match = message.match(/hue-bridgeid: (.*?)\r\n/i);
    if (!match || !(1 in match)) {
      return;
    }
    const bridgeid = match[1];
    const matches = message.match(/LOCATION: https?:\/\/([\.0-9]+).*?\r\n/i);
    const bridgeip = matches[1];
    if (!Object.prototype.hasOwnProperty.call(this.bridges, bridgeid)) {
      const service = {
        bridgeid,
        bridgeip
      };
      this.bridges[bridgeid] = service;
      this.emit("serviceUp", service);
    }
  }
  handleError() {
    this.emit("error", error);
  }
  stop(resolve, _reject) {
    const data2 = Object.keys(this.bridges).map((key) => this.bridges[key]);
    this.socket?.close(
      () => resolve(data2)
    );
    this.emit("stopped", data2);
  }
};

// src/discovery/Meethue.js
import EventEmitter3 from "node:events";

// src/utils/RateLimiter.js
var RateLimiter = class {
  queue = [];
  isProcessing = false;
  lastRequest = 0;
  /**
   * Lifo queue - in lifo mode, if there are multiple requests in the queue at the same time, the latest request will be processed first and the others will be dropped.
   * this is useful for example when you want to get the latest state of a resource, but you don't care about the previous states.
   * E.g. if a user is wildly drawing a dial to up/down a value
   * in this case, you don't care about the intermediate values, you only want the latest value. (this is similar to debouncing/throttling)
   */
  lifo = true;
  /**
   * Creates a new RateLimiter instance.
   * @param {number} maxIterationsPerSec - The maximum number of iterations per second.
   * @param {number} maxItemsInQueue - The maximum number of items that can be in the queue at once.
   * @param {boolean} lifo - Whether to use LIFO (last in, first out) mode.
   */
  constructor(maxIterationsPerSec = 10, maxItemsInQueue, lifo = false, lastRequest = 0) {
    this.maxDelay = 1e3 / maxIterationsPerSec;
    if (typeof maxItemsInQueue == "number" && maxItemsInQueue > -1) {
      this.maxItemsInQueue = maxItemsInQueue;
    } else {
      this.maxItemsInQueue = Infinity;
    }
    this.lifo = lifo === true;
  }
  /**
   * Adds a request to the queue.
   * @param {function} request - The request to add to the queue.
   * @returns {Promise} A promise that resolves with the result of the request.
   */
  async add(request) {
    return new Promise((resolve, reject) => {
      if (this.queue.length > this.maxItemsInQueue) {
        this.queue.shift();
      }
      this.queue.push(async () => {
        try {
          const result = await request();
          resolve(result);
        } catch (error3) {
          reject(error3);
        } finally {
          this.next();
        }
      });
      if (!this.isProcessing) {
        this.next();
      }
    });
  }
  /**
   * Processes the next request in the queue.
   */
  next() {
    if (this.queue.length === 0) {
      this.isProcessing = false;
      return;
    }
    this.isProcessing = true;
    const delay = Math.max(0, this.maxDelay - (Date.now() - this.lastRequest));
    setTimeout(() => {
      const request = this.lifo ? this.queue.pop() : this.queue.shift();
      if (this.lifo) {
        this.queue = [];
      }
      ;
      if (request) {
        this.lastRequest = Date.now();
        request().then().catch((err) => console.log(err.message));
      }
    }, delay);
  }
  reset() {
    this.queue = [];
    this.isProcessing = false;
    this.lastRequest = 0;
  }
};

// src/discovery/Meethue.js
var PHILIPS_MEETHUE_URL = "https://discovery.meethue.com/";
var meetHueRateLimit = 3;
var meetHueTimePeriodInMinutes = 15;
var meetHueQueueLength = 0;
var getIterationsPerPeriod = (rateLimit = meetHueRateLimit, timePeriodInMinutes = meetHueTimePeriodInMinutes) => {
  const numIterationsPerPeriod = timePeriodInMinutes * 60 / rateLimit;
  const iterationsPerSecond = 1 / numIterationsPerPeriod;
  return iterationsPerSecond;
};
var MEETHUE_MAX_ITERATIONS_PER_SECOND = getIterationsPerPeriod(meetHueRateLimit, meetHueTimePeriodInMinutes);
var MeetHueRateLimiter = new RateLimiter(MEETHUE_MAX_ITERATIONS_PER_SECOND, meetHueQueueLength);
var Meethue = class extends EventEmitter3 {
  /**
   * Discover bridges
   *
   * @return {Promise}
   */
  discover(options) {
    if (options.lastRequest) {
      if (MeetHueRateLimiter.lastRequest < options.lastRequest) {
        MeetHueRateLimiter.lastRequest = options.lastRequest;
      }
    }
    return MeetHueRateLimiter.add(() => this._discover(options));
  }
  _discover(options = {}) {
    return fetch(PHILIPS_MEETHUE_URL, options).then((response) => {
      if (!response.ok) {
        return this.error("response not ok");
      }
      return response.json().then((jsnArray) => {
        if (!Array.isArray(jsnArray)) {
          return this.error("response is not an array");
        }
        return jsnArray.map((entry) => {
          const bridge = {
            bridgeid: entry.id,
            bridgeip: entry.internalipaddress,
            port: entry.port
          };
          this.emit("serviceUp", bridge);
          return bridge;
        });
      });
    }).catch((err) => {
      return this.error(err);
    });
  }
  error(errOrMsg) {
    this.emit("error", errOrMsg);
    return [];
  }
};
globalThis.Meethue = Meethue;

// src/discovery/Discovery.js
var timeout = minmax(config.get("Discovery.timeout"), 6, 120);
var meetHueOptions = {
  lastRequest: 0
};
var DiscoveryClass = class extends EventEmitter4 {
  discoveredBridges = [];
  discoveryInProgress = false;
  dbg = () => {
  };
  dbgerr = () => {
  };
  configPromises = [];
  timeout = timeout || 6;
  constructor() {
    super();
  }
  async start() {
    return this.discoverBridges();
  }
  async discoverBridges() {
    if (this.discoveryInProgress)
      return Promise.resolve([]);
    this.discoveryInProgress = true;
    this.dbg("discoverBridges", { timeout: this.timeout });
    const now = Date.now();
    const promises = [];
    promises.push(this.discoverBridgesUsing(Dnssd, { serviceType }, "Dnssd"));
    promises.push(this.discoverBridgesUsing(Upnp, {}, "Upnp"));
    promises.push(this.discoverBridgesUsing(Meethue, meetHueOptions, "Meethue"));
    const results = await Promise.allSettled(promises);
    const foundBridges = [];
    if (results?.length > 0) {
      for (const result of results) {
        if (result.status === "fulfilled") {
          foundBridges.push(...result.value);
        }
      }
    }
    this.discoveryInProgress = false;
    return foundBridges;
  }
  async discoverBridgesUsing(DiscoveryType, options, discoveryTypeAsString) {
    this.dbg("discoverBridgesUsing: DiscoveryType", discoveryTypeAsString);
    if (!options.timeout) {
      options.timeout = this.timeout;
    }
    const discoveryService = new DiscoveryType();
    discoveryService.on("serviceUp", (service) => {
      service.bridgeid = service.bridgeid.toLowerCase();
      this.addDiscoveredBridge(service, discoveryTypeAsString);
    });
    const bridges = await discoveryService.discover(options);
    this.dbg("discoverBridges via ", discoveryTypeAsString, "done! Found:", bridges?.length, bridges);
    return bridges;
  }
  async getBridgeConfig(ipaddress, _timeout) {
    const ipAddress = ipaddress;
    // Try HTTPS first (for Bridge Pro), then fall back to HTTP (for older bridges)
    const protocols = ['https', 'http'];
    
    for (const protocol of protocols) {
      this.dbg(`Attempting ${protocol.toUpperCase()} connection to: ${ipAddress}`);
      
      try {
        // Use native http/https module instead of fetch for better SSL control
        const httpModule = protocol === 'https' ? await import('https') : await import('http');
        
        const config = await new Promise((resolve, reject) => {
          const options = {
            hostname: ipAddress,
            port: protocol === 'https' ? 443 : 80,
            path: '/api/0/config',
            method: 'GET',
            rejectUnauthorized: false,
            timeout: 10000
          };
          
          const req = httpModule.request(options, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
              data += chunk;
            });
            
            res.on('end', () => {
              if (res.statusCode === 200) {
                try {
                  resolve(JSON.parse(data));
                } catch (e) {
                  reject(new Error('Invalid JSON response'));
                }
              } else {
                reject(new Error(`HTTP ${res.statusCode}`));
              }
            });
          });
          
          req.on('error', (err) => {
            reject(err);
          });
          
          req.on('timeout', () => {
            req.destroy();
            reject(new Error('Timeout'));
          });
          
          req.end();
        });
        
        // Success!
        this.dbg(`Successfully connected to bridge at ${ipAddress} using ${protocol.toUpperCase()}`);
        return config;
        
      } catch (err) {
        this.dbgerr(`Connection failed to ${ipAddress} via ${protocol.toUpperCase()}: ${err.message}`);
        // Continue to next protocol
      }
    }
    
    this.dbgerr(`Unable to connect to bridge at ${ipAddress} via HTTPS or HTTP`);
    return {};
  }
  async addDiscoveredBridge(service, discoveryTypeAsString) {
    const dbgmark = `[addDiscoveredBridge ${discoveryTypeAsString}]`;
    if (!service.bridgeip || !service.bridgeid) {
      return this.dbgerr(dbgmark, "bridgeip AND bridgeid are required", service);
    }
    this.dbg(dbgmark, "got bridge with id:", service.bridgeid, service);
    const foundLocalBridge = this.discoveredBridges.find((b) => b.bridgeid === service.bridgeid);
    if (foundLocalBridge && foundLocalBridge.bridgeip != service.bridgeip) {
      this.dbg(dbgmark, "found registered bridge with the same id, but different ip -> setting ip to ", service.bridgeip);
      foundLocalBridge.bridgeip = service.bridgeip;
    }
    if (this.discoveredBridges.find((b) => b.bridgeip == service.bridgeip) === void 0) {
      this.dbg(dbgmark, `Adding ${service.bridgeip} to discovered bridges`);
      const bridge = {
        // id: service.bridgeid.toLowerCase(),
        // ip: service.bridgeip,
        bridgeid: service.bridgeid,
        bridgeip: service.bridgeip
      };
      this.discoveredBridges.push(bridge);
      this.emit("addBridge", bridge);
    }
    ;
  }
  getUniqueBridges(bridges) {
    if (!Array.isArray(bridges))
      return {};
    return bridges?.reduce((obj, bridge) => {
      if (!obj[bridge.bridgeid]) {
        obj[bridge.bridgeid] = bridge;
      } else {
        obj[bridge.bridgeid] = { ...obj[bridge.bridgeid], ...bridge };
      }
      return obj;
    }, {});
  }
  async updateBridgesUsingMeetHue() {
    this.configPromises = [];
    const bridges = await this.discoverBridgesUsing(Meethue, {}, "Meethue");
    this.dbg("configPromises settled");
    const foundBridges = [];
    if (bridges?.length) {
      for (const bridge of bridges) {
        foundBridges.push(bridge);
      }
    }
    return foundBridges;
  }
};
var Discovery = new DiscoveryClass();
var Discovery_default = Discovery;

// src/plugin.js
var PLUGIN2 = {
  app: {},
  config,
  DeviceMonitor,
  Discovery: Discovery_default,
  navigator: {
    get onLine() {
      return DeviceMonitor.isOnline === true;
    },
    get addresses() {
      return DeviceMonitor.getAvailableNetworkAddresses();
    },
    get state() {
      return this.onLine > 0 ? "online" : "offline";
    }
  },
  get isOnline() {
    console.log("PLUGIN.navigator", PLUGIN2.navigator, this.navigator);
    return this.navigator.onLine;
  }
};
Object.setPrototypeOf(PLUGIN2, objectHelper);
var plugin_default = PLUGIN2;

// libs/js/constants.js
var SocketErrors = {
  0: "The connection has not yet been established",
  1: "The connection is established and communication is possible",
  2: "The connection is going through the closing handshake",
  3: "The connection has been closed or could not be opened",
  1e3: "Normal Closure. The purpose for which the connection was established has been fulfilled.",
  1001: 'Going Away. An endpoint is "going away", such as a server going down or a browser having navigated away from a page.',
  1002: "Protocol error. An endpoint is terminating the connection due to a protocol error",
  1003: "Unsupported Data. An endpoint received a type of data it doesn't support.",
  1004: "--Reserved--. The specific meaning might be defined in the future.",
  1005: "No Status. No status code was actually present.",
  1006: "Abnormal Closure. The connection was closed abnormally, e.g., without sending or receiving a Close control frame",
  1007: "Invalid frame payload data. The connection was closed, because the received data was not consistent with the type of the message (e.g., non-UTF-8 [http://tools.ietf.org/html/rfc3629]).",
  1008: 'Policy Violation. The connection was closed, because current message data "violates its policy". This reason is given either if there is no other suitable reason, or if there is a need to hide specific details about the policy.',
  1009: "Message Too Big. Connection closed because the message is too big for it to process.",
  1010: "Mandatory Extension. Connection is terminated the connection because the server didn't negotiate one or more extensions in the WebSocket handshake.",
  1011: "Internl Server Error. Connection closed because it encountered an unexpected condition that prevented it from fulfilling the request.",
  1015: "TLS Handshake. The connection was closed due to a failure to perform a TLS handshake (e.g., the server certificate can't be verified)."
};
var Events = {
  didReceiveSettings: "didReceiveSettings",
  didReceiveGlobalSettings: "didReceiveGlobalSettings",
  keyDown: "keyDown",
  keyUp: "keyUp",
  willAppear: "willAppear",
  willDisappear: "willDisappear",
  titleParametersDidChange: "titleParametersDidChange",
  deviceDidConnect: "deviceDidConnect",
  deviceDidDisconnect: "deviceDidDisconnect",
  applicationDidLaunch: "applicationDidLaunch",
  applicationDidTerminate: "applicationDidTerminate",
  systemDidWakeUp: "systemDidWakeUp",
  propertyInspectorDidAppear: "propertyInspectorDidAppear",
  propertyInspectorDidDisappear: "propertyInspectorDidDisappear",
  sendToPlugin: "sendToPlugin",
  sendToPropertyInspector: "sendToPropertyInspector",
  connected: "connected",
  setImage: "setImage",
  setXYWHImage: "setXYWHImage",
  setTitle: "setTitle",
  setState: "setState",
  showOk: "showOk",
  showAlert: "showAlert",
  openUrl: "openUrl",
  setGlobalSettings: "setGlobalSettings",
  getGlobalSettings: "getGlobalSettings",
  setSettings: "setSettings",
  getSettings: "getSettings",
  registerPropertyInspector: "registerPropertyInspector",
  registerPlugin: "registerPlugin",
  logMessage: "logMessage",
  switchToProfile: "switchToProfile",
  dialRotate: "dialRotate",
  dialPress: "dialPress",
  dialDown: "dialDown",
  dialUp: "dialUp",
  touchTap: "touchTap",
  setFeedback: "setFeedback",
  setFeedbackLayout: "setFeedbackLayout"
};
var Constants = {
  dataLocalize: "[data-localize]",
  hardwareAndSoftware: 0,
  hardwareOnly: 1,
  softwareOnly: 2
};

// libs/js/events.js
var ELGEvents = {
  eventEmitter: function(name, fn) {
    const eventList = /* @__PURE__ */ new Map();
    const on = (name2, fn2) => {
      if (!eventList.has(name2))
        eventList.set(name2, ELGEvents.pubSub());
      return eventList.get(name2).sub(fn2);
    };
    const has = (name2) => eventList.has(name2);
    const emit2 = (name2, data2) => eventList.has(name2) && eventList.get(name2).pub(data2);
    return Object.freeze({ on, has, emit: emit2, eventList });
  },
  pubSub: function pubSub() {
    const subscribers = /* @__PURE__ */ new Set();
    const sub = (fn) => {
      subscribers.add(fn);
      return () => {
        subscribers.delete(fn);
      };
    };
    const pub = (data2) => subscribers.forEach((fn) => fn(data2));
    return Object.freeze({ pub, sub });
  }
};
var ELGEventEmitter2 = ELGEvents.eventEmitter();

// libs/js/ws.js
var isNode = typeof process !== "undefined";
var ws = isNode ? Promise.resolve().then(() => (init_wrapper(), wrapper_exports)) : window;

// libs/js/fs.js
var isNode2 = typeof process !== "undefined";
var fs5 = isNode2 ? import("fs") : window;

// libs/js/api.js
var dbg2 = () => {
};
var WebSocketWrap;
var isNode3 = typeof process !== "undefined";
if (isNode3) {
  WebSocketWrap = ws;
} else {
  WebSocketWrap = typeof (WebSocket != void 0) ? WebSocket : ws;
}
var ELGSDPlugin = class _ELGSDPlugin {
  #data = {};
  #language = "en";
  #localization;
  test = /* @__PURE__ */ new Set();
  on = ELGEventEmitter2.on;
  emit = ELGEventEmitter2.emit;
  localizationLoaded = false;
  constructor() {
    if (_ELGSDPlugin.__instance) {
      return _ELGSDPlugin.__instance;
    }
    _ELGSDPlugin.__instance = this;
    const pathname = typeof process !== "undefined" ? process.argv.slice(1)[0] : location.pathname;
    const sep = typeof process !== "undefined" ? process.platform === "win32" ? "\\" : "/" : "/";
    const pathArr = pathname.split(sep);
    const idx = pathArr.findIndex((f) => f.endsWith("sdPlugin"));
    this.#data.__filename = pathArr[pathArr.length - 1];
    this.#data.__dirname = pathArr[pathArr.length - 2];
    this.#data.__folderpath = `${pathArr.slice(0, idx + 1).join("/")}/`;
    this.#data.__folderroot = `${pathArr.slice(0, idx).join("/")}/`;
    this.#data.__parentdir = `${pathArr.slice(0, idx - 1).join("/")}/`;
  }
  set language(value) {
    this.#language = value;
    this.loadLocalization(this.#data.__folderpath).then((l) => {
      this.emit("languageChanged", value);
      return l;
    });
  }
  get language() {
    return this.#language;
  }
  set localization(value) {
    this.#localization = value;
    if (!isNode3)
      this.localizeUI();
    this.emit("localizationChanged", value);
  }
  get localization() {
    return this.#localization;
  }
  get __filename() {
    return this.#data.__filename;
  }
  get __dirname() {
    return this.#data.__dirname;
  }
  get __folderpath() {
    return this.#data.__folderpath;
  }
  get __folderroot() {
    return this.#data.__folderroot;
  }
  get data() {
    return this.#data;
  }
  /**
   * Finds the original key of the string value
   * Note: This is used by the localization UI to find the original key (not used here)
   * @param {string} str
   * @returns {string}
   */
  localizedString(str) {
    return Object.keys(this.localization).find((e) => e == str);
  }
  /**
   * Returns the localized string or the original string if not found
   * @param {string} str
   * @returns {string}
   */
  localize(s) {
    if (typeof s === "undefined")
      return "";
    let str = String(s);
    try {
      str = this.localization[str] || str;
    } catch (b) {
    }
    return str;
  }
  /**
   * Searches the document tree to find elements with data-localize attributes
   * and replaces their values with the localized string
   * @returns {void}
   */
  localizeUI = () => {
    const el = document.querySelector(".sdpi-wrapper");
    if (!el)
      return console.warn("No element found to localize");
    const selectorsList = "[data-localize]";
    el.querySelectorAll(selectorsList).forEach((e) => {
      const s = e.innerText.trim();
      e.innerHTML = e.innerHTML.replace(s, this.localize(s));
      if (e.placeholder && e.placeholder.length) {
        e.placeholder = this.localize(e.placeholder);
      }
      if (e.title && e.title.length) {
        e.title = this.localize(e.title);
      }
    });
  };
  /**
   * Fetches the specified language json file
   * @param {string} pathPrefix
   * @returns {Promise<void>}
   */
  async loadLocalization(pathPrefix) {
    if (!pathPrefix) {
      pathPrefix = this.#data.__folderpath;
    }
    if (isNode3) {
      const path6 = `${pathPrefix}${this.language}.json`;
      this.localizationLoaded = fs5.then((inFs) => this.readJsonFile(path6, inFs));
    } else {
      this.localizationLoaded = this.readJson(`${pathPrefix}${this.language}.json`);
    }
    const manifest = await this.localizationLoaded;
    this.localization = manifest.Localization || {};
    globalThis.$localizedStrings = this.localization?.PI || this.localization;
    this.emit("localizationLoaded", this.localization);
    return this.localization;
  }
  async loadManifest() {
    const path6 = `${this.__folderpath}manifest.json`;
    if (isNode3) {
      return fs5.then((inFs) => this.readJsonFile(path6, inFs));
    } else {
      return this.readJson(path6);
    }
  }
  async readJsonFile(path6, inFs) {
    return new Promise((resolve, reject) => {
      inFs.readFile(path6, "utf8", (err, data2) => {
        if (err) {
          reject(err);
        } else {
          try {
            const json = JSON.parse(data2);
            resolve(json);
          } catch (err2) {
            reject(err2);
          }
        }
      });
    });
  }
  /**
   *
   * @param {string} path
   * @returns {Promise<any>} json
   */
  async readJson(path6) {
    if (!path6) {
      console.error("A path is required to readJson.");
    }
    return new Promise((resolve, reject) => {
      const req = new XMLHttpRequest();
      req.onerror = reject;
      req.overrideMimeType("application/json");
      req.open("GET", path6, true);
      req.onreadystatechange = (response) => {
        if (req.readyState === 4) {
          const jsonString = response?.target?.response;
          if (jsonString) {
            resolve(JSON.parse(response?.target?.response));
          } else {
            reject();
          }
        }
      };
      req.send();
    });
  }
};
var ELGSDApi = class extends ELGSDPlugin {
  port;
  uuid;
  messageType;
  actionInfo;
  websocket;
  appInfo;
  /**
   * Connect to Stream Deck
   * @param {string} port - The socket's port to communicate with StreamDeck software.
   * @param {string} uuid - A unique identifier, which StreamDeck uses to communicate with the plugin
   * @param {string} messageType - Identifies, if the event is meant for the property inspector or the plugin.
   * @param {string} appInfoString - Information about the host (StreamDeck) application
   * @param {string} actionInfo - Context is an internal identifier used to communicate to the host application.
   */
  async connect(port2, uuid, messageType, appInfoString, actionString) {
    dbg2("$SD Connecting");
    try {
      this.port = port2;
      this.uuid = uuid;
      this.messageType = messageType;
      this.actionInfo = actionString ? JSON.parse(actionString) : null;
      this.appInfo = JSON.parse(appInfoString);
      this.language = this.appInfo?.application?.language ?? null;
      if (this.websocket) {
        this.websocket.close();
        this.websocket = null;
      }
      let wsObj;
      if (isNode3) {
        wsObj = await ws;
      } else {
        wsObj = window;
      }
      this.websocket = new wsObj.WebSocket("ws://127.0.0.1:" + this.port);
      this.websocket.onopen = () => {
        const json = {
          event: this.messageType,
          uuid: this.uuid
        };
        this.websocket.send(JSON.stringify(json));
        this.emit(Events.connected, {
          connection: this.websocket,
          port: this.port,
          uuid: this.uuid,
          actionInfo: this.actionInfo,
          appInfo: this.appInfo,
          messageType: this.messageType
        });
      };
      this.websocket.onerror = (evt) => {
        const error3 = `WEBSOCKET ERROR: ${evt}, ${evt.data}, ${SocketErrors[evt?.code]}`;
        console.warn(error3);
        this.logMessage(error3);
      };
      this.websocket.onclose = (evt) => {
        console.warn("WEBSOCKET CLOSED:", SocketErrors[evt?.code]);
        if (typeof window === "undefined") {
          if (typeof process !== "undefined") {
            process.exit(0);
          }
        }
      };
      this.websocket.onmessage = (evt) => {
        const data2 = evt?.data ? JSON.parse(evt.data) : null;
        const { action, event } = data2;
        const message = action ? `${action}.${event}` : event;
        if (message && message !== "")
          this.emit(message, data2);
      };
    } catch (e) {
      this.logMessage(e.message);
    }
  }
  /**
   * Write to log file
   * @param {string} message
   */
  logMessage(message) {
    if (!message) {
      console.error("A message is required for logMessage.");
    }
    try {
      if (this.websocket) {
        const json = {
          event: Events.logMessage,
          payload: {
            message
          }
        };
        this.websocket.send(JSON.stringify(json));
      } else {
        console.error("Websocket not defined");
      }
    } catch (e) {
      console.error("Websocket not defined");
    }
  }
  /**
   * Send JSON payload to StreamDeck
   * @param {string} context
   * @param {string} event
   * @param {object} [payload]
   */
  send(context, event, payload = {}) {
    dbg2({ sending: JSON.stringify({ context, event, ...payload }) });
    this.websocket && this.websocket.send(JSON.stringify({ context, event, ...payload }));
  }
  /**
   * Save the plugin's persistent data
   * @param {object} payload
   */
  setGlobalSettings(payload) {
    this.send(this.uuid, Events.setGlobalSettings, {
      payload
    });
  }
  /**
   * Request the plugin's persistent data. StreamDeck does not return the data, but trigger the plugin/property inspectors didReceiveGlobalSettings event
   */
  getGlobalSettings() {
    this.send(this.uuid, Events.getGlobalSettings);
  }
  /**
   * Opens a URL in the default web browser
   * @param {string} url
   */
  openUrl(url3) {
    if (!url3) {
      console.error("A url is required for openUrl.");
    }
    this.send(this.uuid, Events.openUrl, {
      payload: {
        url: url3
      }
    });
  }
  /**
   * Registers a callback function for when Stream Deck is connected
   * @param {function} fn
   * @returns ELGSDStreamDeck
   */
  onConnected(fn) {
    if (!fn) {
      console.error(
        "A callback function for the connected event is required for onConnected."
      );
    }
    this.on(Events.connected, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Registers a callback function for the didReceiveGlobalSettings event, which fires when calling getGlobalSettings
   * @param {function} fn
   */
  onDidReceiveGlobalSettings(fn) {
    if (!fn) {
      console.error(
        "A callback function for the didReceiveGlobalSettings event is required for onDidReceiveGlobalSettings."
      );
    }
    this.on(Events.didReceiveGlobalSettings, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Registers a callback function for the didReceiveSettings event, which fires when calling getSettings
   * @param {string} action
   * @param {function} fn
   */
  onDidReceiveSettings(action, fn) {
    if (!fn) {
      console.error(
        "A callback function for the didReceiveSettings event is required for onDidReceiveSettings."
      );
    }
    this.on(`${action}.${Events.didReceiveSettings}`, (jsn) => fn(jsn));
    return this;
  }
};

// libs/js/stream-deck.js
var ELGSDStreamDeck = class _ELGSDStreamDeck extends ELGSDApi {
  constructor() {
    if (_ELGSDStreamDeck.__instance) {
      return _ELGSDStreamDeck.__instance;
    }
    super();
    if (typeof process !== "undefined" && process.argv?.length > 3) {
      const args = process.argv;
      const port2 = args[args.indexOf("-port") + 1];
      const uuid = args[args.indexOf("-pluginUUID") + 1];
      const registerEvent = args[args.indexOf("-registerEvent") + 1];
      const info = args[args.indexOf("-info") + 1];
      if (!port2 || !uuid || !registerEvent || !info) {
        console.info(
          `Not connecting to Stream Deck due to missing or incorrect process arguments: ${JSON.stringify(
            {
              port: port2,
              uuid,
              registerEvent,
              info
            }
          )}`
        );
      } else {
        this.connect(port2, uuid, registerEvent, info, "");
      }
    }
    _ELGSDStreamDeck.__instance = this;
  }
  /**
   * Display alert triangle on actions key
   * @param {string} context
   */
  showAlert(context) {
    if (!context) {
      console.error("A context is required to showAlert on the key.");
    }
    this.send(context, Events.showAlert);
  }
  /**
   * Display ok check mark on actions key
   * @param {string} context
   */
  showOk(context) {
    if (!context) {
      console.error("A context is required to showOk on the key.");
    }
    this.send(context, Events.showOk);
  }
  /**
   * Save the actions's persistent data.
   * @param context
   * @param {object} payload
   */
  setSettings(context, payload) {
    this.send(context, Events.setSettings, {
      action: this?.actionInfo?.action,
      payload: payload || null,
      targetContext: context
    });
  }
  /**
   * Request the actions's persistent data. StreamDeck does not return the data, but trigger the actions's didReceiveSettings event
   * @param {string} [context]
   */
  getSettings(context) {
    this.send(context, Events.getSettings);
  }
  /**
   * Set the state of the actions
   * @param {string} context
   * @param {number} [state]
   */
  setState(context, state) {
    if (!context) {
      console.error("A context is required when using setState.");
    }
    this.send(context, Events.setState, {
      payload: {
        state: 1 - Number(state === 0)
      }
    });
  }
  /**
   * Set the title of the action's key
   * @param {string} context
   * @param {string} title
   * @param [target]
   */
  setTitle(context, title = "", target = Constants.hardwareAndSoftware) {
    if (!context) {
      console.error("A key context is required for setTitle.");
    }
    this.send(context, Events.setTitle, {
      payload: {
        title: title ? `${title}` : "",
        target
      }
    });
  }
  /**
   *
   * @param {string} context
   * @param {number} [target]
   */
  clearTitle(context, target) {
    if (!context) {
      console.error("A key context is required to clearTitle.");
    }
    this.setTitle(context, null, target);
  }
  /**
   * Send payload to property inspector
   * @param {string} context
   * @param {object} payload
   * @param {string} [action]
   */
  sendToPropertyInspector(context, payload = null, action = null) {
    if (typeof context != "string") {
      console.error("A key context is required to sendToPropertyInspector.");
    }
    this.send(context, Events.sendToPropertyInspector, {
      action,
      payload
    });
  }
  /**
   * Set the actions key image
   * @param {string} context
   * @param {string} [image]
   * @param {number} [state]
   * @param {number} [target]
   */
  setImage(context, image, state, target = Constants.hardwareAndSoftware) {
    if (!context) {
      console.error("A key context is required for setImage.");
    }
    this.send(context, Events.setImage, {
      payload: {
        image,
        target,
        state
      }
    });
  }
  /**
   * Set the properties of the layout on the Stream Deck + touch display
   * @param {*} context
   * @param {*} payload
   */
  setFeedback(context, payload) {
    if (!context) {
      console.error("A context is required for setFeedback.");
    }
    this.send(context, Events.setFeedback, {
      payload
    });
  }
  /**
   * Set the active layout by ID or path for the Stream Deck + touch display
   * @param {*} context
   * @param {*} layout
   */
  setFeedbackLayout(context, layout) {
    if (!context) {
      console.error("A context is required for setFeedbackLayout.");
    }
    this.send(context, Events.setFeedbackLayout, {
      payload: { layout }
    });
  }
  /**
   * Registers a callback function for the deviceDidConnect event, which fires when a device is plugged in
   * @param {function} fn
   * @returns ELGSDStreamDeck
   */
  onDeviceDidConnect(fn) {
    if (!fn) {
      console.error(
        "A callback function for the deviceDidConnect event is required for onDeviceDidConnect."
      );
    }
    this.on(Events.deviceDidConnect, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Registers a callback function for the deviceDidDisconnect event, which fires when a device is unplugged
   * @param {function} fn
   * @returns ELGSDStreamDeck
   */
  onDeviceDidDisconnect(fn) {
    if (!fn) {
      console.error(
        "A callback function for the deviceDidDisconnect event is required for onDeviceDidDisconnect."
      );
    }
    this.on(Events.deviceDidDisconnect, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Registers a callback function for the applicationDidLaunch event, which fires when the application starts
   * @param {function} fn
   * @returns ELGSDStreamDeck
   */
  onApplicationDidLaunch(fn) {
    if (!fn) {
      console.error(
        "A callback function for the applicationDidLaunch event is required for onApplicationDidLaunch."
      );
    }
    this.on(Events.applicationDidLaunch, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Registers a callback function for the applicationDidTerminate event, which fires when the application exits
   * @param {function} fn
   * @returns ELGSDStreamDeck
   */
  onApplicationDidTerminate(fn) {
    if (!fn) {
      console.error(
        "A callback function for the applicationDidTerminate event is required for onApplicationDidTerminate."
      );
    }
    this.on(Events.applicationDidTerminate, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Registers a callback function for the systemDidWakeUp event, which fires when the computer wakes
   * @param {function} fn
   * @returns ELGSDStreamDeck
   */
  onSystemDidWakeUp(fn) {
    if (!fn) {
      console.error(
        "A callback function for the systemDidWakeUp event is required for onSystemDidWakeUp."
      );
    }
    this.on(Events.systemDidWakeUp, (jsn) => fn(jsn));
    return this;
  }
  /**
   * Switches to a readonly profile or returns to previous profile
   * @param {string} device
   * @param {string} [profile]
   */
  switchToProfile(device2, profile) {
    if (!device2) {
      console.error("A device id is required for switchToProfile.");
    }
    this.send(this.uuid, Events.switchToProfile, { device: device2, payload: { profile } });
  }
};
var $SD = new ELGSDStreamDeck();
globalThis.$SD = $SD;

// src/hue/PhilipsHueBridge.js
import { EventEmitter as EventEmitter9 } from "node:events";

// src/hue/hue-constants.js
var MESSAGES = {
  deviceChanged: "deviceChanged",
  deviceStateWillChange: "deviceStateWillChange",
  deviceStateDidChange: "deviceStateDidChange",
  deviceConfigurationChanged: "deviceConfigurationChanged",
  bridgeConnectionDidChange: "bridgeConnectionDidChange",
  bridgeDidConnect: "bridgeDidConnect",
  bridgeDidDisconnect: "bridgeDidDisconnect",
  cachesDidUpdate: "cachesDidUpdate",
  discoverBridges: "discoverBridges",
  monitoring: "monitoring",
  deviceStateShouldUpdate: "deviceStateShouldUpdate",
  update: "update",
  clientConnect: "connect",
  sessionConnect: "connect",
  DATA: "data"
};
var CACHEMESSAGES = {
  created: "created",
  addResource: "addResource",
  addProperty: "addProperty",
  updateCache: "updateCache",
  updateResource: "updateResource",
  updateProperty: "updateProperty"
};
var MDEFAULTICONCOLOR = "#818080";
var MDEBOUNCEDELAYMS = 100;
var MDEFAULTTRANSITIONTIME = MDEBOUNCEDELAYMS;
var MMAXREQUESTSPERSECOND = 1e3 / MDEBOUNCEDELAYMS;
var MSTEPS_DEFAULT = 10;
var MIRED_MIN = 153;
var MIRED_MAX = 500;
var MIRED_DEFAULT = 342;
var MIRED_STEP = (500 - 153) / 10;
var EVENTEMITTER_MAXLISTENERS = 1500;
var PHILIPSHUECONSTANTS = {
  /**
   * unique id for the resource
   */
  regex: /^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
  /*
   * individual types of resources
   */
  all: "resource",
  /*
   * individual types of resources
   */
  rtype: [
    // "auth_v1",
    "behavior_instance",
    "behavior_script",
    "bridge",
    "bridge_home",
    "button",
    "camera_motion",
    "contact",
    "device",
    "device_power",
    "device_software_update",
    "entertainment",
    "entertainment_configuration",
    "geofence",
    "geofence_client",
    "geolocation",
    "grouped_light",
    "grouped_motion",
    "homekit",
    "light",
    "light_level",
    "matter",
    "matter_fabric",
    "motion",
    "public_image",
    "relative_rotary",
    "room",
    "resource",
    // note these are all API resources
    "scene",
    "smart_scene",
    "tamper",
    "temperature",
    "zigbee_bridge_connectivity",
    "zigbee_connectivity",
    "zigbee_device_discovery",
    "zgp_connectivity",
    "zone"
  ],
  defaultTypes: [
    "bridge",
    "bridge_home",
    "device",
    "zigbee_connectivity",
    "entertainment",
    "light",
    "room",
    "grouped_light",
    "zone",
    "scene",
    "smart_scene"
  ],
  propertyInspectorTypes: [
    "light",
    "room",
    "grouped_light",
    "zone",
    "scene",
    "smart_scene"
    // 'device',
    // 'zigbee_connectivity'
    // 'bridge',
    // 'bridge_home'
  ],
  propertyInspectorProps: [
    "id",
    "id_v1",
    "name",
    "on",
    "capabilities",
    "color",
    "color_temperature",
    "dimming",
    "type",
    "_bridge_id",
    "metadata",
    "_bridge",
    "owner",
    "_owner",
    "services",
    "group"
  ],
  TYPES: {
    // bridge_home: 'bridge_home',
    light: "light",
    room: "room",
    grouped_light: "grouped_light",
    zone: "zone",
    scene: "scene",
    smart_scene: "smart_scene",
    device: "device",
    zigbee_connectivity: "zigbee_connectivity"
  },
  status: {
    ready: "ready",
    pairing: "pairing",
    paired: "paired",
    unpaired: "unpaired",
    connected: "connected"
  }
};

// src/hue/client/PhilipsHueClient.js
import http22, { sensitiveHeaders } from "http2";
import dns2 from "dns";

// src/utils/Emitter.js
import { EventEmitter as EventEmitter5 } from "node:events";
function Emitter(options = {}) {
  this._eventContexts = /* @__PURE__ */ new Map();
  this.setMaxListeners(options.maxListeners || 0);
}
Emitter.prototype = Object.create(EventEmitter5.prototype);
Emitter.prototype.constructor = Emitter;
Emitter.prototype.using = function(context) {
  const emitter = this;
  const contextSpecific = {
    on(event, fn) {
      const listener = fn.bind(context);
      const listeners = emitter._eventContexts.get(context) || /* @__PURE__ */ new Map();
      listeners.set(listener, event);
      emitter._eventContexts.set(context, listeners);
      emitter.on(event, listener);
      return contextSpecific;
    },
    once(event, fn) {
      const listener = fn.bind(context);
      const listeners = emitter._eventContexts.get(context) || /* @__PURE__ */ new Map();
      listeners.set(listener, event);
      emitter._eventContexts.set(context, listeners);
      emitter.once(event, listener);
      return contextSpecific;
    }
  };
  return contextSpecific;
};
Emitter.prototype.off = function(event, fn) {
  this.removeListener(event, fn);
  return this;
};
Emitter.prototype.removeListenersCreatedBy = function(context) {
  const listeners = this._eventContexts.get(context) || [];
  listeners.forEach((event, fn) => this.off(event, fn));
  this._eventContexts.delete(context);
  return this;
};
var Emitter_default = Emitter;

// src/hue/cache/PhilipsHueResourceCacheManager.js
var PhilipsHueResourceCacheManager = class extends Emitter_default {
  #caches = /* @__PURE__ */ new Map();
  #bridges = /* @__PURE__ */ new Map();
  constructor() {
    super();
    this.setMaxListeners(EVENTEMITTER_MAXLISTENERS);
  }
  get caches() {
    if (!this.#caches.size)
      return [];
    return Array.from(this.#caches.values());
  }
  get all() {
    return this.resources;
  }
  get resources() {
    return this.caches.reduce((acc, cache) => {
      return acc.concat(cache.resources);
    }, []);
  }
  get clients() {
    return this.caches.map((c) => c.client);
  }
  get bridges() {
    return this.clients.map((c) => c.bridge);
  }
  get bridgeDevices() {
    return this.#bridges;
  }
  get types() {
    return [...new Set(this.resources.reduce((acc, resource) => {
      return acc.concat(resource.type);
    }, []))];
  }
  /**
   * Gets the unique list of archetypes from all resources and sorts them.
   *
   * @returns {Array} The sorted array of archetypes.
   * @example This allows finding e.g. all resources of a certain archetype e.g. 'plug', 'attic', etc...
   * However - it could be that certain archetypes only exist on certain cache.
   * 
   * To avoid problems it is recommended to use the archetypes getter on a certain cache instead.
   */
  get archetypes() {
    return [...new Set(this.caches.reduce((acc, cache) => {
      return acc.concat(cache.archetypes);
    }, []))].sort();
  }
  get archetypesB() {
    return [
      ...new Set(this.all.filter((r) => r.metadata?.archetype).map((r) => r.metadata?.archetype).sort())
    ];
  }
  get plugs() {
    return this.all.filter((r) => r.metadata?.archetype == "plug");
  }
  get(what) {
    return this[what] || [];
  }
  getResourcesOfType(type, id) {
    if (id) {
      const cache = this.getCache(id);
      return cache?.getResourcesOfType(type) || [];
    }
    return this.caches.reduce((acc, cache) => {
      return acc.concat(cache.getResourcesOfType(type));
    }, []);
  }
  getResourcesByType(type) {
    return this.getResourcesOfType(type);
  }
  // getResourcesByTypeB(type) {
  //     const resourceFilter = (resource) => resource.type === type;
  //     return this.caches.reduce((acc, cache) => {
  //         return acc.concat(cache.resources.filter(resourceFilter));
  //     }, []);
  // }
  getResourcesByName(name, unsharp = false) {
    return this.caches.reduce((acc, cache) => {
      return acc.concat(cache.getResourcesByName(name, unsharp));
    }, []);
  }
  getResourcesByBridge() {
    return this.caches.reduce((acc, cache) => {
      if (!acc[cache.id]) {
        acc[cache.id] = [];
      }
      acc[cache.id] = cache.resources;
      return acc;
    }, {});
  }
  getResourceTypeInfo(type = "_archetype") {
    return this.caches.reduce((result, cache) => {
      const info = cache.getResourceTypeInfo(type);
      Object.entries(info).forEach(([key, value]) => {
        if (!result[key]) {
          result[key] = 0;
        }
        result[key] = (result[key] || 0) + info[key];
      });
      return result;
    }, {});
  }
  // getResourceTypeInfo is a tad faster than getResourceTypeInfoLoop
  getResourceTypeInfoLoop(type = "_archetype") {
    return this.caches.reduce((result, cache) => {
      const info = cache.getResourceTypeInfoLoop(type);
      Object.entries(info).forEach(([key, value]) => {
        if (!result[key]) {
          result[key] = 0;
        }
        result[key] = (result[key] || 0) + info[key];
      });
      return result;
    }, {});
  }
  // Maybe create some wrappers over reducers for this
  /*
      reduceAllCaches(reducer) {
          return this.caches.reduce((acc, cache) => {
              return reducer(acc, cache);
          }, []);
      }
  
      getResourcesByTypeReduce(type) {
          return this.reduceAllCaches(
              (acc, cache) => acc.concat(cache.getResourcesOfType(type))
          );
      }
  
      getResourcesByNameReduce(name, unsharp = false) {
          return this.reduceAllCaches(
              (acc, cache) => acc.concat(cache.getResourcesByName(name, unsharp))
          );
      }
  
      filterReduce(resourceFilter) {
          return this.reduceAllCaches(
              (acc,cache) => acc.concat(cache.filter(resourceFilter))
          );
      }
  
      */
  find(resourceFilter) {
    if (typeof resourceFilter === "string") {
      return this.resources.find((resource) => resource.id == resourceFilter);
    }
    for (let [key, cache] of this.#caches) {
      if (cache.find(resourceFilter)) {
        return cache.find(resourceFilter);
      }
    }
  }
  findResourceWithId_v1(id = 0, type = "light") {
    return this[type]?.find((device2) => id === parseInt(device2.id_v1.split("/").pop()));
  }
  promises = {
    find: async (resourceFilter) => this.find(resourceFilter),
    filter: async (resourceFilter) => this.filter(resourceFilter),
    filterAll: async (resourceFilter) => this.all.filter(resourceFilter),
    getResourcesOfType: async (type) => this.getResourcesOfType(type)
  };
  // philipsHueResourceCacheManager.filter(d => d.metadata?.name?.startsWith('Hue'))
  filter(resourceFilter) {
    return this.caches.reduce((acc, cache) => {
      return acc.concat(cache.filter(resourceFilter));
    }, []);
  }
  filterAll(resourceFilter) {
    return this.all.filter(resourceFilter);
  }
  addProperty(type) {
    if (!this.hasOwnProperty(type)) {
      Object.defineProperty(this, type, {
        get: () => this.getResourcesOfType(type)
      });
    }
    return this;
  }
  addBridge(bridge, hue) {
    this.#bridges.set(bridge.id, bridge);
    this.emit("addBridge", bridge);
    return this.#bridges;
  }
  getBridge(id) {
    return this.#bridges.get(id);
  }
  async waitForBridge(id) {
    return new Promise((resolve, reject) => {
      const bridge = this.getBridge(id);
      if (bridge)
        return resolve(bridge);
      this.on("addBridge", (bridge2) => {
        if (bridge2.id === id)
          return resolve(bridge2);
      });
    });
  }
  addCache(cache) {
    const key = cache.id;
    if (cache?.client?.bridge)
      this.addBridge(cache.client.bridge);
    cache.on(CACHEMESSAGES.updateCache, (data2) => {
      this.emit(CACHEMESSAGES.updateCache, data2);
    });
    cache.on(CACHEMESSAGES.addProperty, (type) => {
      this.addProperty(type);
    });
    cache.on(CACHEMESSAGES.updateResource, (data2) => {
      this.emit(CACHEMESSAGES.updateResource, data2);
    });
    this.emit(CACHEMESSAGES.created, { key, cache });
    return this.#caches.set(key, cache);
  }
  // updateCache(key) {
  //     console.error("ERRÖR: PhilipsHueResourceCacheManager:updateCache: REMOVE.")
  // }
  updateCaches(id) {
    if (id) {
      const client = this.clients.find((client2) => client2.id === id);
      return client ? client.updateCache() : [];
    }
    return this.clients.map((client) => client.updateCache());
  }
  clearCaches() {
    return this.caches.forEach((cache) => cache.clear());
  }
  getCache(key) {
    return this.#caches.get(key) || {};
  }
  getAllCaches() {
    return this.#caches;
  }
  toJSON() {
    return this.caches.reduce((acc, cache) => {
      acc[cache.id] = cache.toJSON();
      return acc;
    }, {});
  }
  compileForPropertyInspector(resources = PHILIPSHUECONSTANTS.propertyInspectorTypes) {
    return this.caches.reduce((acc, cache) => {
      acc[cache.id] = cache.compileForPropertyInspector(resources);
      return acc;
    }, {});
  }
  // test(iter) {
  //     const testdate = () => new Date().toLocaleTimeString('de-DE', {
  //         // day: '2-digit',
  //         // month: '2-digit',
  //         // year: 'numeric',
  //         hours: '2-digit',
  //         minutes: '2-digit',
  //         seconds: '2-digit',
  //         milliseconds: '3-digit'
  //     });
  //     const iterations = typeof (iter) == 'number' && iter > 0 ? 0 + iter : 100000; //000;
  //     console.log('Test - iterations:', iterations);
  //     let p, time, result;
  //     let t = testdate()
  //     p = performance.now();
  //     for(let i = 0;i < iterations;i++) {
  //         result = this.getResourceTypeInfo();
  //     }
  //     time = performance.now() - p;
  //     console.log('test4 - this.getResourceTypeInfo', time, result, time / iterations);
  //     console.log('test4 - this.getResourceTypeInfo', t, testdate());
  //     t = testdate()
  //     p = performance.now();
  //     for(let i = 0;i < iterations;i++) {
  //         result = this.getResourceTypeInfoLoop();
  //     }
  //     time = performance.now() - p;
  //     console.log('test5 - this.getResourceTypeInfoLoop', time, result, time / iterations);
  //     console.log('test5 - this.getResourceTypeInfoLoop', t, testdate());
  // }
};
var philipsHueResourceCacheManager = new PhilipsHueResourceCacheManager();

// src/hue/cache/PhilipsHueResource.js
import { EventEmitter as EventEmitter6 } from "node:events";

// node_modules/chroma-js/src/utils/limit.js
var limit_default = (x, low = 0, high = 1) => {
  return min(max(low, x), high);
};

// node_modules/chroma-js/src/utils/clip_rgb.js
var clip_rgb_default = (rgb2) => {
  rgb2._clipped = false;
  rgb2._unclipped = rgb2.slice(0);
  for (let i = 0; i <= 3; i++) {
    if (i < 3) {
      if (rgb2[i] < 0 || rgb2[i] > 255)
        rgb2._clipped = true;
      rgb2[i] = limit_default(rgb2[i], 0, 255);
    } else if (i === 3) {
      rgb2[i] = limit_default(rgb2[i], 0, 1);
    }
  }
  return rgb2;
};

// node_modules/chroma-js/src/utils/type.js
var classToType = {};
for (let name of [
  "Boolean",
  "Number",
  "String",
  "Function",
  "Array",
  "Date",
  "RegExp",
  "Undefined",
  "Null"
]) {
  classToType[`[object ${name}]`] = name.toLowerCase();
}
function type_default(obj) {
  return classToType[Object.prototype.toString.call(obj)] || "object";
}

// node_modules/chroma-js/src/utils/unpack.js
var unpack_default = (args, keyOrder = null) => {
  if (args.length >= 3)
    return Array.prototype.slice.call(args);
  if (type_default(args[0]) == "object" && keyOrder) {
    return keyOrder.split("").filter((k) => args[0][k] !== void 0).map((k) => args[0][k]);
  }
  return args[0];
};

// node_modules/chroma-js/src/utils/last.js
var last_default = (args) => {
  if (args.length < 2)
    return null;
  const l = args.length - 1;
  if (type_default(args[l]) == "string")
    return args[l].toLowerCase();
  return null;
};

// node_modules/chroma-js/src/utils/index.js
var { PI, min, max } = Math;
var TWOPI = PI * 2;
var PITHIRD = PI / 3;
var DEG2RAD = PI / 180;
var RAD2DEG = 180 / PI;

// node_modules/chroma-js/src/io/input.js
var input_default = {
  format: {},
  autodetect: []
};

// node_modules/chroma-js/src/Color.js
var Color = class {
  constructor(...args) {
    const me = this;
    if (type_default(args[0]) === "object" && args[0].constructor && args[0].constructor === this.constructor) {
      return args[0];
    }
    let mode = last_default(args);
    let autodetect = false;
    if (!mode) {
      autodetect = true;
      if (!input_default.sorted) {
        input_default.autodetect = input_default.autodetect.sort((a, b) => b.p - a.p);
        input_default.sorted = true;
      }
      for (let chk of input_default.autodetect) {
        mode = chk.test(...args);
        if (mode)
          break;
      }
    }
    if (input_default.format[mode]) {
      const rgb2 = input_default.format[mode].apply(
        null,
        autodetect ? args : args.slice(0, -1)
      );
      me._rgb = clip_rgb_default(rgb2);
    } else {
      throw new Error("unknown format: " + args);
    }
    if (me._rgb.length === 3)
      me._rgb.push(1);
  }
  toString() {
    if (type_default(this.hex) == "function")
      return this.hex();
    return `[${this._rgb.join(",")}]`;
  }
};
var Color_default = Color;

// node_modules/chroma-js/src/version.js
var version = "2.6.0";

// node_modules/chroma-js/src/chroma.js
var chroma = (...args) => {
  return new chroma.Color(...args);
};
chroma.Color = Color_default;
chroma.version = version;
var chroma_default = chroma;

// node_modules/chroma-js/src/io/cmyk/cmyk2rgb.js
var cmyk2rgb = (...args) => {
  args = unpack_default(args, "cmyk");
  const [c, m, y, k] = args;
  const alpha = args.length > 4 ? args[4] : 1;
  if (k === 1)
    return [0, 0, 0, alpha];
  return [
    c >= 1 ? 0 : 255 * (1 - c) * (1 - k),
    // r
    m >= 1 ? 0 : 255 * (1 - m) * (1 - k),
    // g
    y >= 1 ? 0 : 255 * (1 - y) * (1 - k),
    // b
    alpha
  ];
};
var cmyk2rgb_default = cmyk2rgb;

// node_modules/chroma-js/src/io/cmyk/rgb2cmyk.js
var { max: max2 } = Math;
var rgb2cmyk = (...args) => {
  let [r, g, b] = unpack_default(args, "rgb");
  r = r / 255;
  g = g / 255;
  b = b / 255;
  const k = 1 - max2(r, max2(g, b));
  const f = k < 1 ? 1 / (1 - k) : 0;
  const c = (1 - r - k) * f;
  const m = (1 - g - k) * f;
  const y = (1 - b - k) * f;
  return [c, m, y, k];
};
var rgb2cmyk_default = rgb2cmyk;

// node_modules/chroma-js/src/io/cmyk/index.js
Color_default.prototype.cmyk = function() {
  return rgb2cmyk_default(this._rgb);
};
chroma_default.cmyk = (...args) => new Color_default(...args, "cmyk");
input_default.format.cmyk = cmyk2rgb_default;
input_default.autodetect.push({
  p: 2,
  test: (...args) => {
    args = unpack_default(args, "cmyk");
    if (type_default(args) === "array" && args.length === 4) {
      return "cmyk";
    }
  }
});

// node_modules/chroma-js/src/io/css/hsl2css.js
var rnd = (a) => Math.round(a * 100) / 100;
var hsl2css = (...args) => {
  const hsla = unpack_default(args, "hsla");
  let mode = last_default(args) || "lsa";
  hsla[0] = rnd(hsla[0] || 0);
  hsla[1] = rnd(hsla[1] * 100) + "%";
  hsla[2] = rnd(hsla[2] * 100) + "%";
  if (mode === "hsla" || hsla.length > 3 && hsla[3] < 1) {
    hsla[3] = hsla.length > 3 ? hsla[3] : 1;
    mode = "hsla";
  } else {
    hsla.length = 3;
  }
  return `${mode}(${hsla.join(",")})`;
};
var hsl2css_default = hsl2css;

// node_modules/chroma-js/src/io/hsl/rgb2hsl.js
var rgb2hsl = (...args) => {
  args = unpack_default(args, "rgba");
  let [r, g, b] = args;
  r /= 255;
  g /= 255;
  b /= 255;
  const minRgb = min(r, g, b);
  const maxRgb = max(r, g, b);
  const l = (maxRgb + minRgb) / 2;
  let s, h;
  if (maxRgb === minRgb) {
    s = 0;
    h = Number.NaN;
  } else {
    s = l < 0.5 ? (maxRgb - minRgb) / (maxRgb + minRgb) : (maxRgb - minRgb) / (2 - maxRgb - minRgb);
  }
  if (r == maxRgb)
    h = (g - b) / (maxRgb - minRgb);
  else if (g == maxRgb)
    h = 2 + (b - r) / (maxRgb - minRgb);
  else if (b == maxRgb)
    h = 4 + (r - g) / (maxRgb - minRgb);
  h *= 60;
  if (h < 0)
    h += 360;
  if (args.length > 3 && args[3] !== void 0)
    return [h, s, l, args[3]];
  return [h, s, l];
};
var rgb2hsl_default = rgb2hsl;

// node_modules/chroma-js/src/io/css/rgb2css.js
var { round } = Math;
var rgb2css = (...args) => {
  const rgba = unpack_default(args, "rgba");
  let mode = last_default(args) || "rgb";
  if (mode.substr(0, 3) == "hsl") {
    return hsl2css_default(rgb2hsl_default(rgba), mode);
  }
  rgba[0] = round(rgba[0]);
  rgba[1] = round(rgba[1]);
  rgba[2] = round(rgba[2]);
  if (mode === "rgba" || rgba.length > 3 && rgba[3] < 1) {
    rgba[3] = rgba.length > 3 ? rgba[3] : 1;
    mode = "rgba";
  }
  return `${mode}(${rgba.slice(0, mode === "rgb" ? 3 : 4).join(",")})`;
};
var rgb2css_default = rgb2css;

// node_modules/chroma-js/src/io/hsl/hsl2rgb.js
var { round: round2 } = Math;
var hsl2rgb = (...args) => {
  args = unpack_default(args, "hsl");
  const [h, s, l] = args;
  let r, g, b;
  if (s === 0) {
    r = g = b = l * 255;
  } else {
    const t3 = [0, 0, 0];
    const c = [0, 0, 0];
    const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const t1 = 2 * l - t2;
    const h_ = h / 360;
    t3[0] = h_ + 1 / 3;
    t3[1] = h_;
    t3[2] = h_ - 1 / 3;
    for (let i = 0; i < 3; i++) {
      if (t3[i] < 0)
        t3[i] += 1;
      if (t3[i] > 1)
        t3[i] -= 1;
      if (6 * t3[i] < 1)
        c[i] = t1 + (t2 - t1) * 6 * t3[i];
      else if (2 * t3[i] < 1)
        c[i] = t2;
      else if (3 * t3[i] < 2)
        c[i] = t1 + (t2 - t1) * (2 / 3 - t3[i]) * 6;
      else
        c[i] = t1;
    }
    [r, g, b] = [round2(c[0] * 255), round2(c[1] * 255), round2(c[2] * 255)];
  }
  if (args.length > 3) {
    return [r, g, b, args[3]];
  }
  return [r, g, b, 1];
};
var hsl2rgb_default = hsl2rgb;

// node_modules/chroma-js/src/io/css/css2rgb.js
var RE_RGB = /^rgb\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/;
var RE_RGBA = /^rgba\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*([01]|[01]?\.\d+)\)$/;
var RE_RGB_PCT = /^rgb\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/;
var RE_RGBA_PCT = /^rgba\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/;
var RE_HSL = /^hsl\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/;
var RE_HSLA = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/;
var { round: round3 } = Math;
var css2rgb = (css) => {
  css = css.toLowerCase().trim();
  let m;
  if (input_default.format.named) {
    try {
      return input_default.format.named(css);
    } catch (e) {
    }
  }
  if (m = css.match(RE_RGB)) {
    const rgb2 = m.slice(1, 4);
    for (let i = 0; i < 3; i++) {
      rgb2[i] = +rgb2[i];
    }
    rgb2[3] = 1;
    return rgb2;
  }
  if (m = css.match(RE_RGBA)) {
    const rgb2 = m.slice(1, 5);
    for (let i = 0; i < 4; i++) {
      rgb2[i] = +rgb2[i];
    }
    return rgb2;
  }
  if (m = css.match(RE_RGB_PCT)) {
    const rgb2 = m.slice(1, 4);
    for (let i = 0; i < 3; i++) {
      rgb2[i] = round3(rgb2[i] * 2.55);
    }
    rgb2[3] = 1;
    return rgb2;
  }
  if (m = css.match(RE_RGBA_PCT)) {
    const rgb2 = m.slice(1, 5);
    for (let i = 0; i < 3; i++) {
      rgb2[i] = round3(rgb2[i] * 2.55);
    }
    rgb2[3] = +rgb2[3];
    return rgb2;
  }
  if (m = css.match(RE_HSL)) {
    const hsl2 = m.slice(1, 4);
    hsl2[1] *= 0.01;
    hsl2[2] *= 0.01;
    const rgb2 = hsl2rgb_default(hsl2);
    rgb2[3] = 1;
    return rgb2;
  }
  if (m = css.match(RE_HSLA)) {
    const hsl2 = m.slice(1, 4);
    hsl2[1] *= 0.01;
    hsl2[2] *= 0.01;
    const rgb2 = hsl2rgb_default(hsl2);
    rgb2[3] = +m[4];
    return rgb2;
  }
};
css2rgb.test = (s) => {
  return RE_RGB.test(s) || RE_RGBA.test(s) || RE_RGB_PCT.test(s) || RE_RGBA_PCT.test(s) || RE_HSL.test(s) || RE_HSLA.test(s);
};
var css2rgb_default = css2rgb;

// node_modules/chroma-js/src/io/css/index.js
Color_default.prototype.css = function(mode) {
  return rgb2css_default(this._rgb, mode);
};
chroma_default.css = (...args) => new Color_default(...args, "css");
input_default.format.css = css2rgb_default;
input_default.autodetect.push({
  p: 5,
  test: (h, ...rest) => {
    if (!rest.length && type_default(h) === "string" && css2rgb_default.test(h)) {
      return "css";
    }
  }
});

// node_modules/chroma-js/src/io/gl/index.js
input_default.format.gl = (...args) => {
  const rgb2 = unpack_default(args, "rgba");
  rgb2[0] *= 255;
  rgb2[1] *= 255;
  rgb2[2] *= 255;
  return rgb2;
};
chroma_default.gl = (...args) => new Color_default(...args, "gl");
Color_default.prototype.gl = function() {
  const rgb2 = this._rgb;
  return [rgb2[0] / 255, rgb2[1] / 255, rgb2[2] / 255, rgb2[3]];
};

// node_modules/chroma-js/src/io/hcg/hcg2rgb.js
var { floor } = Math;
var hcg2rgb = (...args) => {
  args = unpack_default(args, "hcg");
  let [h, c, _g] = args;
  let r, g, b;
  _g = _g * 255;
  const _c = c * 255;
  if (c === 0) {
    r = g = b = _g;
  } else {
    if (h === 360)
      h = 0;
    if (h > 360)
      h -= 360;
    if (h < 0)
      h += 360;
    h /= 60;
    const i = floor(h);
    const f = h - i;
    const p = _g * (1 - c);
    const q = p + _c * (1 - f);
    const t = p + _c * f;
    const v = p + _c;
    switch (i) {
      case 0:
        [r, g, b] = [v, t, p];
        break;
      case 1:
        [r, g, b] = [q, v, p];
        break;
      case 2:
        [r, g, b] = [p, v, t];
        break;
      case 3:
        [r, g, b] = [p, q, v];
        break;
      case 4:
        [r, g, b] = [t, p, v];
        break;
      case 5:
        [r, g, b] = [v, p, q];
        break;
    }
  }
  return [r, g, b, args.length > 3 ? args[3] : 1];
};
var hcg2rgb_default = hcg2rgb;

// node_modules/chroma-js/src/io/hcg/rgb2hcg.js
var rgb2hcg = (...args) => {
  const [r, g, b] = unpack_default(args, "rgb");
  const minRgb = min(r, g, b);
  const maxRgb = max(r, g, b);
  const delta = maxRgb - minRgb;
  const c = delta * 100 / 255;
  const _g = minRgb / (255 - delta) * 100;
  let h;
  if (delta === 0) {
    h = Number.NaN;
  } else {
    if (r === maxRgb)
      h = (g - b) / delta;
    if (g === maxRgb)
      h = 2 + (b - r) / delta;
    if (b === maxRgb)
      h = 4 + (r - g) / delta;
    h *= 60;
    if (h < 0)
      h += 360;
  }
  return [h, c, _g];
};
var rgb2hcg_default = rgb2hcg;

// node_modules/chroma-js/src/io/hcg/index.js
Color_default.prototype.hcg = function() {
  return rgb2hcg_default(this._rgb);
};
chroma_default.hcg = (...args) => new Color_default(...args, "hcg");
input_default.format.hcg = hcg2rgb_default;
input_default.autodetect.push({
  p: 1,
  test: (...args) => {
    args = unpack_default(args, "hcg");
    if (type_default(args) === "array" && args.length === 3) {
      return "hcg";
    }
  }
});

// node_modules/chroma-js/src/io/hex/hex2rgb.js
var RE_HEX = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
var RE_HEXA = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/;
var hex2rgb = (hex) => {
  if (hex.match(RE_HEX)) {
    if (hex.length === 4 || hex.length === 7) {
      hex = hex.substr(1);
    }
    if (hex.length === 3) {
      hex = hex.split("");
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    const u = parseInt(hex, 16);
    const r = u >> 16;
    const g = u >> 8 & 255;
    const b = u & 255;
    return [r, g, b, 1];
  }
  if (hex.match(RE_HEXA)) {
    if (hex.length === 5 || hex.length === 9) {
      hex = hex.substr(1);
    }
    if (hex.length === 4) {
      hex = hex.split("");
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    const u = parseInt(hex, 16);
    const r = u >> 24 & 255;
    const g = u >> 16 & 255;
    const b = u >> 8 & 255;
    const a = Math.round((u & 255) / 255 * 100) / 100;
    return [r, g, b, a];
  }
  throw new Error(`unknown hex color: ${hex}`);
};
var hex2rgb_default = hex2rgb;

// node_modules/chroma-js/src/io/hex/rgb2hex.js
var { round: round4 } = Math;
var rgb2hex = (...args) => {
  let [r, g, b, a] = unpack_default(args, "rgba");
  let mode = last_default(args) || "auto";
  if (a === void 0)
    a = 1;
  if (mode === "auto") {
    mode = a < 1 ? "rgba" : "rgb";
  }
  r = round4(r);
  g = round4(g);
  b = round4(b);
  const u = r << 16 | g << 8 | b;
  let str = "000000" + u.toString(16);
  str = str.substr(str.length - 6);
  let hxa = "0" + round4(a * 255).toString(16);
  hxa = hxa.substr(hxa.length - 2);
  switch (mode.toLowerCase()) {
    case "rgba":
      return `#${str}${hxa}`;
    case "argb":
      return `#${hxa}${str}`;
    default:
      return `#${str}`;
  }
};
var rgb2hex_default = rgb2hex;

// node_modules/chroma-js/src/io/hex/index.js
Color_default.prototype.hex = function(mode) {
  return rgb2hex_default(this._rgb, mode);
};
chroma_default.hex = (...args) => new Color_default(...args, "hex");
input_default.format.hex = hex2rgb_default;
input_default.autodetect.push({
  p: 4,
  test: (h, ...rest) => {
    if (!rest.length && type_default(h) === "string" && [3, 4, 5, 6, 7, 8, 9].indexOf(h.length) >= 0) {
      return "hex";
    }
  }
});

// node_modules/chroma-js/src/io/hsi/hsi2rgb.js
var { cos } = Math;
var hsi2rgb = (...args) => {
  args = unpack_default(args, "hsi");
  let [h, s, i] = args;
  let r, g, b;
  if (isNaN(h))
    h = 0;
  if (isNaN(s))
    s = 0;
  if (h > 360)
    h -= 360;
  if (h < 0)
    h += 360;
  h /= 360;
  if (h < 1 / 3) {
    b = (1 - s) / 3;
    r = (1 + s * cos(TWOPI * h) / cos(PITHIRD - TWOPI * h)) / 3;
    g = 1 - (b + r);
  } else if (h < 2 / 3) {
    h -= 1 / 3;
    r = (1 - s) / 3;
    g = (1 + s * cos(TWOPI * h) / cos(PITHIRD - TWOPI * h)) / 3;
    b = 1 - (r + g);
  } else {
    h -= 2 / 3;
    g = (1 - s) / 3;
    b = (1 + s * cos(TWOPI * h) / cos(PITHIRD - TWOPI * h)) / 3;
    r = 1 - (g + b);
  }
  r = limit_default(i * r * 3);
  g = limit_default(i * g * 3);
  b = limit_default(i * b * 3);
  return [r * 255, g * 255, b * 255, args.length > 3 ? args[3] : 1];
};
var hsi2rgb_default = hsi2rgb;

// node_modules/chroma-js/src/io/hsi/rgb2hsi.js
var { min: min2, sqrt, acos } = Math;
var rgb2hsi = (...args) => {
  let [r, g, b] = unpack_default(args, "rgb");
  r /= 255;
  g /= 255;
  b /= 255;
  let h;
  const min_ = min2(r, g, b);
  const i = (r + g + b) / 3;
  const s = i > 0 ? 1 - min_ / i : 0;
  if (s === 0) {
    h = NaN;
  } else {
    h = (r - g + (r - b)) / 2;
    h /= sqrt((r - g) * (r - g) + (r - b) * (g - b));
    h = acos(h);
    if (b > g) {
      h = TWOPI - h;
    }
    h /= TWOPI;
  }
  return [h * 360, s, i];
};
var rgb2hsi_default = rgb2hsi;

// node_modules/chroma-js/src/io/hsi/index.js
Color_default.prototype.hsi = function() {
  return rgb2hsi_default(this._rgb);
};
chroma_default.hsi = (...args) => new Color_default(...args, "hsi");
input_default.format.hsi = hsi2rgb_default;
input_default.autodetect.push({
  p: 2,
  test: (...args) => {
    args = unpack_default(args, "hsi");
    if (type_default(args) === "array" && args.length === 3) {
      return "hsi";
    }
  }
});

// node_modules/chroma-js/src/io/hsl/index.js
Color_default.prototype.hsl = function() {
  return rgb2hsl_default(this._rgb);
};
chroma_default.hsl = (...args) => new Color_default(...args, "hsl");
input_default.format.hsl = hsl2rgb_default;
input_default.autodetect.push({
  p: 2,
  test: (...args) => {
    args = unpack_default(args, "hsl");
    if (type_default(args) === "array" && args.length === 3) {
      return "hsl";
    }
  }
});

// node_modules/chroma-js/src/io/hsv/hsv2rgb.js
var { floor: floor2 } = Math;
var hsv2rgb = (...args) => {
  args = unpack_default(args, "hsv");
  let [h, s, v] = args;
  let r, g, b;
  v *= 255;
  if (s === 0) {
    r = g = b = v;
  } else {
    if (h === 360)
      h = 0;
    if (h > 360)
      h -= 360;
    if (h < 0)
      h += 360;
    h /= 60;
    const i = floor2(h);
    const f = h - i;
    const p = v * (1 - s);
    const q = v * (1 - s * f);
    const t = v * (1 - s * (1 - f));
    switch (i) {
      case 0:
        [r, g, b] = [v, t, p];
        break;
      case 1:
        [r, g, b] = [q, v, p];
        break;
      case 2:
        [r, g, b] = [p, v, t];
        break;
      case 3:
        [r, g, b] = [p, q, v];
        break;
      case 4:
        [r, g, b] = [t, p, v];
        break;
      case 5:
        [r, g, b] = [v, p, q];
        break;
    }
  }
  return [r, g, b, args.length > 3 ? args[3] : 1];
};
var hsv2rgb_default = hsv2rgb;

// node_modules/chroma-js/src/io/hsv/rgb2hsv.js
var { min: min3, max: max3 } = Math;
var rgb2hsl2 = (...args) => {
  args = unpack_default(args, "rgb");
  let [r, g, b] = args;
  const min_ = min3(r, g, b);
  const max_ = max3(r, g, b);
  const delta = max_ - min_;
  let h, s, v;
  v = max_ / 255;
  if (max_ === 0) {
    h = Number.NaN;
    s = 0;
  } else {
    s = delta / max_;
    if (r === max_)
      h = (g - b) / delta;
    if (g === max_)
      h = 2 + (b - r) / delta;
    if (b === max_)
      h = 4 + (r - g) / delta;
    h *= 60;
    if (h < 0)
      h += 360;
  }
  return [h, s, v];
};
var rgb2hsv_default = rgb2hsl2;

// node_modules/chroma-js/src/io/hsv/index.js
Color_default.prototype.hsv = function() {
  return rgb2hsv_default(this._rgb);
};
chroma_default.hsv = (...args) => new Color_default(...args, "hsv");
input_default.format.hsv = hsv2rgb_default;
input_default.autodetect.push({
  p: 2,
  test: (...args) => {
    args = unpack_default(args, "hsv");
    if (type_default(args) === "array" && args.length === 3) {
      return "hsv";
    }
  }
});

// node_modules/chroma-js/src/io/lab/lab-constants.js
var lab_constants_default = {
  // Corresponds roughly to RGB brighter/darker
  Kn: 18,
  // D65 standard referent
  Xn: 0.95047,
  Yn: 1,
  Zn: 1.08883,
  t0: 0.137931034,
  // 4 / 29
  t1: 0.206896552,
  // 6 / 29
  t2: 0.12841855,
  // 3 * t1 * t1
  t3: 8856452e-9
  // t1 * t1 * t1
};

// node_modules/chroma-js/src/io/lab/lab2rgb.js
var { pow } = Math;
var lab2rgb = (...args) => {
  args = unpack_default(args, "lab");
  const [l, a, b] = args;
  let x, y, z, r, g, b_;
  y = (l + 16) / 116;
  x = isNaN(a) ? y : y + a / 500;
  z = isNaN(b) ? y : y - b / 200;
  y = lab_constants_default.Yn * lab_xyz(y);
  x = lab_constants_default.Xn * lab_xyz(x);
  z = lab_constants_default.Zn * lab_xyz(z);
  r = xyz_rgb(3.2404542 * x - 1.5371385 * y - 0.4985314 * z);
  g = xyz_rgb(-0.969266 * x + 1.8760108 * y + 0.041556 * z);
  b_ = xyz_rgb(0.0556434 * x - 0.2040259 * y + 1.0572252 * z);
  return [r, g, b_, args.length > 3 ? args[3] : 1];
};
var xyz_rgb = (r) => {
  return 255 * (r <= 304e-5 ? 12.92 * r : 1.055 * pow(r, 1 / 2.4) - 0.055);
};
var lab_xyz = (t) => {
  return t > lab_constants_default.t1 ? t * t * t : lab_constants_default.t2 * (t - lab_constants_default.t0);
};
var lab2rgb_default = lab2rgb;

// node_modules/chroma-js/src/io/lab/rgb2lab.js
var { pow: pow2 } = Math;
var rgb2lab = (...args) => {
  const [r, g, b] = unpack_default(args, "rgb");
  const [x, y, z] = rgb2xyz(r, g, b);
  const l = 116 * y - 16;
  return [l < 0 ? 0 : l, 500 * (x - y), 200 * (y - z)];
};
var rgb_xyz = (r) => {
  if ((r /= 255) <= 0.04045)
    return r / 12.92;
  return pow2((r + 0.055) / 1.055, 2.4);
};
var xyz_lab = (t) => {
  if (t > lab_constants_default.t3)
    return pow2(t, 1 / 3);
  return t / lab_constants_default.t2 + lab_constants_default.t0;
};
var rgb2xyz = (r, g, b) => {
  r = rgb_xyz(r);
  g = rgb_xyz(g);
  b = rgb_xyz(b);
  const x = xyz_lab(
    (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / lab_constants_default.Xn
  );
  const y = xyz_lab(
    (0.2126729 * r + 0.7151522 * g + 0.072175 * b) / lab_constants_default.Yn
  );
  const z = xyz_lab(
    (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / lab_constants_default.Zn
  );
  return [x, y, z];
};
var rgb2lab_default = rgb2lab;

// node_modules/chroma-js/src/io/lab/index.js
Color_default.prototype.lab = function() {
  return rgb2lab_default(this._rgb);
};
chroma_default.lab = (...args) => new Color_default(...args, "lab");
input_default.format.lab = lab2rgb_default;
input_default.autodetect.push({
  p: 2,
  test: (...args) => {
    args = unpack_default(args, "lab");
    if (type_default(args) === "array" && args.length === 3) {
      return "lab";
    }
  }
});

// node_modules/chroma-js/src/io/lch/lch2lab.js
var { sin, cos: cos2 } = Math;
var lch2lab = (...args) => {
  let [l, c, h] = unpack_default(args, "lch");
  if (isNaN(h))
    h = 0;
  h = h * DEG2RAD;
  return [l, cos2(h) * c, sin(h) * c];
};
var lch2lab_default = lch2lab;

// node_modules/chroma-js/src/io/lch/lch2rgb.js
var lch2rgb = (...args) => {
  args = unpack_default(args, "lch");
  const [l, c, h] = args;
  const [L, a, b_] = lch2lab_default(l, c, h);
  const [r, g, b] = lab2rgb_default(L, a, b_);
  return [r, g, b, args.length > 3 ? args[3] : 1];
};
var lch2rgb_default = lch2rgb;

// node_modules/chroma-js/src/io/lch/hcl2rgb.js
var hcl2rgb = (...args) => {
  const hcl = unpack_default(args, "hcl").reverse();
  return lch2rgb_default(...hcl);
};
var hcl2rgb_default = hcl2rgb;

// node_modules/chroma-js/src/io/lch/lab2lch.js
var { sqrt: sqrt2, atan2, round: round5 } = Math;
var lab2lch = (...args) => {
  const [l, a, b] = unpack_default(args, "lab");
  const c = sqrt2(a * a + b * b);
  let h = (atan2(b, a) * RAD2DEG + 360) % 360;
  if (round5(c * 1e4) === 0)
    h = Number.NaN;
  return [l, c, h];
};
var lab2lch_default = lab2lch;

// node_modules/chroma-js/src/io/lch/rgb2lch.js
var rgb2lch = (...args) => {
  const [r, g, b] = unpack_default(args, "rgb");
  const [l, a, b_] = rgb2lab_default(r, g, b);
  return lab2lch_default(l, a, b_);
};
var rgb2lch_default = rgb2lch;

// node_modules/chroma-js/src/io/lch/index.js
Color_default.prototype.lch = function() {
  return rgb2lch_default(this._rgb);
};
Color_default.prototype.hcl = function() {
  return rgb2lch_default(this._rgb).reverse();
};
chroma_default.lch = (...args) => new Color_default(...args, "lch");
chroma_default.hcl = (...args) => new Color_default(...args, "hcl");
input_default.format.lch = lch2rgb_default;
input_default.format.hcl = hcl2rgb_default;
["lch", "hcl"].forEach(
  (m) => input_default.autodetect.push({
    p: 2,
    test: (...args) => {
      args = unpack_default(args, m);
      if (type_default(args) === "array" && args.length === 3) {
        return m;
      }
    }
  })
);

// node_modules/chroma-js/src/colors/w3cx11.js
var w3cx11 = {
  aliceblue: "#f0f8ff",
  antiquewhite: "#faebd7",
  aqua: "#00ffff",
  aquamarine: "#7fffd4",
  azure: "#f0ffff",
  beige: "#f5f5dc",
  bisque: "#ffe4c4",
  black: "#000000",
  blanchedalmond: "#ffebcd",
  blue: "#0000ff",
  blueviolet: "#8a2be2",
  brown: "#a52a2a",
  burlywood: "#deb887",
  cadetblue: "#5f9ea0",
  chartreuse: "#7fff00",
  chocolate: "#d2691e",
  coral: "#ff7f50",
  cornflowerblue: "#6495ed",
  cornsilk: "#fff8dc",
  crimson: "#dc143c",
  cyan: "#00ffff",
  darkblue: "#00008b",
  darkcyan: "#008b8b",
  darkgoldenrod: "#b8860b",
  darkgray: "#a9a9a9",
  darkgreen: "#006400",
  darkgrey: "#a9a9a9",
  darkkhaki: "#bdb76b",
  darkmagenta: "#8b008b",
  darkolivegreen: "#556b2f",
  darkorange: "#ff8c00",
  darkorchid: "#9932cc",
  darkred: "#8b0000",
  darksalmon: "#e9967a",
  darkseagreen: "#8fbc8f",
  darkslateblue: "#483d8b",
  darkslategray: "#2f4f4f",
  darkslategrey: "#2f4f4f",
  darkturquoise: "#00ced1",
  darkviolet: "#9400d3",
  deeppink: "#ff1493",
  deepskyblue: "#00bfff",
  dimgray: "#696969",
  dimgrey: "#696969",
  dodgerblue: "#1e90ff",
  firebrick: "#b22222",
  floralwhite: "#fffaf0",
  forestgreen: "#228b22",
  fuchsia: "#ff00ff",
  gainsboro: "#dcdcdc",
  ghostwhite: "#f8f8ff",
  gold: "#ffd700",
  goldenrod: "#daa520",
  gray: "#808080",
  green: "#008000",
  greenyellow: "#adff2f",
  grey: "#808080",
  honeydew: "#f0fff0",
  hotpink: "#ff69b4",
  indianred: "#cd5c5c",
  indigo: "#4b0082",
  ivory: "#fffff0",
  khaki: "#f0e68c",
  laserlemon: "#ffff54",
  lavender: "#e6e6fa",
  lavenderblush: "#fff0f5",
  lawngreen: "#7cfc00",
  lemonchiffon: "#fffacd",
  lightblue: "#add8e6",
  lightcoral: "#f08080",
  lightcyan: "#e0ffff",
  lightgoldenrod: "#fafad2",
  lightgoldenrodyellow: "#fafad2",
  lightgray: "#d3d3d3",
  lightgreen: "#90ee90",
  lightgrey: "#d3d3d3",
  lightpink: "#ffb6c1",
  lightsalmon: "#ffa07a",
  lightseagreen: "#20b2aa",
  lightskyblue: "#87cefa",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  lightsteelblue: "#b0c4de",
  lightyellow: "#ffffe0",
  lime: "#00ff00",
  limegreen: "#32cd32",
  linen: "#faf0e6",
  magenta: "#ff00ff",
  maroon: "#800000",
  maroon2: "#7f0000",
  maroon3: "#b03060",
  mediumaquamarine: "#66cdaa",
  mediumblue: "#0000cd",
  mediumorchid: "#ba55d3",
  mediumpurple: "#9370db",
  mediumseagreen: "#3cb371",
  mediumslateblue: "#7b68ee",
  mediumspringgreen: "#00fa9a",
  mediumturquoise: "#48d1cc",
  mediumvioletred: "#c71585",
  midnightblue: "#191970",
  mintcream: "#f5fffa",
  mistyrose: "#ffe4e1",
  moccasin: "#ffe4b5",
  navajowhite: "#ffdead",
  navy: "#000080",
  oldlace: "#fdf5e6",
  olive: "#808000",
  olivedrab: "#6b8e23",
  orange: "#ffa500",
  orangered: "#ff4500",
  orchid: "#da70d6",
  palegoldenrod: "#eee8aa",
  palegreen: "#98fb98",
  paleturquoise: "#afeeee",
  palevioletred: "#db7093",
  papayawhip: "#ffefd5",
  peachpuff: "#ffdab9",
  peru: "#cd853f",
  pink: "#ffc0cb",
  plum: "#dda0dd",
  powderblue: "#b0e0e6",
  purple: "#800080",
  purple2: "#7f007f",
  purple3: "#a020f0",
  rebeccapurple: "#663399",
  red: "#ff0000",
  rosybrown: "#bc8f8f",
  royalblue: "#4169e1",
  saddlebrown: "#8b4513",
  salmon: "#fa8072",
  sandybrown: "#f4a460",
  seagreen: "#2e8b57",
  seashell: "#fff5ee",
  sienna: "#a0522d",
  silver: "#c0c0c0",
  skyblue: "#87ceeb",
  slateblue: "#6a5acd",
  slategray: "#708090",
  slategrey: "#708090",
  snow: "#fffafa",
  springgreen: "#00ff7f",
  steelblue: "#4682b4",
  tan: "#d2b48c",
  teal: "#008080",
  thistle: "#d8bfd8",
  tomato: "#ff6347",
  turquoise: "#40e0d0",
  violet: "#ee82ee",
  wheat: "#f5deb3",
  white: "#ffffff",
  whitesmoke: "#f5f5f5",
  yellow: "#ffff00",
  yellowgreen: "#9acd32"
};
var w3cx11_default = w3cx11;

// node_modules/chroma-js/src/io/named/index.js
Color_default.prototype.name = function() {
  const hex = rgb2hex_default(this._rgb, "rgb");
  for (let n of Object.keys(w3cx11_default)) {
    if (w3cx11_default[n] === hex)
      return n.toLowerCase();
  }
  return hex;
};
input_default.format.named = (name) => {
  name = name.toLowerCase();
  if (w3cx11_default[name])
    return hex2rgb_default(w3cx11_default[name]);
  throw new Error("unknown color name: " + name);
};
input_default.autodetect.push({
  p: 5,
  test: (h, ...rest) => {
    if (!rest.length && type_default(h) === "string" && w3cx11_default[h.toLowerCase()]) {
      return "named";
    }
  }
});

// node_modules/chroma-js/src/io/num/num2rgb.js
var num2rgb = (num2) => {
  if (type_default(num2) == "number" && num2 >= 0 && num2 <= 16777215) {
    const r = num2 >> 16;
    const g = num2 >> 8 & 255;
    const b = num2 & 255;
    return [r, g, b, 1];
  }
  throw new Error("unknown num color: " + num2);
};
var num2rgb_default = num2rgb;

// node_modules/chroma-js/src/io/num/rgb2num.js
var rgb2num = (...args) => {
  const [r, g, b] = unpack_default(args, "rgb");
  return (r << 16) + (g << 8) + b;
};
var rgb2num_default = rgb2num;

// node_modules/chroma-js/src/io/num/index.js
Color_default.prototype.num = function() {
  return rgb2num_default(this._rgb);
};
chroma_default.num = (...args) => new Color_default(...args, "num");
input_default.format.num = num2rgb_default;
input_default.autodetect.push({
  p: 5,
  test: (...args) => {
    if (args.length === 1 && type_default(args[0]) === "number" && args[0] >= 0 && args[0] <= 16777215) {
      return "num";
    }
  }
});

// node_modules/chroma-js/src/io/rgb/index.js
var { round: round6 } = Math;
Color_default.prototype.rgb = function(rnd2 = true) {
  if (rnd2 === false)
    return this._rgb.slice(0, 3);
  return this._rgb.slice(0, 3).map(round6);
};
Color_default.prototype.rgba = function(rnd2 = true) {
  return this._rgb.slice(0, 4).map((v, i) => {
    return i < 3 ? rnd2 === false ? v : round6(v) : v;
  });
};
chroma_default.rgb = (...args) => new Color_default(...args, "rgb");
input_default.format.rgb = (...args) => {
  const rgba = unpack_default(args, "rgba");
  if (rgba[3] === void 0)
    rgba[3] = 1;
  return rgba;
};
input_default.autodetect.push({
  p: 3,
  test: (...args) => {
    args = unpack_default(args, "rgba");
    if (type_default(args) === "array" && (args.length === 3 || args.length === 4 && type_default(args[3]) == "number" && args[3] >= 0 && args[3] <= 1)) {
      return "rgb";
    }
  }
});

// node_modules/chroma-js/src/io/temp/temperature2rgb.js
var { log } = Math;
var temperature2rgb = (kelvin) => {
  const temp = kelvin / 100;
  let r, g, b;
  if (temp < 66) {
    r = 255;
    g = temp < 6 ? 0 : -155.25485562709179 - 0.44596950469579133 * (g = temp - 2) + 104.49216199393888 * log(g);
    b = temp < 20 ? 0 : -254.76935184120902 + 0.8274096064007395 * (b = temp - 10) + 115.67994401066147 * log(b);
  } else {
    r = 351.97690566805693 + 0.114206453784165 * (r = temp - 55) - 40.25366309332127 * log(r);
    g = 325.4494125711974 + 0.07943456536662342 * (g = temp - 50) - 28.0852963507957 * log(g);
    b = 255;
  }
  return [r, g, b, 1];
};
var temperature2rgb_default = temperature2rgb;

// node_modules/chroma-js/src/io/temp/rgb2temperature.js
var { round: round7 } = Math;
var rgb2temperature = (...args) => {
  const rgb2 = unpack_default(args, "rgb");
  const r = rgb2[0], b = rgb2[2];
  let minTemp = 1e3;
  let maxTemp = 4e4;
  const eps = 0.4;
  let temp;
  while (maxTemp - minTemp > eps) {
    temp = (maxTemp + minTemp) * 0.5;
    const rgb3 = temperature2rgb_default(temp);
    if (rgb3[2] / rgb3[0] >= b / r) {
      maxTemp = temp;
    } else {
      minTemp = temp;
    }
  }
  return round7(temp);
};
var rgb2temperature_default = rgb2temperature;

// node_modules/chroma-js/src/io/temp/index.js
Color_default.prototype.temp = Color_default.prototype.kelvin = Color_default.prototype.temperature = function() {
  return rgb2temperature_default(this._rgb);
};
chroma_default.temp = chroma_default.kelvin = chroma_default.temperature = (...args) => new Color_default(...args, "temp");
input_default.format.temp = input_default.format.kelvin = input_default.format.temperature = temperature2rgb_default;

// node_modules/chroma-js/src/io/oklab/oklab2rgb.js
var { pow: pow3, sign } = Math;
var oklab2rgb = (...args) => {
  args = unpack_default(args, "lab");
  const [L, a, b] = args;
  const l = pow3(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = pow3(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = pow3(L - 0.0894841775 * a - 1.291485548 * b, 3);
  return [
    255 * lrgb2rgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    255 * lrgb2rgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    255 * lrgb2rgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    args.length > 3 ? args[3] : 1
  ];
};
var oklab2rgb_default = oklab2rgb;
function lrgb2rgb(c) {
  const abs3 = Math.abs(c);
  if (abs3 > 31308e-7) {
    return (sign(c) || 1) * (1.055 * pow3(abs3, 1 / 2.4) - 0.055);
  }
  return c * 12.92;
}

// node_modules/chroma-js/src/io/oklab/rgb2oklab.js
var { cbrt, pow: pow4, sign: sign2 } = Math;
var rgb2oklab = (...args) => {
  const [r, g, b] = unpack_default(args, "rgb");
  const [lr, lg, lb] = [
    rgb2lrgb(r / 255),
    rgb2lrgb(g / 255),
    rgb2lrgb(b / 255)
  ];
  const l = cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
};
var rgb2oklab_default = rgb2oklab;
function rgb2lrgb(c) {
  const abs3 = Math.abs(c);
  if (abs3 < 0.04045) {
    return c / 12.92;
  }
  return (sign2(c) || 1) * pow4((abs3 + 0.055) / 1.055, 2.4);
}

// node_modules/chroma-js/src/io/oklab/index.js
Color_default.prototype.oklab = function() {
  return rgb2oklab_default(this._rgb);
};
chroma_default.oklab = (...args) => new Color_default(...args, "oklab");
input_default.format.oklab = oklab2rgb_default;
input_default.autodetect.push({
  p: 3,
  test: (...args) => {
    args = unpack_default(args, "oklab");
    if (type_default(args) === "array" && args.length === 3) {
      return "oklab";
    }
  }
});

// node_modules/chroma-js/src/io/oklch/oklch2rgb.js
var oklch2rgb = (...args) => {
  args = unpack_default(args, "lch");
  const [l, c, h] = args;
  const [L, a, b_] = lch2lab_default(l, c, h);
  const [r, g, b] = oklab2rgb_default(L, a, b_);
  return [r, g, b, args.length > 3 ? args[3] : 1];
};
var oklch2rgb_default = oklch2rgb;

// node_modules/chroma-js/src/io/oklch/rgb2oklch.js
var rgb2oklch = (...args) => {
  const [r, g, b] = unpack_default(args, "rgb");
  const [l, a, b_] = rgb2oklab_default(r, g, b);
  return lab2lch_default(l, a, b_);
};
var rgb2oklch_default = rgb2oklch;

// node_modules/chroma-js/src/io/oklch/index.js
Color_default.prototype.oklch = function() {
  return rgb2oklch_default(this._rgb);
};
chroma_default.oklch = (...args) => new Color_default(...args, "oklch");
input_default.format.oklch = oklch2rgb_default;
input_default.autodetect.push({
  p: 3,
  test: (...args) => {
    args = unpack_default(args, "oklch");
    if (type_default(args) === "array" && args.length === 3) {
      return "oklch";
    }
  }
});

// node_modules/chroma-js/src/ops/alpha.js
Color_default.prototype.alpha = function(a, mutate = false) {
  if (a !== void 0 && type_default(a) === "number") {
    if (mutate) {
      this._rgb[3] = a;
      return this;
    }
    return new Color_default([this._rgb[0], this._rgb[1], this._rgb[2], a], "rgb");
  }
  return this._rgb[3];
};

// node_modules/chroma-js/src/ops/clipped.js
Color_default.prototype.clipped = function() {
  return this._rgb._clipped || false;
};

// node_modules/chroma-js/src/ops/darken.js
Color_default.prototype.darken = function(amount = 1) {
  const me = this;
  const lab2 = me.lab();
  lab2[0] -= lab_constants_default.Kn * amount;
  return new Color_default(lab2, "lab").alpha(me.alpha(), true);
};
Color_default.prototype.brighten = function(amount = 1) {
  return this.darken(-amount);
};
Color_default.prototype.darker = Color_default.prototype.darken;
Color_default.prototype.brighter = Color_default.prototype.brighten;

// node_modules/chroma-js/src/ops/get.js
Color_default.prototype.get = function(mc) {
  const [mode, channel] = mc.split(".");
  const src = this[mode]();
  if (channel) {
    const i = mode.indexOf(channel) - (mode.substr(0, 2) === "ok" ? 2 : 0);
    if (i > -1)
      return src[i];
    throw new Error(`unknown channel ${channel} in mode ${mode}`);
  } else {
    return src;
  }
};

// node_modules/chroma-js/src/ops/luminance.js
var { pow: pow5 } = Math;
var EPS = 1e-7;
var MAX_ITER = 20;
Color_default.prototype.luminance = function(lum, mode = "rgb") {
  if (lum !== void 0 && type_default(lum) === "number") {
    if (lum === 0) {
      return new Color_default([0, 0, 0, this._rgb[3]], "rgb");
    }
    if (lum === 1) {
      return new Color_default([255, 255, 255, this._rgb[3]], "rgb");
    }
    let cur_lum = this.luminance();
    let max_iter = MAX_ITER;
    const test = (low, high) => {
      const mid = low.interpolate(high, 0.5, mode);
      const lm = mid.luminance();
      if (Math.abs(lum - lm) < EPS || !max_iter--) {
        return mid;
      }
      return lm > lum ? test(low, mid) : test(mid, high);
    };
    const rgb2 = (cur_lum > lum ? test(new Color_default([0, 0, 0]), this) : test(this, new Color_default([255, 255, 255]))).rgb();
    return new Color_default([...rgb2, this._rgb[3]]);
  }
  return rgb2luminance(...this._rgb.slice(0, 3));
};
var rgb2luminance = (r, g, b) => {
  r = luminance_x(r);
  g = luminance_x(g);
  b = luminance_x(b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
var luminance_x = (x) => {
  x /= 255;
  return x <= 0.03928 ? x / 12.92 : pow5((x + 0.055) / 1.055, 2.4);
};

// node_modules/chroma-js/src/interpolator/index.js
var interpolator_default = {};

// node_modules/chroma-js/src/generator/mix.js
var mix_default = (col1, col2, f = 0.5, ...rest) => {
  let mode = rest[0] || "lrgb";
  if (!interpolator_default[mode] && !rest.length) {
    mode = Object.keys(interpolator_default)[0];
  }
  if (!interpolator_default[mode]) {
    throw new Error(`interpolation mode ${mode} is not defined`);
  }
  if (type_default(col1) !== "object")
    col1 = new Color_default(col1);
  if (type_default(col2) !== "object")
    col2 = new Color_default(col2);
  return interpolator_default[mode](col1, col2, f).alpha(
    col1.alpha() + f * (col2.alpha() - col1.alpha())
  );
};

// node_modules/chroma-js/src/ops/mix.js
Color_default.prototype.mix = Color_default.prototype.interpolate = function(col2, f = 0.5, ...rest) {
  return mix_default(this, col2, f, ...rest);
};

// node_modules/chroma-js/src/ops/premultiply.js
Color_default.prototype.premultiply = function(mutate = false) {
  const rgb2 = this._rgb;
  const a = rgb2[3];
  if (mutate) {
    this._rgb = [rgb2[0] * a, rgb2[1] * a, rgb2[2] * a, a];
    return this;
  } else {
    return new Color_default([rgb2[0] * a, rgb2[1] * a, rgb2[2] * a, a], "rgb");
  }
};

// node_modules/chroma-js/src/ops/saturate.js
Color_default.prototype.saturate = function(amount = 1) {
  const me = this;
  const lch2 = me.lch();
  lch2[1] += lab_constants_default.Kn * amount;
  if (lch2[1] < 0)
    lch2[1] = 0;
  return new Color_default(lch2, "lch").alpha(me.alpha(), true);
};
Color_default.prototype.desaturate = function(amount = 1) {
  return this.saturate(-amount);
};

// node_modules/chroma-js/src/ops/set.js
Color_default.prototype.set = function(mc, value, mutate = false) {
  const [mode, channel] = mc.split(".");
  const src = this[mode]();
  if (channel) {
    const i = mode.indexOf(channel) - (mode.substr(0, 2) === "ok" ? 2 : 0);
    if (i > -1) {
      if (type_default(value) == "string") {
        switch (value.charAt(0)) {
          case "+":
            src[i] += +value;
            break;
          case "-":
            src[i] += +value;
            break;
          case "*":
            src[i] *= +value.substr(1);
            break;
          case "/":
            src[i] /= +value.substr(1);
            break;
          default:
            src[i] = +value;
        }
      } else if (type_default(value) === "number") {
        src[i] = value;
      } else {
        throw new Error(`unsupported value for Color.set`);
      }
      const out = new Color_default(src, mode);
      if (mutate) {
        this._rgb = out._rgb;
        return this;
      }
      return out;
    }
    throw new Error(`unknown channel ${channel} in mode ${mode}`);
  } else {
    return src;
  }
};

// node_modules/chroma-js/src/ops/shade.js
Color_default.prototype.tint = function(f = 0.5, ...rest) {
  return mix_default(this, "white", f, ...rest);
};
Color_default.prototype.shade = function(f = 0.5, ...rest) {
  return mix_default(this, "black", f, ...rest);
};

// node_modules/chroma-js/src/interpolator/rgb.js
var rgb = (col1, col2, f) => {
  const xyz0 = col1._rgb;
  const xyz1 = col2._rgb;
  return new Color_default(
    xyz0[0] + f * (xyz1[0] - xyz0[0]),
    xyz0[1] + f * (xyz1[1] - xyz0[1]),
    xyz0[2] + f * (xyz1[2] - xyz0[2]),
    "rgb"
  );
};
interpolator_default.rgb = rgb;

// node_modules/chroma-js/src/interpolator/lrgb.js
var { sqrt: sqrt3, pow: pow6 } = Math;
var lrgb = (col1, col2, f) => {
  const [x1, y1, z1] = col1._rgb;
  const [x2, y2, z2] = col2._rgb;
  return new Color_default(
    sqrt3(pow6(x1, 2) * (1 - f) + pow6(x2, 2) * f),
    sqrt3(pow6(y1, 2) * (1 - f) + pow6(y2, 2) * f),
    sqrt3(pow6(z1, 2) * (1 - f) + pow6(z2, 2) * f),
    "rgb"
  );
};
interpolator_default.lrgb = lrgb;

// node_modules/chroma-js/src/interpolator/lab.js
var lab = (col1, col2, f) => {
  const xyz0 = col1.lab();
  const xyz1 = col2.lab();
  return new Color_default(
    xyz0[0] + f * (xyz1[0] - xyz0[0]),
    xyz0[1] + f * (xyz1[1] - xyz0[1]),
    xyz0[2] + f * (xyz1[2] - xyz0[2]),
    "lab"
  );
};
interpolator_default.lab = lab;

// node_modules/chroma-js/src/interpolator/_hsx.js
var hsx_default = (col1, col2, f, m) => {
  let xyz0, xyz1;
  if (m === "hsl") {
    xyz0 = col1.hsl();
    xyz1 = col2.hsl();
  } else if (m === "hsv") {
    xyz0 = col1.hsv();
    xyz1 = col2.hsv();
  } else if (m === "hcg") {
    xyz0 = col1.hcg();
    xyz1 = col2.hcg();
  } else if (m === "hsi") {
    xyz0 = col1.hsi();
    xyz1 = col2.hsi();
  } else if (m === "lch" || m === "hcl") {
    m = "hcl";
    xyz0 = col1.hcl();
    xyz1 = col2.hcl();
  } else if (m === "oklch") {
    xyz0 = col1.oklch().reverse();
    xyz1 = col2.oklch().reverse();
  }
  let hue0, hue1, sat0, sat1, lbv0, lbv1;
  if (m.substr(0, 1) === "h" || m === "oklch") {
    [hue0, sat0, lbv0] = xyz0;
    [hue1, sat1, lbv1] = xyz1;
  }
  let sat, hue, lbv, dh;
  if (!isNaN(hue0) && !isNaN(hue1)) {
    if (hue1 > hue0 && hue1 - hue0 > 180) {
      dh = hue1 - (hue0 + 360);
    } else if (hue1 < hue0 && hue0 - hue1 > 180) {
      dh = hue1 + 360 - hue0;
    } else {
      dh = hue1 - hue0;
    }
    hue = hue0 + f * dh;
  } else if (!isNaN(hue0)) {
    hue = hue0;
    if ((lbv1 == 1 || lbv1 == 0) && m != "hsv")
      sat = sat0;
  } else if (!isNaN(hue1)) {
    hue = hue1;
    if ((lbv0 == 1 || lbv0 == 0) && m != "hsv")
      sat = sat1;
  } else {
    hue = Number.NaN;
  }
  if (sat === void 0)
    sat = sat0 + f * (sat1 - sat0);
  lbv = lbv0 + f * (lbv1 - lbv0);
  return m === "oklch" ? new Color_default([lbv, sat, hue], m) : new Color_default([hue, sat, lbv], m);
};

// node_modules/chroma-js/src/interpolator/lch.js
var lch = (col1, col2, f) => {
  return hsx_default(col1, col2, f, "lch");
};
interpolator_default.lch = lch;
interpolator_default.hcl = lch;

// node_modules/chroma-js/src/interpolator/num.js
var num = (col1, col2, f) => {
  const c1 = col1.num();
  const c2 = col2.num();
  return new Color_default(c1 + f * (c2 - c1), "num");
};
interpolator_default.num = num;

// node_modules/chroma-js/src/interpolator/hcg.js
var hcg = (col1, col2, f) => {
  return hsx_default(col1, col2, f, "hcg");
};
interpolator_default.hcg = hcg;

// node_modules/chroma-js/src/interpolator/hsi.js
var hsi = (col1, col2, f) => {
  return hsx_default(col1, col2, f, "hsi");
};
interpolator_default.hsi = hsi;

// node_modules/chroma-js/src/interpolator/hsl.js
var hsl = (col1, col2, f) => {
  return hsx_default(col1, col2, f, "hsl");
};
interpolator_default.hsl = hsl;

// node_modules/chroma-js/src/interpolator/hsv.js
var hsv = (col1, col2, f) => {
  return hsx_default(col1, col2, f, "hsv");
};
interpolator_default.hsv = hsv;

// node_modules/chroma-js/src/interpolator/oklab.js
var oklab = (col1, col2, f) => {
  const xyz0 = col1.oklab();
  const xyz1 = col2.oklab();
  return new Color_default(
    xyz0[0] + f * (xyz1[0] - xyz0[0]),
    xyz0[1] + f * (xyz1[1] - xyz0[1]),
    xyz0[2] + f * (xyz1[2] - xyz0[2]),
    "oklab"
  );
};
interpolator_default.oklab = oklab;

// node_modules/chroma-js/src/interpolator/oklch.js
var oklch = (col1, col2, f) => {
  return hsx_default(col1, col2, f, "oklch");
};
interpolator_default.oklch = oklch;

// node_modules/chroma-js/src/generator/average.js
var { pow: pow7, sqrt: sqrt4, PI: PI2, cos: cos3, sin: sin2, atan2: atan22 } = Math;
var average_default = (colors, mode = "lrgb", weights = null) => {
  const l = colors.length;
  if (!weights)
    weights = Array.from(new Array(l)).map(() => 1);
  const k = l / weights.reduce(function(a, b) {
    return a + b;
  });
  weights.forEach((w, i) => {
    weights[i] *= k;
  });
  colors = colors.map((c) => new Color_default(c));
  if (mode === "lrgb") {
    return _average_lrgb(colors, weights);
  }
  const first = colors.shift();
  const xyz = first.get(mode);
  const cnt = [];
  let dx = 0;
  let dy = 0;
  for (let i = 0; i < xyz.length; i++) {
    xyz[i] = (xyz[i] || 0) * weights[0];
    cnt.push(isNaN(xyz[i]) ? 0 : weights[0]);
    if (mode.charAt(i) === "h" && !isNaN(xyz[i])) {
      const A = xyz[i] / 180 * PI2;
      dx += cos3(A) * weights[0];
      dy += sin2(A) * weights[0];
    }
  }
  let alpha = first.alpha() * weights[0];
  colors.forEach((c, ci) => {
    const xyz2 = c.get(mode);
    alpha += c.alpha() * weights[ci + 1];
    for (let i = 0; i < xyz.length; i++) {
      if (!isNaN(xyz2[i])) {
        cnt[i] += weights[ci + 1];
        if (mode.charAt(i) === "h") {
          const A = xyz2[i] / 180 * PI2;
          dx += cos3(A) * weights[ci + 1];
          dy += sin2(A) * weights[ci + 1];
        } else {
          xyz[i] += xyz2[i] * weights[ci + 1];
        }
      }
    }
  });
  for (let i = 0; i < xyz.length; i++) {
    if (mode.charAt(i) === "h") {
      let A = atan22(dy / cnt[i], dx / cnt[i]) / PI2 * 180;
      while (A < 0)
        A += 360;
      while (A >= 360)
        A -= 360;
      xyz[i] = A;
    } else {
      xyz[i] = xyz[i] / cnt[i];
    }
  }
  alpha /= l;
  return new Color_default(xyz, mode).alpha(alpha > 0.99999 ? 1 : alpha, true);
};
var _average_lrgb = (colors, weights) => {
  const l = colors.length;
  const xyz = [0, 0, 0, 0];
  for (let i = 0; i < colors.length; i++) {
    const col = colors[i];
    const f = weights[i] / l;
    const rgb2 = col._rgb;
    xyz[0] += pow7(rgb2[0], 2) * f;
    xyz[1] += pow7(rgb2[1], 2) * f;
    xyz[2] += pow7(rgb2[2], 2) * f;
    xyz[3] += rgb2[3] * f;
  }
  xyz[0] = sqrt4(xyz[0]);
  xyz[1] = sqrt4(xyz[1]);
  xyz[2] = sqrt4(xyz[2]);
  if (xyz[3] > 0.9999999)
    xyz[3] = 1;
  return new Color_default(clip_rgb_default(xyz));
};

// node_modules/chroma-js/src/generator/scale.js
var { pow: pow8 } = Math;
function scale_default(colors) {
  let _mode = "rgb";
  let _nacol = chroma_default("#ccc");
  let _spread = 0;
  let _domain = [0, 1];
  let _pos = [];
  let _padding = [0, 0];
  let _classes = false;
  let _colors = [];
  let _out = false;
  let _min = 0;
  let _max = 1;
  let _correctLightness = false;
  let _colorCache = {};
  let _useCache = true;
  let _gamma = 1;
  const setColors = function(colors2) {
    colors2 = colors2 || ["#fff", "#000"];
    if (colors2 && type_default(colors2) === "string" && chroma_default.brewer && chroma_default.brewer[colors2.toLowerCase()]) {
      colors2 = chroma_default.brewer[colors2.toLowerCase()];
    }
    if (type_default(colors2) === "array") {
      if (colors2.length === 1) {
        colors2 = [colors2[0], colors2[0]];
      }
      colors2 = colors2.slice(0);
      for (let c = 0; c < colors2.length; c++) {
        colors2[c] = chroma_default(colors2[c]);
      }
      _pos.length = 0;
      for (let c = 0; c < colors2.length; c++) {
        _pos.push(c / (colors2.length - 1));
      }
    }
    resetCache();
    return _colors = colors2;
  };
  const getClass = function(value) {
    if (_classes != null) {
      const n = _classes.length - 1;
      let i = 0;
      while (i < n && value >= _classes[i]) {
        i++;
      }
      return i - 1;
    }
    return 0;
  };
  let tMapLightness = (t) => t;
  let tMapDomain = (t) => t;
  const getColor = function(val, bypassMap) {
    let col, t;
    if (bypassMap == null) {
      bypassMap = false;
    }
    if (isNaN(val) || val === null) {
      return _nacol;
    }
    if (!bypassMap) {
      if (_classes && _classes.length > 2) {
        const c = getClass(val);
        t = c / (_classes.length - 2);
      } else if (_max !== _min) {
        t = (val - _min) / (_max - _min);
      } else {
        t = 1;
      }
    } else {
      t = val;
    }
    t = tMapDomain(t);
    if (!bypassMap) {
      t = tMapLightness(t);
    }
    if (_gamma !== 1) {
      t = pow8(t, _gamma);
    }
    t = _padding[0] + t * (1 - _padding[0] - _padding[1]);
    t = limit_default(t, 0, 1);
    const k = Math.floor(t * 1e4);
    if (_useCache && _colorCache[k]) {
      col = _colorCache[k];
    } else {
      if (type_default(_colors) === "array") {
        for (let i = 0; i < _pos.length; i++) {
          const p = _pos[i];
          if (t <= p) {
            col = _colors[i];
            break;
          }
          if (t >= p && i === _pos.length - 1) {
            col = _colors[i];
            break;
          }
          if (t > p && t < _pos[i + 1]) {
            t = (t - p) / (_pos[i + 1] - p);
            col = chroma_default.interpolate(
              _colors[i],
              _colors[i + 1],
              t,
              _mode
            );
            break;
          }
        }
      } else if (type_default(_colors) === "function") {
        col = _colors(t);
      }
      if (_useCache) {
        _colorCache[k] = col;
      }
    }
    return col;
  };
  var resetCache = () => _colorCache = {};
  setColors(colors);
  const f = function(v) {
    const c = chroma_default(getColor(v));
    if (_out && c[_out]) {
      return c[_out]();
    } else {
      return c;
    }
  };
  f.classes = function(classes) {
    if (classes != null) {
      if (type_default(classes) === "array") {
        _classes = classes;
        _domain = [classes[0], classes[classes.length - 1]];
      } else {
        const d = chroma_default.analyze(_domain);
        if (classes === 0) {
          _classes = [d.min, d.max];
        } else {
          _classes = chroma_default.limits(d, "e", classes);
        }
      }
      return f;
    }
    return _classes;
  };
  f.domain = function(domain) {
    if (!arguments.length) {
      return _domain;
    }
    _min = domain[0];
    _max = domain[domain.length - 1];
    _pos = [];
    const k = _colors.length;
    if (domain.length === k && _min !== _max) {
      for (let d of Array.from(domain)) {
        _pos.push((d - _min) / (_max - _min));
      }
    } else {
      for (let c = 0; c < k; c++) {
        _pos.push(c / (k - 1));
      }
      if (domain.length > 2) {
        const tOut = domain.map((d, i) => i / (domain.length - 1));
        const tBreaks = domain.map((d) => (d - _min) / (_max - _min));
        if (!tBreaks.every((val, i) => tOut[i] === val)) {
          tMapDomain = (t) => {
            if (t <= 0 || t >= 1)
              return t;
            let i = 0;
            while (t >= tBreaks[i + 1])
              i++;
            const f2 = (t - tBreaks[i]) / (tBreaks[i + 1] - tBreaks[i]);
            const out = tOut[i] + f2 * (tOut[i + 1] - tOut[i]);
            return out;
          };
        }
      }
    }
    _domain = [_min, _max];
    return f;
  };
  f.mode = function(_m) {
    if (!arguments.length) {
      return _mode;
    }
    _mode = _m;
    resetCache();
    return f;
  };
  f.range = function(colors2, _pos2) {
    setColors(colors2, _pos2);
    return f;
  };
  f.out = function(_o) {
    _out = _o;
    return f;
  };
  f.spread = function(val) {
    if (!arguments.length) {
      return _spread;
    }
    _spread = val;
    return f;
  };
  f.correctLightness = function(v) {
    if (v == null) {
      v = true;
    }
    _correctLightness = v;
    resetCache();
    if (_correctLightness) {
      tMapLightness = function(t) {
        const L0 = getColor(0, true).lab()[0];
        const L1 = getColor(1, true).lab()[0];
        const pol = L0 > L1;
        let L_actual = getColor(t, true).lab()[0];
        const L_ideal = L0 + (L1 - L0) * t;
        let L_diff = L_actual - L_ideal;
        let t0 = 0;
        let t1 = 1;
        let max_iter = 20;
        while (Math.abs(L_diff) > 0.01 && max_iter-- > 0) {
          (function() {
            if (pol) {
              L_diff *= -1;
            }
            if (L_diff < 0) {
              t0 = t;
              t += (t1 - t) * 0.5;
            } else {
              t1 = t;
              t += (t0 - t) * 0.5;
            }
            L_actual = getColor(t, true).lab()[0];
            return L_diff = L_actual - L_ideal;
          })();
        }
        return t;
      };
    } else {
      tMapLightness = (t) => t;
    }
    return f;
  };
  f.padding = function(p) {
    if (p != null) {
      if (type_default(p) === "number") {
        p = [p, p];
      }
      _padding = p;
      return f;
    } else {
      return _padding;
    }
  };
  f.colors = function(numColors, out) {
    if (arguments.length < 2) {
      out = "hex";
    }
    let result = [];
    if (arguments.length === 0) {
      result = _colors.slice(0);
    } else if (numColors === 1) {
      result = [f(0.5)];
    } else if (numColors > 1) {
      const dm = _domain[0];
      const dd = _domain[1] - dm;
      result = __range__(0, numColors, false).map(
        (i) => f(dm + i / (numColors - 1) * dd)
      );
    } else {
      colors = [];
      let samples = [];
      if (_classes && _classes.length > 2) {
        for (let i = 1, end = _classes.length, asc = 1 <= end; asc ? i < end : i > end; asc ? i++ : i--) {
          samples.push((_classes[i - 1] + _classes[i]) * 0.5);
        }
      } else {
        samples = _domain;
      }
      result = samples.map((v) => f(v));
    }
    if (chroma_default[out]) {
      result = result.map((c) => c[out]());
    }
    return result;
  };
  f.cache = function(c) {
    if (c != null) {
      _useCache = c;
      return f;
    } else {
      return _useCache;
    }
  };
  f.gamma = function(g) {
    if (g != null) {
      _gamma = g;
      return f;
    } else {
      return _gamma;
    }
  };
  f.nodata = function(d) {
    if (d != null) {
      _nacol = chroma_default(d);
      return f;
    } else {
      return _nacol;
    }
  };
  return f;
}
function __range__(left, right, inclusive) {
  let range = [];
  let ascending = left < right;
  let end = !inclusive ? right : ascending ? right + 1 : right - 1;
  for (let i = left; ascending ? i < end : i > end; ascending ? i++ : i--) {
    range.push(i);
  }
  return range;
}

// node_modules/chroma-js/src/generator/bezier.js
var binom_row = function(n) {
  let row = [1, 1];
  for (let i = 1; i < n; i++) {
    let newrow = [1];
    for (let j = 1; j <= row.length; j++) {
      newrow[j] = (row[j] || 0) + row[j - 1];
    }
    row = newrow;
  }
  return row;
};
var bezier = function(colors) {
  let I, lab0, lab1, lab2;
  colors = colors.map((c) => new Color_default(c));
  if (colors.length === 2) {
    [lab0, lab1] = colors.map((c) => c.lab());
    I = function(t) {
      const lab3 = [0, 1, 2].map((i) => lab0[i] + t * (lab1[i] - lab0[i]));
      return new Color_default(lab3, "lab");
    };
  } else if (colors.length === 3) {
    [lab0, lab1, lab2] = colors.map((c) => c.lab());
    I = function(t) {
      const lab3 = [0, 1, 2].map(
        (i) => (1 - t) * (1 - t) * lab0[i] + 2 * (1 - t) * t * lab1[i] + t * t * lab2[i]
      );
      return new Color_default(lab3, "lab");
    };
  } else if (colors.length === 4) {
    let lab3;
    [lab0, lab1, lab2, lab3] = colors.map((c) => c.lab());
    I = function(t) {
      const lab4 = [0, 1, 2].map(
        (i) => (1 - t) * (1 - t) * (1 - t) * lab0[i] + 3 * (1 - t) * (1 - t) * t * lab1[i] + 3 * (1 - t) * t * t * lab2[i] + t * t * t * lab3[i]
      );
      return new Color_default(lab4, "lab");
    };
  } else if (colors.length >= 5) {
    let labs, row, n;
    labs = colors.map((c) => c.lab());
    n = colors.length - 1;
    row = binom_row(n);
    I = function(t) {
      const u = 1 - t;
      const lab3 = [0, 1, 2].map(
        (i) => labs.reduce(
          (sum, el, j) => sum + row[j] * u ** (n - j) * t ** j * el[i],
          0
        )
      );
      return new Color_default(lab3, "lab");
    };
  } else {
    throw new RangeError("No point in running bezier with only one color.");
  }
  return I;
};
var bezier_default = (colors) => {
  const f = bezier(colors);
  f.scale = () => scale_default(f);
  return f;
};

// node_modules/chroma-js/src/generator/blend.js
var blend = (bottom, top, mode) => {
  if (!blend[mode]) {
    throw new Error("unknown blend mode " + mode);
  }
  return blend[mode](bottom, top);
};
var blend_f = (f) => (bottom, top) => {
  const c0 = chroma_default(top).rgb();
  const c1 = chroma_default(bottom).rgb();
  return chroma_default.rgb(f(c0, c1));
};
var each = (f) => (c0, c1) => {
  const out = [];
  out[0] = f(c0[0], c1[0]);
  out[1] = f(c0[1], c1[1]);
  out[2] = f(c0[2], c1[2]);
  return out;
};
var normal = (a) => a;
var multiply = (a, b) => a * b / 255;
var darken = (a, b) => a > b ? b : a;
var lighten = (a, b) => a > b ? a : b;
var screen = (a, b) => 255 * (1 - (1 - a / 255) * (1 - b / 255));
var overlay = (a, b) => b < 128 ? 2 * a * b / 255 : 255 * (1 - 2 * (1 - a / 255) * (1 - b / 255));
var burn = (a, b) => 255 * (1 - (1 - b / 255) / (a / 255));
var dodge = (a, b) => {
  if (a === 255)
    return 255;
  a = 255 * (b / 255) / (1 - a / 255);
  return a > 255 ? 255 : a;
};
blend.normal = blend_f(each(normal));
blend.multiply = blend_f(each(multiply));
blend.screen = blend_f(each(screen));
blend.overlay = blend_f(each(overlay));
blend.darken = blend_f(each(darken));
blend.lighten = blend_f(each(lighten));
blend.dodge = blend_f(each(dodge));
blend.burn = blend_f(each(burn));
var blend_default = blend;

// node_modules/chroma-js/src/generator/cubehelix.js
var { pow: pow9, sin: sin3, cos: cos4 } = Math;
function cubehelix_default(start = 300, rotations = -1.5, hue = 1, gamma = 1, lightness = [0, 1]) {
  let dh = 0, dl;
  if (type_default(lightness) === "array") {
    dl = lightness[1] - lightness[0];
  } else {
    dl = 0;
    lightness = [lightness, lightness];
  }
  const f = function(fract) {
    const a = TWOPI * ((start + 120) / 360 + rotations * fract);
    const l = pow9(lightness[0] + dl * fract, gamma);
    const h = dh !== 0 ? hue[0] + fract * dh : hue;
    const amp = h * l * (1 - l) / 2;
    const cos_a = cos4(a);
    const sin_a = sin3(a);
    const r = l + amp * (-0.14861 * cos_a + 1.78277 * sin_a);
    const g = l + amp * (-0.29227 * cos_a - 0.90649 * sin_a);
    const b = l + amp * (1.97294 * cos_a);
    return chroma_default(clip_rgb_default([r * 255, g * 255, b * 255, 1]));
  };
  f.start = function(s) {
    if (s == null) {
      return start;
    }
    start = s;
    return f;
  };
  f.rotations = function(r) {
    if (r == null) {
      return rotations;
    }
    rotations = r;
    return f;
  };
  f.gamma = function(g) {
    if (g == null) {
      return gamma;
    }
    gamma = g;
    return f;
  };
  f.hue = function(h) {
    if (h == null) {
      return hue;
    }
    hue = h;
    if (type_default(hue) === "array") {
      dh = hue[1] - hue[0];
      if (dh === 0) {
        hue = hue[1];
      }
    } else {
      dh = 0;
    }
    return f;
  };
  f.lightness = function(h) {
    if (h == null) {
      return lightness;
    }
    if (type_default(h) === "array") {
      lightness = h;
      dl = h[1] - h[0];
    } else {
      lightness = [h, h];
      dl = 0;
    }
    return f;
  };
  f.scale = () => chroma_default.scale(f);
  f.hue(hue);
  return f;
}

// node_modules/chroma-js/src/generator/random.js
var digits = "0123456789abcdef";
var { floor: floor3, random } = Math;
var random_default = () => {
  let code = "#";
  for (let i = 0; i < 6; i++) {
    code += digits.charAt(floor3(random() * 16));
  }
  return new Color_default(code, "hex");
};

// node_modules/chroma-js/src/utils/analyze.js
var { log: log2, pow: pow10, floor: floor4, abs } = Math;
function analyze(data2, key = null) {
  const r = {
    min: Number.MAX_VALUE,
    max: Number.MAX_VALUE * -1,
    sum: 0,
    values: [],
    count: 0
  };
  if (type_default(data2) === "object") {
    data2 = Object.values(data2);
  }
  data2.forEach((val) => {
    if (key && type_default(val) === "object")
      val = val[key];
    if (val !== void 0 && val !== null && !isNaN(val)) {
      r.values.push(val);
      r.sum += val;
      if (val < r.min)
        r.min = val;
      if (val > r.max)
        r.max = val;
      r.count += 1;
    }
  });
  r.domain = [r.min, r.max];
  r.limits = (mode, num2) => limits(r, mode, num2);
  return r;
}
function limits(data2, mode = "equal", num2 = 7) {
  if (type_default(data2) == "array") {
    data2 = analyze(data2);
  }
  const { min: min5, max: max5 } = data2;
  const values = data2.values.sort((a, b) => a - b);
  if (num2 === 1) {
    return [min5, max5];
  }
  const limits2 = [];
  if (mode.substr(0, 1) === "c") {
    limits2.push(min5);
    limits2.push(max5);
  }
  if (mode.substr(0, 1) === "e") {
    limits2.push(min5);
    for (let i = 1; i < num2; i++) {
      limits2.push(min5 + i / num2 * (max5 - min5));
    }
    limits2.push(max5);
  } else if (mode.substr(0, 1) === "l") {
    if (min5 <= 0) {
      throw new Error(
        "Logarithmic scales are only possible for values > 0"
      );
    }
    const min_log = Math.LOG10E * log2(min5);
    const max_log = Math.LOG10E * log2(max5);
    limits2.push(min5);
    for (let i = 1; i < num2; i++) {
      limits2.push(pow10(10, min_log + i / num2 * (max_log - min_log)));
    }
    limits2.push(max5);
  } else if (mode.substr(0, 1) === "q") {
    limits2.push(min5);
    for (let i = 1; i < num2; i++) {
      const p = (values.length - 1) * i / num2;
      const pb = floor4(p);
      if (pb === p) {
        limits2.push(values[pb]);
      } else {
        const pr = p - pb;
        limits2.push(values[pb] * (1 - pr) + values[pb + 1] * pr);
      }
    }
    limits2.push(max5);
  } else if (mode.substr(0, 1) === "k") {
    let cluster;
    const n = values.length;
    const assignments = new Array(n);
    const clusterSizes = new Array(num2);
    let repeat = true;
    let nb_iters = 0;
    let centroids = null;
    centroids = [];
    centroids.push(min5);
    for (let i = 1; i < num2; i++) {
      centroids.push(min5 + i / num2 * (max5 - min5));
    }
    centroids.push(max5);
    while (repeat) {
      for (let j = 0; j < num2; j++) {
        clusterSizes[j] = 0;
      }
      for (let i = 0; i < n; i++) {
        const value = values[i];
        let mindist = Number.MAX_VALUE;
        let best;
        for (let j = 0; j < num2; j++) {
          const dist = abs(centroids[j] - value);
          if (dist < mindist) {
            mindist = dist;
            best = j;
          }
          clusterSizes[best]++;
          assignments[i] = best;
        }
      }
      const newCentroids = new Array(num2);
      for (let j = 0; j < num2; j++) {
        newCentroids[j] = null;
      }
      for (let i = 0; i < n; i++) {
        cluster = assignments[i];
        if (newCentroids[cluster] === null) {
          newCentroids[cluster] = values[i];
        } else {
          newCentroids[cluster] += values[i];
        }
      }
      for (let j = 0; j < num2; j++) {
        newCentroids[j] *= 1 / clusterSizes[j];
      }
      repeat = false;
      for (let j = 0; j < num2; j++) {
        if (newCentroids[j] !== centroids[j]) {
          repeat = true;
          break;
        }
      }
      centroids = newCentroids;
      nb_iters++;
      if (nb_iters > 200) {
        repeat = false;
      }
    }
    const kClusters = {};
    for (let j = 0; j < num2; j++) {
      kClusters[j] = [];
    }
    for (let i = 0; i < n; i++) {
      cluster = assignments[i];
      kClusters[cluster].push(values[i]);
    }
    let tmpKMeansBreaks = [];
    for (let j = 0; j < num2; j++) {
      tmpKMeansBreaks.push(kClusters[j][0]);
      tmpKMeansBreaks.push(kClusters[j][kClusters[j].length - 1]);
    }
    tmpKMeansBreaks = tmpKMeansBreaks.sort((a, b) => a - b);
    limits2.push(tmpKMeansBreaks[0]);
    for (let i = 1; i < tmpKMeansBreaks.length; i += 2) {
      const v = tmpKMeansBreaks[i];
      if (!isNaN(v) && limits2.indexOf(v) === -1) {
        limits2.push(v);
      }
    }
  }
  return limits2;
}

// node_modules/chroma-js/src/utils/contrast.js
var contrast_default = (a, b) => {
  a = new Color_default(a);
  b = new Color_default(b);
  const l1 = a.luminance();
  const l2 = b.luminance();
  return l1 > l2 ? (l1 + 0.05) / (l2 + 0.05) : (l2 + 0.05) / (l1 + 0.05);
};

// node_modules/chroma-js/src/utils/delta-e.js
var { sqrt: sqrt5, pow: pow11, min: min4, max: max4, atan2: atan23, abs: abs2, cos: cos5, sin: sin4, exp, PI: PI3 } = Math;
function delta_e_default(a, b, Kl = 1, Kc = 1, Kh = 1) {
  var rad2deg = function(rad) {
    return 360 * rad / (2 * PI3);
  };
  var deg2rad = function(deg) {
    return 2 * PI3 * deg / 360;
  };
  a = new Color_default(a);
  b = new Color_default(b);
  const [L1, a1, b1] = Array.from(a.lab());
  const [L2, a2, b2] = Array.from(b.lab());
  const avgL = (L1 + L2) / 2;
  const C1 = sqrt5(pow11(a1, 2) + pow11(b1, 2));
  const C2 = sqrt5(pow11(a2, 2) + pow11(b2, 2));
  const avgC = (C1 + C2) / 2;
  const G = 0.5 * (1 - sqrt5(pow11(avgC, 7) / (pow11(avgC, 7) + pow11(25, 7))));
  const a1p = a1 * (1 + G);
  const a2p = a2 * (1 + G);
  const C1p = sqrt5(pow11(a1p, 2) + pow11(b1, 2));
  const C2p = sqrt5(pow11(a2p, 2) + pow11(b2, 2));
  const avgCp = (C1p + C2p) / 2;
  const arctan1 = rad2deg(atan23(b1, a1p));
  const arctan2 = rad2deg(atan23(b2, a2p));
  const h1p = arctan1 >= 0 ? arctan1 : arctan1 + 360;
  const h2p = arctan2 >= 0 ? arctan2 : arctan2 + 360;
  const avgHp = abs2(h1p - h2p) > 180 ? (h1p + h2p + 360) / 2 : (h1p + h2p) / 2;
  const T = 1 - 0.17 * cos5(deg2rad(avgHp - 30)) + 0.24 * cos5(deg2rad(2 * avgHp)) + 0.32 * cos5(deg2rad(3 * avgHp + 6)) - 0.2 * cos5(deg2rad(4 * avgHp - 63));
  let deltaHp = h2p - h1p;
  deltaHp = abs2(deltaHp) <= 180 ? deltaHp : h2p <= h1p ? deltaHp + 360 : deltaHp - 360;
  deltaHp = 2 * sqrt5(C1p * C2p) * sin4(deg2rad(deltaHp) / 2);
  const deltaL = L2 - L1;
  const deltaCp = C2p - C1p;
  const sl = 1 + 0.015 * pow11(avgL - 50, 2) / sqrt5(20 + pow11(avgL - 50, 2));
  const sc = 1 + 0.045 * avgCp;
  const sh = 1 + 0.015 * avgCp * T;
  const deltaTheta = 30 * exp(-pow11((avgHp - 275) / 25, 2));
  const Rc = 2 * sqrt5(pow11(avgCp, 7) / (pow11(avgCp, 7) + pow11(25, 7)));
  const Rt = -Rc * sin4(2 * deg2rad(deltaTheta));
  const result = sqrt5(
    pow11(deltaL / (Kl * sl), 2) + pow11(deltaCp / (Kc * sc), 2) + pow11(deltaHp / (Kh * sh), 2) + Rt * (deltaCp / (Kc * sc)) * (deltaHp / (Kh * sh))
  );
  return max4(0, min4(100, result));
}

// node_modules/chroma-js/src/utils/distance.js
function distance_default(a, b, mode = "lab") {
  a = new Color_default(a);
  b = new Color_default(b);
  const l1 = a.get(mode);
  const l2 = b.get(mode);
  let sum_sq = 0;
  for (let i in l1) {
    const d = (l1[i] || 0) - (l2[i] || 0);
    sum_sq += d * d;
  }
  return Math.sqrt(sum_sq);
}

// node_modules/chroma-js/src/utils/valid.js
var valid_default = (...args) => {
  try {
    new Color_default(...args);
    return true;
  } catch (e) {
    return false;
  }
};

// node_modules/chroma-js/src/utils/scales.js
var scales_default = {
  cool() {
    return scale_default([chroma_default.hsl(180, 1, 0.9), chroma_default.hsl(250, 0.7, 0.4)]);
  },
  hot() {
    return scale_default(["#000", "#f00", "#ff0", "#fff"], [0, 0.25, 0.75, 1]).mode(
      "rgb"
    );
  }
};

// node_modules/chroma-js/src/colors/colorbrewer.js
var colorbrewer = {
  // sequential
  OrRd: ["#fff7ec", "#fee8c8", "#fdd49e", "#fdbb84", "#fc8d59", "#ef6548", "#d7301f", "#b30000", "#7f0000"],
  PuBu: ["#fff7fb", "#ece7f2", "#d0d1e6", "#a6bddb", "#74a9cf", "#3690c0", "#0570b0", "#045a8d", "#023858"],
  BuPu: ["#f7fcfd", "#e0ecf4", "#bfd3e6", "#9ebcda", "#8c96c6", "#8c6bb1", "#88419d", "#810f7c", "#4d004b"],
  Oranges: ["#fff5eb", "#fee6ce", "#fdd0a2", "#fdae6b", "#fd8d3c", "#f16913", "#d94801", "#a63603", "#7f2704"],
  BuGn: ["#f7fcfd", "#e5f5f9", "#ccece6", "#99d8c9", "#66c2a4", "#41ae76", "#238b45", "#006d2c", "#00441b"],
  YlOrBr: ["#ffffe5", "#fff7bc", "#fee391", "#fec44f", "#fe9929", "#ec7014", "#cc4c02", "#993404", "#662506"],
  YlGn: ["#ffffe5", "#f7fcb9", "#d9f0a3", "#addd8e", "#78c679", "#41ab5d", "#238443", "#006837", "#004529"],
  Reds: ["#fff5f0", "#fee0d2", "#fcbba1", "#fc9272", "#fb6a4a", "#ef3b2c", "#cb181d", "#a50f15", "#67000d"],
  RdPu: ["#fff7f3", "#fde0dd", "#fcc5c0", "#fa9fb5", "#f768a1", "#dd3497", "#ae017e", "#7a0177", "#49006a"],
  Greens: ["#f7fcf5", "#e5f5e0", "#c7e9c0", "#a1d99b", "#74c476", "#41ab5d", "#238b45", "#006d2c", "#00441b"],
  YlGnBu: ["#ffffd9", "#edf8b1", "#c7e9b4", "#7fcdbb", "#41b6c4", "#1d91c0", "#225ea8", "#253494", "#081d58"],
  Purples: ["#fcfbfd", "#efedf5", "#dadaeb", "#bcbddc", "#9e9ac8", "#807dba", "#6a51a3", "#54278f", "#3f007d"],
  GnBu: ["#f7fcf0", "#e0f3db", "#ccebc5", "#a8ddb5", "#7bccc4", "#4eb3d3", "#2b8cbe", "#0868ac", "#084081"],
  Greys: ["#ffffff", "#f0f0f0", "#d9d9d9", "#bdbdbd", "#969696", "#737373", "#525252", "#252525", "#000000"],
  YlOrRd: ["#ffffcc", "#ffeda0", "#fed976", "#feb24c", "#fd8d3c", "#fc4e2a", "#e31a1c", "#bd0026", "#800026"],
  PuRd: ["#f7f4f9", "#e7e1ef", "#d4b9da", "#c994c7", "#df65b0", "#e7298a", "#ce1256", "#980043", "#67001f"],
  Blues: ["#f7fbff", "#deebf7", "#c6dbef", "#9ecae1", "#6baed6", "#4292c6", "#2171b5", "#08519c", "#08306b"],
  PuBuGn: ["#fff7fb", "#ece2f0", "#d0d1e6", "#a6bddb", "#67a9cf", "#3690c0", "#02818a", "#016c59", "#014636"],
  Viridis: ["#440154", "#482777", "#3f4a8a", "#31678e", "#26838f", "#1f9d8a", "#6cce5a", "#b6de2b", "#fee825"],
  // diverging
  Spectral: ["#9e0142", "#d53e4f", "#f46d43", "#fdae61", "#fee08b", "#ffffbf", "#e6f598", "#abdda4", "#66c2a5", "#3288bd", "#5e4fa2"],
  RdYlGn: ["#a50026", "#d73027", "#f46d43", "#fdae61", "#fee08b", "#ffffbf", "#d9ef8b", "#a6d96a", "#66bd63", "#1a9850", "#006837"],
  RdBu: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#f7f7f7", "#d1e5f0", "#92c5de", "#4393c3", "#2166ac", "#053061"],
  PiYG: ["#8e0152", "#c51b7d", "#de77ae", "#f1b6da", "#fde0ef", "#f7f7f7", "#e6f5d0", "#b8e186", "#7fbc41", "#4d9221", "#276419"],
  PRGn: ["#40004b", "#762a83", "#9970ab", "#c2a5cf", "#e7d4e8", "#f7f7f7", "#d9f0d3", "#a6dba0", "#5aae61", "#1b7837", "#00441b"],
  RdYlBu: ["#a50026", "#d73027", "#f46d43", "#fdae61", "#fee090", "#ffffbf", "#e0f3f8", "#abd9e9", "#74add1", "#4575b4", "#313695"],
  BrBG: ["#543005", "#8c510a", "#bf812d", "#dfc27d", "#f6e8c3", "#f5f5f5", "#c7eae5", "#80cdc1", "#35978f", "#01665e", "#003c30"],
  RdGy: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#ffffff", "#e0e0e0", "#bababa", "#878787", "#4d4d4d", "#1a1a1a"],
  PuOr: ["#7f3b08", "#b35806", "#e08214", "#fdb863", "#fee0b6", "#f7f7f7", "#d8daeb", "#b2abd2", "#8073ac", "#542788", "#2d004b"],
  // qualitative
  Set2: ["#66c2a5", "#fc8d62", "#8da0cb", "#e78ac3", "#a6d854", "#ffd92f", "#e5c494", "#b3b3b3"],
  Accent: ["#7fc97f", "#beaed4", "#fdc086", "#ffff99", "#386cb0", "#f0027f", "#bf5b17", "#666666"],
  Set1: ["#e41a1c", "#377eb8", "#4daf4a", "#984ea3", "#ff7f00", "#ffff33", "#a65628", "#f781bf", "#999999"],
  Set3: ["#8dd3c7", "#ffffb3", "#bebada", "#fb8072", "#80b1d3", "#fdb462", "#b3de69", "#fccde5", "#d9d9d9", "#bc80bd", "#ccebc5", "#ffed6f"],
  Dark2: ["#1b9e77", "#d95f02", "#7570b3", "#e7298a", "#66a61e", "#e6ab02", "#a6761d", "#666666"],
  Paired: ["#a6cee3", "#1f78b4", "#b2df8a", "#33a02c", "#fb9a99", "#e31a1c", "#fdbf6f", "#ff7f00", "#cab2d6", "#6a3d9a", "#ffff99", "#b15928"],
  Pastel2: ["#b3e2cd", "#fdcdac", "#cbd5e8", "#f4cae4", "#e6f5c9", "#fff2ae", "#f1e2cc", "#cccccc"],
  Pastel1: ["#fbb4ae", "#b3cde3", "#ccebc5", "#decbe4", "#fed9a6", "#ffffcc", "#e5d8bd", "#fddaec", "#f2f2f2"]
};
for (let key of Object.keys(colorbrewer)) {
  colorbrewer[key.toLowerCase()] = colorbrewer[key];
}
var colorbrewer_default = colorbrewer;

// node_modules/chroma-js/index.js
Object.assign(chroma_default, {
  average: average_default,
  bezier: bezier_default,
  blend: blend_default,
  cubehelix: cubehelix_default,
  mix: mix_default,
  interpolate: mix_default,
  random: random_default,
  scale: scale_default,
  analyze,
  contrast: contrast_default,
  deltaE: delta_e_default,
  distance: distance_default,
  limits,
  valid: valid_default,
  scales: scales_default,
  input: input_default,
  colors: w3cx11_default,
  brewer: colorbrewer_default
});
var chroma_js_default = chroma_default;

// src/hue/hue-utils.js
var convertTemperature = (val) => {
  return percentOfRange(val, 153, 500);
};
var convertMiredToPercentage = (miredValue) => {
  return (miredValue - 153) / (500 - 153) * 100;
};
var miredToRgb = (mired, offset = 50) => {
  const kelvin = 1e6 / mired - offset;
  return colorTemperatureToRgb(kelvin);
};
function miredToHex(mired, brightness = 100) {
  const rgb2 = miredToRgb(mired, brightness);
  const hex = rgbObj2hex(rgb2);
  return fadeColor(hex, brightness - 100);
}
var colorTemperatureToRgb = (kelvin) => {
  var temp = kelvin / 100;
  var r, g, b;
  if (temp < 66) {
    r = 255;
    g = temp < 6 ? 0 : -155.25485562709179 - 0.44596950469579133 * (g = temp - 2) + 104.49216199393888 * Math.log(g);
    b = temp < 20 ? 0 : -254.76935184120902 + 0.8274096064007395 * (b = temp - 10) + 115.67994401066147 * Math.log(b);
  } else {
    r = 351.97690566805693 + 0.114206453784165 * (r = temp - 55) - 40.25366309332127 * Math.log(r);
    g = 325.4494125711974 + 0.07943456536662342 * (g = temp - 50) - 28.0852963507957 * Math.log(g);
    b = 255;
  }
  return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
};
var colorTemperatureToHex = (kelvin) => {
  const rgb2 = colorTemperatureToRgb(kelvin);
  return rgbObj2hex(rgb2);
};
var fadeColor = (hexColor, amt) => {
  const [min5, max5] = [Math.min, Math.max];
  const num2 = parseInt(hexColor.replace(/#/g, ""), 16);
  const r = min5(255, max5((num2 >> 16) + amt, 0));
  const g = min5(255, max5((num2 & 255) + amt, 0));
  const b = min5(255, max5((num2 >> 8 & 255) + amt, 0));
  return "#" + (g | b << 8 | r << 16).toString(16).padStart(6, 0);
};
var roundBy = (num2, x) => {
  return Math.round((num2 - 10) / x) * x;
};
var kelvinToMired = (kelvin, roundTo) => {
  return roundTo ? roundBy(Math.round(1e6 / kelvin), roundTo) : Math.round(1e6 / kelvin);
};
function hexToXy(color) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(color);
  const [r, g, b] = result ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)] : [0, 0, 0];
  return rgbToXyBri({ r, g, b });
}
function rgbToXyBri({ r, g, b }) {
  const red = gammaCorrection(r / 255);
  const green = gammaCorrection(g / 255);
  const blue = gammaCorrection(b / 255);
  const X = red * 0.664511 + green * 0.154324 + blue * 0.162028;
  const Y = red * 0.283881 + green * 0.668433 + blue * 0.047685;
  const Z = red * 88e-6 + green * 0.07231 + blue * 0.986039;
  let x = X / (X + Y + Z);
  let y = Y / (X + Y + Z);
  const brightness = Math.sqrt(0.299 * r * r + 0.587 * g * g + 0.114 * b * b) * (100 / 255);
  if (isNaN(x))
    x = 0;
  if (isNaN(y))
    y = 0;
  return { xy: { x, y }, brightness };
}
var reverseGammaCorrection = (value) => {
  return Math.max(value <= 31308e-7 ? 12.92 * value : (1 + 0.055) * Math.pow(value, 1 / 2.4) - 0.055);
};
function gammaCorrection(value) {
  return value > 0.04045 ? Math.pow((value + 0.055) / (1 + 0.055), 2.4) : value / 12.92;
}
function xyBriToRgb({ x, y }, brightness = 1) {
  x = minmax(x, 0, 0.8);
  y = minmax(y, 0, 1);
  brightness = minmax(brightness, 0, 1);
  const z = 1 - x - y;
  const Y = brightness;
  const X = Y / y * x;
  const Z = Y / y * z;
  let r = reverseGammaCorrection(X * 1.612 - Y * 0.203 - Z * 0.302);
  let g = reverseGammaCorrection(-X * 0.509 + Y * 1.412 + Z * 0.066);
  let b = reverseGammaCorrection(X * 0.026 - Y * 0.072 + Z * 0.962);
  const damp = Math.max(r, g, b);
  if (damp > 1) {
    r = r / damp;
    g = g / damp;
    b = b / damp;
  }
  const cap = function(x2) {
    return Math.max(0, Math.min(1, x2));
  };
  return {
    r: cap(r),
    g: cap(g),
    b: cap(b)
  };
}
var xyBriToHex = (colorXy, brightness = 100) => {
  if (brightness >= 1) {
    brightness = brightness / 100;
  }
  const rgb2 = xyBriToRgb(colorXy, brightness);
  const hexclr = rgb2hex2(rgb2.r, rgb2.g, rgb2.b);
  const amt = -100 * (1 - brightness);
  return fadeColor(hexclr, amt);
};
var rgb2hex2 = (r, g, b) => "#" + [r, g, b].map((x) => Math.round(x * 255).toString(16).padStart(2, 0)).join("");
var rgbObj2hex = (inRGB) => {
  return "#" + ((1 << 24) + (inRGB.r << 16) + (inRGB.g << 8) + inRGB.b).toString(16).slice(1);
};
var hex2RGB = (hex) => {
  const a = parseInt(hex.replace("#", ""), 16), r = a >> 16 & 255, g = a >> 8 & 255, b = a & 255;
  return { r, g, b };
};

// src/hue/hue-api.js
function getGroupedLightFromRoomOrZone(groupedLightArr, device2) {
  if (device2.type === "room" || device2.type === "zone") {
    return groupedLightArr?.find((group) => group.id === device2.services?.find((service) => service.rtype === "grouped_light")?.rid);
  }
  return device2;
}
function getDeviceTarget(device2, groupedLightArr) {
  switch (device2.type) {
    case "room":
    case "zone":
      return getGroupedLightFromRoomOrZone(groupedLightArr, device2);
    default:
      return device2;
  }
}
function getConnectivity(zigbee_connectivity, device2) {
  if (zigbee_connectivity && device2.type !== "zigbee_connectivity") {
    if (device2.services) {
      const found = zigbee_connectivity.find((z) => z.id === device2.services.find((resource) => resource.rtype === "zigbee_connectivity")?.rid);
      if (found)
        return found;
    }
    return device2.owner && zigbee_connectivity.find((z) => z.owner?.rid === device2.owner.rid);
  }
}
function getLightsFromRoomOrZone(lights, roomOrZone) {
  return lights.filter(
    (light) => {
      return roomOrZone.children.some((child) => child.rid === light.id || child.rid === light.owner.rid);
    }
  );
}
function getRoomsOrZonesContainingLight(roomsOrZones, light) {
  return roomsOrZones.filter((group) => {
    return group.children && group.children.some((child) => child.rid === light.id || child.rid === light.owner.rid);
  });
}
function getRoomOrZoneFromScene(roomsOrZones, scene) {
  return roomsOrZones.find((group) => group.id === scene.group.rid);
}
function getIconFromDevice(device2, pathprefix = "assets/icons/") {
  return `${pathprefix}${device2?.metadata?.archetype}.svg`;
}
function getBrightnessFromHexColor(hexColor, inPercent = true) {
  if (typeof hexColor === "string" && hexColor.charAt(0) === "#") {
    return chroma_js_default(hexColor).luminance() * 100;
    const rgb2 = hex2RGB(hexColor);
    return inPercent ? (rgb2.r * 29.9 + rgb2.g * 58.7 + rgb2.b * 11.4) / 255 : (rgb2.r * 299 + rgb2.g * 587 + rgb2.b * 114) / 1e3;
  }
  return 0;
}
function getHexColorFromDevice(device2, forceBrightness) {
  if (!device2)
    return MDEFAULTICONCOLOR;
  const brightness = forceBrightness || device2.dimming?.brightness || 100;
  if (device2.color?.xy) {
    return xyBriToHex(device2.color.xy, brightness);
  }
  if (device2.color_temperature?.mirek) {
    return miredToHex(device2.color_temperature.mirek, brightness);
  }
  return miredToHex(MIRED_DEFAULT, brightness);
}
function getColorsFromScene(scene) {
  let colors = [];
  if (scene.palette) {
    colors = [
      ...scene.palette.color.map(({ color, dimming }) => xyBriToHex(color.xy, dimming?.brightness)) || [],
      ...scene.palette.color_temperature.map(({ color_temperature, dimming }) => miredToHex(color_temperature.mirek, dimming.brightness)) || [],
      ...scene.palette.dimming.map((d) => miredToHex(MIRED_DEFAULT, d.brightness)) || []
    ];
    if (colors.length)
      return colors;
  }
  if (scene.actions) {
    colors = scene.actions.filter(({ action }) => action.color || action.color_temperature || action.dimming).map(({ action }) => {
      if (action.color_temperature?.mirek) {
        return miredToHex(action.color_temperature.mirek, action.dimming?.brightness);
      }
      if (action.color?.xy) {
        return xyBriToHex(action.color.xy, action.dimming?.brightness);
      }
      return miredToHex(MIRED_DEFAULT, action.dimming?.brightness);
    }) || [];
  }
  return colors;
}

// src/hue/cache/PhilipsHueResource.js
var activateScene = {
  recall: {
    action: "active"
  }
};
var PhilipsHueResourceAPI = class {
  // target
  // name
  // isOn
  // client
  // _parent
  // constructor (resource, parent) {
  //     super(resource, parent);
  //     // Object.assign(this, resource);
  // }
  get lights_in_group() {
    switch (this.type) {
      case PHILIPSHUECONSTANTS.TYPES.light:
        return [this];
      case PHILIPSHUECONSTANTS.TYPES.room:
      case PHILIPSHUECONSTANTS.TYPES.zone:
        return getLightsFromRoomOrZone(this.getLights(), this).sort((a, b) => a.metadata?.name?.localeCompare(b.metadata?.name));
      case PHILIPSHUECONSTANTS.TYPES.grouped_light:
        return this.getLightsFromGroupedLight(this);
      case PHILIPSHUECONSTANTS.TYPES.scene:
        const roomOrZone = getRoomOrZoneFromScene(this.getRoomsAndZones(), this);
        const grouped_light = getGroupedLightFromRoomOrZone(this.getGroupedLight(), roomOrZone);
        return this.getLightsFromGroupedLight(grouped_light);
      default:
        return [];
    }
  }
  get isOn() {
    return this.target?.on?.on == true;
  }
  set isOn(v) {
    const on = v !== void 0 ? !!v : !this.target.on?.on;
    return this.setProperty({
      // on: { on: !this.target.on?.on },
      on: { on }
    });
  }
  get isOnState() {
    return this.isOn || this.lights_in_group?.some((l) => l.on.on);
  }
  toggle() {
    console.log("[HueResource]", this.client?.id, "Toggling", this.name, "to", !this.isOn);
    this.isOn = !this.isOn;
  }
  switch(on) {
    console.log("[HueResource]", this.client?.id, "Switching", this.name, "to", on);
    this.isOn = on;
  }
  setProperty(property, value) {
    if (property === "scene") {
      return this.setScene(value);
    }
    const newProp = typeof property === "object" ? property : setProp({}, property, value);
    return this.setPropertyObjectForResource(this.target, newProp);
  }
  setPropertyObjectForResource(resource, propertyAsJson) {
    return this.client?.enqueueResourceStateChange(resource, propertyAsJson, MDEFAULTTRANSITIONTIME);
  }
  setPropertyValue(property, value, min5 = 1, max5 = 100) {
    if (!isNaN(parseInt(value, 10))) {
      const resource = this.target;
      let currentDeviceValue = getProp(resource, property, void 0);
      if (value !== currentDeviceValue) {
        return this.setProperty(property, minmax(value, min5, max5));
      }
    }
    return Promise.resolve(value);
  }
  setScene(sceneId, value = activateScene) {
    const scene = this._parent.find((res) => res.id == sceneId);
    return scene ? this.setPropertyObjectForResource(scene, value) : void 0;
  }
  changePropertyBy(property, value, min5 = 1, max5 = 100, defaultValue) {
    if (isNaN(parseInt(value, 10))) {
      value = defaultValue;
    }
    if (!isNaN(parseInt(value, 10))) {
      const resource = this.target;
      let currentDeviceValue = getProp(resource, property, defaultValue);
      if (!currentDeviceValue || isNaN(currentDeviceValue)) {
        currentDeviceValue = defaultValue;
      }
      const curValue = Math.round(currentDeviceValue + value * (max5 - min5) / 100);
      if (curValue !== currentDeviceValue) {
        return this.setPropertyValue(property, curValue, min5, max5);
      }
    }
    return Promise.resolve(value);
  }
  changeBrightnessBy(value) {
    return this.changePropertyBy("dimming.brightness", value);
  }
  changeTemperatureBy(value, defaultValue) {
    const resource = this.target;
    const min5 = getProp(resource, "color_temperature.mirek_minimum", MIRED_MIN);
    const max5 = getProp(resource, "color_temperature.mirek_maximum", MIRED_MAX);
    return this.changePropertyBy("color_temperature.mirek", value, min5, max5, defaultValue);
  }
  getColorsFromSceneId(sceneId) {
    const scene = this._parent.find((res) => res.id == sceneId);
    return scene ? getColorsFromScene(scene) : void 0;
  }
  getColors() {
    const resource = this.target;
    return this.type === "scene" ? getColorsFromScene(resource) : this.lights_in_group.filter((l) => l.on.on).map((l) => getHexColorFromDevice(l));
  }
  getResourcesOfType(type) {
    return this._parent.getResourcesOfType(type);
  }
  getLights() {
    return this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.light);
  }
  getRooms() {
    return this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.room);
  }
  getZones() {
    return this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.zone);
  }
  getRoomsAndZones() {
    return [...this.getRooms(), ...this.getZones()];
  }
  getGroupedLight() {
    return this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.grouped_light);
  }
  getScenes() {
    return this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.scene);
  }
  getZigbeeConnectivity() {
    return this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.zigbee_connectivity);
  }
  getLightsFromGroupedLight(device2) {
    if (this._owner) {
      return getLightsFromRoomOrZone(this.getLights(), this._owner);
    }
    return [];
  }
};
var PhilipsHueResource = class _PhilipsHueResource extends PhilipsHueResourceAPI {
  #parent = null;
  _timestamp = Date.now();
  _raw = null;
  constructor(resource, parent) {
    super();
    this._raw = resource;
    Object.assign(this, resource);
    this.#parent = parent;
    this.emitter = new EventEmitter6();
    this.emitter.setMaxListeners(200);
    this.fixName();
  }
  emit(event, ...args) {
    this.emitter.emit(event, ...args);
  }
  update(resource) {
    Object.assign(this, resource);
    this._timestamp = Date.now();
    this.emit("updated", this);
    return this;
  }
  fixName() {
    if (!this.hasOwnProperty("name")) {
      Object.defineProperty(this, "name", {
        get: () => this.metadata?.name || this._owner?.metadata?.name || this.id || ""
      });
    }
  }
  // toString() {
  //     console.log('HueResource.toString', this);
  //     return JSON.stringify(this);
  // }
  // prepare for output to property inspector
  toJSON() {
    return PHILIPSHUECONSTANTS.propertyInspectorProps.reduce((acc, key) => {
      if (key == "name") {
        acc[key] = this._name;
        return acc;
      }
      if (key == "_bridge") {
        acc[key] = this.bridge?.id;
        return acc;
      }
      if (key == "color_temperature") {
        if (this.color_temperature?.mirek) {
          acc[key] = this.color_temperature;
        }
        return acc;
      }
      if (key == "capabilities") {
        if (!this.capabilities)
          this.capabilities = {};
        ["color_temperature", "color", "dimming", "on"].forEach((f) => {
          this.capabilities[f] = this.hasOwnProperty(f);
        });
      }
      acc[key] = this[key];
      return acc;
    }, {});
  }
  get bridge() {
    return this.client?.bridge;
  }
  get client() {
    return this._parent.client;
  }
  get _parent() {
    return this.#parent;
  }
  get updateTime() {
    return this.creationTime || this._timestamp;
  }
  get creationTimeISO() {
    return new Date(this.updateTime).toISOString().split(".")[0] + "Z";
  }
  get creationTimeLocal() {
    return new Date(this.updateTime).toLocaleString();
  }
  get timeStampLocal() {
    return new Date(this._timestamp).toLocaleString();
  }
  // find(resourceFilter) {
  //     return this._parent.find(resourceFilter);
  // }
  get target() {
    return getDeviceTarget(this, this.getGroupedLight());
  }
  get _connectivity() {
    return getConnectivity(this.getZigbeeConnectivity(), this.target);
  }
  get connected() {
    if (this.type === PHILIPSHUECONSTANTS.TYPES.room || this.type === PHILIPSHUECONSTANTS.TYPES.zone || this.type === PHILIPSHUECONSTANTS.TYPES.grouped_light) {
      return true;
    }
    return this._status == PHILIPSHUECONSTANTS.status.connected;
  }
  get _status() {
    return this._connectivity?.status;
  }
  get _owner() {
    if (!this.__owner) {
      const r = this.owner?.rid && this._parent.find((res) => res.id == this.owner.rid) || this.group?.rid && this._parent.find((res) => res.id == this.group.rid);
      if (r) {
        this.__owner = r instanceof _PhilipsHueResource ? r : new _PhilipsHueResource(r, this);
      }
    }
    return this.__owner;
  }
  get _name() {
    return this.name || this.metadata?.name || this._owner?.metadata?.name || this.id || "";
  }
  // get name() {
  //     return this._name;
  // }
  // set name(v) {
  //     console.log('Setting name', v, this);
  // }
  get _archetype() {
    const archetype = this.metadata?.archetype;
    if (!archetype || !archetype.length || archetype == "unknown_archetype") {
      const owner = this._owner;
      if (owner) {
        return owner.product_data?.product_archetype || owner.metadata?.archetype || "unknown_archetype";
      }
    }
    return archetype || "unknown_archetype";
  }
  // scenes have a property 'group' - so we need to underscore our group property
  get _group() {
    return getGroupedLightFromRoomOrZone(this.getGroupedLight(), this);
  }
  get contained_in_group() {
    if (this.type !== "light")
      return [];
    const rooms = this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.room);
    const zones = this.getResourcesOfType(PHILIPSHUECONSTANTS.TYPES.zone);
    const groups = getRoomsOrZonesContainingLight([...rooms, ...zones], this);
    return groups.map((device2) => getGroupedLightFromRoomOrZone(this.getGroupedLight(), device2));
  }
  get containedGroupNames() {
    return this.contained_in_group.map((g) => g.name);
  }
};

// src/hue/cache/PhilipsHueResourceCache.js
import { EventEmitter as EventEmitter7 } from "node:events";
var PhilipsHueResourceCache = class extends EventEmitter7 {
  id = null;
  #cacheManager = philipsHueResourceCacheManager;
  #resources = [];
  // #hueResources = [];
  #lastUpdateTimestamp = 0;
  client = null;
  cacheIsUpdating = false;
  #memoized = {};
  constructor(client) {
    super();
    this.client = client;
    this.id = client?.id;
    this.data = /* @__PURE__ */ new Map();
    this.cacheManager.addCache(this);
    this.emit(CACHEMESSAGES.created, this);
    this.client?.on("socket.error", (error3) => {
      console.warn("PhilipsHueResourceCache.socket.error", error3);
    });
    this.client?.on("socket.close", (error3) => {
      console.warn("PhilipsHueResourceCache.socket.close", error3);
    });
  }
  get cacheManager() {
    return this.#cacheManager;
  }
  toJSON() {
    return {
      id: this.id,
      lastUpdateTimestamp: this.#lastUpdateTimestamp,
      resources: this.resources.map((r) => r.toJSON())
    };
  }
  compileForPropertyInspector(resources = PHILIPSHUECONSTANTS.propertyInspectorTypes) {
    return resources.reduce((acc, key) => {
      const m = this.getResourcesOfType(key).map((r) => r.toJSON());
      acc[key] = toObject(m);
      return acc;
    }, {});
  }
  /**
   * Updates the resources in the cache based on the latest data.
   * 
   * @description
   * We could also use a Proxy to update the resources
   * or we could compare the data with the existing resources
   * and only update the resources that have changed
   * 
   * But we don't want to overcomplicate things now
   * 
   * Array.from is really slow, so we cache the result
   * to a private property and only update it when the cache is updated/extended
   * 
   * This way we can avoid the performance hit of Array.from.
   * 
   * Since the existing Map contains shallow copies of the resources
   * we can modify the resources directly from the Map
   * and the changes will be reflected in the array
   */
  updateResources() {
    if (this.#lastUpdateTimestamp < this.data.lastUpdateTimestamp) {
      if (this.data.size > 0) {
        this.#resources = Array.from(this.data.values());
        this.#lastUpdateTimestamp = this.data.lastUpdateTimestamp;
      }
    }
  }
  /**
   * Gets all resources from the cache.
   * @returns {Array} The array of resources.
   */
  get all() {
    return this.resources;
  }
  get resources() {
    this.updateResources();
    return this.#resources;
  }
  // get hueResources() {
  //     this.updateResources();
  //     return this.#hueResources;
  //     // return this.resources.map(resource => new PhilipsHueResource(resource, this));
  // }
  get types() {
    return this.getTypes();
  }
  get archetypes() {
    return [...new Set(this.resources.reduce((acc, resource) => {
      return acc.concat(resource._archetype);
    }, []))].sort();
  }
  /**
   * Gets an object containing the different resources of a certain type (or property).
   * @param {string} key - The key to retrieve the value for.
   * @returns {*} an object showing the count of the different resources of a certain type (or property).
   * @example getResourceTypeInfo('_archetype') or getResourceTypeInfo('type')
   */
  getResourceTypeInfo(type = "type") {
    return this.resources.reduce((acc, resource) => {
      const rType = resource[type];
      if (typeof rType !== "object") {
        if (!acc[rType]) {
          acc[rType] = 0;
        }
        acc[rType] = (acc[rType] || 0) + 1;
      }
      return acc;
    }, {});
  }
  // getResourceTypeInfo is a tad faster than getResourceTypeInfoLoop
  getResourceTypeInfoLoop(type = "type") {
    const resources = this.resources;
    const result = {};
    for (let i = 0; i < resources.length; i++) {
      const rType = resources[i][type];
      if (typeof rType !== "object") {
        if (!result[rType]) {
          result[rType] = 0;
        }
        result[rType] = (result[rType] || 0) + 1;
      }
    }
    return result;
  }
  values() {
    return this.data.values();
  }
  // Verify that the resource is valid
  verifyResource(resource) {
    if (!resource || !resource.id || !resource.type) {
      console.log("Resource is not valid", resource);
      return false;
    }
    return true;
  }
  filter(resourceFilter) {
    return this.resources.filter(resourceFilter);
  }
  find(resourceFilter) {
    if (typeof resourceFilter === "string") {
      return this.resources.find((resource) => resource.id === resourceFilter);
    }
    return this.resources.find(resourceFilter);
  }
  // alternative way to iterate over the cache
  // filterCache(filter) {
  //     for(let [ key, value ] of this.data) {
  //         if(filter(value)) {
  //             console.log(key);
  //         }
  //     }
  // }
  /**
   * The function tries to find the device with the given id in the bridge's v1-API.
   * This only works for lights and groups. 
   * @deprecated v1 is no longer supported
   * @see {@link findResourceIndexWithId_v1}
   * @param {number} id  the id of the device as found in the bridge's v1-API
   * @param {string} type  the type of the device (was 'light' or 'group')
   * @returns {object} the found device or undefined if not found
   */
  findResourceWithId_v1(id = 0, type = "light") {
    return this[type]?.find((device2) => id === parseInt(device2.id_v1.split("/").pop()));
  }
  /**
   * Retrieves the value associated with the specified key from the cache.
   * @param {string} key - The key to retrieve the value for.
   * @returns {*} The value associated with the specified key, or undefined if the key does not exist in the cache.
   * @alias getResourceById
   */
  get(key) {
    return this.data.get(key);
  }
  /**
   * Retrieves a resource from the cache by its ID.
   * @param {string} id - The ID of the resource to retrieve.
   * @returns {any} The resource with the specified ID, or undefined if not found.
   */
  getResourceById(id) {
    return this.get(id);
  }
  // Get an resource from the cache
  /**
   * Retrieves a resource from the cache based on its ID.
   * @param {Object} resource - The resource object.
   * @returns {any} The cached resource.
   * This allows us to retrieve a resource from the cache based on its ID
   * by passing an object (resource) as an argument
   * even if it is uncomplete - only the ID is required.
   */
  getResource(resource) {
    return this.getResourceById(resource.id);
  }
  getResourcesOfType(type, log3 = false) {
    return this.resources.filter((resource) => resource.type === type);
  }
  getResourcesByType(type) {
    return this.getResourcesOfType(type);
  }
  getResourcesByName(name, unsharp = false) {
    if (unsharp) {
      const lowerCaseName = name.toLowerCase();
      return this.resources.filter((resource) => resource.metadata?.name?.toLowerCase().includes(lowerCaseName));
    }
    return this.resources.filter((resource) => resource.name === name);
  }
  // Check if the cache contains an resource
  containsResource(resource) {
    return this.data.has(resource.id);
  }
  getTypes() {
    return this.resources.map((resource) => resource.type);
  }
  /**
   * Returns an array of unique types from the resource cache.
   *
   * @returns {Array} An array of unique types.
   */
  getUniqueTypes() {
    return Array.from(new Set(this.getTypes()));
  }
  getBridges() {
    return this.getResourcesOfType("bridge");
  }
  update() {
    console.error("ERR\xD6R:PhilipsHueResourceCache.update is deprecated. Use PhilipsHueResourceCache.updateCache instead.");
    return this.client?.updateCache();
  }
  updateCacheFromData(data2) {
    this.cacheIsUpdating = true;
    const changed = this.addOrUpdateResource(data2);
    this.cacheIsUpdating = false;
    if (changed) {
      this.emit(CACHEMESSAGES.updateCache, { id: this.id, data: changed });
    }
    return changed;
  }
  addProperty(type) {
    if (!this.hasOwnProperty(type)) {
      Object.defineProperty(this, type, {
        get: () => this.getResourcesOfType(type)
      });
      this.emit(CACHEMESSAGES.addProperty, type);
    }
    return this;
  }
  /**
   * Adds a resource to the cache.
   * 
   * @param {Object} resource - The resource to be added.
   */
  addResource(resource) {
    const r = new PhilipsHueResource(resource, this);
    r._bridge_id = this.client.id;
    this.data.set(resource.id, r);
    this.data.lastUpdateTimestamp = Date.now();
    this.addProperty(resource.type);
    this.emit(CACHEMESSAGES.addResource, resource);
    return r;
  }
  /**
   * Updates a resource in the cache.
   * If the resource already exists in the cache, its properties are updated with the new values.
   * If the resource does not exist in the cache, a message is logged to the console.
   *
   * @param {object} resource - The resource to update.
   */
  updateResource(resource) {
    if (this.containsResource(resource)) {
      const existingResource = this.getResource(resource);
      if (!this.cacheIsUpdating) {
        this.checkConnectivityForResource(resource);
      }
      const updatedResource = existingResource.update(resource);
      this.emit(CACHEMESSAGES.updateResource, updatedResource);
      return updatedResource;
    } else {
      console.trace(`Resource with key ${resource.id} does not exist in the cache.`);
    }
    return resource;
  }
  checkConnectivityForResource(resource) {
    if (resource?.type == "zigbee_connectivity" && resource.owner?.hasOwnProperty("rid")) {
      const targetDevice = this.find(resource.owner.rid);
      console.log("checkConnectivityForResource:status:", resource.status, "device.connected:", targetDevice?.connected, "resource:", resource.owner.rid, resource, "target:", targetDevice);
      if (targetDevice) {
        const connected = targetDevice.connected;
      }
    }
  }
  /**
  * Adds or updates a resource in the cache without changing its prototype or reference.
  * If the resource is an array, it will add or update each resource in the array.
  * 
  * @param {Object|Array} resource - The resource or array of resources to add or update.
  * @returns {Object|Array} The added or updated resource(s).
  * If an array of updated resources is returned, any resources that were not added or updated will be filtered out.
  * 
  */
  addOrUpdateResource(resource) {
    if (Array.isArray(resource)) {
      return resource.map((resource2) => this.addOrUpdateResource(resource2)).filter((r) => r);
    }
    if (!this.verifyResource(resource))
      return null;
    if (!this.containsResource(resource)) {
      return this.addResource(resource);
    }
    return this.updateResource(resource);
  }
  /**
   * Replaces a resource in the cache with the provided resource.
   * If the resource already exists in the cache, it will be updated.
   * If the resource does not exist in the cache, an error message will be logged.
   *
   * @param {Object} resource - The resource to replace in the cache.
   */
  replaceResource(resource) {
    if (this.containsResource(resource)) {
      this.data.set(resource.id, resource);
    } else {
      console.log(`Resource with key ${resource.id} does not exist in the cache.`);
    }
  }
  /**
   * Removes/deletes a resource from the cache.
   * @param {Object} resource - The resource to be deleted.
   * @unused
   */
  removeResource(resource) {
    return this.data.delete(resource.id);
  }
  removeResourceById(id) {
    return this.data.delete(id);
  }
  /**
   * CACHE DATA
   */
  // Clear the cache
  clearCache() {
    const ok = this.data.clear();
    console.log("Clearing cache", this.id, ok);
    this.#lastUpdateTimestamp = -1;
    this.updateResources();
    return ok;
  }
  clear() {
    return this.clearCache();
  }
  // Get the size of the cache
  getCacheSize() {
    return this.data.size;
  }
  testMem(tst = 0) {
    console.log("PhilipsHueResourceCache.test");
    const iter = 1e3;
    let r;
    let s;
    console.log("---------- testMem", tst);
    const getResourcesOfType = tst == 1 ? memoizeProxy((type) => this.getResourcesOfType(type)) : memoize((type) => this.getResourcesOfType(type));
    let n = Date.now();
    let tt = performance.now();
    for (let i = 0; i < iter; i++)
      this.getResourcesOfType("light", true);
    console.log("PhilipsHueResourceCache.test1", performance.now() - tt, Date.now() - n);
    n = Date.now();
    tt = performance.now();
    for (let i = 0; i < iter; i++)
      r = getResourcesOfType("light");
    console.log("PhilipsHueResourceCache.test2", performance.now() - tt, Date.now() - n);
    console.log(getResourcesOfType);
    console.log(r, s);
    if (tst !== 1)
      this.testMem(1);
  }
  test(iter) {
    const testdate = () => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", {
      // day: '2-digit',
      // month: '2-digit',
      // year: 'numeric',
      hours: "2-digit",
      minutes: "2-digit",
      seconds: "2-digit",
      milliseconds: "3-digit"
    });
    const iterations = typeof iter == "number" && iter > 0 ? 0 + iter : 1e5;
    console.log("Test - iterations:", iterations);
    let p = performance.now();
    let result = null;
    for (let i = 0; i < iterations; i++) {
      result = this.data.values();
    }
    let time = performance.now() - p;
    console.log("test1 - this.data.values", time, result, time / iterations);
    p = performance.now();
    for (let i = 0; i < iterations; i++) {
      result = Array.from(this.data.values());
    }
    time = performance.now() - p;
    console.log("test2 - Array.from(this.data.values())", time, result, time / iterations);
    p = performance.now();
    for (let i = 0; i < iterations; i++) {
      result = this.getResourceById("0e9aa71f-aefb-4f1e-a677-b7a4c05dab3a");
    }
    time = performance.now() - p;
    console.log("test3 - this.getResourceById", time, result, time / iterations);
    let t = testdate();
    p = performance.now();
    for (let i = 0; i < iterations; i++) {
      result = this.getResourceTypeInfo();
    }
    time = performance.now() - p;
    console.log("test4 - this.getResourceTypeInfo", time, result, time / iterations);
    console.log("test4 - this.getResourceTypeInfo", t, testdate());
    t = testdate();
    p = performance.now();
    for (let i = 0; i < iterations; i++) {
      result = this.getResourceTypeInfoLoop();
    }
    time = performance.now() - p;
    console.log("test5 - this.getResourceTypeInfoLoop", time, result, time / iterations);
    console.log("test5 - this.getResourceTypeInfoLoop", t, testdate());
  }
};

// src/hue/client/PhilipsHueMessageParser.js
var PhilipsHueMessageParser = class {
  // dbg = console.log.bind(console, `%c[PhilipsHueMessageParser] %s %s`, `color:#336677;`);    // dbg = () => {};
  supportedMessageTypes = ["update", "add", "delete", "error"];
  ignoreTypes = [];
  // allow to ignore some message types
  /**
   * Creates an instance of PhilipsHueMessageParser.
   * @param {array} ignoreTypes - The message types to ignore.
   */
  constructor(ignoreTypes = []) {
    this.ignoreTypes = ignoreTypes;
    QuickLogger.applyLogger(this, "PhilipsHueMessageParser", "#336677");
  }
  /**
   * Parses the message, returning an array of messages with merged payloads.
   * @param {array} messages - The messages to be parsed.
   * @returns {array} - An array of messages with merged payloads.
   */
  parse = (messages) => {
    const mergedResourcePayloads = {};
    messages.forEach((message) => {
      this.parseMessage(message).forEach((payload) => {
        if (this.ignoreTypes.includes(payload.type)) {
          this.dbg("....ignored message type", payload.type, payload);
          return;
        } else {
        }
        const resId = `${payload.type}/${payload.id}`;
        mergedResourcePayloads[resId] = {
          ...mergedResourcePayloads[resId] || {},
          ...payload
        };
      });
    });
    return Object.values(mergedResourcePayloads);
  };
  /**
   * Parses a single message and returns an array of messages with merged payloads.
   * @param {object} message - The message to be parsed.
   * @returns {array} - An array of messages with merged payloads.
   */
  parseMessage = (message) => {
    const { type: messageType, creationtime: creationTime, data: data2 } = message;
    if (!this.supportedMessageTypes.includes(messageType)) {
      this.dbg("**** Message type not supported ****", messageType, message);
      return [];
    }
    return data2.map(({ ...rest }) => ({
      creationTime,
      ...rest,
      messageType
    }));
  };
};

// src/hue/client/EventStreamClientHttp2.js
import http2 from "http2";

// src/hue/client/EventSource.js
import { EventEmitter as EventEmitter8 } from "node:events";
var bom = [239, 187, 191];
var hasBom = (buffer2) => bom.every((charCode, index) => buffer2.charCodeAt(index) === charCode);
var CHARS = {
  colon: ":",
  space: " ",
  newLine: "\n",
  carriageReturn: "\r"
  // null: "\u0000"
};
var EventSource = class extends EventEmitter8 {
  buffer = null;
  data = "";
  discardTrailingNewline = false;
  eventName = "";
  lastEventId = "";
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSED = 2;
  constructor() {
    super();
  }
  reset() {
    this.buffer = null;
    this.discardTrailingNewline = false;
    this.eventName = "";
    this.lastEventId = "";
  }
  parse(data2) {
    if (!this.buffer?.length) {
      this.buffer = data2;
      if (hasBom(this.buffer)) {
        this.buffer = this.buffer.slice(bom.length);
      }
    } else {
      this.buffer += data2;
    }
    let position = 0;
    const size = this.buffer.length;
    while (position < size) {
      if (this.discardTrailingNewline) {
        if (buffer[position] === CHARS.newLine) {
          ++position;
        }
        this.discardTrailingNewline = false;
      }
      let lineLength = void 0;
      let fieldLength;
      for (let i = position; !lineLength && i < size; ++i) {
        const c = this.buffer[i];
        switch (this.buffer[i]) {
          case CHARS.colon:
            if (!fieldLength) {
              fieldLength = i - position;
            }
            break;
          case CHARS.carriageReturn:
            this.discardTrailingNewline = true;
          case CHARS.newLine:
            lineLength = i - position;
            break;
        }
      }
      if (lineLength === void 0) {
        break;
      }
      this.parseEventStreamLine(position, fieldLength, lineLength);
      position += lineLength + 1;
    }
    if (position === size) {
      this.reset();
    } else if (position > 0) {
      this.buffer = this.buffer.slice(position);
    }
  }
  dispatchMessageEvent(message) {
    this.emit("message", {
      type: "message",
      id: this.lastEventId,
      event: this.eventName || void 0,
      data: this.data.slice(0, -1)
      // remove trailing newline
    });
  }
  parseEventStreamLine(position, fieldLength, lineLength) {
    if (!lineLength) {
      if (this.data.length > 0) {
        this.dispatchMessageEvent();
        this.data = "";
        this.lastEventId = void 0;
      }
      this.eventName = void 0;
      return;
    }
    if (fieldLength && fieldLength === 0)
      return;
    const field = this.buffer.slice(position, position + (fieldLength ? fieldLength : lineLength));
    let step = 0;
    if (!fieldLength) {
      step = lineLength;
    } else if (this.buffer[position + fieldLength + 1] !== " ") {
      step = fieldLength + 1;
    } else {
      step = fieldLength + 2;
    }
    const pos = position + step;
    const valueLength = lineLength - step;
    const value = this.buffer.slice(pos, pos + valueLength).toString();
    if (field === "data") {
      this.data += value ? value + CHARS.newLine : CHARS.newLine;
    } else if (field === "event") {
      this.eventName = value;
    } else if (field === "id" && !value.includes(CHARS.null)) {
      this.lastEventId = value;
    } else if (field === "retry") {
      console.log("++++++++++++++++ RETRY +++++++");
      const retry = parseInt(value, 10);
      if (!Number.isNaN(retry)) {
        this.emit("reconnect-interval", { type: "reconnect-interval", value: retry });
      }
    }
  }
};

// src/utils/dbgInfo.js
var sessionInfo = (session) => {
  if (!session) {
    return "no session provided";
  }
  return {
    closed: session.closed,
    connecting: session.connecting,
    destroyed: session.destroyed || false,
    socket: {
      closed: session.socket?.closed,
      connecting: session.socket?.connecting || false,
      destroyed: session.socket?.destroyed || false
    }
  };
};
var eventStreamInfo = (eventStream) => {
  if (!eventStream) {
    return "no eventStream available";
  }
  return {
    id: eventStream.id,
    closed: eventStream.closed,
    destroyed: eventStream.destroyed,
    rstCode: eventStream.rstCode
  };
};
var clientInfo = (client) => {
  if (!client) {
    return "no client provided";
  }
  return {
    id: client.id,
    ready: client.ready,
    connected: client.connected || false,
    session: sessionInfo(client.session),
    eventStream: eventStreamInfo(client.eventStream)
  };
};
var bridgeInfo = (bridge) => {
  if (!bridge) {
    return "no bridge provided";
  }
  return {
    id: bridge.id,
    ip: bridge.ip,
    connected: bridge.connected || false,
    client: clientInfo(bridge.client)
  };
};

// src/hue/client/EventStreamClientHttp2.js
var {
  HTTP2_HEADER_METHOD,
  HTTP2_HEADER_PATH,
  HTTP2_HEADER_STATUS,
  HTTP2_HEADER_ACCEPT,
  HTTP2_HEADER_CONTENT_TYPE
} = http2.constants;
var EventStreamClientHttp2 = class extends Emitter_default {
  pathPrefix = "";
  // e.g. '/clip/v2/resource/';
  authenticationHeaders = {};
  http2Session = null;
  #readyState = EventSource.CONNECTING;
  // eventStream = null;
  #isConnecting = false;
  constructor(clientId) {
    super();
    const myLogger = QuickLogger.applyLogger(this, `${this.constructor.name} ${clientId}`);
    this.setReadyState(EventSource.CLOSED, clientId, "constructor")();
    this.eventSource = new EventSource();
    this.eventSource.on("message", (msg) => {
      this.emit("data", msg);
    });
  }
  get readyState() {
    return this.#readyState;
  }
  set readyState(value) {
    this.#readyState = value;
    this.emit("readyState", value);
  }
  setReadyState(value, fromWhere = "unknown") {
    this.readyState = value;
    return () => {
    };
    return console.log.bind(console, `EvenStreamClient:setReadyState:  ${this.url}`, ...arguments);
  }
  get connected() {
    const isConnected = !this.http2Session?.socket?.closed;
    return isConnected && this.readyState === EventSource.OPEN;
  }
  // Once a Socket has been bound to an Http2Session, user code should rely solely on the API of the Http2Session.
  get ready() {
    if (!this.http2Session || this.http2Session.closed || this.http2Session.destroyed) {
      return false;
    }
    return this.connected;
  }
  get session() {
    return this.http2Session;
  }
  get reachable() {
    return this.readyState !== EventSource.CLOSED;
  }
  get isConnecting() {
    return this.#isConnecting || this.readyState == EventSource.CONNECTING;
  }
  set isConnecting(value) {
    this.#isConnecting = value;
    if (value) {
      this.setReadyState(EventSource.CONNECTING, "isConnecting")();
    }
  }
  /* STATUS */
  disconnect() {
    this.setReadyState(EventSource.CLOSED, "disconnect")();
  }
  // does not work
  // reconnect() {
  //     this.dbg('reconnect EventStreamClientHttp2', this.url)();
  //     return this.connect(this.url, this.config);
  // }
  /**
   * Establishes a connection to the specified URL using HTTP/2 protocol.
   * 
   * @param {string} url - The URL to connect to.
   * @param {Object} config - The configuration options for the connection.
   */
  connect(url3, config2) {
    if (this.readyState === EventSource.OPEN && this.connected) {
      this.dbg("connect: Already connected", url3);
      return;
    }
    this.url = url3;
    this.config = config2;
    this.authenticationHeaders = config2.authenticationHeaders ?? {};
    this.setReadyState(EventSource.CONNECTING, "http2 is connecting")();
    this.http2Session = http2.connect(url3, { rejectUnauthorized: true, ...config2 }, (session) => {
    });
    this.http2Session.on(MESSAGES.clientConnect, (session) => {
      this.dbg("http2Session.connect", this.url);
      this.emit(MESSAGES.clientConnect, session);
    });
    this.http2Session.on("error", (error3) => {
      this.dbg('[err]:4 EVST client received "error" from http2Session', this.url, error3);
    });
    this.http2Session.on("close", () => {
      this.setReadyState(EventSource.CLOSED, "http2Session.close")();
      this.dbg('[err]:5 http2Session received "close" from http2 [ignored - just show for debugging, but forwarded to client]', this.url);
      this.emit("session.close");
    });
    this.http2Session.on("goaway", (errorCode, lastStreamID, opaqueData) => {
      this.dbg('[err] client received "goaway" from http2Session [ignored - just show for debugging, but forwarded to client]', this.url, { errorCode, lastStreamID, opaqueData });
      this.emit("session.goaway", this.http2Session);
    });
    this.http2Session.on("timeout", (session) => {
      this.dbg('[err] client received "timeout" from http2Session', this.url, session);
    });
    this.http2Session.on("ping", () => {
      this.dbg('client received "ping" from http2Session url:', this.url);
    });
    this.http2Session.on("streamClosed", (code) => {
      this.dbg("client received streamClosed from http2Session url:", this.url, "code:", code);
    });
    return this.http2Session;
  }
  async ping(msg = "ping", callback = () => {
  }) {
    if (!this.http2Session || this.http2Session.closed || this.http2Session.destroyed) {
      let message = !this.http2Session ? "No session" : "Session: closed:" + this.http2Session.closed + " destroyed:" + this.http2Session.destroyed;
      callback({ error: new Error(message) });
      return false;
    }
    ;
    if (typeof msg !== "string") {
      msg = "ping";
    }
    return this.http2Session?.ping(Buffer.from(msg.slice(0, 8).padEnd(8, " ")), (error3, duration, payload) => {
      callback({ error: error3, duration, payload });
      return true;
    });
  }
  /* GENERAL API */
  async get(path6) {
    const response = await this.createRequest({
      [HTTP2_HEADER_METHOD]: "GET",
      [HTTP2_HEADER_PATH]: path6
    });
    return response;
    console.log("---->> get", path6, typeof response?.data);
    if (response?.headers["content-type"] == "application/json") {
      return JSON.parse(response.data);
    }
    return response.data;
  }
  async put(path6, body) {
    return await this.createRequest(
      {
        [HTTP2_HEADER_METHOD]: "PUT",
        [HTTP2_HEADER_PATH]: path6
      },
      body
    );
  }
  async post(path6, body) {
    return await this.createRequest(
      {
        [HTTP2_HEADER_METHOD]: "POST",
        [HTTP2_HEADER_PATH]: path6
      },
      body
    );
  }
  async delete(path6) {
    return await this.createRequest({
      [HTTP2_HEADER_METHOD]: "DELETE",
      [HTTP2_HEADER_PATH]: path6
    });
  }
  createRequest(headers, body) {
    return new Promise((resolve, reject) => {
      if (this.http2Session.closed || this.http2Session.destroyed) {
        const message = !this.http2Session ? "No session" : "Session: closed:" + this.http2Session.closed + " destroyed:" + this.http2Session.destroyed;
        this.dbg("EventStreamClient cannot continue creating a request because the session is closed", bridgeInfo(this.bridge));
        this.setReadyState(EventSource.CLOSED, "createRequest")();
        this.emit("session.close", bridgeInfo(this.bridge));
        resolve({
          errors: [new Error(message)],
          data: []
        });
        return;
      }
      if (this.http2Session.connecting) {
        this.dbg("EventStreamClient cannot continue creating a request because the session is connecting");
        resolve({
          errors: [new Error("Session is connecting")],
          data: []
        });
        return;
      }
      ;
      const request = this.http2Session.request({
        ...headers,
        ...this.authenticationHeaders
      });
      const abortController = new AbortController();
      const signal = abortController.signal;
      const timeoutId = setTimeout(() => {
        abortController.abort();
      }, 5e3);
      if (body !== void 0) {
        request.write(JSON.stringify(body), "utf8");
      }
      request.setEncoding("utf8");
      let response = {
        headers: {},
        data: ""
      };
      request.on("response", (responseHeaders) => {
        if (timeoutId !== null)
          clearTimeout(timeoutId);
        response.headers = responseHeaders;
      });
      request.on("data", (chunk) => {
        response.data += chunk;
      });
      request.on("end", () => {
        request.close();
        if (response.headers[HTTP2_HEADER_STATUS] !== 200 && response.headers[HTTP2_HEADER_CONTENT_TYPE] === "text/html") {
          console.warn("STREAM:ERROR:ID:", request.id, "CLIENT", this.clientId, "HEADERS:", response.headers, headers);
          this.dbg("STREAM:ERROR:ID:", request.id, "CLIENT", this.clientId, "HEADERS:", headers);
          this.dbg("STREAM:ERROR:RESPONSE STATUS", response.headers[HTTP2_HEADER_STATUS]);
          this.dbg("STREAM:ERROR:RESPONSE HEADERS", response.headers, response);
          reject(new Error("HTTP2 Error", {
            req_id: request.id,
            bridge_id: this.clientId,
            errors: [response.headers[HTTP2_HEADER_STATUS]],
            status: response.headers[HTTP2_HEADER_STATUS],
            data: []
          }));
        } else {
          if (response.headers[HTTP2_HEADER_CONTENT_TYPE] === "application/json") {
            const data2 = JSON.parse(response.data);
            data2.status = response.headers[HTTP2_HEADER_STATUS];
            data2.req_id = request.id;
            data2.bridge_id = this.clientId;
            if (Array.isArray(data2?.data)) {
              data2.data.forEach((d) => {
                d._bridge_id = this.clientId;
              });
            }
            ;
            resolve(data2);
          } else {
            resolve(response);
          }
        }
      });
      request.on("error", (e) => {
        this.dbg("REQUEST:ERROR: -> rejecting", this.clientId, e?.message, { request });
        reject(e);
      });
      request.on("timeout", (e) => {
        this.dbg("REQUEST:ERROR:TIMEOUT:", e, { request });
        reject(e);
      });
      request.end();
    });
  }
  connectToStream(path6) {
    this.setReadyState(EventSource.CONNECTING, "connectToStream")();
    this.dbg("connectToStream", path6, ": session connecting?", this.http2Session?.connecting);
    const startTime = /* @__PURE__ */ new Date();
    const eventStream = this.http2Session.request({
      [HTTP2_HEADER_METHOD]: "GET",
      [HTTP2_HEADER_PATH]: path6,
      [HTTP2_HEADER_ACCEPT]: "text/event-stream",
      ...this.authenticationHeaders
    });
    this.eventStream = eventStream;
    eventStream.setEncoding("utf8");
    eventStream.on("ready", (data2) => {
      console.log("eventStream ready", data2);
    });
    eventStream.on("close", (data2) => {
      const endTime = /* @__PURE__ */ new Date();
      this.dbg(`[err]:4 eventStream closed with rstCode: ${eventStream.rstCode} after ${endTime - startTime} ms`, this.url, "[ignored - just show for debugging, but forwarded to client]");
      this.emit("close", bridgeInfo(this.bridge));
    });
    eventStream.on("data", (data2) => {
      this.eventSource.parse(data2);
    });
    eventStream.on("response", (response, flags) => {
      const status = response[HTTP2_HEADER_STATUS];
      if (!status || [500, 502, 503, 504].includes(status)) {
        const event = {
          data: ` status ${status}`,
          type: "event"
        };
        this.dbg("eventStream response error", event, status);
        this.emit("error", event);
      }
      this.setReadyState(EventSource.OPEN, "eventStream.response")();
      this.emit("open", response);
    });
    eventStream.on("end", () => {
      this.dbg("EventStream::END");
      this.setReadyState(EventSource.CLOSED, "eventStream.end")();
      this.emit("end");
      eventStream.close();
      this.emit("closed");
    });
    eventStream.on("error", (error3) => {
      this.dbg("[err]:2 eventStream got error", error3?.message, "[ignored - just show for debugging, but forwarded to client]");
      this.emit("error", error3);
    });
    eventStream.on("frameError", (error3) => {
      this.dbg("EventStream::frameError", error3.message);
      this.emit("frameError", error3);
    });
    eventStream.end();
  }
};

// src/hue/client/PhilipsHueClient.js
var events = new ELGEventEmitter("PhilipsHueClients", true);
var doLookup = (config2, callback, log3, logErr) => {
  const port2 = 443;
  const defaultReturn = [{ family: 4, address: config2.ip }];
  if (!logErr)
    logErr = console.error;
  if (!log3)
    log3 = console.log;
  dns2.lookupService(config2.ip, port2, (err, hostname, service) => {
    if (err) {
      logErr("ERROR:lookupService", err);
      return callback(null, defaultReturn);
    }
    dns2.lookup(hostname, { family: 4 }, (err2, address, family) => {
      if (err2) {
        logErr("ERROR:lookup", err2);
        return callback(null, defaultReturn);
      }
      log3("dns.lookup:reply", { family, address });
      return callback(null, [{ family, address }]);
    });
  });
};
var PhilipsHueClient = class extends EventStreamClientHttp2 {
  pathPrefix = "/clip/v2/resource/";
  eventStreamPath = "/eventstream/clip/v2";
  configPath = "/api/0/config";
  // For the whole plugin, API calls are limited to 12 per second
  // For manipulating lights API calls are limited to max. 10 per second (we use 8 here)
  // For manipulating groups API calls are limited to 1 per second
  // To address this, we need to limit the number of API calls per second
  // However, not taking into account calls from other devices
  rateLimiters = {
    api: new RateLimiter(12),
    light: new RateLimiter(8),
    grouped_light: new RateLimiter(1),
    resource: new RateLimiter(1),
    bridge: new RateLimiter(2)
  };
  stats = {
    deviceStateDidChange: 0,
    deviceStateWillChange: 0,
    cachesDidUpdate: 0,
    bridgeConnectionDidChange: 0
  };
  // events = new ELGEventEmitter('PhilipsHueClient', true);
  events = events;
  // subscribers = [];
  dbgSession = () => {
  };
  id = "";
  #queues = {};
  cache = null;
  lastActivatedMs = 0;
  lastActivatedDelta = 1e4;
  // 10 seconds
  constructor(bridge) {
    super(bridge.id);
    this.bridge = bridge;
    this.id = this.bridge.id;
    this.ip = this.bridge.ip;
    this.clientId = this.id;
    this.cache = new PhilipsHueResourceCache(this);
    this.clientInfo = () => clientInfo(this);
    this.logRequestsToSeparateFile = plugin_default.config.Logger?.logRequestsToSeparateFile;
    this.logResponse = plugin_default.config.Logger?.logResponse;
    if (this.logRequestsToSeparateFile === true) {
      const logger = new QuickLoggerClass({ fileName: "com.elgato.philipshue_requests", ignoreConfig: true });
      const { dbg: dbg5 } = logger.createLogger(`${this.constructor.name} ${this.id}`);
      this.dbgRequests = dbg5;
    } else {
      this.dbgRequests = () => {
      };
    }
    this.ignoreTypes = ["light_level", "grouped_light_level", "motion", "temperature", "device_power", "behavior_script", "grouped_motion"];
    this.hueMessageParser = new PhilipsHueMessageParser(this.ignoreTypes);
    this.createGetters();
    this.on("data", function(event) {
      if (event && event.type === "message" && event.data) {
        let parsed;
        let eventId = 0;
        try {
          const data2 = JSON.parse(event.data);
          eventId = event.id;
          parsed = this.hueMessageParser.parse(data2);
        } catch (err) {
          this.dbgRequests(`Error parsing message: ${err}`);
        }
        if (parsed && parsed.length > 0) {
          if (this.logResponse) {
            this.dbgRequests("stream received data:", eventId, parsed.length);
          }
          parsed.forEach((update) => {
            this.deviceStateDidChange(update);
          });
        }
      } else {
        console.warn("got data unknown:", event);
      }
    });
    this.on("close", (event) => {
      this.dbg("[err]:10 CLIENT received CLOSE event from eventStream [ignored - just show for debugging]");
    });
    this.on("open", (response) => {
      this.dbg("open", clientInfo(this));
      if (this.bridge)
        this.bridge.isConnecting = false;
      this.updateCache().then((data2) => {
        if (this.bridge) {
          this.bridge.connected = true;
        }
        this.stats.bridgeConnectionDidChange += 1;
        this.emit(MESSAGES.bridgeConnectionDidChange, data2);
        setTimeout(() => {
          this.stats.cachesDidUpdate += 1;
          this.emit(MESSAGES.cachesDidUpdate, data2);
        }, 1e3);
      });
    });
    this.on("error", (error3) => {
      this.dbg("[err]:3", structuredClone(clientInfo(this)), "[ignored - just show for debugging]");
    });
    this.on("session.error", (session) => {
      this.dbg(`[err]: client received: session.error:`, session);
    });
    this.on("updateReceived", (data2) => {
      this.dbglog("client received: updateReceived", data2.id, data2.data);
    });
    this.on("add", (data2) => {
      this.dbglog("client received: add", data2.id, data2.data);
    });
    this.on("delete", (data2) => {
      this.dbglog("client received: delete", data2.id, data2.data);
    });
    this.on(MESSAGES.clientConnect, (session) => {
      this.dbg(`client received: ${MESSAGES.clientConnect}`, this.eventStreamPath);
      const certificateOK = this.validatePeerCertificate(session);
      if (certificateOK) {
        this.connectToStream(this.eventStreamPath);
      } else {
        this.disconnect();
      }
    });
  }
  // end constructor
  get queues() {
    return this.#queues;
  }
  close() {
    this.dbg("close", this.url);
    super.disconnect();
  }
  subscribe(event, callback) {
    return this.events.on(event, callback);
  }
  publish(event, data2) {
    this.events.emit(event.id, data2);
  }
  connect(url3, config2) {
    this.dbgSession = (...args) => {
      if (!this.logRequestsToSeparateFile)
        this.dbg(`[Http2Session ${url3}] `, ...args);
      this.dbgRequests(`[Http2Session ${url3}] `, ...args);
    };
    const sessionOptions = {
      id: config2.id,
      ip: config2.ip,
      //   ca: ca,
      rejectUnauthorized: true, // Phase 3: Enable SSL Validation
      // ciphers: 'ALL',
      // rawData: true,
      authenticationHeaders: {
        "hue-application-key": `${config2.username}`,
        [sensitiveHeaders]: ["hue-application-key"]
      },
      checkServerIdentity: (hostname, cert) => {
        this.dbg("checkServerIdentity", hostname, config2.id.toLowerCase());
        
        // Phase 3: Secure Fingerprint Verification
        const storedFingerprint = config2.certificateFingerprint;

        if (storedFingerprint) {
             const { verifyCertificateFingerprint } = require('./utils/security-utils.js'); // Dynamic require since top-level import might be tricky in this bundled context, but we added imports at top.
             // actually we added imports at top, so we can use them directly if this scope allows.
             // However, let's rely on the variables we imported at the top of the file.
             
             if (verifyCertificateFingerprint(cert, storedFingerprint)) {
                 this.dbg(`[SecureConnection] Certificate fingerprint matched for ${hostname}`);
                 return undefined; // Success
             } else {
                 const err = new Error(`[SecureConnection] Certificate fingerprint MISMATCH for ${hostname}. Expected ${storedFingerprint}`);
                 this.dbgerr(err.message);
                 return err; // Fatal Error
             }
        } else {
             // Fallback for legacy/unpaired bridges (TOFU or insecure warning)
             // For now, we must allow if no fingerprint exists to support legacy bridges not re-paired yet, 
             // BUT we should fail if the Common Name doesn't match (original logic).
             
            if (cert.subject.CN === config2.id.toLowerCase()) {
              this.dbg("Successful server identity check (Legacy CN check)!");
              return undefined;
            } else {
              const msg = "Server identity check failed. CN does not match bridgeId.";
              this.dbg(msg);
              return new Error(msg); // FIX: Return Error object
            }
        }
      },
      lookup: (bridgeId, options, callback) => {
        const success = bridgeId.toLowerCase() === config2.id && config2.ip !== void 0;
        this.dbg("lookup ok?", success, bridgeId, config2.ip, options);
        return doLookup(config2, callback, this.dbg, this.dbgerr);
      }
    };
    return super.connect(url3, sessionOptions);
  }
  // reconnect here to provide proper sessionOptions
  // calling the super-class directly does not work properly
  reconnect() {
    this.dbg("reconnect PhilipsHueClient", this.url);
    return this.connect(this.url, this.config);
  }
  activateClient(fromWhere = "") {
    if (Date.now() - this.lastActivatedMs <= this.lastActivatedDelta) {
      this.dbg("activateClient PhilipsHueClient too soon", this.id);
      return Promise.resolve(this);
    }
    this.lastActivatedMs = Date.now();
    this.dbg("**** activateClient PhilipsHueClient from:", fromWhere, this.id, "****");
    this.resetRateLimiters();
    this.ping("activate", (message) => {
      this.dbg("activateClient: ping replied", message);
    }).then((pingSent) => {
      this.dbg("activateClient: ping sent", pingSent);
    });
    const ms = Date.now();
    return this.getBridge().then((b) => this.dbg(`++++++ ${fromWhere} [waking up dummyRequest reply took (ms):`, Date.now() - ms, this.id, "-> ", b));
  }
  resetRateLimiters() {
    Object.values(this.rateLimiters).forEach((r) => r.reset());
    Object.values(this.#queues).forEach((r) => r.reset());
    this.#queues = {};
  }
  validate({ errors, data: data2, bridge_id, req_id, status }, msg) {
    if (!errors || errors.length === 0) {
      return data2;
    }
    const dbg5 = this?.dbg || console.log;
    dbg5("validate::Status:", status, { errors, data: data2, bridge_id, req_id, status });
    errors.forEach((err) => {
      dbg5(`Error in ${msg} validate`, err);
    });
    return data2;
  }
  // logConnectionInfo(prefix = 'connectionInfo', doNotLog = false) {
  //     const url = this.url;
  //     const session = ` session.closed:${this.http2Session?.closed} session.connecting:${this.http2Session?.connecting} `;
  //     const client = ` client.connected:${this.connected} client.ready:${this.ready}`;
  //     const socket = ` session.socket.closed:${this.http2Session?.socket?.closed} session.socket.connecting:${this.http2Session?.socket?.connecting}`;
  //     const readyState = `client.readyState:${this.readyState}`;
  //     // if(!doNotLog) this.dbg(prefix, ':', url, readyState, client, session, socket)();
  //     // return { url, readyState, client, session, socket };
  //     return url + ' : ' + readyState + client + session + socket;
  // }
  isSupportedType(type) {
    const typeWithoutTrailingSlash = type.endsWith("/") ? type.substring(0, type.length - 1) : type;
    if (!PHILIPSHUECONSTANTS.rtype.includes(typeWithoutTrailingSlash)) {
      this.dbgerr("isSupportedType", `Invalid resource type: ${type}`);
      return false;
    }
    return true;
  }
  validateAPIVersion(config2) {
    const apiversion = config2?.apiversion;
    const found = apiversion.match("(\\d+)\\.(\\d+)\\.(\\d+)");
    if (found.length == 4 && parseInt(found[1]) == 1 && parseInt(found[2]) > 60) {
      return true;
    } else {
      this.dbgerr("validateAPIVersion", `Unsupported API version: ${apiversion}`);
      return false;
    }
  }
  validatePeerCertificate(session) {
    if (!session)
      return false;
    let isOK = true;
    const redactCertificates = plugin_default.config.Logger?.doNotRedactCertificates === false;
    const peerCertificate = session.socket.getPeerCertificate();
    if (peerCertificate) {
      const cn = peerCertificate.subject?.CN.toLowerCase();
      isOK = cn === this.id;
      if (peerCertificate.subject == null || peerCertificate.subject.C !== "NL" || peerCertificate.subject.O !== "Philips Hue" || peerCertificate.subject.CN.toLowerCase() !== this.id || peerCertificate.issuer == null || peerCertificate.issuer.C !== "NL" || peerCertificate.issuer.O !== "Philips Hue" || peerCertificate.issuer.CN.toLowerCase() !== this.id && peerCertificate.issuer.CN !== "root-bridge" || ("00" + peerCertificate.serialNumber).slice(-16).toLowerCase() !== this.id) {
        isOK = false;
        this.dbg(`Validating bridge failed:'${this.id}' => Certificate subject: '${cn}': is not valid!!`, peerCertificate);
        return false;
      }
      this.dbg(`Validating bridge:'${this.id}' => Certificate subject: '${cn}': is valid: ${isOK}`);
      if (redactCertificates) {
        if (peerCertificate.hasOwnProperty("pubkey")) {
          peerCertificate.pubkey = "<redacted by StreamDeck Philips Hue  plugin>";
        }
        if (peerCertificate.raw) {
          peerCertificate.raw = "<redacted by StreamDeck Philips Hue plugin>";
        }
      }
    }
    const uid = randomId(2);
    return isOK;
  }
  getConfig() {
    return this.rateLimiters.light.add(() => this.get(this.configPath)).catch((err) => {
      this.dbgerr("getConfig", err.message);
      return {};
    });
    return this.get(this.configPath);
  }
  // getClip(resourceType) {
  //     return this.get('/clip/v2/' + resourceType);
  // }
  // getAllTypes() {
  //     return this.getResource()
  //         .then(data => [ ...new Set(data.map(r => r.type)) ]);
  //     // same as:
  //     // return this.get("/clip/v2/resource")
  //     //     .then(this.validate)
  //     //     .then(data => [ ...new Set(data.map(r => r.type)) ]);
  // }
  // getAllOrdered() {
  //     return this.getResource().then(data => {
  //         const a = [ ...new Set(data.map(r => r.type)) ];
  //         return a.reduce((o, t) => {
  //             o[ t ] = data.filter(f => f.type == t);
  //             return o;
  //         }, {});
  //         // [ ...new Set(temp1.map(r => r.type)) ].reduce((o, t) => { o[ t ] = temp1.filter(f => f.type == t); return o; }, {});
  //     });
  // }
  // getAllOrderedInfo() {
  //     return this.getResource().then(data => {
  //         const a = [ ...new Set(data.map(r => r.type)) ];
  //         return a.reduce((o, t) => {
  //             o[ t ] = data.filter(f => f.type == t).length;
  //             return o;
  //         }, {});
  //         // [ ...new Set(temp1.map(r => r.type)) ].reduce((o, t) => { o[ t ] = temp1.filter(f => f.type == t); return o; }, {});
  //     });
  // }
  updateCache() {
    return this.getResource().then((data2) => {
      return this.cache.updateCacheFromData(data2);
    });
  }
  /**
   * Requests a resource of a specific type and ID from the Philips Hue API.
   *
   * @param {string} type - The type of the resource to request.
   * @param {string} id - The ID of the resource to request.
   * @param {boolean} [ignoreRateLimiters=false] - Whether to ignore rate limiters for the API calls.
   * @returns {Promise<Array>} A promise that resolves to an array of the requested resources.
   */
  requestResourceOfType(type, id, ignoreRateLimiters = false) {
    let pathPrefix = this.pathPrefix;
    if (!this.isSupportedType(type, id)) {
      return [];
    }
    const validId = typeof id !== void 0 && PHILIPSHUECONSTANTS.regex.test(id);
    const path6 = pathPrefix + (validId ? type + "/" + id : type);
    const rateLimiter = this.rateLimiters.light;
    const validate = this.validate.bind(this);
    if (type == PHILIPSHUECONSTANTS.all) {
      return rateLimiter.add(
        () => this.get("/clip/v2/resource").then(validate).then((data2) => validId ? data2.find((resource) => resource.id == id) : data2)
      ).catch((err) => {
        this.dbgerr("requestResourceOfType [1]", err.message);
        return [];
      });
    }
    if (ignoreRateLimiters) {
      return this.get(path6).then(validate).catch((err) => {
        this.dbgerr("requestResourceOfType [2]", err.message);
        return [];
      });
    }
    return rateLimiter.add(() => this.get(path6).then(validate)).catch((err) => {
      this.dbgerr("requestResourceOfType [3]", this.id, this.clientId, err.message);
      return [];
    });
  }
  /**
   * Updates a resource of a specific type and ID with the given state.
   * 
   * @param {string} type - The type of the resource.
   * @param {string} id - The ID of the resource.
   * @param {object} state - The state to update the resource with.
   * @returns {Promise<object>} - A promise that resolves to the response object.
   */
  async sendUpdateRequestToResource(resource, state) {
    if (!this.isSupportedType(resource?.type)) {
      return {};
    }
    const { type, id } = resource;
    const validId = typeof id !== void 0 && PHILIPSHUECONSTANTS.regex.test(id);
    const path6 = this.pathPrefix + (validId ? type + "/" + id : type);
    const rateLimiter = this.rateLimiters.hasOwnProperty(type) ? this.rateLimiters[type] : this.rateLimiters.light;
    const response = await rateLimiter.add(() => this.put(path6, state)).catch((err) => {
      this.dbgerr("sendUpdateRequestToResource", err.message);
      return {};
    });
    return this.validate(response, `sendUpdateRequestToResource: ${type}, id: ${id}`);
  }
  emitDeviceStateWillChange(resource, state) {
    this.stats.deviceStateWillChange += 1;
    this.emit(MESSAGES.deviceStateWillChange, { resource, state, bridge: this.bridge });
  }
  emitDeviceStateDidChange(resource, state) {
    this.stats.deviceStateDidChange += 1;
    this.emit(MESSAGES.deviceStateDidChange, { resource, state, bridge: this.bridge });
  }
  deviceStateDidChange(state) {
    let resource = this.cache.addOrUpdateResource(state);
    if (!this.cache.hasOwnProperty(state.type)) {
      this.dbg(`CACHE::on::update no type "${state.type}" found`, "messageType: " + state.messageType, state);
      return;
    }
    ;
    switch (state.messageType) {
      case "delete":
        this.cache.removeResource(state);
        break;
      case "update":
        this.checkUpdateType(state);
        break;
      case "add":
        resource = this.cache.addOrUpdateResource(state);
        break;
      default: {
        this.dbg("client - unknown messageType", state.messageType, state.type, state.id);
        break;
      }
    }
    this.emitDeviceStateDidChange(resource, state);
    this.publish(resource, state);
  }
  checkUpdateType(data2) {
    if (!data2)
      return;
    const { state, type, id } = data2;
    switch (data2.type) {
      case "device_software_update":
        if (data2.state == "ready_to_install") {
          this.dbg("device_software_update available for", data2.id, data2);
        }
        break;
    }
  }
  isAlive() {
    return DeviceMonitor.isAlive(this.ip);
  }
  isAvailable() {
    return DeviceMonitor.devicePingerResults.has(this.ip);
  }
  /**
   * Enqueues a resource state change with optional transition time.
   *
   * @param {object} resource - The resource object to change the state of.
   * @param {object} [inState={}] - The desired state to apply to the resource.
   * @param {number} [transitionTimeMs=400] - The transition time in milliseconds.
   * @returns {Promise} A promise that resolves with the updated resource and data, or rejects with an error.
   */
  async enqueueResourceStateChange(resource, inState = {}, transitionTimeMs = 400) {
    if (typeof resource !== "object")
      return;
    if (!this.isAvailable(this.ip)) {
      console.log(
        "-------   [bridge not reachable]:probe",
        this.ip,
        this.id,
        "isAlive:",
        DeviceMonitor.isAlive(this.ip),
        "isAvailable:",
        DeviceMonitor.devicePingerResults.has(this.ip),
        "devicePingerResults",
        DeviceMonitor.getDevicePingerResults()
      );
      this.resetRateLimiters();
      return Promise.resolve({
        success: false,
        data: {},
        error: {
          type: "error",
          message: "bridge is not reachable"
        }
      });
    }
    const switchDeviceOnIfOff = true;
    const incomingStateHasOnOff = inState.hasOwnProperty("on");
    const targetDeviceHasOnOff = resource.hasOwnProperty("on");
    const transitionTime = incomingStateHasOnOff ? transitionTimeMs : MDEFAULTTRANSITIONTIME;
    let state = {};
    if (incomingStateHasOnOff !== true) {
      state = {
        dynamics: { duration: transitionTime },
        ...inState
      };
    } else {
      state = {
        ...inState,
        dynamics: inState.on?.on === true ? { duration: transitionTime } : {}
        // dynamics: { duration: 100 }, // if we put that here and switch the device OFF, the brightness resets itself to 1% brightness,
      };
    }
    if (targetDeviceHasOnOff) {
      if (!incomingStateHasOnOff && !resource.on?.on) {
        if (switchDeviceOnIfOff === true) {
          state.on = {
            on: true,
            dynamics: { duration: transitionTime }
          };
        } else {
          this.dbg("enqueueResourceStateChange - cannot operate on targetResource:", resource?.id, " because it is off:", resource);
          return Promise.resolve({
            success: false,
            data: {},
            error: {
              type: "error",
              message: "light is off"
            }
          });
        }
      }
    }
    Object.assign(resource, state);
    const maxRequestsPerSecond = Math.floor((resource.type == "light" ? 1e3 : 400) / transitionTime);
    const queue = this.#queues[resource.id] || (this.#queues[resource.id] = new RateLimiter(maxRequestsPerSecond, Infinity, true));
    const enqueue = (resourceToUpdate, stateToUpdate) => {
      const setDeviceStateInQueue = () => {
        this.emitDeviceStateWillChange(resourceToUpdate, stateToUpdate);
        return this.sendUpdateRequestToResource(resourceToUpdate, stateToUpdate);
      };
      return queue.add(setDeviceStateInQueue);
    };
    return enqueue(resource, state).then((data2) => {
      return { data: data2, resource };
    }).catch((err) => {
      this.dbg("replyRequest: queue error", err, resource.type, resource.id, state);
      return state;
    });
  }
  /* Devices */
  // test() {
  //     console.log('test', this, this.getLight);
  //     console.log('test:getLight');
  //     this.getLight().then(console.log);
  //     console.log('test:getLight 2');
  //     this.getLight('f220e50c-cee3-43f5-adc5-068a29dd1057').then(console.log);
  //     this.getLight('1f5b554f-79b0-4386-84c9-934eaac2d252').then(console.log);
  // }
  /**
   * createGetters
   * 
   * @returns {object} properties - The properties for which a getter was created
   * @description:
   * Create getters for each resource type.
   * 
   * This way we can call the API for each resource type.
   * 
   * e.g. getLight(), 
   * getGroupedLight(), 
   * getRoom(), getZone(),
   * getScene(),
   * etc...
   * 
   * to get all of these resources.
   * 
   * Or use:
   * 
   * getLight('1f5b554f-79b0-4386-84c9-934eaac2d252')
   * 
   * to get a specific resource.
   * 
   * For each request the rate limiter is used explicitely to limit the number of calls to the API
   */
  createGetters() {
    const properties = PHILIPSHUECONSTANTS.rtype.reduce((obj, type) => {
      const typeGetter = camelize(`get-${type}`);
      if (!this.hasOwnProperty(typeGetter)) {
        obj[typeGetter] = {
          get: () => async (id) => this.requestResourceOfType(type, id, false)
        };
        return obj;
      }
    }, {});
    Object.defineProperties(this, properties);
    return properties;
  }
  async getPeerCertificate(host) {
    return new Promise((resolve, reject) => {
      const socket = http22.connect(host, { rejectUnauthorized: false }, () => {
        socket.end();
        resolve(socket.getPeerCertificate());
      });
      socket.on("error", (error3) => {
        reject(error3);
      });
    });
  }
};

// src/hue/PhilipsHueBridge.js
var DEFAULTS = {};
var PhilipsHueBridge = class extends EventEmitter9 {
  #settings = {};
  #connected = false;
  // #connectionPromise = new PromiseClass();
  // #connection = this.#connectionPromise.promise;
  #client = null;
  config = {};
  isConnecting = false;
  constructor(bridgeSettings, $hue) {
    const { ip, id, bridgeip, username, bridgeid } = bridgeSettings;
    super();
    this.hue = $hue;
    this.#settings = Object.assign({}, DEFAULTS, bridgeSettings);
    QuickLogger.applyLogger(this, "PhilipsHueBridge " + id, randomColor());
    this.dbg("initialzing", this.id, this.ip, this.username, this.bridgeid, this.bridgeip);
    this.client = new PhilipsHueClient(this);
    this.client.on("session.close", (bridgeInfo2) => {
      this.dbg("[err]:6 BRIDGE client received: session.close... is client.ready:", this.client?.ready, bridgeInfo2);
      if (!this.client?.ready) {
        this.connectIfNotConnected();
      }
    });
  }
  /* BRIDGE MANAGEMENT */
  get connected() {
    return this.#connected;
  }
  set connected(value) {
    if (value !== this.connected) {
      const old = this.connected;
      this.#connected = value;
      this.dbg("setting connected property of ", this.id, "to", value, "was:", old);
      this.sendHueMessage(MESSAGES.bridgeConnectionDidChange, { bridge: this, connected: value });
    }
  }
  // get connection() {
  //     return this.#connection;
  // }
  get client() {
    return this.#client;
  }
  set client(value) {
    this.#client = value;
  }
  get settings() {
    return this.#settings;
  }
  get ip() {
    return this.settings.ip;
  }
  set ip(value) {
    this.settings.ip = value;
  }
  get id() {
    return this.settings.id;
  }
  set id(value) {
    this.settings.id = value;
  }
  get bridgeid() {
    return this.id.toUpperCase();
  }
  get bridgeip() {
    return this.ip;
  }
  get username() {
    return this.settings.username;
  }
  get name() {
    return this.config?.name || "Unknown bridge";
  }
  get resource() {
    return this.client?.cache || {};
  }
  async initializeHueClient() {
    if (this.isConnecting) {
      this.dbg("initializeHueClient is already connecting", this.id, this.ip, this.isConnecting);
      return;
    }
    this.isConnecting = true;
    const isClientConnected = this.client?.connected;
    this.dbg("InitializeHueClient", this.id, this.ip, "isClientConnected:", isClientConnected);
    if (this.client?.connected) {
      this.client.disconnect();
    }
    if (!this.client) {
      this.client = new PhilipsHueClient(this);
    }
    const isReachable = await this.isReachable();
    console.log("+++++++++++++++++++ Reachable", isReachable, this.ip, this.id, this.username);
    if (!isReachable) {
      this.dbg("Bridge is not reachable", this.id, this.ip);
      this.isConnecting = false;
      return this.client;
    }
    const session = this.client.connect(`https://${this.id}`, this);
    this.isConnecting = false;
    return this.client;
  }
  async connect() {
    this.dbg("connect", this.id, this.ip, this.username);
    if (this.connected) {
      this.dbg(`Bridge ${this.ip} is already connected`);
      return this.client;
    }
    if (this.client?.connected) {
      this.client.disconnect();
    }
    const isReachable = await this.isReachable();
    if (!isReachable) {
      this.dbg("Bridge is not reachable", this.id, this.ip);
      this.isConnecting = false;
      this.sendHueMessage(MESSAGES.bridgeConnectionDidChange, { bridge: this, connected: false });
      return this.client;
    }
    const session = this.client.connect(`https://${this.id}`, this);
    return this.client;
  }
  async disconnect(closeClient = false) {
    this.dbg("disconnect", this.ip);
    this.connected = false;
    this.sendHueMessage(MESSAGES.bridgeConnectionDidChange, { bridge: this, connected: false });
    if (closeClient) {
      this.client?.close();
      this.client = null;
    }
    return this.connected;
  }
  async ping() {
    return ping(this.ip, DEFAULTS);
  }
  async isReachable() {
    const response = await this.ping();
    if (response.ok) {
      this.dbg(`Bridge ${this.id} is reachable at address:`, response.address);
      return true;
    } else {
      this.dbg(`Bridge ${this.id} is NOT reachable`, this.ip);
    }
    return false;
  }
  async connectIfNotConnected() {
    let connected = false;
    let ready = false;
    if (this.client) {
      connected = this.client.connected;
      ready = this.client.ready;
    }
    this.dbg("connectIfNotConnected", this.id, "bridge.connected:", this.connected, "client.connected:", connected, "client.ready", ready);
    if (!this.connected) {
      const isReachable = await this.isReachable();
      if (isReachable) {
        return this.connect();
      }
      return false;
    }
    if (!(connected && ready)) {
      this.dbg("connectIfNotConnected client not connected or ready", this.id, { ip: this.ip, connected, ready });
      return this.initializeHueClient();
    }
    return true;
  }
  /**
  * Because we're sending a stringified version of the bridge to the Property Inspector
  * we must make sure we don't have any circular references
  * JSON.stringify doesn't like circular references
  * @returns {object} a JSON object with all devices, lights, groups, rooms, zones, scenes and smart_scenes
  */
  sendToPropertyInspector() {
    const device_bridge = this.resource.bridge ? this.resource.bridge[0] || {} : {};
    return {
      ...{
        id: this.id,
        ip: this.ip,
        bridge: device_bridge,
        // name: device_bridge?.metadata?.name || this.id,
        name: device_bridge?.name || this.id,
        connected: this.connected,
        username: this.username,
        lights: {},
        // for legacy reasons PI
        groups: {}
        // for legacy reasons PI
      },
      ...this.resource.compileForPropertyInspector()
    };
  }
  sendHueMessage(message, obj = {}) {
    if (obj === this) {
      this.hue.emitMessage(message, this);
      return;
    }
    if (!obj.hasOwnProperty("bridge"))
      obj.bridge = this;
    this.hue.emitMessage(message, obj);
  }
};

// src/hue/validateConnectionSettings.js
var { dbgerr } = QuickLogger.createLogger("validateConnectionSettings");
var fixBridgeSettings = (bridgeSettings) => {
  if (bridgeSettings.hasOwnProperty("bridgeip") && bridgeSettings.bridgeip !== bridgeSettings.ip) {
    bridgeSettings.ip = bridgeSettings.bridgeip;
  }
  if (bridgeSettings.hasOwnProperty("bridgeid") && bridgeSettings.bridgeid.toLowerCase() !== bridgeSettings.id?.toLowerCase()) {
    bridgeSettings.id = bridgeSettings.bridgeid;
  }
};
var validateConnectionSettings = (bridgeSettings, includeUsernameCheck = true) => {
  if (!bridgeSettings || typeof bridgeSettings !== "object" || Array.isArray(bridgeSettings) || Object.keys(bridgeSettings).length === 0) {
    return false;
  }
  fixBridgeSettings(bridgeSettings);
  if (isStringWithMinimumLength(bridgeSettings.ip, 6) === false) {
    dbgerr("validateConnectionSettings:A ip-address is required", bridgeSettings.ip);
    return false;
  }
  if (!isIPv4(bridgeSettings.ip)) {
    dbgerr("validateConnectionSettings:The ip-address must be an IPv4 address", bridgeSettings.ip);
    return false;
  }
  if (includeUsernameCheck) {
    if (isStringWithMinimumLength(bridgeSettings.username, 6) === false) {
      dbgerr("validateConnectionSettings:A username is required", bridgeSettings.username);
      return false;
    }
  }
  return true;
};

// src/utils/SettingsTransfer.js
import { EventEmitter as EventEmitter10 } from "node:events";

// src/utils/SDQuickWSServer.js
init_wrapper();
import { createServer } from "net";
var minPortNumber = 0;
var autoFindFreePort = false;
var port = 61380;
if (autoFindFreePort) {
  port = await findFreePort(minPortNumber).catch((err) => {
    console.error(err);
    return;
  });
}
var parseMessage = (str) => {
  if (typeof str === "object")
    return str;
  try {
    const o = JSON.parse(str);
    if (o && typeof o === "object") {
      return o;
    }
  } catch (e) {
  }
  return str;
};
var findFreePort = (minPortNumber2) => {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, () => {
      const port2 = server.address().port;
      server.close(() => {
        if (port2 >= minPortNumber2) {
          resolve(port2);
        } else {
          reject(new Error(`SDQuickWSServer:No free port found above ${minPortNumber2}`));
        }
      });
    });
    server.on("error", reject);
  });
};
var ELGWebSocketServer = class extends import_websocket_server.default {
  connection = null;
  constructor(options = {}) {
    if (!options.port)
      options.port = port;
    super(options);
    this.on("connection", (conn, req, client) => {
      const ip = req.socket.remoteAddress;
      console.log("wss:ELGWebSocketServer connected to:", ip, this.options.port, client);
      this.connection = conn;
      conn.isAlive = true;
      const heartbeat = () => conn.isAlive = true;
      conn.on("error", console.error);
      conn.on("pong", heartbeat);
      conn.on("message", (data2, isBinary) => {
        let outData = null;
        if (isBinary) {
          outData = data2;
        } else {
          const message = Buffer.from(data2).toString().trim();
          outData = parseMessage(message);
        }
        console.log("wss:ELGWebSocketServer:message:", outData);
        this.emit("message", outData);
      });
      this.broadcastToClients("ready", "OK");
    });
    this.on("close", () => {
      this.disconnectClients();
      this.connection = null;
    });
  }
  send(data2) {
    if (this.connection) {
      this.connection.send(data2);
    }
  }
  disconnectAndClose() {
    this.disconnectClients();
    this.close();
  }
  disconnectClients() {
    this.clients?.forEach((client) => {
      console.log("wss:ELGWebSocketServer:client", client.readyState, client);
      if (client.readyState === wrapper_default.OPEN) {
        client.close();
      }
    });
  }
  broadcastToClients(event, data2) {
    this.clients?.forEach((client) => {
      if (client.readyState === wrapper_default.OPEN) {
        client.send(JSON.stringify({ event, data: data2 }));
      }
    });
  }
  signalCloseAndClose(closeSoonDelay = 1e3) {
    console.log("wss: signalCloseAndClose");
    this.broadcastToClients("willClose", closeSoonDelay);
    setTimeout(() => {
      console.log("wss: close");
      this.close((err) => {
        if (err) {
          console.error("wss: close error:", err.message);
        } else {
          console.log("wss: closed");
        }
      });
    }, closeSoonDelay);
  }
};

// src/utils/SettingsTransfer.js
var SettingsTransfer = class extends EventEmitter10 {
  interval = null;
  defaultTimeout = 1e4;
  timeout = null;
  timer = null;
  server = null;
  options = {};
  constructor(options) {
    super();
    this.options = options || {};
    this.timeout = this.options.timeout || this.defaultTimeout;
  }
  sendUpdateMessage(message = "update", data2) {
    if (typeof data2 === "object") {
      const jsn = data2;
      switch (jsn?.event) {
        case "sessionClosed":
          this.server?.close();
        case "sendTransferSettings":
          this.server?.send("Thank you!");
          this.emit("sendTransferSettings", jsn);
          this.stopServer("sendUpdateMessage", message);
          break;
        default:
          this.emit(message, data2);
          break;
      }
      return;
    }
    this.emit(message, data2);
  }
  start() {
    this.startServer();
  }
  stop() {
    this.stopServer("stop");
  }
  startServer() {
    console.log("wss:st:startServer hasServer:", this.server !== null);
    if (!this.server) {
      this.server = new ELGWebSocketServer();
      console.log("wss:st:server started", this.server.options.port);
      this.server.on("message", (data2) => {
        this.sendUpdateMessage("message", data2);
      });
      this.server.on("close", () => {
        console.log("wss:st:server close");
        this.stopInterval();
        this.server = null;
        this.sendUpdateMessage("close");
      });
      this.startInterval();
      this.timer = setTimeout(() => {
        this.stopServer("startServer timeout");
      }, this.timeout);
    }
  }
  stopServer(msg) {
    console.log("wss:st:stopServer active:", this.timer !== null, msg);
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    ;
    this.stopInterval();
    if (this.server) {
      this.server.disconnectAndClose();
      this.server = null;
      this.sendUpdateMessage("stop", msg);
    }
  }
  startInterval() {
    this.stopInterval();
    if (this.server) {
      this.interval = setInterval(() => {
        this.sendUpdateMessage("update");
      }, 1e3);
    }
  }
  stopInterval() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
};

// src/hue/PhilipsHue.js
var { dbg: dbg3, dbgerr: dbgerr2, dbglog } = QuickLogger.createLogger("PhilipsHue");
var PhilipsHue = class extends Emitter_default {
  discoveredBridges = [];
  knownBridges = [];
  // bridges = [];
  globalSettings = {};
  config = {};
  _propertyInspectorContext = null;
  cache = philipsHueResourceCacheManager;
  version = 2;
  dbglog = dbglog;
  settingsTransfer = null;
  interval = null;
  DeviceMonitor = DeviceMonitor;
  networkInfo = {};
  __DEBUGACTIONS = {};
  stats = {
    bridges: 0,
    clients: 0,
    resources: 0,
    deviceStateDidChange: 0,
    bridgeConnectionDidChange: 0,
    bridgeConnectionDidChangeTotal: 0,
    bridgeStateDidChange: 0,
    updateResource: 0,
    cachesDidUpdate: 0,
    waitForBridge: 0,
    verifyActionProperties: 0,
    emitted: {
      hue: {
        deviceStateDidChange: 0,
        bridgeConnectionDidChange: 0,
        cachesDidUpdate: 0
      }
    },
    emittedTotal: {},
    listenerCount: {
      deviceStateDidChange: 0,
      bridgeConnectionDidChange: 0,
      cachesDidUpdate: 0
    }
  };
  constructor() {
    super();
    this.setMaxListeners(EVENTEMITTER_MAXLISTENERS);
    this.registeredKeys = [];
    this.registerKey = (k) => {
      this.registeredKeys.push(k);
    };
    this.unregisterKey = (k) => {
      this.registeredKeys = this.registeredKeys.filter((key) => key !== k);
    };
    this.updatePropertyInspector = debounce((fn) => {
      this._updatePropertyInspector();
    }, 300, false, "_updatePropertyInspector");
    this.cache.on(CACHEMESSAGES.created, ({ key, cache }) => {
      dbg3("Cache.created", key);
    });
    this.updateNetworkInfo();
  }
  // updateStats is just used for debugging to find out if we have memory leaks
  // and to see how many resources are in the cache and event-pipeline
  updateStats() {
    this.stats.bridges = this.bridges.length;
    this.stats.clients = this.clients.length;
    this.stats.resources = this.all.length;
    const clients = {};
    this.clients.forEach((c) => {
      this.stats.emitted[c.id] = c.stats;
      clients[c.id] = {
        deviceStateDidChange: c.listenerCount(MESSAGES.deviceStateDidChange),
        deviceStateWillChange: c.listenerCount(MESSAGES.deviceStateWillChange)
      };
    });
    this.stats.listenerCount = {
      hue: {
        deviceStateDidChange: this.listenerCount(MESSAGES.deviceStateDidChange),
        deviceStateWillChange: this.listenerCount(MESSAGES.deviceStateWillChange),
        bridgeConnectionDidChange: this.listenerCount(MESSAGES.bridgeConnectionDidChange),
        cachesDidUpdate: this.listenerCount(MESSAGES.cachesDidUpdate),
        deviceConfigurationChanged: this.listenerCount(MESSAGES.deviceConfigurationChanged)
      },
      cache: {
        deviceStateDidChange: this.cache.listenerCount(MESSAGES.deviceStateDidChange),
        deviceStateWillChange: this.cache.listenerCount(MESSAGES.deviceStateWillChange),
        bridgeConnectionDidChange: this.cache.listenerCount(MESSAGES.bridgeConnectionDidChange),
        cachesDidUpdate: this.cache.listenerCount(MESSAGES.cachesDidUpdate),
        deviceConfigurationChanged: this.cache.listenerCount(MESSAGES.deviceConfigurationChanged),
        updateCache: this.cache.listenerCount(CACHEMESSAGES.updateCache),
        addResource: this.cache.listenerCount(CACHEMESSAGES.addResource),
        updateResource: this.cache.listenerCount(CACHEMESSAGES.updateResource)
      },
      clients
    };
    this.stats.registeredKeys = this.registeredKeys.length;
    console.log("STATISTICS:", this.stats);
    return this.stats;
  }
  updateNetworkInfo() {
    this.networkInfo = DeviceMonitor.getAvailableNetworkAddresses();
  }
  hasNetwork() {
    return this.networkInfo?.length > 0;
  }
  hasBridges() {
    return this.bridges.length > 0;
  }
  get resources() {
    return this.cache;
  }
  get bridges() {
    return this.cache.bridges;
  }
  get clients() {
    return this.cache.clients;
  }
  get all() {
    return this.cache.all;
  }
  get types() {
    return this.cache.types;
  }
  get light() {
    return this.get(PHILIPSHUECONSTANTS.TYPES.light);
  }
  get group() {
    return this.grouped_light;
  }
  get grouped_light() {
    return this.get(PHILIPSHUECONSTANTS.TYPES.grouped_light);
  }
  get zone() {
    return this.get(PHILIPSHUECONSTANTS.TYPES.zone);
  }
  get scene() {
    return this.get(PHILIPSHUECONSTANTS.TYPES.scene);
  }
  get() {
    return this.cache.get(...arguments);
  }
  find() {
    return this.cache.find(...arguments);
  }
  getBridge(id) {
    return this.cache.getBridge(id);
  }
  getBridgeWithId(id) {
    return this.bridges.find((b) => b.id == id);
  }
  discoverBridges() {
    this.emit(MESSAGES.discoverBridges, `Hue:discoverBridges: ${Date.now()}`);
  }
  getLastChanged() {
    const lastChanged = getProp(this.globalSettings, "lastChanged", {});
    return lastChanged;
  }
  setGlobalSettings(globalSettings) {
    return this.globalSettings = globalSettings;
  }
  getGlobalSettings() {
    return this.globalSettings;
  }
  activate() {
    this.clients.forEach((client) => {
      const c = structuredClone(clientInfo(client));
      dbg3("[activate] -> client:", client.id, "connected", c.connected, "session.closed", c.session?.closed, "session.destroyed", c.session?.destroyed, "info:", c);
      if (client.connected) {
        client.activateClient("PhilipsHue");
      }
    });
  }
  restart() {
    process.exit(0);
  }
  async pingClients() {
    const pingedClients = this.clients.map((client) => {
      return client.ping("ping", (message) => {
        dbg3("pingClients:ping replied", client?.id, message);
      }).then((pingSent) => {
        return clientInfo(client);
      });
    });
    const results = await Promise.allSettled(pingedClients);
    for (const result of results) {
      if (result.status === "fulfilled") {
        dbg3("pingedClients client:succeeded", result.value);
      } else {
        dbg3("pingedClients client:failed", result.value);
        console.log("pingedClients failed:", result.reason, result.stack);
      }
    }
  }
  // using the new CLIP-API (Connected Lighting Interface Protocol)
  // resources have unique ids, so we just search those resources
  // on any connected bridge
  async toggle(id) {
    const resource = this.find(id);
    if (!resource?.toggle) {
      console.warn("Resource does not support toggle", id, resource);
      return;
    }
    return resource.toggle();
  }
  _updatePropertyInspector() {
    const context = this._propertyInspectorContext;
    if (context) {
      dbg3("updatePropertyInspector", context);
      const payload = this.sendToPropertyInspector();
      const action = this.registeredKeys.find((k) => k.context == context);
      if (action) {
        action.sendToPropertyInspector(context, payload);
      }
    }
  }
  sendToPropertyInspector() {
    const payload = {};
    for (const b of this.bridges) {
      payload[b.bridgeid.toLowerCase()] = b.sendToPropertyInspector();
    }
    payload.discoveredBridges = this.discoveredBridges;
    if (PLUGIN.config.get("Debug.installPIDebugExtensions", false)) {
      payload._raw = this.all?.map((r) => r._raw) || [];
    }
    if (PLUGIN.config.get("Debug.logSendToPropertyInspectorPayload", false)) {
      dbglog("+++ sendToPropertyInspector payload", payload);
    }
    return payload;
  }
  emitMessage(message, obj = {}) {
    if (this.stats.emittedTotal[message] === void 0) {
      this.stats.emittedTotal[message] = 0;
    }
    this.stats.emittedTotal[message] += 1;
    this.emit(message, obj);
  }
  emitStateChangeMessage(message, { resource, state, bridge }) {
    this.emitMessage(message, { bridge, device: resource, id: resource.id, state, time: Date.now() });
  }
  emitDeviceStateDidChange = (args) => {
    this.emitStateChangeMessage(MESSAGES.deviceStateDidChange, args);
  };
  emitDeviceStateWillChange = (args) => {
    this.emitStateChangeMessage(MESSAGES.deviceStateWillChange, args);
  };
  emitCachesDidUpdate = (args) => {
    this.stats.emitted.hue.cachesDidUpdate += 1;
    this.emitMessage(MESSAGES.cachesDidUpdate, args);
  };
  emitBridgeConnectionDidChange(data2) {
    this.stats.emitted.hue.bridgeConnectionDidChange += 1;
    this.emitMessage(MESSAGES.bridgeConnectionDidChange, { bridge: data2.bridge, connected: true, data: data2 });
  }
  handleListenersForClient(client) {
    if (client?.reachable) {
      client.removeListenersCreatedBy(this);
      client.using(this).on(MESSAGES.deviceStateDidChange, this.emitDeviceStateDidChange).on(MESSAGES.deviceStateWillChange, this.emitDeviceStateWillChange).on(MESSAGES.cachesDidUpdate, (data2) => {
        this.emitCachesDidUpdate({ client, bridge: client.bridge, connected: true, data: data2 });
      }).on(MESSAGES.bridgeConnectionDidChange, (data2) => {
        this.emitBridgeConnectionDidChange({ client, bridge: client.bridge, connected: true, data: data2 });
      });
    } else {
      dbg3("client not reachable", client.id, client.reachable);
    }
  }
  async updateBridgeConnections(updatePI = false) {
    this.connectAllBridges().catch((err) => {
      dbg3("-------------------------- ERROR connecting all bridges --------------------------------");
      dbgerr2("updateBridgeConnections", err);
      this.registeredKeys.forEach((k) => {
        k.notConnected();
      });
    }).then((promisedClients) => {
      if (promisedClients) {
        const validClients = promisedClients.filter(Boolean);
        Promise.allSettled(validClients).then((results) => {
          dbg3("updateBridgeConnections has results:", results?.length);
          for (const result of results) {
            const client = result.value;
            if (result.status === "fulfilled" && client) {
              dbg3("updateBridgeConnections client ok:", client?.id);
              this.handleListenersForClient(client);
            } else {
              dbg3("updateBridgeConnections client failed:", client?.id, result.reason, result.stack);
            }
          }
          if (updatePI) {
            this.updatePropertyInspector();
          }
        });
      }
    });
  }
  async connectAllBridges() {
    dbg3("Connecting all bridges");
    if (this.bridges.length === 0) {
      dbg3("No bridges to connect");
      return Promise.reject(false);
    }
    return this.bridges.map((bridge) => {
      if (bridge.connected) {
        dbg3(`Bridge ${bridge.bridgeip} is already connected`);
        return Promise.resolve(bridge);
      }
      return bridge.connect();
    });
  }
  disconnectBridge(id) {
    if (!id) {
      dbg3("No bridge id provided");
      return false;
    }
    const bridge = this.getBridgeWithId(id);
    if (bridge) {
      bridge.disconnect();
    }
  }
  disconnectAllBridges() {
    dbg3("Disconnecting all bridges");
    if (this.bridges.length === 0) {
      dbg3("No bridges to disconnect");
      return false;
    }
    return this.bridges.map((bridge) => bridge.disconnect());
  }
  connectCachedBridgeWithId(id) {
    if (!id)
      return false;
    const cachedBridge = this.getBridgeWithId(id);
    if (cachedBridge) {
      dbg3("connectCachedBridgeWithId: **** cached bridge:", cachedBridge.id);
      cachedBridge.connected = true;
    }
    return cachedBridge;
  }
  addBridgeToDeviceMonitor(bridge) {
    DeviceMonitor.register(bridge);
    DeviceMonitor.on(bridge.ip, (state) => {
      const isOnline = state?.ok && !state?.timedout;
      dbg3("DeviceMonitor: **** Device changed:", isOnline, bridge.id, bridge.ip, "response.ok:", state?.ok, "response.timedout:", state?.timedout, "response:", { ...state });
      const cachedBridge = this.getBridgeWithId(bridge.id);
      const client = this.clients.find((c) => c.id === bridge.id);
      if (isOnline) {
        console.log("[DeviceMonitor: **** waking up] -> client id:", client?.id, " client.connected:", client?.connected, " isOnline:", isOnline);
        setTimeout(() => {
          if (client?.connected) {
            client.activateClient("DeviceMonitor").then(() => {
              this.connectCachedBridgeWithId(bridge.id);
            });
          }
          this.connectCachedBridgeWithId(bridge.id);
        }, 6e3);
      } else {
        cachedBridge.connected = isOnline;
        client.resetRateLimiters();
      }
    });
  }
  /**
   * Adds a new bridge to the list of known bridges
   * @param {bridgeSettings} object 
   * @param {bridgeSettings.bridgeid} string id of the bridge (all lowercase) 
   * @param {bridgeSettings.bridgeip} string local ip-address of the bridge
   * @param {bridgeSettings.username} string username to use for the bridge (hue-application-key)
   * @returns {boolean} bridge was successfully added
   * @example
   *   var bridge = {
   *      bridgeid: 'mybridgeid',
   *      bridgeip: '192.168.1.10',
   *      username: '<hue-application-key>',
   * }
   */
  addBridge(bridgeSettings = {}, debug = false) {
    const checkLog = (what) => {
      return what ? "Yes" : "No";
    };
    fixBridgeSettings(bridgeSettings);
    dbg3("going to addBridge: id:", bridgeSettings.id, "ip:", bridgeSettings.ip);
    if (!validateConnectionSettings(bridgeSettings, false)) {
      dbg3("addBridge.validateConnectionSettings failed", bridgeSettings, "exiting");
      return false;
    }
    let discoveredBridge = this.discoveredBridges.find((b) => b.id == bridgeSettings.id);
    if (!discoveredBridge) {
      discoveredBridge = this.discoveredBridges.find((b) => b.ip == bridgeSettings.ip);
    }
    dbg3(`Bridge ${bridgeSettings.id || bridgeSettings.ip} was already discovered?`, checkLog(discoveredBridge));
    if (!discoveredBridge) {
      if (bridgeSettings.ip == "" && bridgeSettings.id == "") {
        dbgerr2("addBridge:No bridgeid or ip provided... exit.", bridgeSettings);
        return false;
      }
      dbg3("Bridge not in discoveredBridges, adding it:", bridgeSettings);
      this.discoveredBridges.push(bridgeSettings);
      this.addBridgeToDeviceMonitor(bridgeSettings);
    }
    const invalidUserName = isStringWithMinimumLength(bridgeSettings.username, 6) === false;
    dbg3("Is a username provided:", checkLog(!invalidUserName), bridgeSettings.username);
    if (invalidUserName) {
      dbg3("addBridge: A valid username is required. Exit.", bridgeSettings.username);
      return false;
    }
    if (isStringWithMinimumLength(bridgeSettings.id, 6) === false) {
      dbg3("addBridge:No bridgeid provided... we will try to find it");
    }
    const foundBridgeWithIp = this.bridges.find((b) => b.bridgeip === bridgeSettings.ip);
    if (foundBridgeWithIp) {
      let hasChanges = false;
      dbg3("Bridge with this ip-address already exists", foundBridgeWithIp.ip);
      if (foundBridgeWithIp.id !== bridgeSettings.id) {
        dbg3("Bridge at", foundBridgeWithIp.ip, "has a different id", foundBridgeWithIp.id, " => ", bridgeSettings.id);
        hasChanges = true;
      }
      if (foundBridgeWithIp.username !== bridgeSettings.username) {
        dbg3("A different username was provided", foundBridgeWithIp.username, " => ", bridgeSettings.username);
        hasChanges = true;
      }
      if (!hasChanges) {
        dbg3("No changes found for", foundBridgeWithIp.id, "returning existing bridge", foundBridgeWithIp.id);
        return foundBridgeWithIp;
      }
    }
    ;
    const foundBridgeWithId = this.bridges.find((b) => b.bridgeid === bridgeSettings.id);
    if (foundBridgeWithId) {
      dbg3("Bridge with this id already exists", bridgeSettings.id);
      if (foundBridgeWithId.ip !== bridgeSettings.ip) {
        dbg3("Bridge at", foundBridgeWithId.ip, "has a different ip", bridgeSettings.ip);
      }
      if (foundBridgeWithIp.username !== bridgeSettings.username) {
        dbg3("A different username was provided", foundBridgeWithId.username, " => ", bridgeSettings.username);
      }
    }
    ;
    if (this.knownBridges.find((b) => b === bridgeSettings.ip) === void 0) {
      dbg3(`Adding ${bridgeSettings.ip} to knownBridges`);
      this.knownBridges.push(bridgeSettings.ip);
    }
    ;
    if (debug)
      return true;
    try {
      const newBridge = new PhilipsHueBridge(bridgeSettings, this);
      return newBridge;
    } catch (e) {
      dbg3("Problem adding bridge", e.message);
      dbgerr2(e);
    }
    return false;
  }
  updateAllRegisteredIcons() {
    this.registeredKeys.forEach((k) => {
      if (k.icon)
        k.setImage(k.icon.svg);
    });
  }
  activateSettingsTransfer() {
    if (!this.settingsTransfer) {
      this.settingsTransfer = new SettingsTransfer();
      dbglog("wss:hue:activateSettingsTransfer active:", this.settingsTransfer !== null);
      this.settingsTransfer.on("sendTransferSettings", (message) => {
        const bridges = getProp(message, "payload.settings.bridges", {});
        if (bridges) {
          let hasChanges = false;
          Object.values(bridges).forEach((bridgesettings, i) => {
            if (validateConnectionSettings(bridgesettings, true)) {
              if (this.addBridge(bridgesettings, true) === true) {
                this.globalSettings.bridges = this.globalSettings.bridges || {};
                this.globalSettings.bridges[bridgesettings.id] = bridgesettings;
                hasChanges = true;
              }
            }
          });
          if (hasChanges) {
            this.emit("globalSettingsChanged", this.globalSettings);
          }
        }
      });
      this.settingsTransfer.on("update", (message) => {
        this.updateAllRegisteredIcons();
      });
      this.settingsTransfer.on("stop", (message) => {
        dbglog("wss:hue:settingsTransfer.stop:", message);
        this.settingsTransfer = null;
        this.updateAllRegisteredIcons();
      });
      this.settingsTransfer.on("close", (message) => {
        dbglog("wss:hue:settingsTransfer.close:", message);
        this.updateAllRegisteredIcons();
      });
    }
    this.settingsTransfer.start();
  }
  deActivateSettingsTransfer() {
    dbglog("wss:hue:deActivateSettingsTransfer");
    if (this.settingsTransfer) {
      this.settingsTransfer.stop();
      this.settingsTransfer = null;
    }
  }
  toggleActivateSettingsTransfer() {
    dbglog("wss:hue:toggleActivateSettingsTransfer active?", this.settingsTransfer !== null);
    if (this.settingsTransfer) {
      this.deActivateSettingsTransfer();
    } else {
      this.activateSettingsTransfer();
    }
  }
  replaceGlobalSettings(settings) {
    if (this.verifyGlobalSettings(settings)) {
      this.setGlobalSettings(settings);
      Object.values(settings.bridges).forEach((bridgesettings) => {
        this.addBridge(bridgesettings, false);
      });
      this.emit(MESSAGES.didReceiveSettings, settings);
      this.updateBridgeConnections();
    }
  }
  verifyGlobalSettings = (settings) => {
    if (!settings) {
      dbg3("Settings received but settings were empty", settings);
      return false;
    }
    if (typeof settings !== "object") {
      dbg3("Settings received but settings were a wrong type", typeof settings, settings);
      return false;
    }
    if (!settings.bridges) {
      dbg3("Settings received but did not contain bridges", settings);
      return false;
    }
    return true;
  };
};
var $PhilipsHue = new PhilipsHue();

// libs/js/action.js
globalThis.EM = ELGEventEmitter2;
var ELGSDAction = class {
  UUID;
  on = ELGEventEmitter2.on;
  emit = ELGEventEmitter2.emit;
  off = [];
  constructor(UUID) {
    if (!UUID) {
      console.error(
        "An action UUID matching the action UUID in your manifest is required when creating Actions."
      );
    }
    this.UUID = UUID;
  }
  removeListeners() {
    this.off.forEach((off) => off());
  }
  // removeListeners
  /**
   * Registers a callback function for the didReceiveSettings event, which fires when calling getSettings
   * @param {function} fn
   */
  onDidReceiveSettings(fn) {
    if (!fn) {
      console.error(
        "A callback function for the didReceiveSettings event is required for onDidReceiveSettings."
      );
    }
    const off = this.on(`${this.UUID}.${Events.didReceiveSettings}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the keyDown event, which fires when pressing a key down
   * @param {function} fn
   */
  onKeyDown(fn) {
    if (!fn) {
      console.error("A callback function for the keyDown event is required for onKeyDown.");
    }
    const off = this.on(`${this.UUID}.${Events.keyDown}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the keyUp event, which fires when releasing a key
   * @param {function} fn
   */
  onKeyUp(fn) {
    if (!fn) {
      console.error("A callback function for the keyUp event is required for onKeyUp.");
    }
    const off = this.on(`${this.UUID}.${Events.keyUp}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the willAppear event, which fires when an action appears on the canvas
   * @param {function} fn
   */
  onWillAppear(fn) {
    if (!fn) {
      console.error(
        "A callback function for the willAppear event is required for onWillAppear."
      );
    }
    const off = this.on(`${this.UUID}.${Events.willAppear}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the willAppear event, which fires when an action disappears on the canvas
   * @param {function} fn
   */
  onWillDisappear(fn) {
    if (!fn) {
      console.error(
        "A callback function for the willDisappear event is required for onWillDisappear."
      );
    }
    const off = this.on(`${this.UUID}.${Events.willDisappear}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the titleParametersDidChange event, which fires when a user changes the key title
   * @param {function} fn
   */
  onTitleParametersDidChange(fn) {
    if (!fn) {
      console.error(
        "A callback function for the titleParametersDidChange event is required for onTitleParametersDidChange."
      );
    }
    const off = this.on(`${this.UUID}.${Events.titleParametersDidChange}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the propertyInspectorDidAppear event, which fires when the property inspector is displayed
   * @param {function} fn
   */
  onPropertyInspectorDidAppear(fn) {
    if (!fn) {
      console.error(
        "A callback function for the propertyInspectorDidAppear event is required for onPropertyInspectorDidAppear."
      );
    }
    const off = this.on(`${this.UUID}.${Events.propertyInspectorDidAppear}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the propertyInspectorDidDisappear event, which fires when the property inspector is closed
   * @param {function} fn
   */
  onPropertyInspectorDidDisappear(fn) {
    if (!fn) {
      console.error(
        "A callback function for the propertyInspectorDidDisappear event is required for onPropertyInspectorDidDisappear."
      );
    }
    const off = this.on(`${this.UUID}.${Events.propertyInspectorDidDisappear}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the sendToPlugin event, which fires when the property inspector uses the sendToPlugin api
   * @param {function} fn
   */
  onSendToPlugin(fn) {
    if (!fn) {
      console.error(
        "A callback function for the sendToPlugin event is required for onSendToPlugin."
      );
    }
    const off = this.on(`${this.UUID}.${Events.sendToPlugin}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the onDialRotate event, which fires when a SD+ dial was rotated
   * @param {function} fn
   */
  onDialRotate(fn) {
    if (!fn) {
      console.error(
        "A callback function for the onDialRotate event is required for onDialRotate."
      );
    }
    const off = this.off[Events.dialRotate] = this.on(`${this.UUID}.${Events.dialRotate}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the onDialPress event, which fires when a SD+ dial was pressed or released
   * @param {function} fn
      * * @deprecated Use onDialUp and onDialDown instead
   */
  onDialPress(fn) {
    if (!fn) {
      console.error(
        "A callback function for the onDialPress event is required for onDialPress."
      );
    }
    const off = this.on(`${this.UUID}.${Events.dialPress}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
  * Registers a callback function for the onDialUp event, which fires when a SD+ dial was pressed or released
  * @param {function} fn
  */
  onDialUp(fn) {
    if (!fn) {
      console.error(
        "A callback function for the onDialUp event is required for onDialPress."
      );
    }
    const off = this.on(`${this.UUID}.${Events.dialUp}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
  * Registers a callback function for the onDialDown event, which fires when a SD+ dial was pressed or released
  * @param {function} fn
  */
  onDialDown(fn) {
    if (!fn) {
      console.error(
        "A callback function for the onDialDown event is required for onDialPress."
      );
    }
    const off = this.on(`${this.UUID}.${Events.dialDown}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
  /**
   * Registers a callback function for the touchTap event, which fires when a SD+ touch panel was touched quickly
   * @param {function} fn
   */
  onTouchTap(fn) {
    if (!fn) {
      console.error(
        "A callback function for the onTouchTap event is required for onTouchTap."
      );
    }
    const off = this.on(`${this.UUID}.${Events.touchTap}`, (jsn) => fn(jsn));
    this.off.push(off);
    return this;
  }
};
var Action = ELGSDAction;

// src/Registration.js
var dbg4 = () => {
};
var RegistrationClass = class {
  /**
   * Array containing all currently registered Actions.
   */
  registeredActions = [];
  /**
   * Creates an instance of `Registration`.
   */
  // constructor () {}
  /**
   * Registers an Action and its associated client.
   * @param {string} uuid The UUID of the Action.
   * @param {function} klass The client class.
   */
  registerAction(uuid, klass) {
    const ra = new RegisteredAction(
      uuid,
      klass,
      (inUuid) => {
        this.unregisterAction(inUuid);
      }
    );
    this.registeredActions.push(ra);
  }
  /**
   * Unregisters an Action and its associated client.
   * @param {string} uuid The UUIl of the Action to unregister.
   */
  unregisterAction(uuid) {
    let currentRegisteredAction = this.registeredActions.find((ra) => ra.uuid === uuid);
    if (currentRegisteredAction) {
      dbg4(`::unregister action ${uuid}`, currentRegisteredAction);
      this.registeredActions = this.registeredActions.filter((ra) => ra.uuid !== uuid);
      currentRegisteredAction = null;
    }
  }
};
var RegisteredAction = class {
  /**
   * The registered Action.
   */
  action;
  /**
   * The client class.
   */
  klass;
  /**
   * The instantiated client object.
   */
  client = {};
  /**
   * Creates an instance of `RegisteredAction`.
   * @param {string} uuid The UUID of the Action.
   * @param {function} klass The client class.
   * @param {function} (inUuid: string) => void [unregisterAction] An optional function used to unregister the Action when the client disconnects.
   */
  constructor(uuid, klass, unregisterAction) {
    this.uuid = uuid;
    this.action = new Action(uuid);
    this.klass = klass;
    this.action.onWillAppear(({ context, payload }) => {
      dbg4("::will appear", context, payload, uuid);
      this.client[context] = new klass({ context, payload, uuid });
    });
    const eventMap = {
      onWillAppear: "willAppear",
      // onWillDisappear: "willDisappear",
      onDidReceiveSettings: "didReceiveSettings",
      onKeyDown: "keyDown",
      onKeyUp: "keyUp",
      onDialUp: "dialUp",
      onDialDown: "dialDown",
      onDialRotate: "dialRotate",
      onTouchTap: "touchTap",
      onPropertyInspectorDidAppear: "propertyInspectorDidAppear",
      onPropertyInspectorDidDisappear: "propertyInspectorDidDisappear",
      onTitleParametersDidChange: "titleParametersDidChange",
      onSendToPlugin: "sendToPlugin"
    };
    Object.entries(eventMap).forEach(([sourceEvent, targetEvent]) => {
      if (targetEvent in klass.prototype) {
        this.action[sourceEvent](({ context, payload }) => {
          try {
            this.client[context]?.[targetEvent]({ context, payload });
          } catch (e) {
            console.error(e);
            dbg4(sourceEvent, targetEvent, this.client);
          }
        });
      }
    });
    this.action.onWillDisappear(({ context }) => {
      dbg4("::will disappear", context);
      const targetEvent = "willDisappear";
      if (klass.prototype.willDisappear) {
        this.client[context][targetEvent]({ context });
      }
      unregisterAction && unregisterAction(uuid);
    });
  }
};
var Registration = new RegistrationClass();

// src/actions/StreamDeckAction.js
import { EventEmitter as EventEmitter11 } from "node:events";

// src/hue/icons/HueSVGIcons.js
import path4 from "path";

// assets/archetypes.js
var archetypes = { "attic": { "path": "M16.5610437,10.3684 L25.3140437,22.4314 C25.8100437,23.1124 25.3390437,24.0874 24.5140437,24.0874 L7.47704375,24.0874 C6.65004375,24.0874 6.18004375,23.1124 6.67604375,22.4304 L15.4390437,10.3674 C15.7200437,9.9814 16.2800437,9.9814 16.5610437,10.3684 Z M16.0000437,22.0784 C17.6570437,22.0784 19.0000437,20.7354 19.0000437,19.0784 C19.0000437,17.4214 17.6570437,16.0784 16.0000437,16.0784 C14.3430437,16.0784 13.0000437,17.4214 13.0000437,19.0784 C13.0000437,20.7354 14.3430437,22.0784 16.0000437,22.0784 Z M31.7939437,24.4505 C32.2949437,25.1175 31.8249437,26.0785 30.9969437,26.0785 L30.9539437,26.0785 C30.6409437,26.0785 30.3449437,25.9295 30.1549437,25.6755 L28.9299437,24.0305 L28.9469437,24.0305 L26.6669437,20.9945 L17.4599437,8.7325 L16.4609437,7.4025 C16.2309437,7.0965 15.7699437,7.0965 15.5389437,7.4025 L14.5399437,8.7325 L5.33294375,20.9945 L3.05294375,24.0305 L3.06994375,24.0305 L1.84494375,25.6755 C1.65494375,25.9295 1.35894375,26.0785 1.04594375,26.0785 L1.00294375,26.0785 C0.174943746,26.0785 -0.295056254,25.1175 0.205943746,24.4505 L1.45494375,22.7865 L3.73494375,19.7505 L12.9429437,7.4885 L14.4019437,5.5455 L15.2999437,4.3495 C15.6499437,3.8835 16.3499437,3.8835 16.6999437,4.3495 L17.5979437,5.5455 L19.0569437,7.4885 L21.9959437,11.4025 L21.9959437,9.1095 C21.9959437,8.5405 22.4439437,8.0785 22.9969437,8.0785 L24.9989437,8.0785 C25.5519437,8.0785 25.9999437,8.5405 25.9999437,9.1095 L25.9999437,16.7345 L28.2649437,19.7505 L30.5449437,22.7865 L31.7939437,24.4505 Z" }, "balcony": { "path": "M24,12.278 C23.405,12.625 23,13.262 23,14 C23,14.737 23.405,15.375 24,15.721 L24,20.024 C23.917,20.019 23.838,20 23.754,20 L20,20 L20,15.721 C20.595,15.375 21,14.737 21,14 C21,13.262 20.595,12.625 20,12.278 L20,8 L24,8 L24,12.278 Z M8,20.024 L8,15.721 C8.595,15.375 9,14.737 9,14 C9,13.262 8.595,12.625 8,12.278 L8,8 L12,8 L12,12.278 C11.405,12.625 11,13.262 11,14 C11,14.737 11.405,15.375 12,15.721 L12,20 L8.246,20 C8.162,20 8.083,20.019 8,20.024 Z M18,12.278 C17.405,12.625 17,13.262 17,14 C17,14.737 17.405,15.375 18,15.721 L18,20 L14,20 L14,15.721 C14.595,15.375 15,14.737 15,14 C15,13.262 14.595,12.625 14,12.278 L14,8 L18,8 L18,12.278 Z M29,6 L3,6 C2.45,6 2,6.45 2,7 C2,7.549 2.45,8 3,8 L6,8 L6,12.278 C5.405,12.625 5,13.262 5,14 C5,14.737 5.405,15.375 6,15.721 L6,20.655 C4.803,21.406 4,22.728 4,24.246 C4,25.215 4.785,26 5.754,26 L26.246,26 C27.215,26 28,25.215 28,24.246 C28,22.728 27.197,21.406 26,20.655 L26,15.721 C26.595,15.375 27,14.737 27,14 C27,13.262 26.595,12.625 26,12.278 L26,8 L29,8 C29.55,8 30,7.549 30,7 C30,6.45 29.55,6 29,6 Z" }, "barbecue": { "path": "M28.0714286,11 C28.5842644,11 29,11.419733 29,11.9375 L29,12.875 C28.9939343,18.2426693 25.8004945,22.8562738 21.2277119,24.8903974 L25.7994215,30.5185212 C26.0273355,30.7990926 26.0639962,31.1744733 25.8941191,31.4881617 C25.7242421,31.80185 25.3769875,32 24.9971308,32 C24.6814723,32 24.3842353,31.8627834 24.1948401,31.6296303 L19.2771137,25.5760034 C18.2302421,25.8514896 17.1320526,25.998696 16,26 C14.8679474,25.998696 13.7697579,25.8514896 12.7228863,25.5760034 L7.80515988,31.6296303 C7.61576473,31.8627834 7.31852774,32 7.00286917,32 C6.62301254,32 6.27575793,31.80185 6.10588088,31.4881617 C5.93600383,31.1744733 5.97266448,30.7990926 6.20057846,30.5185212 L10.7722881,24.8903974 C6.19950548,22.8562738 3.00606566,18.2426693 3,12.875 L3,11.9375 C3,11.419733 3.41573559,11 3.92857143,11 L28.0714286,11 Z M27.1428571,12.875 L4.85714286,12.875 C4.85714286,19.0882034 9.84597,24.1249998 16,24.1249998 C22.15403,24.1249998 27.1428571,19.0882034 27.1428571,12.875 Z M11,2 C11.5522847,2 12,2.44771525 12,3 L12,8 C12,8.55228475 11.5522847,9 11,9 C10.4477153,9 10,8.55228475 10,8 L10,3 C10,2.44771525 10.4477153,2 11,2 Z M16,2 C16.5522847,2 17,2.44771525 17,3 L17,8 C17,8.55228475 16.5522847,9 16,9 C15.4477153,9 15,8.55228475 15,8 L15,3 C15,2.44771525 15.4477153,2 16,2 Z M21,2 C21.5522847,2 22,2.44771525 22,3 L22,8 C22,8.55228475 21.5522847,9 21,9 C20.4477153,9 20,8.55228475 20,8 L20,3 C20,2.44771525 20.4477153,2 21,2 Z" }, "bathroom": { "path": "M26.686,17 L26,17 L26,5.141 C26,2.306 23.695,0 20.86,0 C18.419,0 16.379,1.714 15.858,4 L14.007,4 C12.899,4 12,4.898 12,6.007 C12,6.555 12.446,7 12.994,7 L20.007,7 C20.555,7 21,6.555 21,6.007 C21,4.898 20.102,4 18.994,4 L17.942,4 C18.4,2.832 19.532,2 20.86,2 C22.591,2 24,3.409 24,5.141 L24,17 L5.315,17 C4.589,17 4,17.589 4,18.314 C4,19.04 4.589,19.629 5.315,19.629 L6,19.629 L6,21.857 C6,24.673 7.633,27.101 10,28.264 L10,30 C10,31.104 10.896,32 12,32 C13.105,32 14,31.104 14,30 L14,29 L18.858,29 C18.906,29 18.953,28.994 19,28.993 L19,30 C19,31.104 19.896,32 21,32 C22.105,32 23,31.104 23,30 L23,27.669 C24.814,26.373 26,24.256 26,21.857 L26,19.629 L26.686,19.629 C27.412,19.629 28,19.04 28,18.314 C28,17.589 27.412,17 26.686,17" }, "bedroom": { "path": "M26,16 L6,16 C3.791,16 2,17.791 2,20 L2,22 C2,22.553 2.447,23 3,23 L4,23 L4,24 C4,25.104 4.896,26 6,26 C7.104,26 8,25.104 8,24 L8,23 L24,23 L24,24 C24,25.104 24.896,26 26,26 C27.104,26 28,25.104 28,24 L28,23 L29,23 C29.553,23 30,22.553 30,22 L30,20 C30,17.791 28.209,16 26,16 M9,10 L14,10 C14.553,10 15,10.447 15,11 C15,11.553 14.553,12 14,12 L9,12 C8.447,12 8,11.553 8,11 C8,10.447 8.447,10 9,10 M18,10 L23,10 C23.553,10 24,10.447 24,11 C24,11.553 23.553,12 23,12 L18,12 C17.447,12 17,11.553 17,11 C17,10.447 17.447,10 18,10 M7.009,14 L24.991,14 C25.549,14 26,13.549 26,12.991 L26,8 C26,6.896 25.104,6 24,6 L8,6 C6.896,6 6,6.896 6,8 L6,12.991 C6,13.549 6.451,14 7.009,14" }, "bollard": { "path": "M21,13.5 C21,14.33 18.76,15 16,15 C13.24,15 11,14.33 11,13.5 L11,9.296 C11,9.053 11.265,8.921 11.47,9.052 C12.268,9.562 13.997,10 16,10 C18.003,10 19.732,9.562 20.53,9.052 C20.735,8.921 21,9.053 21,9.296 L21,13.5 Z M13.342,6.278 C14.942,5.907 17.398,5.907 18.883,6.278 C20.4,6.658 20.379,7.291 18.773,7.692 C17.133,8.103 14.523,8.103 13.011,7.692 C11.53,7.291 11.706,6.658 13.342,6.278 Z M20.33,5.48 C19.22,5.16 17.74,5 16.23,5 C14.73,5 13.21,5.16 12.01,5.48 C10.689,5.83 10,6.31 10,6.79 L10,27.35 C10,27.75 10.5,28.15 11.52,28.47 C12.66,28.82 14.2,29 15.77,29 C17.34,29 18.93,28.82 20.16,28.47 C21.39,28.12 22,27.66 22,27.21 L22,6.65 C22,6.22 21.439,5.8 20.33,5.48 Z" }, "bulb": { "path": "M5.71428571,12.8816327 L10.2857143,13.5183673 L10.2857143,14.3183673 L5.71428571,13.6816327 L5.71428571,12.8816327 Z M5.67813315,12.0718098 C5.63888364,11.5651759 5.57186542,10.9931314 5.49818187,10.8000001 C5.30909081,10.3050002 4.99393944,9.9099998 4.6545456,9.5299997 C4.31515127,9.1499996 3.94666656,8.7849998 3.66060611,8.3599996 C3.35999985,7.92 3.11272727,7.42999974 2.93818177,6.92 C2.76363626,6.41000026 2.66666667,5.875 2.66666667,5.33500004 C2.66666667,4.5949998 2.81696965,3.895 3.08363641,3.2550001 C3.35515157,2.6199999 3.74787879,2.0450001 4.22787893,1.55999996 C4.71272742,1.08000005 5.28484834,0.69 5.92484863,0.41999995 C6.2739392,0.27 6.64727273,0.16 7.03030303,0.09 C7.10787869,0.075 7.75272718,0 8,0 C8.73696994,0 9.43999966,0.15 10.0751519,0.42 C10.7151517,0.69 11.287273,1.0800001 11.7721216,1.56 C12.2521215,2.04500014 12.6448484,2.61999994 12.9163633,3.25500014 C13.1830305,3.895 13.3333333,4.5949998 13.3333333,5.33500004 C13.3333333,5.875 13.2363633,6.40999986 13.0618185,6.9200001 C12.8872727,7.42999984 12.6399999,7.9200001 12.3393943,8.3599997 C12.0533336,8.7849999 11.6848487,9.14999964 11.3454544,9.5299998 C11.006061,9.9099999 10.6909087,10.3050003 10.5018181,10.8000002 C10.3951009,11.0797157 10.3023651,12.1542488 10.2877232,12.6737317 L5.67813315,12.0718098 Z M5.71946696,14.4823543 L10.0818899,15.0899776 C10.0289602,15.1653988 9.96324656,15.2388543 9.88206055,15.3084392 C9.47050491,15.7262443 8.7828808,16 8.00410256,16 C6.82820368,16 5.86012546,15.3758696 5.73642749,14.5741162 C5.72884254,14.5430844 5.72317058,14.5124516 5.71946696,14.4823543 L5.71946696,14.4823543 Z" }, "candle_bulb": { "path": "M20.9687,17.446 C20.6507,12.207 17.8827,5 15.9997,5 C14.1167,5 11.3497,12.207 11.0306997,17.446 C12.0777,17.738 13.7507,18 15.9997,18 C18.2487,18 19.9217,17.738 20.9687,17.446 Z M20.998,18.4694 C19.451,18.8664 17.38,18.9994 16,18.9994 C14.62,18.9994 12.549,18.8664 11.002,18.4694 C11.002,18.491 11.0014941,18.5132 11.0009912,18.5352 C11.0004941,18.5569 11,18.5785 11,18.5994 C11,21.0734 11.761,22.8274 12.729,23.7874 C13.627,23.9144 14.721,23.9994 16,23.9994 C17.279,23.9994 18.373,23.9144 19.27,23.7874 C20.239,22.8274 21,21.0734 21,18.5994 C21,18.5785 20.99951,18.5569 20.99901,18.5352 C20.99851,18.5132 20.998,18.491 20.998,18.4694 Z M13.917,27.3753 L13.5,24.8903 C14.367,24.9693 15.322,24.9993 16,24.9993 C16.678,24.9993 17.633,24.9693 18.5,24.8903 L18.083,27.3753 C18.061,27.5503 17.973,27.7123 17.833,27.8343 L17.444,28.1733 C17.418,28.1973 17.393,28.2213 17.37,28.2463 L16.959,28.7143 C16.801,28.8943 16.56,28.9993 16.305,28.9993 L16,28.9993 L15.695,28.9993 C15.44,28.9993 15.199,28.8943 15.041,28.7143 L14.63,28.2463 C14.607,28.2213 14.582,28.1973 14.556,28.1733 L14.167,27.8343 C14.027,27.7123 13.939,27.5503 13.917,27.3753 Z" }, "carport": { "path": "M25.427,17.648 C25.777,17.813 26,18.165 26,18.551 L26,23.965 C26,24.516 25.553,24.963 25,24.963 L24,24.963 L24,26.488 C24,27.312 23.325,27.986 22.5,27.986 L21.5,27.986 C20.675,27.986 20,27.312 20,26.488 L20,24.963 L12,24.963 L12,26.461 C12,27.284 11.325,27.958 10.5,27.958 L9.5,27.958 C8.675,27.958 8,27.284 8,26.461 L8,24.963 L7,24.963 C6.447,24.963 6,24.516 6,23.965 L6,18.551 C6,18.165 6.223,17.813 6.573,17.648 L7.576,17.175 C7.845,17.049 8.043,16.81 8.117,16.522 L9.615,10.734 C9.729,10.294 10.128,9.986 10.584,9.986 L21.416,9.986 C21.872,9.986 22.271,10.294 22.385,10.734 L23.883,16.522 C23.957,16.81 24.155,17.049 24.424,17.175 L25.427,17.648 Z M22.5,22 C23.328,22 24,21.329 24,20.502 C24,19.675 23.328,19.005 22.5,19.005 C21.672,19.005 21,19.675 21,20.502 C21,21.329 21.672,22 22.5,22 Z M18,22 C18.55,22 19,21.551 19,21.002 C19,20.452 18.55,20.003 18,20.003 L14,20.003 C13.45,20.003 13,20.452 13,21.002 C13,21.551 13.45,22 14,22 L18,22 Z M9.5,19 C8.672,19 8,19.671 8,20.498 C8,21.325 8.672,21.995 9.5,21.995 C10.328,21.995 11,21.325 11,20.498 C11,19.671 10.328,19 9.5,19 Z M10.037,15.732 C9.855,16.367 10.36,16.992 11.055,16.992 L20.945,16.992 C21.64,16.992 22.145,16.367 21.963,15.732 L21.104,12.736 C20.979,12.302 20.563,12 20.087,12 L11.913,12 C11.437,12 11.021,12.302 10.896,12.736 L10.037,15.732 Z M31,4 C31.553,4 32,4.447 32,5 L32,27 C32,27.553 31.553,28 31,28 C30.447,28 30,27.553 30,27 L30,9 C30,8.447 29.553,8 29,8 L3,8 C2.447,8 2,8.447 2,9 L2,27 C2,27.553 1.553,28 1,28 C0.447,28 0,27.553 0,27 L0,5 C0,4.447 0.447,4 1,4 L2,4 L31,4 Z" }, "ceiling_horizontal": { "path": "M31.8783047,6.31549274 C31.5013047,5.27749274 30.3503047,4.74449274 29.3163047,5.12049274 L1.31629474,15.3124927 C0.278291738,15.6904927 -0.256708262,16.8374927 0.121291738,17.8754927 C0.416291738,18.6874927 1.18329474,19.1914927 2.00029474,19.1914927 C2.22829474,19.1914927 2.45829474,19.1524927 2.68429474,19.0704927 L3.50029474,18.7734927 L3.50029474,26.0444927 C3.50029474,26.6754927 3.89529474,27.2384927 4.48729474,27.4544927 L8.48729474,28.9104927 C8.65329474,28.9704927 8.82629474,29.0004927 9.00029474,29.0004927 C9.17429474,29.0004927 9.34729474,28.9704927 9.51329474,28.9104927 L27.5133047,22.3594927 C28.1063047,22.1434927 28.5003047,21.5804927 28.5003047,20.9494927 L28.6843047,9.60749274 L30.6833047,8.87949274 C31.7213047,8.50149274 32.2563047,7.35449274 31.8783047,6.31649274 L31.8783047,6.31549274 Z M4.99929474,26.0444927 L22.9992947,19.4934927 L26.9992947,20.9494927 L8.99929474,27.5004927 L4.99929474,26.0444927 L4.99929474,26.0444927 Z" }, "ceiling_round": { "path": "M23.163,21.2435 C19.233,22.2515 12.778,22.2515 8.845,21.2435 C4.966,20.2495 5.085,18.6675 9.014,17.7085 C12.889,16.7635 19.1,16.7635 22.979,17.7085 C26.912,18.6675 27.038,20.2495 23.163,21.2435 Z M27.925,13.0015 C27.633,12.2515 26.44,11.5315 24.378,10.9615 C19.72,9.6795 12.265,9.6795 7.615,10.9615 C5.553,11.5315 4.367,12.2515 4.075,13.0015 C4.022,13.1285 4,13.2485 4,13.3765 L4,17.6265 C4,17.7535 4.022,20.8815 4.075,21.0015 C4.36,21.7215 5.463,22.4185 7.412,22.9805 C12.13,24.3395 19.878,24.3395 24.595,22.9805 C26.537,22.4185 27.64,21.7215 27.925,21.0015 C27.977,20.8815 28,20.7535 28,20.6265 L28,13.3765 C28,13.2485 27.977,13.1285 27.925,13.0015 Z" }, "ceiling_square": { "path": "M23.802,19.2297 L16.632,21.8837 C16.223,22.0367 15.778,22.0367 15.368,21.8837 L8.198,19.2297 C7.932,19.1307 7.935,18.7207 8.202,18.6267 L15.397,16.1107 C15.789,15.9717 16.211,15.9717 16.604,16.1107 L23.798,18.6267 C24.066,18.7207 24.069,19.1307 23.802,19.2297 Z M27.471,14.2587 L16.631,10.11775 C16.222,9.96075 15.779,9.96075 15.369,10.11775 L4.53,14.2587 C4.214,14.3787 4,14.7337 4,15.1347 L4,18.8477 C4,19.2498 4.214,19.6038 4.53,19.7238 L15.369,23.8827 C15.779,24.0397 16.222,24.0397 16.631,23.8827 L27.471,19.7238 C27.786,19.6038 28,19.2498 28,18.8477 L28,15.1347 C28,14.7337 27.786,14.3787 27.471,14.2587 Z" }, "ceiling_tube": { "path": "M8.36145065,27.9308294 L10.3604507,27.1818294 C10.5634507,27.1088294 10.7374507,26.9728294 10.8564507,26.7928294 C10.9754507,26.6128294 11.0324507,26.3998294 11.0204507,26.1848294 L11.0204507,25.3668294 L24.9164507,20.1478294 L26.6764507,20.8068294 C26.7784507,20.8468294 26.8864507,20.8668294 26.9964507,20.8668294 C27.0984507,20.8618294 27.1994507,20.8408294 27.2964507,20.8068294 L29.2954507,20.0588294 C29.4914507,19.9758294 29.6594507,19.8368294 29.7764507,19.6598294 C29.8934507,19.4818294 29.9564507,19.2738294 29.9554507,19.0608294 L29.9554507,10.9348294 C29.9684507,10.7198294 29.9104507,10.5058294 29.7914507,10.3258294 C29.6724507,10.1458294 29.4984507,10.0098294 29.2954507,9.93682937 L28.6754507,9.69682937 L30.6744507,8.96782937 C31.1794507,8.77482937 31.5884507,8.39182937 31.8134507,7.90082937 C32.0374507,7.40982937 32.0594507,6.84982937 31.8744507,6.34282937 C31.7884507,6.09382937 31.6534507,5.86482937 31.4774507,5.66782937 C31.3014507,5.47082937 31.0884507,5.31082937 30.8514507,5.19682937 C30.6144507,5.08282937 30.3554507,5.01682937 30.0914507,5.00282937 C29.8274507,4.98882937 29.5644507,5.02682937 29.3154507,5.11582937 L1.32345065,15.5658294 C0.81845365,15.7588294 0.40945365,16.1418294 0.18545365,16.6328294 C-0.0385466495,17.1238294 -0.0605466495,17.6838294 0.12445365,18.1908294 C0.25345365,18.5948294 0.50845365,18.9468294 0.85245365,19.1958294 C1.19545065,19.4448294 1.60945065,19.5788294 2.03445065,19.5778294 C2.26345065,19.5938294 2.49345065,19.5698294 2.71445065,19.5078294 L3.03445065,19.3378294 L3.03445065,25.4948294 C3.02145065,25.7098294 3.07945065,25.9238294 3.19845065,26.1038294 C3.31745065,26.2838294 3.49145065,26.4198294 3.69445065,26.4928294 L7.69345065,27.9898294 C7.80645065,28.0048294 7.92045065,28.0048294 8.03345065,27.9898294 C8.14245065,27.9898294 8.25145065,27.9688294 8.35345065,27.9298294 L8.36345065,27.9298294 L8.36145065,27.9308294 Z M9.03145065,23.5898294 C8.43545065,23.2048294 7.94245065,22.6818294 7.59345065,22.0648294 C7.24545065,21.4478294 7.05245065,20.7548294 7.03145065,20.0468294 C7.01245065,19.8678294 7.01245065,19.6868294 7.03145065,19.5078294 L22.0274507,13.7198294 L22.0274507,18.3898294 C22.0144507,18.6048294 22.0724507,18.8188294 22.1914507,18.9978294 C22.3104507,19.1778294 22.4844507,19.3138294 22.6874507,19.3868294 L11.0304507,23.7578294 C10.3664507,23.9518294 9.65345065,23.8918294 9.03145065,23.5878294 L9.03145065,23.5898294 Z" }, "christmas_tree": { "path": "M6,6 C6,5.44772 6.4477198,5 7,5 L8,5 C8.5522798,5 9,5.44772 9,6 L9,15.0183 C12.5541998,15.2219 14.9303998,17.5571 16.2835998,18.8868 C16.4303998,19.0311 16.5651998,19.1636 16.6880998,19.2802 C16.8270998,19.412 16.9706998,19.5513 17.1192998,19.6955 C18.5793998,21.1125 20.5321998,23.0074 23.5000998,23.0074 C24.2581998,23.0074 24.9766998,22.8813 25.6438998,22.6726 L23.2456998,13.2119 C23.1099998,12.6766 23.4339998,12.1325 23.9692998,11.9967 L24.9386998,11.7507 C25.4739998,11.6149 26.0179998,11.9388 26.1536998,12.4742 L28.3749998,21.2372 C29.2167998,20.5987 29.8405998,19.9165 30.1820998,19.4307 C30.4996998,18.9788 31.1234998,18.87 31.5752998,19.1878 C32.0269998,19.5056 32.1357998,20.1296 31.8180998,20.5816 C30.7826998,22.0547 27.7049998,25.0082 23.5000998,25.0082 C20.3050998,25.0082 18.0115998,23.2766 16.5167998,21.8945 L9.7069598,28.7072 C9.3165198,29.0978 8.6834798,29.0978 8.2930398,28.7072 L7.5856398,27.9995 C7.1951998,27.6089 7.1951998,26.9756 7.5856398,26.585 L14.3559998,19.8118 C12.9574998,18.4885 11.1261998,17.0049 8.5000798,17.0049 C5.2049998,17.0049 2.6577198,19.387 1.8181098,20.5816 C1.5004498,21.0335 0.876691802,21.1423 0.424906802,20.8245 C-0.0268779978,20.5067 -0.135606198,19.8827 0.182054802,19.4307 C0.999211802,18.2681 3.0884798,16.1834 6,15.3562 L6,6 Z M6.7499998,6.25031 L6.7499998,7.25031 C6.7499998,7.52645 6.9738598,7.75031 7.2499998,7.75031 L7.7499998,7.75031 C8.0261398,7.75031 8.2499998,7.52645 8.2499998,7.25031 L8.2499998,6.25031 C8.2499998,5.97416 8.0261398,5.75031 7.7499998,5.75031 L7.2499998,5.75031 C6.9738598,5.75031 6.7499998,5.97416 6.7499998,6.25031 Z M24.0341998,13.2701 L24.2798998,14.2395 C24.3477998,14.5071 24.6197998,14.6691 24.8873998,14.6012 L25.3720998,14.4782 C25.6396998,14.4103 25.8016998,14.1383 25.7338998,13.8706 L25.4880998,12.9013 C25.4202998,12.6336 25.1482998,12.4716 24.8805998,12.5395 L24.3959998,12.6625 C24.1282998,12.7304 23.9663998,13.0024 24.0341998,13.2701 Z M10.0603998,26.5854 L9.7069598,26.2318 C9.5117398,26.0365 9.1952198,26.0365 8.9999998,26.2318 L8.2930398,26.939 C8.0978198,27.1343 8.0978198,27.451 8.2930398,27.6463 L8.6465198,27.9999 C8.8417398,28.1952 9.1582598,28.1952 9.3534798,27.9999 L10.0603998,27.2927 C10.2556998,27.0974 10.2556998,26.7807 10.0603998,26.5854 Z" }, "classic_bulb": { "path": "M9,11.5 C9,8.332 12.147,5 16,5 C19.853,5 23,8.332 23,11.5 C23,11.7013 22.9733,11.8857 22.947,12.0676 C22.9355,12.1468 22.9241,12.2255 22.915,12.305 C22.884,12.561 22.841,12.775 22.788,13.012 C21.698,13.472 19.384,14 16,14 C12.616,14 10.302,13.472 9.212,13.012 C9.159,12.775 9.116,12.561 9.085,12.305 C9.0758989,12.2255 9.064497,12.1468 9.0530279,12.0676 C9.0266912,11.8857 9,11.7013 9,11.5 Z M9.5732,14.208 C9.910993,15.0956 10.35789,15.7655 10.77955,16.3976 C11.31656,17.2027 11.81263,17.9463 11.9902,19 C12.1282,19.819 12.2452,20.963 12.1672,21.801 C12.1182,22.334 12.5232,22.802 13.0562,22.856 C13.9212,22.945 14.9022,23 16.0002,23 C17.0972,23 18.0792,22.945 18.9432,22.856 C19.4762,22.802 19.8822,22.334 19.8332,21.801 C19.7552,20.963 19.8722,19.819 20.0102,19 C20.1878,17.9463 20.6838,17.2027 21.2209,16.3976 C21.6425,15.7655 22.0894,15.0956 22.4272,14.208 C20.5402,14.805 17.7882,15 16.0002,15 C14.2122,15 11.4602,14.805 9.5732,14.208 Z M13,23.8623 L13.501,26.9703 C13.527,27.1883 13.633,27.3903 13.801,27.5433 L14.268,27.9673 C14.299,27.9963 14.328,28.0273 14.355,28.0593 L14.849,28.6423 C15.039,28.8683 15.328,29.0003 15.635,29.0003 L16.365,29.0003 C16.672,29.0003 16.961,28.8683 17.151,28.6423 L17.645,28.0593 C17.672,28.0273 17.701,27.9963 17.732,27.9673 L18.199,27.5433 C18.367,27.3903 18.473,27.1883 18.499,26.9703 L19,23.8623 C17.959,23.9633 16.813,24.0003 16,24.0003 C15.187,24.0003 14.041,23.9633 13,23.8623 Z" }, "closet": { "path": "M24,9 L20,9 C19.447,9 19,8.553 19,8 C19,7.447 19.447,7 20,7 L24,7 C24.553,7 25,7.447 25,8 C25,8.553 24.553,9 24,9 Z M24,15 L20,15 C19.447,15 19,14.553 19,14 C19,13.447 19.447,13 20,13 L24,13 C24.553,13 25,13.447 25,14 C25,14.553 24.553,15 24,15 Z M24,21 L20,21 C19.447,21 19,20.553 19,20 C19,19.447 19.447,19 20,19 L24,19 C24.553,19 25,19.447 25,20 C25,20.553 24.553,21 24,21 Z M17,23 C17,23.553 16.553,24 16,24 C15.447,24 15,23.553 15,23 L15,5 C15,4.447 15.447,4 16,4 C16.553,4 17,4.447 17,5 L17,23 Z M12,15 L10,15 C9.447,15 9,14.553 9,14 C9,13.447 9.447,13 10,13 L12,13 C12.553,13 13,13.447 13,14 C13,14.553 12.553,15 12,15 Z M26,1 L6,1 C5.447,1 5,1.447 5,2 L5,26 C5,26.553 5.447,27 6,27 L7,27 L7,28 C7,28.553 7.447,29 8,29 C8.553,29 9,28.553 9,28 L9,27 L23,27 L23,28 C23,28.553 23.447,29 24,29 C24.553,29 25,28.553 25,28 L25,27 L26,27 C26.553,27 27,26.553 27,26 L27,2 C27,1.447 26.553,1 26,1 Z" }, "computer": { "path": "M29,5 C29.55,5 30,5.45 30,6 L30,17 L2,17 L2,6 C2,5.45 2.45,5 3,5 L29,5 Z M2,20 L2,19 L30,19 L30,20 C30,20.55 29.55,21 29,21 L17,21 L17,25 L19,25 C19.553,25 20,25.447 20,26 C20,26.553 19.553,27 19,27 L13,27 C12.447,27 12,26.553 12,26 C12,25.447 12.447,25 13,25 L15,25 L15,21 L3,21 C2.45,21 2,20.55 2,20 Z" }, "dining": { "path": "M24,3 C25.1,3 26,3.9 26,5 L26,27 C26,28.1 25.1,29 24,29 C22.9,29 22,28.1 22,27 L22,16.251 C20.399,15.101 19,12.737 19,10.001 C19,6.237 21.646,3.176 23.824,3.018 C23.883,3.013 23.939,3 24,3 Z M14,17.791 L14,27 C14,28.104 13.104,29 12,29 C10.896,29 10,28.104 10,27 L10,17.791 C10,17.283 9.807,16.794 9.459,16.423 L9.164,16.108 C7.773,14.625 7,12.669 7,10.637 L7,9 L7,4 C7,3.45 7.45,3 8,3 C8.55,3 9,3.45 9,4 L9,9 C9,9.55 9.45,10 10,10 C10.55,10 11,9.55 11,9 L11,4 C11,3.45 11.45,3 12,3 C12.55,3 13,3.45 13,4 L13,9 C13,9.55 13.45,10 14,10 C14.55,10 15,9.55 15,9 L15,4 C15,3.45 15.45,3 16,3 C16.55,3 17,3.45 17,4 L17,9 L17,10.637 C17,12.669 16.227,14.625 14.836,16.107 L14.541,16.423 C14.193,16.794 14,17.282 14,17.791 Z" }, "double_spot": { "path": "M29.0036003,24.529 C28.3526003,26.333 27.0146003,27.516 26.0176003,27.173 C25.0196003,26.828 24.7386003,25.088 25.3906003,23.283 C26.0426003,21.479 27.3796003,20.297 28.3776003,20.64 C29.3746003,20.984 29.6556003,22.725 29.0036003,24.529 Z M5.83069029,22.075 C5.19469029,22.296 4.34169029,21.535 3.92469029,20.376 C3.50769029,19.217 3.68569029,18.097 4.32169029,17.877 C4.95769029,17.656 5.81169029,18.418 6.22869029,19.577 C6.64569029,20.736 6.46769029,21.854 5.83069029,22.075 Z M29.5348003,19.316 L19.9998003,16.194 L19.9998003,10.758 C21.3048003,10.626 22.5288003,10.443 23.5948003,10.203 C25.5368003,9.762 26.6398003,9.216 26.9248003,8.653 C26.9778003,8.559 26.9998003,8.46 26.9998003,8.36 L26.9998003,7.642 C26.9998003,7.543 26.9778003,7.449 26.9248003,7.349 C26.6328003,6.762 25.4408003,6.199 23.3778003,5.753 C18.7198003,4.749 11.2648003,4.749 6.61480029,5.753 C4.55280029,6.199 3.36680029,6.762 3.07480029,7.349 C3.02280029,7.449 2.99979929,7.543 2.99979929,7.642 L2.99979929,8.36 C2.99979929,8.46 3.02280029,8.559 3.07480029,8.653 C3.35980029,9.216 4.46280029,9.762 6.41180029,10.203 C7.47580029,10.442 8.69780029,10.625 9.99980029,10.757 L9.99980029,14.233 L3.09880029,16.551 C1.97779969,16.939 1.66279929,18.907 2.39479929,20.945 C3.12680029,22.984 4.62980029,24.321 5.75080029,23.932 L13.2748003,20.467 C14.1258003,20.135 14.2448003,18.453 13.5398003,16.709 C13.1688003,15.789 12.5888003,15.017 11.9998003,14.533 L11.9998003,10.913 C13.9678003,11.024 16.0318003,11.025 17.9998003,10.914 L17.9998003,16.449 C17.1048003,17.037 16.1788003,18.156 15.6128003,19.522 C14.6738003,21.789 14.8318003,23.976 15.9668003,24.408 L25.9988003,28.913 C27.4938003,29.418 29.4968003,27.679 30.4738003,25.029 C31.4498003,22.38 31.0288003,19.822 29.5348003,19.316 Z" }, "downstairs": { "path": "M14.9720556,4.2762625 C15.3420556,3.9062625 15.9520556,3.9062625 16.3320556,4.2862625 L26.8920556,13.8462625 C27.1720556,14.0462625 27.3220556,14.3662625 27.2920556,14.6962625 C27.2420556,15.2262625 26.7820556,15.6262625 26.2520556,15.5862625 L24.3220556,15.5862625 L24.3220556,26.1962625 C24.3220556,26.7262625 23.8920556,27.1562625 23.3620556,27.1562625 L7.93205559,27.1562625 C7.40205559,27.1562625 6.97205559,26.7262625 6.97205559,26.1962625 L6.97205559,15.5862625 L5.09205559,15.5862625 C4.73205559,15.6362625 4.38205559,15.4862625 4.17205559,15.1862625 C3.87205559,14.7562625 3.97205559,14.1562625 4.41205559,13.8462625 L14.9620556,4.2862625 C14.9720556,4.2762625 14.9720556,4.2762625 14.9720556,4.2762625 Z M22.5,20.5962625 L9,20.5962625 L9,25.4162625 L22.5,25.4162625 L22.5,20.5962625 Z" }, "driveway": { "path": "M24,20 C22.896,20 22,19.104 22,18 C22,16.896 22.896,16 24,16 C25.104,16 26,16.896 26,18 C26,19.104 25.104,20 24,20 Z M21.77,13 L10.23,13 C9.42,13 8.831,12.248 9.044,11.485 L10.046,7.886 C10.191,7.363 10.678,7 11.232,7 L20.768,7 C21.322,7 21.809,7.363 21.954,7.886 L22.956,11.485 C23.169,12.248 22.58,13 21.77,13 Z M20,18.594 C20,19.367 19.359,20 18.577,20 L13.423,20 C12.641,20 12,19.367 12,18.594 L12,18.406 C12,17.633 12.641,17 13.423,17 L18.577,17 C19.359,17 20,17.633 20,18.406 L20,18.594 Z M8,20 C6.896,20 6,19.104 6,18 C6,16.896 6.896,16 8,16 C9.104,16 10,16.896 10,18 C10,19.104 9.104,20 8,20 Z M27.313,14.318 L26.108,13.743 C25.786,13.589 25.549,13.298 25.459,12.949 L23.661,5.91 C23.524,5.374 23.047,5 22.499,5 L9.501,5 C8.953,5 8.476,5.374 8.339,5.91 L6.541,12.949 C6.451,13.298 6.214,13.589 5.892,13.743 L4.688,14.318 C4.268,14.519 4,14.946 4,15.416 L4,21.786 C4,22.456 4.537,23 5.2,23 L7,23 L7,25.174 C7,26.179 7.821,27 8.826,27 L10.174,27 C11.179,27 12,26.179 12,25.174 L12,23 L20,23 L20,25.174 C20,26.179 20.821,27 21.826,27 L23.174,27 C24.179,27 25,26.179 25,25.174 L25,23 L26.8,23 C27.463,23 28,22.456 28,21.786 L28,15.416 C28,14.946 27.732,14.519 27.313,14.318 Z" }, "edison_bulb": { "path": "M19,27 L18.49646,29.4183 C18.46478,29.6236 18.32805,29.8263 18.11463,29.9761 L17.7253,30.2498 L17.27845,30.6559 C17.04002,30.8748 16.68487,31 16.30471,31 L15.69529,31 C15.31513,31 14.95998,30.8748 14.72155,30.6553 L14.30971,30.2789 L13.88537,29.9761 C13.67111,29.8263 13.53522,29.6236 13.50104,29.4061 L13,27 L13.53689,27.0394 C14.27136,27.0943 15.19175,27.1265 15.99958,27.1265 C16.80742,27.1265 17.72864,27.0943 18.46311,27.0394 L19,27 Z M12.44103,23.6545 C13.0496,23.8225 13.9072,23.9429 15.07084,23.9843 L15.67725,23.9982 L16,24 C17.58389,24 18.74771,23.9047 19.5549,23.6746 L19.169,25.985 L18.38996,26.0421 C17.6825,26.0949 16.7864,26.1265 15.99958,26.1265 C15.21296,26.1265 14.31767,26.0949 13.61139,26.0422 L12.831,25.985 L12.44103,23.6545 Z M17.24801,3.00045 L17.5248,3.02526 L17.73074,3.05085 L17.9815,3.08869 L18.27067,3.14099 L18.59187,3.20994 L18.93869,3.29776 C20.0112,3.59171 21.3432,4.17001 22.1575,5.30024 C23.0482,6.53507 23.0686,7.72409 22.9464,8.47923 L22.9013,8.71434 L19.8,22.5 C19.362,22.7738 18.42931,22.9351 17.002,22.984 L17,14.5004 L19,12.5004 L13,12.5004 L15,14.5004 L15,22.979 L14.94559,22.9772 L14.49516,22.9511 C14.42416,22.946 14.35517,22.9407 14.28815,22.935 L13.90913,22.898 L13.57491,22.8558 C13.52282,22.8484 13.47249,22.8409 13.42389,22.8332 L13.15263,22.7862 C13.11074,22.7782 13.07049,22.7701 13.03182,22.7621 L12.72531,22.69 L12.56473,22.6442 L12.38389,22.5827 L12.22375,22.5131 L12.2,22.5 L9.09249868,8.71434 L9.04792588,8.47923 C8.92936688,7.72409 8.97263038,6.53507 9.86334398,5.30024 C10.7422,4.08136 12.22242,3.50439 13.32976,3.23372 L13.6498,3.16137 L13.94162,3.10538 L14.19938,3.06375 L14.50936,3.0238 L14.78102,3 L17.24801,3.00045 Z" }, "ellipse_bulb": { "path": "M19,25 L18.4965,27.4183 C18.4648,27.6236 18.3281,27.8263 18.1146,27.9761 L17.7253,28.2498 L17.2785,28.6559 C17.0741,28.8435 16.784,28.9623 16.4658,28.9924 L16.3047,29 L15.6953,29 C15.3151,29 14.96,28.8748 14.7216,28.6553 L14.3097,28.2789 L13.88537,27.9761 C13.67111,27.8263 13.53522,27.6236 13.50104,27.4061 L13,25 L13.53689,25.0394 C14.2714,25.0943 15.1917,25.1265 15.9996,25.1265 C16.8074,25.1265 17.7286,25.0943 18.4631,25.0394 L19,25 Z M19.558,21.6604 L19.1684,23.9844 L18.39,24.0421 C17.6825,24.0949 16.7864,24.1265 15.9996,24.1265 C15.213,24.1265 14.3177,24.0949 13.61139,24.0422 L12.83044,23.9844 L12.44406,21.6609 C13.57131,21.8812 14.764,22 16,22 C17.2367,22 18.4302,21.881 19.558,21.6604 Z M16,5 C22.6582,5 28,8.62609 28,13 C28,17.152 23.1849,20.6309 17.0004,20.9726 L17,14.5004 L19,12.5004 L13,12.5004 L15,14.5004 L15.0009,20.9726 C9.03465,20.6435 4.342574,17.3946 4.0179415,13.4382 L4.00458431,13.2217 L4,13 L4.00458384,12.7783 C4.181455,8.50422 9.45462,5 16,5 Z" }, "flexible_lamp": { "path": "M20.9687,17.446 C20.6507,12.207 17.8827,5 15.9997,5 C14.1167,5 11.3497,12.207 11.0306997,17.446 C12.0777,17.738 13.7507,18 15.9997,18 C18.2487,18 19.9217,17.738 20.9687,17.446 Z M20.998,18.4694 C19.451,18.8664 17.38,18.9994 16,18.9994 C14.62,18.9994 12.549,18.8664 11.002,18.4694 C11.002,18.491 11.0014941,18.5132 11.0009912,18.5352 C11.0004941,18.5569 11,18.5785 11,18.5994 C11,21.0734 11.761,22.8274 12.729,23.7874 C13.627,23.9144 14.721,23.9994 16,23.9994 C17.279,23.9994 18.373,23.9144 19.27,23.7874 C20.239,22.8274 21,21.0734 21,18.5994 C21,18.5785 20.99951,18.5569 20.99901,18.5352 C20.99851,18.5132 20.998,18.491 20.998,18.4694 Z M13.917,27.3753 L13.5,24.8903 C14.367,24.9693 15.322,24.9993 16,24.9993 C16.678,24.9993 17.633,24.9693 18.5,24.8903 L18.083,27.3753 C18.061,27.5503 17.973,27.7123 17.833,27.8343 L17.444,28.1733 C17.418,28.1973 17.393,28.2213 17.37,28.2463 L16.959,28.7143 C16.801,28.8943 16.56,28.9993 16.305,28.9993 L16,28.9993 L15.695,28.9993 C15.44,28.9993 15.199,28.8943 15.041,28.7143 L14.63,28.2463 C14.607,28.2213 14.582,28.1973 14.556,28.1733 L14.167,27.8343 C14.027,27.7123 13.939,27.5503 13.917,27.3753 Z" }, "flood_bulb": { "path": "M25,7.653 C25,6.188 20.97,5 16,5 C11.65,5 8.01,5.912 7.18,7.122 C7.06,7.292 7,7.472 7,7.653 L7,8.604 C7,8.956 7.063,9.301 7.181,9.628 C8.446,10.278 11.458,11 16,11 C20.542,11 23.554,10.278 24.819,9.628 C24.938,9.302 25,8.956 25,8.604 L25,7.653 Z M8.1699,11.0847 L11.7889,15.3627 C12.1389,15.7747 12.3369,16.2937 12.3549,16.8337 L12.4979,21.9477 C12.5139,22.4647 12.9199,22.8807 13.4369,22.9157 C14.2269,22.9687 15.0799,22.9997 15.9999,22.9997 C16.9199,22.9997 17.7739,22.9687 18.5639,22.9157 C19.0799,22.8807 19.4859,22.4647 19.5019,21.9477 L19.6459,16.8337 C19.6629,16.2937 19.8609,15.7747 20.2109,15.3627 L23.8299,11.0847 C21.7799,11.7047 18.8299,11.9997 15.9999,11.9997 C13.1699,11.9997 10.2199,11.7047 8.1699,11.0847 Z M13.501,26.97 L13,23.862 C14.041,23.963 15.187,24 16,24 C16.813,24 17.959,23.963 19,23.862 L18.499,26.97 C18.473,27.188 18.367,27.39 18.199,27.543 L17.732,27.967 C17.701,27.996 17.672,28.027 17.645,28.059 L17.151,28.642 C16.961,28.868 16.672,29 16.365,29 L15.635,29 C15.328,29 15.039,28.868 14.849,28.642 L14.355,28.059 C14.328,28.027 14.299,27.996 14.268,27.967 L13.801,27.543 C13.633,27.39 13.527,27.188 13.501,26.97 Z" }, "floor_lantern": { "path": "M18.5233003,14.383 C17.0903003,13.88 14.9092803,13.88 13.4772803,14.383 L12.2652803,5.766 C14.6372803,6.067 17.3633003,6.067 19.7343003,5.767 L18.5233003,14.383 Z M22.4403003,1.756 C18.8993003,0.748 13.0892803,0.748 9.55328031,1.756 C6.06628131,2.75 6.17928131,4.332 9.71828031,5.291 C9.86728031,5.331 10.0382803,5.36 10.1932803,5.397 L11.7652803,16.572 C11.8832803,17.009 12.5422803,17.53 14.0002803,17.811 L14.0002803,30.151 C13.0252803,30.31 12.3092803,30.58 12.0802803,30.901 C12.0262803,30.972 12.0002803,31.049 12.0002803,31.125 L12.0002803,31.875 C12.0002803,32.496 13.7912803,33 16.0002803,33 C18.2093003,33 20.0003003,32.496 20.0003003,31.875 L20.0003003,31.125 C20.0003003,30.71 19.1903003,30.352 18.0003003,30.156 L18.0003003,17.812 C19.4523003,17.53 20.0833003,17.008 20.2343003,16.574 L21.8063003,5.398 C21.9633003,5.361 22.1373003,5.331 22.2883003,5.291 C25.8243003,4.332 25.9313003,2.75 22.4403003,1.756 Z" }, "floor_shade": { "path": "M12.419,3.3025 C14.383,2.8995 17.611,2.8995 19.578,3.3025 C21.518,3.6995 21.458,4.3325 19.493,4.7165 C17.556,5.0945 14.45,5.0945 12.511,4.7165 C10.544,4.3325 10.482,3.6995 12.419,3.3025 Z M20.892,13.4315 C22.095,13.0945 22.785,12.6685 22.956,12.2265 C22.987,12.1505 23,12.0795 23,12.0045 L23,2.9925 C23,2.9175 22.987,2.8425 22.956,2.7715 C22.79,2.3455 22.147,1.9335 21.01,1.6015 C18.258,0.7995 13.738,0.7995 10.986,1.6015 C9.854,1.9335 9.21,2.3455 9.044,2.7715 C9.013,2.8425 9,2.9175 9,2.9925 L9,12.0045 C9,12.0795 9.013,12.1505 9.044,12.2265 C9.215,12.6685 9.91,13.0945 11.113,13.4315 C12.213,13.7385 13.582,13.9135 15,13.9725 L15,28.0235 C12.073,28.1365 9.721,28.7315 9.14,29.4995 C9.047,29.6195 9,29.7465 9,29.8745 L9,31.1245 C9,32.1595 12.135,32.9995 16,32.9995 C19.865,32.9995 23,32.1595 23,31.1245 L23,29.8745 C23,28.9315 20.391,28.1515 17,28.0215 L17,13.9725 C18.42,13.9145 19.791,13.7395 20.892,13.4315 Z" }, "front_door": { "path": "M21,20 C21,20.553 20.553,21 20,21 L12,21 C11.447,21 11,20.553 11,20 C11,19.447 11.447,19 12,19 L20,19 C20.553,19 21,19.447 21,20 Z M11,6 C11,5.447 11.447,5 12,5 L14,5 C14.553,5 15,5.447 15,6 L15,12 C15,12.553 14.553,13 14,13 L12,13 C11.447,13 11,12.553 11,12 L11,6 Z M10,17 C9.447,17 9,16.553 9,16 C9,15.447 9.447,15 10,15 C10.553,15 11,15.447 11,16 C11,16.553 10.553,17 10,17 Z M17,6 C17,5.447 17.447,5 18,5 L20,5 C20.553,5 21,5.447 21,6 L21,12 C21,12.553 20.553,13 20,13 L18,13 C17.447,13 17,12.553 17,12 L17,6 Z M24,1 L8,1 C7.447,1 7,1.447 7,2 L7,30 C7,30.553 7.447,31 8,31 L24,31 C24.553,31 25,30.553 25,30 L25,2 C25,1.447 24.553,1 24,1 Z" }, "garage": { "path": "M27.7810036,5.73796252 C28.0739954,6.03096433 28.0729954,6.53896747 27.7780037,6.96097008 L23.2741305,13.4100099 C22.8731418,13.9850135 22.1121632,14.1510145 21.7121745,13.752012 L20.7732009,12.8120062 L19.6952313,13.8900129 L18.1302754,12.3260032 L19.208245,11.2479965 L18.2692714,10.3079907 C17.8692827,9.90798827 18.035278,9.14698358 18.6102618,8.7459811 L25.0590803,4.24195328 C25.4810684,3.94795147 25.990054,3.94695146 26.2830458,4.23995327 L27.7810036,5.73796252 Z M11.5441608,17.3474342 L14.6730727,20.4774535 L7.47327545,27.677498 C7.04328755,28.1075007 6.33930738,28.1075007 5.90831951,27.677498 L4.34436355,26.1124883 C3.91337569,25.6824857 3.91337569,24.9784813 4.34436355,24.5474787 L11.5441608,17.3474342 Z M27.6560071,24.6774795 C28.086995,25.1084821 28.086995,25.8134865 27.6560071,26.2424891 L26.2430469,27.6564979 C26.028053,27.8714992 25.744061,27.9794999 25.4610689,27.9794999 C25.1770769,27.9794999 24.8930849,27.8714992 24.677091,27.6564979 L11.181471,14.1594145 C9.57351631,14.7924184 7.68956936,14.6004173 6.25460976,13.585411 C4.42466129,12.292403 3.71168137,10.1653899 4.1046703,8.21737783 C4.18666799,7.81537535 4.6976536,7.67437448 4.98764544,7.96537628 L7.02658802,10.0043889 C7.43657648,10.4143914 8.10655761,10.4143914 8.5155461,10.0043889 L10.0055041,8.51537967 C10.4154926,8.10637715 10.4154926,7.43637301 10.0055041,7.02637048 L7.96956147,4.99035791 C7.67556975,4.69635609 7.82456555,4.18335292 8.23155409,4.10235242 C9.89750718,3.77035037 11.6924566,4.24535331 12.9834203,5.53736128 C14.5093773,7.06337071 14.8943665,9.28938445 14.1563873,11.1783961 L27.6560071,24.6774795 Z" }, "garden": { "path": "M11,10.0003 C14.866,10.0003 18,13.1343 18,17.0003 C18,20.5473 15.359,23.4713 11.937,23.9303 L11.937,27.0003 C11.937,27.5533 11.49,28.0003 10.938,28.0003 C10.385,28.0003 9.938,27.5533 9.938,27.0003 L9.938,23.9113 C6.577,23.3973 4,20.5043 4,17.0003 C4,13.1343 7.134,10.0003 11,10.0003 Z M28,19.346 C28,22.592 25.632,22.954 23,22.994 L23,27 C23,27.553 22.553,28 22,28 C21.447,28 21,27.553 21,27 L21,22.992 C20.485,22.983 19.979,22.965 19.5,22.912 C18.78,22.833 18.426,22.028 18.781,21.398 C19.516,20.097 19.937,18.598 19.937,17 C19.937,14.84 19.167,12.861 17.893,11.308 C17.783,11.174 17.747,10.994 17.804,10.83 C19.075,7.17 20.764,4 22,4 C24.25,4 28,14.503 28,19.346 Z" }, "ground_spot": { "path": "M22.7485996,15.2865012 C21.5555996,15.7075069 19.9545996,14.2575012 19.1745996,12.0465012 C18.3945996,9.83553118 18.7295996,7.70153118 19.9245996,7.28053118 C21.1175996,6.85853118 22.7185996,8.30853118 23.4985996,10.5195312 C24.2785996,12.7305012 23.9425996,14.8645012 22.7485996,15.2865012 Z M25.3715996,9.85553118 C24.2055996,6.61553118 21.8135996,4.48953118 20.0285996,5.10653118 L8.15364956,10.6285312 C6.79964656,11.1555012 6.60964656,13.8295012 7.73164656,16.6015012 C8.85264956,19.3745012 11.1606496,21.3505012 12.5156496,20.8235012 L14.0036496,20.2775012 L14.0036496,24.0235012 C11.0766496,24.1375012 8.72564956,24.7315012 8.14464956,25.5005012 C8.05164956,25.6205012 8.00464956,25.7475012 8.00464956,25.8755012 L8.00464956,27.1255012 C8.00464956,28.1605012 11.1386496,29.0005012 15.0026496,29.0005012 C18.8675996,29.0005012 22.0005996,28.1605012 22.0005996,27.1255012 L22.0005996,25.8755012 C22.0005996,24.9325012 19.3925996,24.1515012 16.0026496,24.0215012 L16.0026496,19.6065012 L24.2505996,16.8415012 C26.0355996,16.2235012 26.5365996,13.0955012 25.3715996,9.85553118 Z" }, "guest_room": { "path": "M24,16 L8,16 C5.791,16 4,17.791 4,20 L4,22 C4,22.553 4.447,23 5,23 L6,23 L6,24 C6,25.104 6.896,26 8,26 C9.104,26 10,25.104 10,24 L10,23 L22,23 L22,24 C22,25.104 22.896,26 24,26 C25.104,26 26,25.104 26,24 L26,23 L27,23 C27.553,23 28,22.553 28,22 L28,20 C28,17.791 26.209,16 24,16 M12.111,10 L19.888,10 C20.503,10 21,10.447 21,11 C21,11.553 20.503,12 19.888,12 L12.111,12 C11.497,12 11,11.553 11,11 C11,10.447 11.497,10 12.111,10 M9,14 L23,14 C23.552,14 24,13.553 24,13 L24,7 C24,6.447 23.552,6 23,6 L9,6 C8.447,6 8,6.447 8,7 L8,13 C8,13.553 8.447,14 9,14" }, "gym": { "path": "M23,9 C23.55,9 24,9.45 24,10 L24,22 C24,22.55 23.55,23 23,23 L19,23 C18.45,23 18,22.55 18,22 L18,19 L14,19 L14,22 C14,22.55 13.55,23 13,23 L9,23 C8.45,23 8,22.55 8,22 L8,10 C8,9.45 8.45,9 9,9 L13,9 C13.55,9 14,9.45 14,10 L14,13 L18,13 L18,10 C18,9.45 18.45,9 19,9 L23,9 Z M4,12 C4,11.447 4.447,11 5,11 L6,11 L6,21 L5,21 C4.447,21 4,20.553 4,20 L4,18 C2.896,18 2,17.104 2,16 C2,14.896 2.896,14 4,14 L4,12 Z M28,14 C29.104,14 30,14.896 30,16 C30,17.104 29.104,18 28,18 L28,20 C28,20.553 27.553,21 27,21 L26,21 L26,11 L27,11 C27.553,11 28,11.447 28,12 L28,14 Z" }, "hallway": { "path": "M27.976,21.823 L25.099,9.047 C24.647,7.037 22.719,5.761 20.714,6.062 L19.933,4.89 C19.562,4.334 18.938,4 18.269,4 L17,4 C16.448,4 16,4.447 16,5 L16,7 L14,7 L14,1 C14,0.447 13.553,0 13,0 C12.448,0 12,0.447 12,1 L12,12 L8,12 L8,10 C8,9.447 7.553,9 7,9 C6.448,9 6,9.447 6,10 L6,13 C6,13.552 6.448,14 7,14 L12,14 L12,29 L8,29 C6.896,29 6,29.895 6,31 C6,31.552 6.448,32 7,32 L19,32 C19.553,32 20,31.552 20,31 C20,29.895 19.105,29 18,29 L14,29 L14,9 L16,9 L16,25 C16,25.552 16.448,26 17,26 L18.339,26 C20.409,26 21.96,24.106 21.555,22.078 L20.339,16 L21.445,11.026 L24.074,22.702 C24.195,23.241 24.73,23.579 25.269,23.458 L27.22,23.018 C27.758,22.897 28.097,22.362 27.976,21.823" }, "home": { "path": "M4.41205559,13.8462625 L14.9720556,4.2762625 C15.3420556,3.9062625 15.9520556,3.9062625 16.3320556,4.2862625 L26.8920556,13.8462625 C27.1720556,14.0462625 27.3220556,14.3662625 27.2920556,14.6962625 C27.2420556,15.2262625 26.7820556,15.6262625 26.2520556,15.5862625 L24.3220556,15.5862625 L24.3220556,26.1962625 C24.3220556,26.7262625 23.8920556,27.1562625 23.3620556,27.1562625 L20.529,27.156 L20.5297287,21.4 C20.5297287,20.8428571 20.0986062,20.4581633 19.6366893,20.4060496 L19.5297287,20.4 L17.6297287,20.4 C17.0297287,20.4 16.6297287,20.9 16.6297287,21.4 L16.629,27.156 L7.93205559,27.1562625 C7.43991273,27.1562625 7.03399436,26.7854972 6.97851696,26.3081831 L6.97205559,26.1962625 L6.97205559,15.5862625 L5.09205559,15.5862625 C4.73205559,15.6362625 4.38205559,15.4862625 4.17205559,15.1862625 C3.87205559,14.7562625 3.97205559,14.1562625 4.41205559,13.8462625 Z" }, "hue_bloom": { "path": "M25.6928003,25.5572091 C23.6457003,24.6312091 19.2447003,22.0342091 15.1665003,17.9532091 C10.9583603,13.7442091 8.28354032,9.31922911 7.45691032,7.32722911 C7.29598032,6.93922911 7.63783032,6.54222911 8.04564032,6.64422911 C8.61439032,6.78522911 9.37106032,7.05822911 10.3266403,7.57722911 C15.6473003,10.4582291 22.5862003,17.3802091 25.4789003,22.6932091 C25.9877003,23.6262091 26.2526003,24.4032091 26.3815003,25.0052091 C26.4675003,25.3992091 26.0587003,25.7232091 25.6928003,25.5572091 Z M26.7963003,21.9752091 C23.7487003,16.3792091 16.6448003,9.29322911 11.0413203,6.25722911 C9.34207032,5.33722911 7.99567032,5.00011285 7.02510032,5.00011285 C7.02510032,5.00011285 6.40937032,4.98922911 5.93558032,5.18122911 C4.69312832,5.71722911 4.01142992,7.18822911 4.01142992,10.4152291 C4.01142992,14.3512091 5.65070032,18.1882091 8.20058032,21.3442091 L4.17535732,27.4152091 C3.72255732,28.0802091 4.19934632,28.9812091 5.00299032,28.9792091 L11.6030703,28.9562091 C12.2697803,28.9542091 12.8915003,28.6202091 13.2603403,28.0662091 L14.2649003,26.5582091 C16.9147003,28.0962091 19.8154003,29.0002091 22.6382003,29.0002091 C25.0401003,29.0002091 26.5794003,28.4212091 27.5740003,27.4112091 C28.1587003,26.8642091 28.3417003,24.8162091 26.7963003,21.9752091 Z" }, "hue_centris": { "path": "M24.4595,18.0157979 C25.3295,17.6827979 26.8105,18.9277979 27.5305,20.6707979 C28.2228,22.3476979 28.1376,23.9681979 27.3557,24.3854979 L19.5695,27.8937979 C18.4235,28.2827979 16.8885,26.9457979 16.1405,24.9067979 C15.4173,22.9389979 15.6935,21.0365979 16.744,20.5584979 L16.8595,20.5127979 L24.4595,18.0157979 Z M20.0575,23.5387979 C19.6315,22.3787979 18.7595,21.6177979 18.1095,21.8387979 C17.4595,22.0587979 17.2775,23.1787979 17.7045,24.3377979 C18.1305,25.4967979 19.0025,26.2577979 19.6525,26.0367979 C20.3025,25.8157979 20.4845,24.6977979 20.0575,23.5387979 Z M7.669,6.06315789 C7.8402,5.99915789 8.02484,5.98379789 8.20346,6.01707789 L8.336,6.05115789 L31.317,13.7111979 C31.6879,13.8347979 31.9489,14.1616979 31.9933,14.5439979 L32,14.6601979 L32,20.2741979 C32,20.6494979 31.7902,20.9890979 31.4639,21.1596979 L31.351,21.2101979 L29.909,21.7501979 C29.812,21.1521979 29.637,20.5321979 29.379,19.9081979 C28.595,18.0071979 26.816,15.9611979 24.765,15.9611979 C24.4986,15.9611979 24.2392,15.9963979 23.9895,16.0661979 L23.804,16.1251979 L16.236,18.6131979 C15.355,18.9121979 14.645,19.5641979 14.218,20.4571979 L14.13,20.6761979 L0.684,16.1951979 C0.313091,16.0705979 0.0512727,15.7435979 0.00673479,15.3620979 L0,15.2461979 L0,9.63215789 C0,9.25685789 0.20979,8.91719789 0.536058,8.74657789 L0.649,8.69615789 L7.669,6.06315789 Z M7.786,12.5691979 C7.6124,12.5115979 7.42664,12.5019979 7.24971,12.5423979 L7.119,12.5821979 L3.195,14.0531979 C2.9565,14.1422979 2.93832,14.4564979 3.13244,14.5840979 L3.205,14.6191979 L13.251,18.1691979 C13.4246,18.2275979 13.6097,18.2366979 13.7869,18.1969979 L13.918,18.1581979 L17.842,16.6861979 C18.0805,16.5961979 18.0987,16.2817979 17.9038,16.1556979 L17.831,16.1211979 L7.786,12.5691979 Z" }, "hue_go": { "path": "M22.869,22.0121007 C19.01,19.2851007 13.734,14.0071007 11.007,10.1420507 C8.24,6.22405068 9.082,5.16705068 12.97,7.86505068 C16.912,10.6000507 22.395,16.0871007 25.132,20.0351007 C27.831,23.9291007 26.781,24.7771007 22.869,22.0121007 Z M26.5,19.6891007 C23.719,15.1411007 17.855,9.27405068 13.315,6.49405068 C11.162,5.17705068 9.67,4.73605068 8.97,5.15005068 C5.984,7.57405068 4,11.6231007 4,15.7711007 C4,19.8931007 5.885,23.5741007 8.838,25.9991007 L8.5,25.9991007 C7.675,25.9991007 7,26.6740007 7,27.4991007 C7,28.3241007 7.675,28.9991007 8.5,28.9991007 L16.371,28.9991007 C16.468,28.9991007 16.561,28.9890007 16.652,28.9711007 C16.842,28.9790007 17.028,28.9991007 17.219,28.9991007 C21.309,28.9991007 25.427,26.9641007 27.851,24.0441007 C28.264,23.3411007 27.819,21.8451007 26.5,19.6891007 Z" }, "hue_iris": { "path": "M25.5964009,19.3262974 C24.0614009,18.8292974 21.8044009,17.3522974 18.7424009,14.2892974 C16.2864009,11.8352974 14.3594009,9.12425745 13.7353709,7.45925745 C13.6003709,7.09925745 13.9233709,6.73225745 14.3004009,6.80525745 C14.6874009,6.88025745 15.2164009,7.04225745 15.9034009,7.36225745 C17.7514009,8.22225745 19.4494009,9.34025745 21.5704009,11.4612974 C23.6914009,13.5822974 24.8084009,15.2792974 25.6684009,17.1282974 C25.9954009,17.8292974 26.1584009,18.3652974 26.2304009,18.7552974 C26.2984009,19.1232974 25.9524009,19.4412974 25.5964009,19.3262974 Z M22.0384009,23.5102974 C21.9704009,23.7212974 21.7744009,23.8552974 21.5634009,23.8552974 C21.5124009,23.8552974 21.4604009,23.8472974 21.4094009,23.8312974 C20.0354009,23.3872974 18.3244009,22.2742974 16.3834009,20.5782974 C14.0864009,21.8372974 10.3313709,23.3272974 10.4283709,23.9692974 C10.6143709,25.1962974 9.87837086,25.8752974 8.49237086,24.4892974 C7.10737086,23.1032974 7.78537086,22.3682974 9.01437086,22.5542974 C9.65837086,22.6512974 11.1553709,18.8472974 12.4203709,16.5552974 C10.9113709,14.7592974 9.71737086,12.9542974 9.23437086,11.6642974 C9.13637086,11.4052974 9.26837086,11.1172974 9.52637086,11.0202974 C9.78237086,10.9202574 10.0723709,11.0542974 10.1693709,11.3122974 C10.8013709,12.9972974 12.7673709,15.6712974 15.0624009,17.9662974 C18.4344009,21.3382974 20.5424009,22.4992974 21.7174009,22.8802974 C21.9804009,22.9652974 22.1234009,23.2472974 22.0384009,23.5102974 Z M27.2474009,16.7312974 C25.3284009,12.6092974 20.4094009,7.65425745 16.3354009,5.73925745 C14.6744009,4.95925745 13.4353709,4.82225745 12.6833709,5.20725745 C12.5903709,5.26525745 12.4993709,5.33025745 12.4083709,5.39025745 C11.4013709,6.05525745 10.4263709,6.82625745 9.52137086,7.73025745 C3.88037286,13.3602974 1.65337086,20.2642974 7.21737086,25.8192974 C12.7083709,31.3022974 19.6984009,29.1502974 25.3374009,23.5192974 C26.2294009,22.6302974 26.9914009,21.6742974 27.6494009,20.6852974 C27.6904009,20.6242974 27.7324009,20.5632974 27.7724009,20.5022974 C28.1854009,19.7422974 28.0514009,18.4582974 27.2474009,16.7312974 Z" }, "hue_lightstrip": { "path": "M8.4395,17.668 C8.9795,17.552 9.5115,17.895 9.6285,18.435 C9.7455,18.974 9.4025,19.506 8.8625,19.623 C8.3225,19.74 7.7905,19.397 7.6735,18.857 C7.5565,18.317 7.9005,17.785 8.4395,17.668 Z M13.3275,16.611 C13.8665,16.495 14.3985,16.838 14.5155,17.377 C14.6325,17.917 14.2895,18.449 13.7505,18.566 C13.2105,18.683 12.6775,18.34 12.5605,17.8 C12.4445,17.261 12.7875,16.729 13.3275,16.611 Z M18.2135,15.555 C18.7535,15.438 19.2865,15.781 19.4025,16.32 C19.5195,16.86 19.1765,17.393 18.6365,17.51 C18.0965,17.626 17.5645,17.283 17.4485,16.743 C17.3315,16.203 17.6735,15.671 18.2135,15.555 Z M23.1005,14.498 C23.6405,14.381 24.1725,14.724 24.2905,15.264 C24.4065,15.804 24.0635,16.336 23.5235,16.453 C22.9835,16.569 22.4515,16.227 22.3355,15.687 C22.2175,15.147 22.5615,14.614 23.1005,14.498 Z M10.6695,21.639 L25.4735,18.444 C26.5535,18.211 27.2405,17.147 27.0065,16.067 C26.4495,13.484 23.9035,11.842 21.3205,12.399 L6.5165,15.594 C5.4365,15.827 4.7505,16.891 4.9835,17.971 C5.5415,20.554 8.0865,22.196 10.6695,21.639 Z M25,27 C24.447,27 24,26.553 24,26 C24,25.447 24.447,25 25,25 C25.553,25 26,25.447 26,26 C26,26.553 25.553,27 25,27 Z M20,27 C19.447,27 19,26.553 19,26 C19,25.447 19.447,25 20,25 C20.553,25 21,25.447 21,26 C21,26.553 20.553,27 20,27 Z M15,27 C14.447,27 14,26.553 14,26 C14,25.447 14.447,25 15,25 C15.553,25 16,25.447 16,26 C16,26.553 15.553,27 15,27 Z M10,27 C9.447,27 9,26.553 9,26 C9,25.447 9.447,25 10,25 C10.553,25 11,25.447 11,26 C11,26.553 10.553,27 10,27 Z M27,23 L9,23 C5,23 4,20 4,19 L4,24 C4,26.762 6.238,29 9,29 L27,29 C27.553,29 28,28.553 28,28 L28,24 C28,23.447 27.553,23 27,23 Z M22,9 C21.447,9 21,8.553 21,8 C21,7.447 21.447,7 22,7 C22.553,7 23,7.447 23,8 C23,8.553 22.553,9 22,9 Z M17,9 C16.447,9 16,8.553 16,8 C16,7.447 16.447,7 17,7 C17.553,7 18,7.447 18,8 C18,8.553 17.553,9 17,9 Z M12,9 C11.447,9 11,8.553 11,8 C11,7.447 11.447,7 12,7 C12.553,7 13,7.447 13,8 C13,8.553 12.553,9 12,9 Z M7,9 C6.447,9 6,8.553 6,8 C6,7.447 6.447,7 7,7 C7.553,7 8,7.447 8,8 C8,8.553 7.553,9 7,9 Z M23,5 L5,5 C4.447,5 4,5.447 4,6 L4,10 C4,10.553 4.447,11 5,11 L23,11 C27,11 28,14 28,15 L28,10 C28,7.238 25.762,5 23,5 Z" }, "hue_lightstrip_pc": { "path": "M8.4395,17.668 C8.9795,17.552 9.5115,17.895 9.6285,18.435 C9.7455,18.974 9.4025,19.506 8.8625,19.623 C8.3225,19.74 7.7905,19.397 7.6735,18.857 C7.5565,18.317 7.9005,17.785 8.4395,17.668 Z M13.3275,16.611 C13.8665,16.495 14.3985,16.838 14.5155,17.377 C14.6325,17.917 14.2895,18.449 13.7505,18.566 C13.2105,18.683 12.6775,18.34 12.5605,17.8 C12.4445,17.261 12.7875,16.729 13.3275,16.611 Z M18.2135,15.555 C18.7535,15.438 19.2865,15.781 19.4025,16.32 C19.5195,16.86 19.1765,17.393 18.6365,17.51 C18.0965,17.626 17.5645,17.283 17.4485,16.743 C17.3315,16.203 17.6735,15.671 18.2135,15.555 Z M23.1005,14.498 C23.6405,14.381 24.1725,14.724 24.2905,15.264 C24.4065,15.804 24.0635,16.336 23.5235,16.453 C22.9835,16.569 22.4515,16.227 22.3355,15.687 C22.2175,15.147 22.5615,14.614 23.1005,14.498 Z M10.6695,21.639 L25.4735,18.444 C26.5535,18.211 27.2405,17.147 27.0065,16.067 C26.4495,13.484 23.9035,11.842 21.3205,12.399 L6.5165,15.594 C5.4365,15.827 4.7505,16.891 4.9835,17.971 C5.5415,20.554 8.0865,22.196 10.6695,21.639 Z M25,27 C24.447,27 24,26.553 24,26 C24,25.447 24.447,25 25,25 C25.553,25 26,25.447 26,26 C26,26.553 25.553,27 25,27 Z M20,27 C19.447,27 19,26.553 19,26 C19,25.447 19.447,25 20,25 C20.553,25 21,25.447 21,26 C21,26.553 20.553,27 20,27 Z M15,27 C14.447,27 14,26.553 14,26 C14,25.447 14.447,25 15,25 C15.553,25 16,25.447 16,26 C16,26.553 15.553,27 15,27 Z M10,27 C9.447,27 9,26.553 9,26 C9,25.447 9.447,25 10,25 C10.553,25 11,25.447 11,26 C11,26.553 10.553,27 10,27 Z M27,23 L9,23 C5,23 4,20 4,19 L4,24 C4,26.762 6.238,29 9,29 L27,29 C27.553,29 28,28.553 28,28 L28,24 C28,23.447 27.553,23 27,23 Z M22,9 C21.447,9 21,8.553 21,8 C21,7.447 21.447,7 22,7 C22.553,7 23,7.447 23,8 C23,8.553 22.553,9 22,9 Z M17,9 C16.447,9 16,8.553 16,8 C16,7.447 16.447,7 17,7 C17.553,7 18,7.447 18,8 C18,8.553 17.553,9 17,9 Z M12,9 C11.447,9 11,8.553 11,8 C11,7.447 11.447,7 12,7 C12.553,7 13,7.447 13,8 C13,8.553 12.553,9 12,9 Z M7,9 C6.447,9 6,8.553 6,8 C6,7.447 6.447,7 7,7 C7.553,7 8,7.447 8,8 C8,8.553 7.553,9 7,9 Z M23,5 L5,5 C4.447,5 4,5.447 4,6 L4,10 C4,10.553 4.447,11 5,11 L23,11 C27,11 28,14 28,15 L28,10 C28,7.238 25.762,5 23,5 Z" }, "hue_lightstrip_tv": { "path": "M8.4395,17.668 C8.9795,17.552 9.5115,17.895 9.6285,18.435 C9.7455,18.974 9.4025,19.506 8.8625,19.623 C8.3225,19.74 7.7905,19.397 7.6735,18.857 C7.5565,18.317 7.9005,17.785 8.4395,17.668 Z M13.3275,16.611 C13.8665,16.495 14.3985,16.838 14.5155,17.377 C14.6325,17.917 14.2895,18.449 13.7505,18.566 C13.2105,18.683 12.6775,18.34 12.5605,17.8 C12.4445,17.261 12.7875,16.729 13.3275,16.611 Z M18.2135,15.555 C18.7535,15.438 19.2865,15.781 19.4025,16.32 C19.5195,16.86 19.1765,17.393 18.6365,17.51 C18.0965,17.626 17.5645,17.283 17.4485,16.743 C17.3315,16.203 17.6735,15.671 18.2135,15.555 Z M23.1005,14.498 C23.6405,14.381 24.1725,14.724 24.2905,15.264 C24.4065,15.804 24.0635,16.336 23.5235,16.453 C22.9835,16.569 22.4515,16.227 22.3355,15.687 C22.2175,15.147 22.5615,14.614 23.1005,14.498 Z M10.6695,21.639 L25.4735,18.444 C26.5535,18.211 27.2405,17.147 27.0065,16.067 C26.4495,13.484 23.9035,11.842 21.3205,12.399 L6.5165,15.594 C5.4365,15.827 4.7505,16.891 4.9835,17.971 C5.5415,20.554 8.0865,22.196 10.6695,21.639 Z M25,27 C24.447,27 24,26.553 24,26 C24,25.447 24.447,25 25,25 C25.553,25 26,25.447 26,26 C26,26.553 25.553,27 25,27 Z M20,27 C19.447,27 19,26.553 19,26 C19,25.447 19.447,25 20,25 C20.553,25 21,25.447 21,26 C21,26.553 20.553,27 20,27 Z M15,27 C14.447,27 14,26.553 14,26 C14,25.447 14.447,25 15,25 C15.553,25 16,25.447 16,26 C16,26.553 15.553,27 15,27 Z M10,27 C9.447,27 9,26.553 9,26 C9,25.447 9.447,25 10,25 C10.553,25 11,25.447 11,26 C11,26.553 10.553,27 10,27 Z M27,23 L9,23 C5,23 4,20 4,19 L4,24 C4,26.762 6.238,29 9,29 L27,29 C27.553,29 28,28.553 28,28 L28,24 C28,23.447 27.553,23 27,23 Z M22,9 C21.447,9 21,8.553 21,8 C21,7.447 21.447,7 22,7 C22.553,7 23,7.447 23,8 C23,8.553 22.553,9 22,9 Z M17,9 C16.447,9 16,8.553 16,8 C16,7.447 16.447,7 17,7 C17.553,7 18,7.447 18,8 C18,8.553 17.553,9 17,9 Z M12,9 C11.447,9 11,8.553 11,8 C11,7.447 11.447,7 12,7 C12.553,7 13,7.447 13,8 C13,8.553 12.553,9 12,9 Z M7,9 C6.447,9 6,8.553 6,8 C6,7.447 6.447,7 7,7 C7.553,7 8,7.447 8,8 C8,8.553 7.553,9 7,9 Z M23,5 L5,5 C4.447,5 4,5.447 4,6 L4,10 C4,10.553 4.447,11 5,11 L23,11 C27,11 28,14 28,15 L28,10 C28,7.238 25.762,5 23,5 Z" }, "hue_play": { "path": "M29.85,19.441 C27.583,20.562 25.355,19.729 23.865,19.142 C22.633,18.657 2.062,10.175 2.062,10.175 C2.062,10.175 0.164,9.328 2.236,8.575 C4.792,7.645 6.855,8.417 9.241,9.375 C10.744,9.979 29.303,17.43 29.303,17.43 C29.303,17.43 32.117,18.32 29.85,19.441 Z M31.997,18.494 C31.979,17.978 31.712,17.061 30.19,16.435 L8.237,7.621 C7.308,7.239 5.849,7 4.436,7 C3.707,7 2.663,7.067 1.826,7.389 C0.35,7.957 0.052,8.802 0.016,9.309 L0.008,9.307 L0,15.366 L0.006,15.367 C0.036,15.854 0.3,16.628 1.561,17.167 L24.1,26.437 C24.946,26.797 26.062,27 27.233,27 C28.407,27 29.514,26.795 30.35,26.426 C31.793,25.788 31.998,24.866 31.993,24.373 L32,18.495 L31.997,18.494 Z" }, "hue_signe": { "path": "M14.5,1 C16.34764,1 17.86535,1.517806 17.99152,2.17177 L18,2.25 L18.0009,23.3314 C21.3428,23.6424 23.8449,24.7134 23.9931,25.9994 L24,26 L24,30.1202 C24,31.1668 22.4409,32.0849 20.115,32.5892 L19.6231,32.6875 C18.5347,32.8874 17.30325,33.0002 16,33.0002 C14.69675,33.0002 13.46526,32.8874 12.37688,32.6875 L11.88497,32.5892 C9.55906,32.0849 8,31.1668 8,30.1202 C8,30.0792 8.00239764,30.039 8.00714514,29.9996 L8,30 L8,26 C8.102814,25.1411 9.25252,24.3783 10.99986,23.8735 L11.001,2.25 L11.0069,2.18041 C11.1213,1.522374 12.64423,1 14.5,1 Z M17,5 L13,5 L12.99971,25.7585 C13.45464,25.8365 13.96341,25.8803 14.5,25.8803 C15.47911,25.8803 16.36558,25.7346 17.0014,25.5005 L17,5 Z" }, "hue_tube": { "path": "M27.9960441,13.8557047 L23.0000441,15.6697047 L21.9960441,16.0357047 L9.00000414,20.7567047 L9.00000414,19.6447047 C9.00000414,18.2387047 8.02900414,16.7147047 6.72400414,15.9147047 L22.0160441,10.3586747 L25.7320441,9.00767473 C27.0310441,9.81067473 27.9960441,11.3297047 27.9960441,12.7307047 L27.9960441,13.8557047 Z M29.0000441,7.18267473 C28.3480441,6.94567473 27.7560441,6.95267473 27.2650441,7.12667473 L27.2630441,7.12267473 L24.3940441,8.16467473 C24.3220441,8.18367473 24.2570441,8.21167473 24.1890441,8.23867473 L6.10100414,14.8107047 L4.33300414,15.4537047 C4.32300414,15.4567047 4.31400414,15.4597047 4.30400414,15.4637047 L4.30300414,15.4637047 L1.32400414,16.5467047 L1.32300414,16.5467047 L1.32200414,16.5467047 L1.19000414,16.5947047 L1.19000414,16.6077047 C0.471000141,16.8947047 0,17.5797047 0,18.5527047 L0,24.5527047 L6,26.7367047 L9,25.6447047 L9,22.7567047 L25.0450441,16.9277047 L29.0000441,18.3677047 L29.0000441,18.3537047 L31.9670441,17.2747047 L32.0000441,17.2867047 L32.0000441,17.2757047 L32.0000441,11.2867047 L32.0000441,11.2757047 C32.0000441,9.61868473 30.6570441,7.78667473 29.0000441,7.18267473 Z" }, "kids_bedroom": { "path": "M21,25.5 C19.896,25.5 19,24.381 19,23 C19,21.619 19.896,20.5 21,20.5 C22.104,20.5 23,21.619 23,23 C23,24.381 22.104,25.5 21,25.5 M16,15 C14.343,15 13,13.881 13,12.5 C13,11.119 14.343,10 16,10 C17.657,10 19,11.119 19,12.5 C19,13.881 17.657,15 16,15 M11,25.5 C9.896,25.5 9,24.381 9,23 C9,21.619 9.896,20.5 11,20.5 C12.104,20.5 13,21.619 13,23 C13,24.381 12.104,25.5 11,25.5 Z M16,11 C16.553,11 17,11.447 17,12 C17,12.553 16.553,13 16,13 C15.447,13 15,12.553 15,12 C15,11.447 15.447,11 16,11 Z M25,16 C24.569,16 24.162,16.094 23.792,16.258 C23.15,15.454 22.278,14.761 21.239,14.222 C22,13.162 22.454,11.865 22.454,10.461 C22.454,10.436 22.45,10.411 22.45,10.386 C23.907,10.073 25,8.78 25,7.23 C25,5.446 23.554,4 21.77,4 C20.852,4 20.027,4.387 19.439,5.002 C18.44,4.371 17.262,4 15.993,4 C14.729,4 13.553,4.369 12.557,4.997 C11.969,4.385 11.146,4 10.23,4 C8.446,4 7,5.446 7,7.23 C7,8.775 8.087,10.063 9.536,10.382 C9.536,10.408 9.532,10.435 9.532,10.461 C9.532,11.868 9.987,13.166 10.751,14.228 C9.717,14.766 8.848,15.457 8.208,16.258 C7.838,16.094 7.431,16 7,16 C5.343,16 4,17.343 4,19 C4,20.657 5.343,22 7,22 C7.028,22 7.054,21.992 7.081,21.992 C7.028,22.317 7,22.654 7,23 C7,25.762 8.791,28 11,28 C12.351,28 13.539,27.158 14.264,25.877 C14.826,25.956 15.405,26 16,26 C16.595,26 17.174,25.956 17.736,25.877 C18.461,27.158 19.649,28 21,28 C23.209,28 25,25.762 25,23 C25,22.654 24.972,22.317 24.919,21.992 C24.946,21.992 24.972,22 25,22 C26.657,22 28,20.657 28,19 C28,17.343 26.657,16 25,16" }, "kitchen": { "path": "M23.5,7 C24.328,7 25,7.672 25,8.5 C25,9.328 24.328,10 23.5,10 L8.5,10 C7.672,10 7,9.328 7,8.5 C7,7.672 7.672,7 8.5,7 L14.277,7 C14.105,6.705 14,6.366 14,6 C14,4.896 14.896,4 16,4 C17.104,4 18,4.896 18,6 C18,6.366 17.895,6.705 17.723,7 L23.5,7 Z M26,12 C27.104,12 28,12.896 28,14 C28,15.104 27.104,16 26,16 L25,16 L25,25.879 C25,27.051 24.05,28 22.879,28 L9.121,28 C7.95,28 7,27.051 7,25.879 L7,16 L6,16 C4.896,16 4,15.104 4,14 C4,12.896 4.896,12 6,12 L9.121,12 L22.879,12 L26,12 Z" }, "large_globe_bulb": { "path": "M19,27 L18.4965,29.4183 C18.4648,29.6236 18.3281,29.8263 18.1146,29.9761 L17.7253,30.2498 L17.2785,30.6559 C17.04,30.8748 16.6849,31 16.3047,31 L15.69529,31 C15.31513,31 14.95998,30.8748 14.72155,30.6553 L14.30971,30.2789 L13.88537,29.9761 C13.67111,29.8263 13.53522,29.6236 13.50104,29.4061 L13,27 L13.53689,27.0394 C14.27136,27.0943 15.19175,27.1265 15.99958,27.1265 C16.8074,27.1265 17.7286,27.0943 18.4631,27.0394 L19,27 Z M12.39833,23.3967 C13.52679,23.7876 14.73862,24 16,24 C17.2606,24 18.4718,23.7879 19.5997,23.3974 L19.169,25.985 L18.39,26.0421 C17.6825,26.0949 16.7864,26.1265 15.99958,26.1265 C15.21296,26.1265 14.31767,26.0949 13.61139,26.0422 L12.831,25.985 L12.39833,23.3967 Z M16,3 C21.5228,3 26,7.47724 26,13 C26,18.1842 22.0535,22.4482 17.001,22.9506 L17,15.5004 L19,13.5004 L13,13.5004 L15,15.5004 L14.99998,22.9506 C10.12848,22.4668 6.284871,18.4859 6.0151348,13.5548 L6.00384235,13.2799 L6,13 L6.00384188,12.7201 C6.152071,7.32676 10.57085,3 16,3 Z" }, "laundry_room": { "path": "M25,6 C24.447,6 24,5.553 24,5 C24,4.447 24.447,4 25,4 C25.553,4 26,4.447 26,5 C26,5.553 25.553,6 25,6 M16,26 C11.582,26 8,22.418 8,18 C8,13.582 11.582,10 16,10 C20.418,10 24,13.582 24,18 C24,22.418 20.418,26 16,26 M6,5 C6,4.447 6.447,4 7,4 L11,4 C11.553,4 12,4.447 12,5 C12,5.553 11.553,6 11,6 L7,6 C6.447,6 6,5.553 6,5 M21,4 C21.553,4 22,4.447 22,5 C22,5.553 21.553,6 21,6 C20.447,6 20,5.553 20,5 C20,4.447 20.447,4 21,4 Z M22,16.0283 C21.017,16.1803 20.279,17.0033 20.279,18.0003 C20.279,18.9973 21.017,19.8193 22,19.9713 C21.158,22.3123 18.868,24.0003 16.175,24.0003 C12.77,24.0003 10,21.3083 10,18.0003 C10,14.6913 12.77,12.0003 16.175,12.0003 C18.868,12.0003 21.158,13.6873 22,16.0283 Z M27,2 L5,2 C4.447,2 4,2.447 4,3 L4,8 L4,29 C4,29.553 4.447,30 5,30 L27,30 C27.553,30 28,29.553 28,29 L28,8 L28,3 C28,2.447 27.553,2 27,2" }, "living_room": { "path": "M28,13 C29.104,13 30,13.896 30,15 L30,17.064 L30,19.064 L30,21.064 C30,21.581 29.581,22 29.064,22 L28,22 L28,23 C28,24.104 27.104,25 26,25 C24.896,25 24,24.104 24,23 L24,22 L8,22 L8,23 C8,24.104 7.104,25 6,25 C4.896,25 4,24.104 4,23 L4,22 L2.936,22 C2.419,22 2,21.581 2,21.064 L2,19.064 L2,17.064 L2,15 C2,13.896 2.896,13 4,13 C5.104,13 6,13.896 6,15 L6,16.064 L6,17 L26,17 L26,16.064 L26,15 C26,13.896 26.896,13 28,13 Z M8,15 C8,12.791 6.209,11 4,11 L4,9 C4,7.896 4.896,7 6,7 L26,7 C27.104,7 28,7.896 28,9 L28,11 C25.791,11 24,12.791 24,15 L8,15 Z" }, "lounge": { "path": "M24,17 C27.313,17 30,17.687 30,21 C30,21.553 29.553,22 29,22 L28,22 L28,23 C28,24.104 27.104,25 26,25 C24.896,25 24,24.104 24,23 L24,22 L8,22 L8,23 C8,24.104 7.104,25 6,25 C4.896,25 4,24.104 4,23 L4,22 L3.232,22 L3,22 C2.447,22 2,21.553 2,21 C2,20.947 2.014,20.897 2.016,20.845 C2.014,20.817 2,20.795 2,20.768 L2,13.907 C2,12.858 2.858,12 3.907,12 L4.093,12 C5.142,12 6,12.858 6,13.907 L6,17 L24,17 Z M4.093,10 L3.907,10 C3.309,10 2.508,10.194 2,10.436 C2.795,7.357 5.801,5 10.48,5 C14.961,5 17.77,7.117 19,10 L24.349,10 C26.365,10 28,11.635 28,13.651 L28,14.087 C28,14.592 27.592,15 27.087,15 L8,15 L8,13.907 C8,11.753 6.247,10 4.093,10 Z" }, "luster_bulb": { "path": "M21.625,6.99405 C20.6454,6.00198 18.6362,5 16.62701,5 L15.62741,5 L15.35495,5.00606 C13.44939,5.09019 11.59268,6.03716 10.61943,6.98413 C9.205927,8.39543 9.0254725,10.28186 9.00302773,11.4231 L9,11.9444 C11.21919,12.4405 14.11802,12.5 15.99726,12.5 C17.82653,12.5 20.8053,12.4107 22.9944,11.9444 C22.9944,11.864 22.9956,11.7738 22.9968,11.675 C23.0108,10.56726 23.0383,8.38762 21.625,6.99405 Z M23,13 C23,16.7081 20.1726,19.8748 19.1944,20.9705 C19.1174,21.0567 19.0518,21.1302 19,21.19 C17.98462,21.4285 17.13491,21.4835 16.50551,21.4962 L15.6991,21.4983 C15.08305,21.4903 13.84824,21.4453 13,21.19 L12.38168,20.4893 C11.18954,19.107 9,16.2632 9,13 C11.18,13.47 14.18,13.56 16,13.57 L16.73391,13.5648 C18.55719,13.5392 21.0925,13.4113 23,13 Z M19.0001,22 L18.50175,26.23 C18.47783,26.47 18.40925,26.6908 18.29603,26.877 L18.20274,27.01 L17.68945,27.6462 L17.6446,27.71 L17.15623,28.51 C16.99053,28.7812 16.74853,28.953 16.48363,28.9917 L16.36885,29 L15.63131,29 C15.36096,29 15.10588,28.8622 14.91947,28.6201 L14.84394,28.51 L14.35557,27.71 L14.26587,27.59 L13.79743,27.01 C13.66188,26.842 13.57098,26.6356 13.52474,26.4062 L13.49842,26.23 L13.00008,22 C14.0466,22.14 15.20274,22.19 16.01005,22.19 C16.72766,22.19 17.71302,22.1505 18.65112,22.0434 L19.0001,22 Z" }, "man_cave": { "path": "M27,13.934 C26.447,13.934 26,13.486 26,12.934 C26,12.381 26.447,11.934 27,11.934 C27.553,11.934 28,12.381 28,12.934 C28,13.486 27.553,13.934 27,13.934 M24,10.934 C23.447,10.934 23,10.486 23,9.934 C23,9.381 23.447,8.934 24,8.934 C24.553,8.934 25,9.381 25,9.934 C25,10.486 24.553,10.934 24,10.934 M24,17 C23.447,17 23,16.553 23,16 C23,15.448 23.447,15 24,15 C24.553,15 25,15.448 25,16 C25,16.553 24.553,17 24,17 M21,13.934 C20.447,13.934 20,13.486 20,12.934 C20,12.381 20.447,11.934 21,11.934 C21.553,11.934 22,12.381 22,12.934 C22,13.486 21.553,13.934 21,13.934 M9.963,13.934 L8.963,13.934 L8.963,14.934 C8.963,15.484 8.513,15.934 7.963,15.934 C7.413,15.934 6.963,15.484 6.963,14.934 L6.963,13.934 L5.963,13.934 C5.413,13.934 4.963,13.484 4.963,12.934 C4.963,12.384 5.413,11.934 5.963,11.934 L6.963,11.934 L6.963,10.934 C6.963,10.384 7.413,9.934 7.963,9.934 C8.513,9.934 8.963,10.384 8.963,10.934 L8.963,11.934 L9.963,11.934 C10.513,11.934 10.963,12.384 10.963,12.934 C10.963,13.484 10.513,13.934 9.963,13.934 M24.357,7 L24.174,7 L8.576,7 C5.191,7 2,9.698 2,12.934 L2,21.395 C2,23.49 4.064,25 5.942,25 C7.449,25 8.868,24.043 9.421,22.718 L11.322,17.996 L20.678,17.996 L23.219,22.718 C23.973,24.043 24.925,24.899 26.418,24.899 C28.495,24.899 30,23.49 30,21.395 L30,12.934 C30,9.698 27.543,7 24.357,7" }, "music": { "path": "M16,6 C21.514,6 26,10.486 26,16 C26,17.422 25.7,18.774 25.163,20 L24,20 L24,19 C24,18.448 23.553,18 23,18 L20,18 C18.896,18 18,18.896 18,20 L18,26 C18,27.104 18.896,28 20,28 L23,28 C23.553,28 24,27.553 24,27 L24,26 L26,26 C26.553,26 27,25.553 27,25 L27,21 C27,20.944 26.977,20.896 26.968,20.843 C27.624,19.36 28,17.726 28,16 C28,9.373 22.628,4 16,4 C9.373,4 4,9.373 4,16 C4,17.726 4.376,19.36 5.031,20.843 C5.023,20.896 5,20.944 5,21 L5,25 C5,25.553 5.447,26 6,26 L8,26 L8,27 C8,27.553 8.447,28 9,28 L12,28 C13.104,28 14,27.104 14,26 L14,20 C14,18.896 13.104,18 12,18 L9,18 C8.447,18 8,18.447 8,19 L8,20 L6.837,20 C6.3,18.774 6,17.422 6,16 C6,10.486 10.486,6 16,6" }, "nursery": { "path": "M16.7732885,14.9968619 C15.7936498,14.9968619 14.9959441,14.1983076 14.9959441,13.2168554 L14.9959441,12.9949793 L18.5496333,12.9949793 L18.5496333,13.2168554 C18.5496333,14.1983076 17.7529271,14.9968619 16.7732885,14.9968619 Z M26.2673933,21.5026266 C26.6402557,21.0958537 27.274022,21.0718671 27.6798723,21.4486568 C28.0847229,21.8234476 28.1087141,22.4580933 27.7328527,22.8628674 C24.7149659,26.1280449 20.4395429,28 16.0041789,28 C11.5688149,28 7.29339196,26.1280449 4.27550513,22.8628674 C3.89964377,22.4580933 3.92363492,21.8234476 4.32848559,21.4486568 C4.73333626,21.0718671 5.36610286,21.0958537 5.74096458,21.5026266 C5.83193103,21.6015714 5.93489305,21.6875234 6.02885839,21.7824704 L8.92479021,13.8189154 C5.4920564,14.8323498 2.52914929,10.9615104 4.7923145,8.64480346 C6.09083553,7.31454597 4.76632409,5.98728681 4.11556413,5.35364049 C3.92363492,5.16574537 4.00160616,4.8369289 4.25751177,4.75197632 C11.6367899,2.31233805 14.2268345,6.36607538 14.5946988,8.97961658 C14.7426443,10.0370264 14.2638209,11.4292493 14.0049164,12.0449056 L13.1552298,14.2027012 C13.5950675,15.8028081 15.0465322,16.9881465 16.7818921,16.9881465 C18.7931502,16.9881465 20.4265477,15.4010323 20.5365071,13.4151408 C20.9473556,13.6110315 21.3182188,13.8768831 21.6470975,14.1867101 C22.8726454,14.2386811 24.1121882,13.8079216 25.050842,12.8674465 C25.7056005,12.2118125 26.1174486,11.408261 26.2893852,10.5657313 C26.4403295,9.82214631 27.5209309,9.77617197 27.7668402,10.492772 C28.4375928,12.4576752 27.4889427,13.9828239 27.0790939,14.5185249 C26.9841289,14.6414563 26.8821665,14.7533938 26.7682085,14.8583353 C25.7135975,15.8307925 24.3171126,16.2015855 22.9886027,16.0056948 C23.0305872,16.0726575 23.0755706,16.1376212 23.1105577,16.2105805 L25.7905691,21.9653683 L25.7905691,21.9663678 C25.9485109,21.8114543 26.1154493,21.6655357 26.2673933,21.5026266 Z M16.0041789,25.9971179 C18.3393176,25.9971179 20.6184769,25.3934549 22.6437299,24.3000652 C22.4478021,24.1251628 22.2838626,23.9092833 22.1669058,23.6574239 L19.9927077,18.9900291 L11.2989145,18.9900291 L9.55355828,23.793348 C9.48958188,23.967251 9.39861543,24.121165 9.29565341,24.2650847 C11.3369005,25.3834605 13.6430498,25.9971179 16.0041789,25.9971179 Z M8.00712869,9.98105761 C8.55992479,9.98105761 9.00675997,9.53230809 9.00675997,8.97961658 C9.00675997,8.42692508 8.55992479,7.979175 8.00712869,7.979175 C7.4543326,7.979175 7.00749742,8.42692508 7.00749742,8.97961658 C7.00749742,9.53230809 7.4543326,9.98105761 8.00712869,9.98105761 Z" }, "office": { "path": "M26.5,14 L25.5,14 C24.675,14 24,14.675 24,15.5 L24,18.605 C24,19.045 23.642,19.403 23.202,19.403 L23.195,19.403 C22.284,17.963 20.688,17 18.857,17 L17,17 L17,14 L20.091,14 C21.697,14 23,12.697 23,11.09 L21.727,1.246 C21.623,0.531 21.01,0 20.287,0 L11.713,0 C10.99,0 10.377,0.531 10.273,1.246 L9,11.09 C9,12.697 10.303,14 11.909,14 L15,14 L15,17 L13.143,17 C11.492,17 10.04,17.791 9.099,19 L8.798,19 C8.358,19 8,18.642 8,18.202 L8,15.299 C8,14.362 7.234,13.597 6.299,13.597 L5.701,13.597 C4.766,13.597 4,14.362 4,15.299 C4,16.234 4.766,17 5.701,17 L6,17 L6,18.202 C6,19.525 6.926,20.631 8.162,20.921 C8.065,21.314 8,21.72 8,22.143 C8,22.616 8.384,23 8.857,23 L14.873,23 L10.521,28.077 C10.354,28.032 10.182,28 10,28 C8.896,28 8,28.896 8,30 C8,31.104 8.896,32 10,32 C11.104,32 12,31.104 12,30 C12,29.71 11.936,29.436 11.824,29.188 L15,25.482 L15,28.277 C14.404,28.624 14,29.262 14,30 C14,31.104 14.896,32 16,32 C17.104,32 18,31.104 18,30 C18,29.262 17.596,28.624 17,28.277 L17,25.482 L20.176,29.188 C20.064,29.436 20,29.71 20,30 C20,31.104 20.896,32 22,32 C23.104,32 24,31.104 24,30 C24,28.896 23.104,28 22,28 C21.818,28 21.646,28.032 21.479,28.077 L17.127,23 L23.143,23 C23.616,23 24,22.616 24,22.143 C24,21.854 23.961,21.575 23.915,21.3 C25.111,20.982 26,19.9 26,18.605 L26,17 L26.5,17 C27.325,17 28,16.325 28,15.5 C28,14.675 27.325,14 26.5,14" }, "other": { "path": "M25.142,2.74043495 C25.634,2.81143797 26,3.23745613 26,3.73947752 L26,28.2605225 C26,28.7625439 25.634,29.188562 25.142,29.2595651 L13.142,30.9896388 C12.539,31.0766425 12,30.6046224 12,29.9905962 L12,28.0005114 L7.052,28.0005114 C6.473,28.0005114 6,27.5274912 6,26.9484666 L6,5.05153343 C6,4.47250876 6.473,3.9994886 7.052,3.9994886 L12,3.9994886 L12,2.00940379 C12,1.39537763 12.539,0.923357513 13.142,1.01036122 L25.142,2.74043495 Z M15,17.0000426 C15.553,17.0000426 16,16.5530236 16,16 C16,15.4469764 15.553,14.9999574 15,14.9999574 C14.447,14.9999574 14,15.4469764 14,16 C14,16.5530236 14.447,17.0000426 15,17.0000426 Z M8,26.0004262 L12,26.0004262 L12,5.99957383 L8,5.99957383 L8,26.0004262 Z" }, "pendant_long": { "path": "M28.245,19.159 L8.378,25.829 C8.16,25.902 7.925,25.897 7.71,25.816 L3.786,24.334 C3.521,24.234 3.528,23.854 3.797,23.764 L23.664,17.095 C23.882,17.021 24.117,17.026 24.331,17.107 L28.256,18.589 C28.52,18.689 28.514,19.068 28.245,19.159 Z M31.351,13.716 L24.331,11.064 C24.117,10.983 23.882,10.978 23.664,11.052 L17,13.289 L17,7.749 L17,7.469 C17,7.21 16.553,7 16,7 C15.447,7 15,7.21 15,7.469 L15,7.749 L15,13.961 L0.683,18.766 C0.275,18.904 0,19.289 0,19.722 L0,24.342 C0,24.762 0.259,25.137 0.648,25.284 L7.669,27.935 C7.883,28.016 8.118,28.021 8.336,27.948 L31.316,20.233 C31.724,20.096 32,19.711 32,19.277 L32,14.658 C32,14.238 31.741,13.863 31.351,13.716 Z" }, "pendant_round": { "path": "M23.1635,23.244 C19.2335,24.252 12.77847,24.252 8.84547,23.244 C4.966472,22.25 5.08547,20.668 9.01447,19.709 C12.88947,18.764 19.1005,18.764 22.9785,19.709 C26.9125,20.668 27.0385,22.25 23.1635,23.244 Z M27.925,15.002 C27.633,14.252 26.44,13.532 24.378,12.962 C22.308,12.391 19.684,12.076 17,12.014 L17,7.469 C17,7.21 16.553,7 16,7 C15.447,7 15,7.21 15,7.469 L15,12.014 C12.312,12.076 9.685,12.39 7.615,12.962 C5.553,13.532 4.367,14.252 4.075,15.002 C4.022,15.129 4,15.249 4,15.377 L4,22.627 C4,22.754 4.022,22.882 4.075,23.002 C4.36,23.722 5.463,24.419 7.412,24.981 C12.13,26.34 19.878,26.34 24.595,24.981 C26.537,24.419 27.64,23.722 27.925,23.002 C27.977,22.882 28,22.754 28,22.627 L28,15.377 C28,15.249 27.977,15.129 27.925,15.002 Z" }, "pendant_spot": { "path": "M27.8720303,2.38336973 C27.4740303,1.29236673 26.2650303,0.730366732 25.1730303,1.12736673 L5.3860303,8.31236973 C4.2940343,8.71036973 3.7290343,9.91536973 4.1280343,11.0053897 C4.4380343,11.8583897 5.2460303,12.3883897 6.1060303,12.3883897 C6.3450303,12.3883897 6.5880303,12.3483897 6.8260303,12.2613897 L15.0000303,9.29236973 L15.0000303,12.0403897 C12.6360303,12.2993897 11.1140303,13.3903897 11.1140303,14.9213897 L11.1140303,30.0363897 C11.1140303,31.7963897 13.1240303,32.9783897 16.1140303,32.9783897 C19.1040303,32.9783897 21.1140303,31.7953897 21.1140303,30.0363897 L21.1140303,14.9223897 C21.1140303,13.3443897 19.4910303,12.2383897 17.0000303,12.0253897 L17.0000303,8.56636973 L26.6130303,5.07536973 C27.7060303,4.67936973 28.2700303,3.47436973 27.8720303,2.38336973 L27.8720303,2.38336973 Z M19.6140303,30.0363897 C19.6140303,30.8323897 18.0470303,31.4783897 16.1140303,31.4783897 C14.1810303,31.4783897 12.6140303,30.8323897 12.6140303,30.0363897 C12.6140303,29.2403897 14.1810303,28.5943897 16.1140303,28.5943897 C18.0470303,28.5943897 19.6140303,29.2403897 19.6140303,30.0363897 Z" }, "pool": { "path": "M27.996,18.963 L28,18.963 L28,22.546 C27.878,22.456 27.774,22.368 27.709,22.305 C27.051,21.642 25.968,21.044 24.766,21.032 C24.756,21.032 24.745,21.033 24.735,21.033 C24.613,21.033 24.489,21.037 24.364,21.049 C23.547,21.131 22.694,21.499 21.893,22.305 C20.528,23.68 19.259,22.647 18.907,22.305 C17.739,21.127 15.228,20.155 13.093,22.305 C11.728,23.68 10.458,22.647 10.108,22.305 C9.449,21.641 8.365,21.044 7.163,21.032 C6.229,21.021 5.223,21.365 4.29,22.305 C4.193,22.404 4.097,22.464 4,22.539 L4,18.963 L4.004,18.963 C4.01,18.712 4.104,18.464 4.293,18.273 C5.513,17.044 6.856,16.837 8,17.104 L8,7 C8,6.448 7.552,6 7,6 C6.448,6 6,6.448 6,7 C6,7.552 5.553,8 5,8 C4.447,8 4,7.552 4,7 C4,5.345 5.346,4 7,4 C8.655,4 10,5.345 10,7 L10,9 L17,9 L17,7 C17,6.448 16.552,6 16,6 C15.448,6 15,6.448 15,7 C15,7.552 14.553,8 14,8 C13.447,8 13,7.552 13,7 C13,5.345 14.346,4 16,4 C17.655,4 19,5.345 19,7 L19,18.354 C19.256,18.583 19.76,18.95 20.402,18.963 L20.473,18.963 C20.907,18.953 21.393,18.777 21.893,18.273 C24.026,16.125 26.537,17.094 27.707,18.273 C27.897,18.464 27.99,18.712 27.996,18.963 Z M13.093,18.273 C14.385,16.972 15.814,16.818 17,17.158 L17,16 L10,16 L10,18.173 C10.035,18.207 10.074,18.24 10.108,18.273 C10.322,18.483 10.885,18.949 11.602,18.963 L11.673,18.963 C12.107,18.953 12.593,18.777 13.093,18.273 Z M10,14 L17,14 L17,11 L10,11 L10,14 Z M26.2981,23.7066 C26.3001,23.7086 26.3041,23.7096 26.3061,23.7116 C26.3961,23.8026 27.0341,24.4166 28.0001,24.7616 L28.0001,27.9996 L4.0001,27.9996 L4.0001,24.7876 C4.6001,24.5836 5.1741,24.2366 5.6921,23.7126 C5.6961,23.7076 5.7021,23.7066 5.7071,23.7016 C6.0471,23.3546 6.3811,23.1596 6.6961,23.0666 C7.6451,22.7916 8.4261,23.4406 8.6951,23.7066 C8.6991,23.7106 8.7041,23.7116 8.7081,23.7156 C8.8071,23.8136 9.4631,24.4496 10.4591,24.7876 C11.9011,25.2796 13.3391,24.8926 14.5071,23.7016 C15.8731,22.3116 17.1431,23.3546 17.4931,23.7016 C17.5671,23.7756 18.2391,24.4416 19.2591,24.7876 C19.6671,24.9276 20.0741,24.9946 20.4761,24.9946 C21.4901,24.9946 22.4641,24.5576 23.3001,23.7076 C23.3031,23.7046 23.3061,23.7046 23.3091,23.7016 C23.4791,23.5276 23.6481,23.3926 23.8141,23.2886 C24.9731,22.5646 25.9851,23.3966 26.2981,23.7066 Z" }, "porch": { "path": "M13.786,25.705 L15.239,21.15 L18.365,20.692 L20.32,25.761 C18.185,26.087 15.9,26.073 13.786,25.705 Z M10.834,15.062 C11.521,14.96 12.595,14.801 13.818,14.62 L14.679,18.214 L11.724,18.654 L10.834,15.062 Z M19.767,17.455 L16.664,17.918 L15.806,14.33 C16.884,14.174 17.966,14.018 18.913,13.888 L19.767,17.455 Z M26.869,24.441 C26.595,23.962 25.983,23.795 25.505,24.067 C24.573,24.598 23.492,25.022 22.302,25.345 L20.393,20.395 L26,19.574 C25.766,17.937 24.252,16.799 22.615,17.029 L21.754,17.158 L20.906,13.623 C21.102,13.599 21.273,13.578 21.412,13.563 C21.977,13.575 22.435,14.035 22.435,14.602 C22.435,15.155 22.883,15.602 23.435,15.602 C23.988,15.602 24.435,15.155 24.435,14.602 C24.435,12.925 23.07,11.559 21.391,11.559 C21.373,11.559 21.358,11.569 21.34,11.57 C21.322,11.57 21.307,11.563 21.29,11.564 C19.552,11.741 12.477,12.795 10.349,13.112 L8.48,5.577 C8.25,4.65 7.419,4 6.465,4 L5,4 L9.443,22 L13.038,21.474 L11.834,25.248 C10.782,24.937 9.825,24.545 8.987,24.067 C8.508,23.795 7.896,23.962 7.623,24.441 C7.349,24.922 7.517,25.532 7.997,25.806 C9.215,26.499 10.627,27.041 12.192,27.419 C13.796,27.805 15.496,28 17.246,28 C18.996,28 20.696,27.805 22.3,27.419 C23.865,27.042 25.276,26.499 26.495,25.806 C26.974,25.532 27.142,24.922 26.869,24.441 Z" }, "reading": { "path": "M24,11.004 L20,11.004 C19.447,11.004 19,10.557 19,10.004 C19,9.451 19.447,9.004 20,9.004 L24,9.004 C24.553,9.004 25,9.451 25,10.004 C25,10.557 24.553,11.004 24,11.004 Z M24,16.004 L20,16.004 C19.447,16.004 19,15.557 19,15.004 C19,14.451 19.447,14.004 20,14.004 L24,14.004 C24.553,14.004 25,14.451 25,15.004 C25,15.557 24.553,16.004 24,16.004 Z M24,21.004 L20,21.004 C19.447,21.004 19,20.557 19,20.004 C19,19.451 19.447,19.004 20,19.004 L24,19.004 C24.553,19.004 25,19.451 25,20.004 C25,20.557 24.553,21.004 24,21.004 Z M17,21.004 C17,21.557 16.553,22.004 16,22.004 C15.447,22.004 15,21.557 15,21.004 L15,10.004 C15,9.451 15.447,9.004 16,9.004 C16.553,9.004 17,9.451 17,10.004 L17,21.004 Z M12,11.004 L8,11.004 C7.447,11.004 7,10.557 7,10.004 C7,9.451 7.447,9.004 8,9.004 L12,9.004 C12.553,9.004 13,9.451 13,10.004 C13,10.557 12.553,11.004 12,11.004 Z M12,16.004 L8,16.004 C7.447,16.004 7,15.557 7,15.004 C7,14.451 7.447,14.004 8,14.004 L12,14.004 C12.553,14.004 13,14.451 13,15.004 C13,15.557 12.553,16.004 12,16.004 Z M12,21.004 L8,21.004 C7.447,21.004 7,20.557 7,20.004 C7,19.451 7.447,19.004 8,19.004 L12,19.004 C12.553,19.004 13,19.451 13,20.004 C13,20.557 12.553,21.004 12,21.004 Z M26.996,6 L18,6 C16.979,6 16,7 16,7 C16,7 14.979,6 14,6 L5.002,6 C4.448,6 4,6.449 4,7.002 L4,23 C4,23.555 4.449,24.004 5.004,24.004 L12.012,24.004 C13.981,24.004 13.987,26.004 15,26.004 L17,26.004 C18,26.004 18.027,24.004 20.006,24.004 L26.995,24.004 C27.55,24.004 28,23.554 28,22.999 L28,7.004 C28,6.449 27.551,6 26.996,6 Z" }, "recessed_ceiling": { "path": "M7.62706999,14.5598875 C12.27468,12.4788875 19.7239,12.4788875 24.3775,14.5598875 C29.0931,16.6688875 29.245,20.1499875 24.5974,22.3369875 C19.8858,24.5549875 12.14175,24.5549875 7.42416999,22.3369875 C2.77255999,20.1499875 2.91447999,16.6688875 7.62706999,14.5598875 Z M22.2845,17.7089875 C18.7943,16.7639875 13.2082,16.7639875 9.72198999,17.7089875 L9.32190999,17.8245875 C9.12978999,17.8837875 8.94955999,17.9448875 8.78123999,18.0077875 L8.46050999,18.1358875 C6.22519999,19.0910875 6.55876999,20.3863875 9.56906999,21.2438875 C13.10826,22.2518875 18.9153,22.2518875 22.4495,21.2438875 C25.798,20.2888875 25.8251,18.7910875 22.6849,17.8245875 L22.2845,17.7089875 Z M7.60427999,11.5187875 C12.25889,9.4937375 19.7141,9.4937375 24.3737,11.5187875 C26.8494,12.5947875 28.0558,14.0386875 27.9848,15.4756875 C27.2992,14.8686875 26.3966,14.2727875 25.1893,13.7337875 C22.6855,12.6157875 19.4172,11.9997875 15.987,11.9997875 C12.55674,11.9997875 9.29040999,12.6157875 6.78769999,13.7337875 C5.58630999,14.2707875 4.68577599,14.8656875 4.00312601,15.4706875 C3.93016349,14.0346875 5.13454999,12.5937875 7.60427999,11.5187875 Z" }, "recessed_floor": { "path": "M24.372899,19.4405 C19.725299,21.5215 12.276139,21.5215 7.62252901,19.4405 C2.90694901,17.3315 2.75501901,13.8505 7.40263901,11.6635 C12.114219,9.4455 19.858199,9.4455 24.575799,11.6635 C29.227399,13.8505 29.085499,17.3315 24.372899,19.4405 Z M9.71544901,16.2915 C13.205659,17.2365 18.791799,17.2365 22.277999,16.2915 L22.481999,16.2344 L22.866199,16.116 C25.199399,15.35 25.623699,14.2776 24.069899,13.3999 L23.808099,13.263 C23.576199,13.1504 23.309999,13.0416 23.009399,12.9378 L22.631999,12.8156 C22.566399,12.7957 22.499299,12.776 22.430899,12.7565 C18.891699,11.7485 13.084719,11.7485 9.55053901,12.7565 L9.34966901,12.8156 L8.97281901,12.9378 C6.27060901,13.8722 6.36176901,15.2089 9.12681901,16.116 L9.51132901,16.2344 C9.57805901,16.2537 9.64609901,16.2727 9.71544901,16.2915 Z M24.395699,22.4817 C19.741099,24.5067 12.285929,24.5067 7.62631901,22.4817 C5.15058901,21.4057 3.94421221,19.9617 4.01517581,18.5247 C4.70082401,19.1317 5.60335901,19.7277 6.81073901,20.2667 C9.31445901,21.3847 12.582779,22.0007 16.012999,22.0007 C19.443299,22.0007 22.709599,21.3847 25.212299,20.2667 C26.413699,19.7297 27.314199,19.1347 27.996899,18.5297 C28.069799,19.9657 26.865499,21.4067 24.395699,22.4817 Z" }, "recreation": { "path": "M25,22 C26.657,22 28,23.343 28,25 C28,26.657 26.657,28 25,28 C23.343,28 22,26.657 22,25 C22,23.343 23.343,22 25,22 Z M26.3475,20.2077341 C25.9155,20.0857341 25.4695,19.9997341 24.9995,19.9997341 C22.2435,19.9997341 19.9995,22.2427341 19.9995,24.9997341 C17.6345,25.5207341 14.8735,25.0717341 12.6735,23.9537341 C12.0975,23.6617341 11.4005,23.7717341 10.9435,24.2287341 L7.4525,27.7067341 C7.0625,28.0977341 6.4275,28.0977341 6.0365,27.7067341 L4.2925,25.9687341 C3.9025,25.5787341 3.9025,24.9457341 4.2925,24.5567341 L7.7845,21.0757341 C8.2325,20.6287341 8.3625,19.9417341 8.0725,19.3807341 C5.7815,14.9317341 6.8745,9.19673413 11.3635,5.98073413 C15.0925,3.30873413 19.9725,3.34473413 23.6695,6.06073413 C28.3495,9.49873413 29.2255,15.7007341 26.3475,20.2077341 Z" }, "single_spot": { "path": "M25.512,23.4447 C24.737,25.6707 23.145,27.1307 21.957,26.7057 C20.77,26.2817 20.436,24.1327 21.212,21.9087 C21.988,19.6827 23.579,18.2227 24.767,18.6467 C25.954,19.0717 26.288,21.2187 25.512,23.4447 Z M26.26,17.0828 L15,13.2607 L15,11.3758 C17.255,11.3117 19.45,11.0338 21.162,10.54075 C22.782,10.07175 23.7,9.49075 23.938,8.89075 C23.982,8.79075 24,8.68475 24,8.57875 L24,7.81475 C24,7.70875 23.982,7.60775 23.938,7.50275 C23.694,6.87775 22.7,6.27675 20.982,5.80175 C17.1,4.73275 10.888,4.73275 7.013,5.80175 C5.294,6.27675 4.307,6.87775 4.063,7.50275 C4.019,7.60775 4,7.70875 4,7.81475 L4,8.57875 C4,8.68475 4.019,8.79075 4.063,8.89075 C4.3,9.49075 5.219,10.07175 6.844,10.54075 C8.556,11.0338 10.747,11.3108 13,11.3748 L13,13.2808 C11.812,13.8857 10.492,15.4227 9.728,17.3357 C8.613,20.1257 8.8,22.8177 10.148,23.3487 L22.062,28.8927 C23.836,29.5147 26.215,27.3758 27.375,24.1138 C28.534,20.8518 28.035,17.7048 26.26,17.0828 Z" }, "small_globe_bulb": { "path": "M19,24 L18.49646,26.4183 C18.46478,26.6236 18.32805,26.8263 18.11463,26.9761 L17.7253,27.2498 L17.27845,27.6559 C17.04002,27.8748 16.68487,28 16.30471,28 L15.69529,28 C15.31513,28 14.95998,27.8748 14.72155,27.6553 L14.30971,27.2789 L13.88537,26.9761 C13.67111,26.8263 13.53522,26.6236 13.50104,26.4061 L13,24 L13.53689,24.0394 C14.27136,24.0943 15.19175,24.1265 15.99958,24.1265 C16.80742,24.1265 17.72864,24.0943 18.46311,24.0394 L19,24 Z M19.6466,20.1223 L19.1684,22.9843 L18.38996,23.0421 C17.6825,23.0949 16.7864,23.1265 15.99958,23.1265 C15.21296,23.1265 14.31767,23.0949 13.61139,23.0422 L12.83038,22.9843 L12.35438,20.1228 C13.44768,20.6836 14.68692,21 16,21 C17.31348,21 18.55307,20.6834 19.6466,20.1223 Z M16,6 C19.8659,6 23,9.13407 23,13 C23,16.5256 20.3925,19.4432 17.00093,19.9291 L17,14.5004 L19,12.5004 L13,12.5004 L15,14.5004 L15.00007,19.9291 C11.7663,19.4664 9.245149,16.793 9.0168571,13.4895 L9.00405979,13.2406 L9,13 L9.00405884,12.7594 C9.130904,9.00485 12.21461,6 16,6 Z" }, "spot_bulb": { "path": "M23.7848,11.0869 C23.4568,13.0059 22.6478,15.6319 20.2238,17.3809 C20.0208,17.5679 19.9998,17.8809 19.9998,18.5059 L19.9998,22.1919 C19.9998,22.6689 19.8468,23.1379 19.5338,23.4919 C19.0338,24.0589 17.9588,24.4919 15.9998,24.4919 C14.0408,24.4919 12.9658,24.0589 12.4658,23.4919 C12.1528,23.1379 11.9998,22.6689 11.9998,22.1919 L11.9998,18.5059 C11.9998,17.8809 11.9798,17.5679 11.7768,17.3809 C9.3528,15.6319 8.5428,13.0059 8.2148,11.0869 C10.3828,12.0069 13.6888,12.3059 15.9998,12.3059 C18.3118,12.3059 21.6168,12.0069 23.7848,11.0869 Z M16,6 C20.97,6 25,7.188 25,8.653 C25,10.117 20.97,11.306 16,11.306 C11.03,11.306 7,10.117 7,8.653 C7,8.473 7.06,8.292 7.18,8.122 C8.01,6.912 11.65,6 16,6 Z M17,27 C17,27.55 17.45,28 18,28 C18.55,28 19,27.55 19,27 L19,24.925 C18.548,25.184 17.894,25.375 17,25.458 L17,27 Z M14,28 C13.45,28 13,27.55 13,27 L13,24.925 C13.452,25.184 14.106,25.375 15,25.458 L15,27 C15,27.55 14.55,28 14,28 Z" }, "staircase": { "path": "M27,28 L11.414,28 L28,11.414 L28,27 C28,27.553 27.553,28 27,28 Z M23,4 L28,4 L28,8.586 L8.586,28 L4,28 L4,23 C4,22.447 4.447,22 5,22 L10,22 L10,17 C10,16.447 10.447,16 11,16 L16,16 L16,11 C16,10.447 16.447,10 17,10 L22,10 L22,5 C22,4.447 22.447,4 23,4 Z" }, "storage": { "path": "M5,26 L5,11 L27,11 L27,26 C27,26.553 26.553,27 26,27 L6,27 C5.447,27 5,26.553 5,26 Z M12,15 C11.447,15 11,15.447 11,16 C11,16.553 11.447,17 12,17 L20,17 C20.553,17 21,16.553 21,16 C21,15.447 20.553,15 20,15 L12,15 Z M26,5 C26.553,5 27,5.447 27,6 L27,9 L5,9 L5,6 C5,5.447 5.447,5 6,5 L26,5 Z" }, "string_light": { "path": "M6,6 C6,5.44772 6.4477198,5 7,5 L8,5 C8.5522798,5 9,5.44772 9,6 L9,15.0183 C12.5541998,15.2219 14.9303998,17.5571 16.2835998,18.8868 C16.4303998,19.0311 16.5651998,19.1636 16.6880998,19.2802 C16.8270998,19.412 16.9706998,19.5513 17.1192998,19.6955 C18.5793998,21.1125 20.5321998,23.0074 23.5000998,23.0074 C24.2581998,23.0074 24.9766998,22.8813 25.6438998,22.6726 L23.2456998,13.2119 C23.1099998,12.6766 23.4339998,12.1325 23.9692998,11.9967 L24.9386998,11.7507 C25.4739998,11.6149 26.0179998,11.9388 26.1536998,12.4742 L28.3749998,21.2372 C29.2167998,20.5987 29.8405998,19.9165 30.1820998,19.4307 C30.4996998,18.9788 31.1234998,18.87 31.5752998,19.1878 C32.0269998,19.5056 32.1357998,20.1296 31.8180998,20.5816 C30.7826998,22.0547 27.7049998,25.0082 23.5000998,25.0082 C20.3050998,25.0082 18.0115998,23.2766 16.5167998,21.8945 L9.7069598,28.7072 C9.3165198,29.0978 8.6834798,29.0978 8.2930398,28.7072 L7.5856398,27.9995 C7.1951998,27.6089 7.1951998,26.9756 7.5856398,26.585 L14.3559998,19.8118 C12.9574998,18.4885 11.1261998,17.0049 8.5000798,17.0049 C5.2049998,17.0049 2.6577198,19.387 1.8181098,20.5816 C1.5004498,21.0335 0.876691802,21.1423 0.424906802,20.8245 C-0.0268779978,20.5067 -0.135606198,19.8827 0.182054802,19.4307 C0.999211802,18.2681 3.0884798,16.1834 6,15.3562 L6,6 Z M6.7499998,6.25031 L6.7499998,7.25031 C6.7499998,7.52645 6.9738598,7.75031 7.2499998,7.75031 L7.7499998,7.75031 C8.0261398,7.75031 8.2499998,7.52645 8.2499998,7.25031 L8.2499998,6.25031 C8.2499998,5.97416 8.0261398,5.75031 7.7499998,5.75031 L7.2499998,5.75031 C6.9738598,5.75031 6.7499998,5.97416 6.7499998,6.25031 Z M24.0341998,13.2701 L24.2798998,14.2395 C24.3477998,14.5071 24.6197998,14.6691 24.8873998,14.6012 L25.3720998,14.4782 C25.6396998,14.4103 25.8016998,14.1383 25.7338998,13.8706 L25.4880998,12.9013 C25.4202998,12.6336 25.1482998,12.4716 24.8805998,12.5395 L24.3959998,12.6625 C24.1282998,12.7304 23.9663998,13.0024 24.0341998,13.2701 Z M10.0603998,26.5854 L9.7069598,26.2318 C9.5117398,26.0365 9.1952198,26.0365 8.9999998,26.2318 L8.2930398,26.939 C8.0978198,27.1343 8.0978198,27.451 8.2930398,27.6463 L8.6465198,27.9999 C8.8417398,28.1952 9.1582598,28.1952 9.3534798,27.9999 L10.0603998,27.2927 C10.2556998,27.0974 10.2556998,26.7807 10.0603998,26.5854 Z" }, "studio": { "path": "M25,6 C25.553,6 26,6.447 26,7 L26,16 C26,16.553 25.553,17 25,17 L7,17 C6.447,17 6,16.553 6,16 L6,7 C6,6.447 6.447,6 7,6 L15,6 L15,4 C15,3.447 15.447,3 16,3 C16.553,3 17,3.447 17,4 L17,6 L25,6 Z M21.0950103,21 L24.8660103,27.498 C25.1430103,27.976 24.9800103,28.588 24.5020103,28.865 C24.3440103,28.957 24.1710103,29 24.0010103,29 C23.6570103,29 23.3210103,28.821 23.1350103,28.502 L18.7820103,21 L17.0000103,21 L17.0000103,27.95 C17.0000103,28.503 16.5530103,28.95 16.0000103,28.95 C15.4480103,28.95 15.0000103,28.503 15.0000103,27.95 L15.0000103,21 L13.2180103,21 L8.86601026,28.502 C8.68001026,28.821 8.34401026,29 7.99901026,29 C7.82901026,29 7.65701026,28.957 7.49801026,28.865 C7.02101026,28.588 6.85801026,27.976 7.13501026,27.498 L10.9060103,21 L9.00001026,21 C8.44801026,21 8.00001026,20.553 8.00001026,20 C8.00001026,19.447 8.44801026,19 9.00001026,19 L23.0000103,19 C23.5530103,19 24.0000103,19.447 24.0000103,20 C24.0000103,20.553 23.5530103,21 23.0000103,21 L21.0950103,21 Z" }, "sultan_bulb": { "path": "M22.3034997,5.39749816 C20.7359997,3.95768816 16.6183697,3.99586816 16.0510597,4.00112816 L15.9995197,4.00149816 L15.9481597,4.00112816 C15.3819497,3.99586816 11.2631897,3.95762816 9.69651968,5.39749816 C8.22076868,6.75333816 9.47120468,9.21367816 9.97661968,10.2080982 L10.0255197,10.3044982 C11.2825197,10.6704982 13.2935197,10.9994982 15.9995197,10.9994982 C18.7055197,10.9994982 20.7174997,10.6704982 21.9744997,10.3044982 L22.0228997,10.2091982 C22.5278997,9.21539816 23.7787997,6.75380816 22.3034997,5.39749816 Z M15.9998197,11.9990982 C14.4768197,11.9990982 12.2538197,11.8560982 10.4608197,11.4460982 C11.8188197,15.6650982 12.0518197,19.5240982 12.0058197,20.6220982 C11.9948197,20.8770982 12.0818197,21.1180982 12.2478197,21.3110982 L12.6888197,21.8150982 C13.6408197,21.9280982 14.7438197,21.9990982 15.9998197,21.9990982 C17.2558197,21.9990982 18.3588197,21.9280982 19.3107997,21.8150982 L19.7517997,21.3110982 C19.9177997,21.1180982 20.0047997,20.8770982 19.9937997,20.6220982 C19.9477997,19.5240982 20.1807997,15.6650982 21.5387997,11.4460982 C19.7457997,11.8560982 17.5228197,11.9990982 15.9998197,11.9990982 Z M13.5028197,25.9693982 L13.0018197,22.8613982 C14.0438197,22.9623982 15.1898197,22.9993982 16.0038197,22.9993982 C16.8178197,22.9993982 17.9638197,22.9623982 19.0057997,22.8613982 L18.5048197,25.9693982 C18.4788197,26.1873982 18.3728197,26.3893982 18.2048197,26.5423982 L17.7378197,26.9663982 C17.7058197,26.9953982 17.6768197,27.0263982 17.6488197,27.0583982 L17.1558197,27.6413982 C16.9658197,27.8673982 16.6758197,27.9993982 16.3688197,27.9993982 L16.0038197,27.9993982 L15.6388197,27.9993982 C15.3318197,27.9993982 15.0428197,27.8673982 14.8528197,27.6413982 L14.3578197,27.0583982 C14.3308197,27.0263982 14.3018197,26.9953982 14.2708197,26.9663982 L13.8038197,26.5423982 C13.6358197,26.3893982 13.5288197,26.1873982 13.5028197,25.9693982 Z" }, "swimming_pool": { "path": "M27.996,18.963 L28,18.963 L28,22.546 C27.878,22.456 27.774,22.368 27.709,22.305 C27.051,21.642 25.968,21.044 24.766,21.032 C24.756,21.032 24.745,21.033 24.735,21.033 C24.613,21.033 24.489,21.037 24.364,21.049 C23.547,21.131 22.694,21.499 21.893,22.305 C20.528,23.68 19.259,22.647 18.907,22.305 C17.739,21.127 15.228,20.155 13.093,22.305 C11.728,23.68 10.458,22.647 10.108,22.305 C9.449,21.641 8.365,21.044 7.163,21.032 C6.229,21.021 5.223,21.365 4.29,22.305 C4.193,22.404 4.097,22.464 4,22.539 L4,18.963 L4.004,18.963 C4.01,18.712 4.104,18.464 4.293,18.273 C5.513,17.044 6.856,16.837 8,17.104 L8,7 C8,6.448 7.552,6 7,6 C6.448,6 6,6.448 6,7 C6,7.552 5.553,8 5,8 C4.447,8 4,7.552 4,7 C4,5.345 5.346,4 7,4 C8.655,4 10,5.345 10,7 L10,9 L17,9 L17,7 C17,6.448 16.552,6 16,6 C15.448,6 15,6.448 15,7 C15,7.552 14.553,8 14,8 C13.447,8 13,7.552 13,7 C13,5.345 14.346,4 16,4 C17.655,4 19,5.345 19,7 L19,18.354 C19.256,18.583 19.76,18.95 20.402,18.963 L20.473,18.963 C20.907,18.953 21.393,18.777 21.893,18.273 C24.026,16.125 26.537,17.094 27.707,18.273 C27.897,18.464 27.99,18.712 27.996,18.963 Z M13.093,18.273 C14.385,16.972 15.814,16.818 17,17.158 L17,16 L10,16 L10,18.173 C10.035,18.207 10.074,18.24 10.108,18.273 C10.322,18.483 10.885,18.949 11.602,18.963 L11.673,18.963 C12.107,18.953 12.593,18.777 13.093,18.273 Z M10,14 L17,14 L17,11 L10,11 L10,14 Z M26.2981,23.7066 C26.3001,23.7086 26.3041,23.7096 26.3061,23.7116 C26.3961,23.8026 27.0341,24.4166 28.0001,24.7616 L28.0001,27.9996 L4.0001,27.9996 L4.0001,24.7876 C4.6001,24.5836 5.1741,24.2366 5.6921,23.7126 C5.6961,23.7076 5.7021,23.7066 5.7071,23.7016 C6.0471,23.3546 6.3811,23.1596 6.6961,23.0666 C7.6451,22.7916 8.4261,23.4406 8.6951,23.7066 C8.6991,23.7106 8.7041,23.7116 8.7081,23.7156 C8.8071,23.8136 9.4631,24.4496 10.4591,24.7876 C11.9011,25.2796 13.3391,24.8926 14.5071,23.7016 C15.8731,22.3116 17.1431,23.3546 17.4931,23.7016 C17.5671,23.7756 18.2391,24.4416 19.2591,24.7876 C19.6671,24.9276 20.0741,24.9946 20.4761,24.9946 C21.4901,24.9946 22.4641,24.5576 23.3001,23.7076 C23.3031,23.7046 23.3061,23.7046 23.3091,23.7016 C23.4791,23.5276 23.6481,23.3926 23.8141,23.2886 C24.9731,22.5646 25.9851,23.3966 26.2981,23.7066 Z" }, "table_shade": { "path": "M18.873,7.68812521 C17.302,8.09112521 14.71904,8.09112521 13.14504,7.68812521 C11.59404,7.29112521 11.64204,6.65812521 13.21404,6.27412521 C14.76404,5.89612521 17.248,5.89612521 18.8,6.27412521 C20.373,6.65812521 20.423,7.29112521 18.873,7.68812521 Z M24.951,14.9341552 L22.252,5.69112521 L22.219,5.59512521 C21.968,5.01412521 20.743,4.46312521 18.552,4.16712521 C16.88904,3.94412521 15.19704,3.94412521 13.53304,4.16812521 C11.34604,4.46312521 10.12304,5.01412521 9.87504003,5.59512521 L9.82704003,5.74612521 L7.05203903,14.9301552 C7.01203903,15.0601552 6.98703903,15.1991552 7.00703907,15.3341552 C7.23303903,16.8551552 9.98104003,18.0811552 15.00704,18.2231552 L15.00704,23.0271552 C12.56104,23.1561552 10.61104,23.7451552 10.12304,24.5001552 C10.04304,24.6201552 10.00304,24.7471552 10.00304,24.8751552 L10.00304,26.1251552 C10.00304,27.1601552 12.69104,28.0001552 16.00804,28.0001552 C19.324,28.0001552 22.014,27.1601552 22.014,26.1251552 L22.014,24.8751552 C22.014,23.9461552 19.848,23.1771552 17.009,23.0281552 L17.009,18.2231552 C22.03,18.0791552 24.772,16.8511552 24.993,15.3291552 C25.013,15.1971552 24.988,15.0621552 24.951,14.9341552 Z" }, "table_wash": { "path": "M21.431,16.164 C19.826,14.859 18.362,13.363 17.084,11.721 C13.135,6.644 14.541,4.949 19.61,9.021 C21.261,10.349 22.761,11.882 24.06,13.57 C28.046,18.754 26.395,20.198 21.431,16.164 Z M28,17.267 C28,17.19 28,17.105 27.993,17.029 C27.993,16.476 27.753,15.703 27.236,14.736 C25.54,11.548 21.588,7.507 18.468,5.774 C17.59,5.284 16.878,5.038 16.353,5.008 C16.293,5 16.233,5 16.173,5.008 C16.113,5 16.06,5 16,5 C11.5,5 4,12.667 4,17.267 C4,21.531 6.125,25.28 9.351,27.478 C9.849,27.818 10.435,28 11.034,28 L19.286,28 C19.919,28 20.533,27.796 21.047,27.421 C24.628,24.813 28,20.351 28,17.267 Z" }, "terrace": { "path": "M27.5706164,8.5645 C27.9536164,8.8375 28.1166164,9.3515 27.9116164,9.7755 C27.5866164,10.4465 26.8926164,10.9705 26.0906164,10.9705 C25.5686164,10.9705 25.0926164,10.7495 24.7346164,10.4105 C24.3646164,10.0595 23.7796164,10.0595 23.4096164,10.4105 C23.0506164,10.7495 22.5756164,10.9705 22.0536164,10.9705 C21.5326164,10.9705 21.0566164,10.7495 20.6996164,10.4105 C20.3296164,10.0595 19.7436164,10.0595 19.3736164,10.4105 C19.0146164,10.7495 18.5396164,10.9705 18.0176164,10.9705 C17.6456164,10.9705 17.2996164,10.8545 17.0006164,10.6665 L17.0006164,17.9705 C17.0006164,18.5235 16.5526164,18.9705 16.0006164,18.9705 C15.4476164,18.9705 15.0006164,18.5235 15.0006164,17.9705 L15.0006164,10.6675 C14.7016164,10.8545 14.3546164,10.9705 13.9816164,10.9705 C13.4616164,10.9705 12.9856164,10.7495 12.6276164,10.4105 C12.2576164,10.0595 11.6716164,10.0595 11.3006164,10.4105 C10.9436164,10.7495 10.4676164,10.9705 9.94561644,10.9705 C9.42461644,10.9705 8.94961644,10.7495 8.59161644,10.4105 C8.22061644,10.0595 7.63461644,10.0595 7.26461644,10.4105 C6.90761644,10.7495 6.43161644,10.9705 5.91061644,10.9705 C5.10761644,10.9705 4.41461644,10.4465 4.08961644,9.7755 C3.88361644,9.3515 4.04761644,8.8375 4.42961644,8.5645 L15.3936164,0.2055 C15.7526164,-0.0685 16.2486164,-0.0685 16.6066164,0.2055 L27.5706164,8.5645 Z M23.0003164,19.9708 C24.1043164,19.9708 25.0003164,20.8668 25.0003164,21.9708 C25.0003164,23.0748 24.1043164,23.9708 23.0003164,23.9708 L18.5813164,23.9708 L23.7753164,30.3388 C24.1243164,30.7668 24.0603164,31.3968 23.6323164,31.7458 C23.4463164,31.8978 23.2233164,31.9708 23.0013164,31.9708 C22.7113164,31.9708 22.4233164,31.8448 22.2253164,31.6028 L16.0003164,23.9708 L9.77531644,31.6028 C9.42531644,32.0298 8.79631644,32.0948 8.36831644,31.7458 C7.94031644,31.3968 7.87631644,30.7668 8.22531644,30.3388 L13.4193164,23.9708 L9.00031644,23.9708 C7.89631644,23.9708 7.00031644,23.0748 7.00031644,21.9708 C7.00031644,20.8668 7.89631644,19.9708 9.00031644,19.9708 L23.0003164,19.9708 Z" }, "toilet": { "path": "M8.9999875,19 C8.44699441,19 8,18.553 8,18 C8,17.447 8.44699441,17 8.9999875,17 L12.80294,17 C10.5459682,15.506 8.9999875,12.488 8.9999875,9 C8.9999875,4.029 12.1339483,0 15.9999,0 C19.8658517,0 22.9998125,4.029 22.9998125,9 C22.9998125,12.488 21.4538318,15.506 19.19686,17 L22.9998125,17 C23.5528056,17 23.9998,17.447 23.9998,18 C23.9998,18.553 23.5528056,19 22.9998125,19 L8.9999875,19 Z M23.20001,21 C23.6410045,21 24,21.348 24,21.777 L24,21.997 C24,25.283 21.9000262,27.812 18.9350633,28.949 C18.5120686,29.112 18.2320721,29.509 18.2320721,29.953 L18.2320721,30.915 C18.2320721,31.515 17.7320783,32 17.116086,32 L14.8841139,32 C14.2671217,32 13.7671279,31.515 13.7671279,30.915 L13.7671279,29.937 C13.7671279,29.493 13.4881314,29.1 13.0651367,28.933 C10.0701741,27.747 7.99720003,25.082 8.0002,21.77 C8.0002,21.344 8.36219547,21 8.80019,21 L23.20001,21 Z" }, "top_floor": { "path": "M14.9720556,4.2762625 C15.3420556,3.9062625 15.9520556,3.9062625 16.3320556,4.2862625 L26.8920556,13.8462625 C27.1720556,14.0462625 27.3220556,14.3662625 27.2920556,14.6962625 C27.2420556,15.2262625 26.7820556,15.6262625 26.2520556,15.5862625 L24.3220556,15.5862625 L24.3220556,26.1962625 C24.3220556,26.7262625 23.8920556,27.1562625 23.3620556,27.1562625 L7.93205559,27.1562625 C7.40205559,27.1562625 6.97205559,26.7262625 6.97205559,26.1962625 L6.97205559,15.5862625 L5.09205559,15.5862625 C4.73205559,15.6362625 4.38205559,15.4862625 4.17205559,15.1862625 C3.87205559,14.7562625 3.97205559,14.1562625 4.41205559,13.8462625 L14.9620556,4.2862625 C14.9720556,4.2762625 14.9720556,4.2762625 14.9720556,4.2762625 Z M16.31866,6.29750898 C15.9375652,5.95250275 15.3569749,5.95263959 14.9760428,6.29782543 L7.3417194,13.2157526 C7.23712284,13.310534 7.17746104,13.4451103 7.17746104,13.5862625 C7.17746104,13.8624049 7.40131866,14.0862625 7.67746104,14.0862625 L23.6248276,14.0862625 C23.7660619,14.0862625 23.9007086,14.0265315 23.9954957,13.9218294 C24.1808242,13.7171151 24.1651089,13.4009229 23.9603945,13.2155944 Z" }, "triangle_bulb": { "path": "M19.1172,26.6364 L18.594,29.2745 C18.5611,29.4985 18.419,29.7196 18.1973,29.883 L17.7927,30.1816 L17.3284,30.6246 C17.0807,30.8634 16.7117,31 16.3166,31 L15.68343,31 C15.28842,31 14.9194,30.8634 14.67166,30.6239 L14.24374,30.2133 L13.80282,29.883 C13.5802,29.7196 13.439,29.4985 13.40349,29.2612 L12.88288,26.6364 L13.44073,26.6793 C14.20389,26.7392 15.16022,26.7744 15.9996,26.7744 C16.839,26.7744 17.7962,26.7392 18.5593,26.6793 L19.1172,26.6364 Z M20.0302,22.9681 L19.4046,25.5197 L18.4833,25.5913 C17.7482,25.649 16.8172,25.6835 15.9996,25.6835 C15.18226,25.6835 14.25201,25.649 13.51815,25.5914 L12.59463,25.5197 L11.9712,22.9683 C13.31364,23.2318 14.65671,23.3636 16,23.3636 C17.3438,23.3636 18.6873,23.2317 20.0302,22.9681 Z M16,1 C18.7747,1 21.4612,1.35782 24.0605,2.07334 C25.4482,2.45534 26.2783,3.94612 25.9144,5.4031 L25.8642,5.57971 L20.2849,21.8004 L19.9756,21.8685 C18.9967,22.0675 18.0181,22.193 17.0397,22.2451 L17.0391,13.0004 L19.1172,10.8186 L12.88288,10.8186 L14.96098,13.0004 L14.96079,22.2433 L14.85963,22.2395 C13.90922,22.184 12.9586,22.0592 12.00763,21.8651 L11.71394,21.8004 L6.15512896,5.63775 C5.66785896,4.22106 6.36671696,2.65788 7.71606996,2.1463 C7.78947996,2.11846 7.86405996,2.09412 7.93955996,2.07333 C10.53892,1.35782 13.22538,1 16,1 Z" }, "tv": { "path": "M25.6,6 L6.4,6 C5.0788,6 4,7.1 4,8.44444444 L4,21.8888889 C4,23.2333333 5.0584,24.5508889 6.3532,24.8136667 L11.5996,25.8831111 C11.5996,25.8831111 7.084,28 10,28 L22,28 C24.916,28 20.3992,25.8831111 20.3992,25.8831111 L25.6468,24.8136667 C26.9404,24.5508889 28,23.2333333 28,21.8888889 L28,8.44444444 C28,7.1 26.92,6 25.6,6 Z M25.6,21.8888889 L6.4,21.8888889 L6.4,8.44444444 L25.6,8.44444444 L25.6,21.8888889 Z" }, "undefined": { "path": "M25.142,2.74043495 C25.634,2.81143797 26,3.23745613 26,3.73947752 L26,28.2605225 C26,28.7625439 25.634,29.188562 25.142,29.2595651 L13.142,30.9896388 C12.539,31.0766425 12,30.6046224 12,29.9905962 L12,28.0005114 L7.052,28.0005114 C6.473,28.0005114 6,27.5274912 6,26.9484666 L6,5.05153343 C6,4.47250876 6.473,3.9994886 7.052,3.9994886 L12,3.9994886 L12,2.00940379 C12,1.39537763 12.539,0.923357513 13.142,1.01036122 L25.142,2.74043495 Z M15,17.0000426 C15.553,17.0000426 16,16.5530236 16,16 C16,15.4469764 15.553,14.9999574 15,14.9999574 C14.447,14.9999574 14,15.4469764 14,16 C14,16.5530236 14.447,17.0000426 15,17.0000426 Z M8,26.0004262 L12,26.0004262 L12,5.99957383 L8,5.99957383 L8,26.0004262 Z" }, "unknown_archetype": { "path": "M12.3333333,24.616 L20.3333333,25.784 L20.3333333,27.2506667 L12.3333333,26.0826667 L12.3333333,24.616 Z M12.2693333,23.1333333 C12.2026667,22.2053333 12.0826667,21.1573333 11.9546667,20.8026667 C11.624,19.896 11.0746667,19.1706667 10.48,18.4746667 C9.88533333,17.7786667 9.24,17.1093333 8.73866667,16.328 C8.20441041,15.5066615 7.77949732,14.6191847 7.47466667,13.688 C7.16422247,12.7501877 7.00402205,11.7691852 7,10.7813333 C7,9.42666667 7.264,8.14133333 7.73066667,6.968 C8.20533333,5.80533333 8.89333333,4.752 9.73066667,3.86133333 C10.5813333,2.98133333 11.5813333,2.26666667 12.7013333,1.77333333 C13.3146667,1.49866667 13.9653333,1.296 14.6373333,1.168 C14.7706667,1.13866667 15.9013333,1 16.3333333,1 C17.624,1 18.8533333,1.27466667 19.9653333,1.77066667 C21.0853333,2.264 22.0853333,2.98133333 22.9333333,3.85866667 C23.7733333,4.74933333 24.4613333,5.80533333 24.936,6.968 C25.4026667,8.14133333 25.6666667,9.424 25.6666667,10.7813333 C25.6666667,11.7706667 25.496,12.752 25.192,13.688 C24.8853333,14.6213333 24.4533333,15.52 23.928,16.328 C23.4266667,17.1066667 22.7813333,17.776 22.1866667,18.472 C21.5946667,19.168 21.04,19.8933333 20.712,20.8 C20.5253333,21.312 20.3626667,23.2826667 20.3386667,24.2346667 L12.2666667,23.1333333 L12.2693333,23.1333333 Z M12.3413333,27.5546667 L19.976,28.6666667 C19.8774979,28.8138743 19.7610461,28.9482416 19.6293333,29.0666667 C18.9066667,29.8346667 17.704,30.336 16.3413333,30.336 C14.2826667,30.336 12.5893333,29.1893333 12.3733333,27.7226667 C12.3595277,27.6673104 12.3488442,27.6112219 12.3413333,27.5546667 L12.3413333,27.5546667 Z" }, "upstairs": { "path": "M26.8920556,13.8462625 L16.3320556,4.2862625 C15.9520556,3.9062625 15.3420556,3.9062625 14.9720556,4.2762625 C14.9720556,4.2762625 14.9720556,4.2762625 14.9620556,4.2862625 L4.41205559,13.8462625 C3.97205559,14.1562625 3.87205559,14.7562625 4.17205559,15.1862625 C4.38205559,15.4862625 4.73205559,15.6362625 5.09205559,15.5862625 L6.97205559,15.5862625 L6.97205559,26.1962625 C6.97205559,26.7262625 7.40205559,27.1562625 7.93205559,27.1562625 C7.93205559,27.1562625 7.93205559,27.1562625 7.93205559,27.1562625 L23.3620556,27.1562625 C23.8920556,27.1562625 24.3220556,26.7262625 24.3220556,26.1962625 C24.3220556,26.1962625 24.3220556,26.1962625 24.3220556,26.1962625 L24.3220556,15.5862625 L26.2520556,15.5862625 C26.7820556,15.6262625 27.2420556,15.2262625 27.2920556,14.6962625 C27.3220556,14.3662625 27.1720556,14.0462625 26.8920556,13.8462625 Z M22.5,20.4162625 L9,20.4162625 L9,15.5962625 L22.5,15.5962625 L22.5,20.4162625 Z" }, "vintage_bulb": { "path": "M19.1201005,21.3423011 C19.1336005,21.6052011 19.1875005,21.8644011 19.2801005,22.1109011 C19.4318005,22.5468011 19.2915005,23.0309011 18.9301005,23.3186011 L18.5001005,25.9737011 C18.4729005,26.1935011 18.3662005,26.3958011 18.2001005,26.5426011 L17.7300505,26.9718011 L17.6400505,27.0617011 L17.1500505,27.6406011 C16.9574705,27.8714011 16.6709805,28.0034011 16.3700505,27.9999011 L15.6300505,27.9999011 C15.3291305,28.0034011 15.0426405,27.8714011 14.8500505,27.6406011 L14.3600505,27.0617011 L14.2700505,26.9718011 L13.8000505,26.5426011 C13.6339005,26.3958011 13.5272105,26.1935011 13.5000505,25.9737011 L13.0700505,23.2887011 C12.7085605,23.0009011 12.5682805,22.5169011 12.7200505,22.0809011 C12.8143305,21.8350011 12.8683605,21.5755011 12.8800505,21.3124011 C13.9957105,21.4372011 15.1174105,21.5005011 16.2400505,21.5020011 C17.1200505,21.5020011 18.1201005,21.4421011 19.1201005,21.3423011 Z M24.0001254,11.9997011 C24.0036005,13.4003011 23.6381005,14.7772011 22.9401005,15.9923011 L22.8301005,16.1619011 C22.7301005,16.3216011 22.6301005,16.4814011 22.5201005,16.6311011 C21.1601005,18.6074011 20.0501005,19.0366011 19.3701005,20.3142011 C18.3373005,20.4278011 17.2990505,20.4844011 16.2600505,20.4839076 C15.0433705,20.4847011 13.8277805,20.4114011 12.6200505,20.2643011 C11.9400505,19.0266011 10.8400505,18.5775011 9.50005051,16.6311011 C9.39005051,16.4814011 9.29005051,16.3216011 9.19005051,16.1619011 L9.08005051,15.9923011 C7.39063851,13.0853011 7.70551951,9.43362111 9.86773051,6.85753111 C12.0299505,4.28144111 15.5766805,3.33234111 18.7400005,4.48333111 C21.9033005,5.63432111 24.0060005,8.63902111 24.0001254,11.9997011 Z M18.0001005,12.5686011 C18.4974005,12.4262011 18.8401005,11.9722011 18.8401005,11.4557011 C18.8401005,10.9392011 18.4974005,10.4852011 18.0001005,10.3428011 L14.9000505,9.49434111 C14.6200505,9.42447111 14.4700505,9.27475111 14.4700505,9.17494111 C14.4700505,9.07512111 14.6200505,8.93538111 14.8800505,8.85553111 L18.1001005,8.05702111 C18.2296005,8.02896111 18.3417005,7.94872111 18.4098005,7.83530111 C18.4780005,7.72189111 18.4962005,7.58538111 18.4601005,7.45813111 C18.3912005,7.19467111 18.1268005,7.03195111 17.8600505,7.08882111 L14.6300505,7.88733111 C13.9951305,8.00348111 13.5185705,8.53246111 13.4700505,9.17494111 C13.5151305,9.81888111 13.9933005,10.3497011 14.6300505,10.4625011 L17.7100505,11.3209011 C17.7825605,11.3396011 17.8324205,11.4059011 17.8300505,11.4806011 C17.8315105,11.5529011 17.7810205,11.6159011 17.7100505,11.6304011 L14.0000505,12.6285011 C13.4943605,12.7576011 13.1430205,13.2155011 13.1500505,13.7365011 C13.1455905,14.2587011 13.4949105,14.7181011 14.0000505,14.8544011 L17.1000505,15.6429011 C17.3800505,15.7128011 17.5300505,15.8625011 17.5300505,15.9623011 C17.5300505,16.0621011 17.3800505,16.2019011 17.1200505,16.2817011 L14.0000505,17.0104011 C13.7239105,17.0407011 13.5246805,17.2887011 13.5550505,17.5643011 C13.5854305,17.8400011 13.8339105,18.0388011 14.1100505,18.0085011 L14.2300505,18.0085011 L17.3700505,17.2799011 C18.0050005,17.1637011 18.4815005,16.6347011 18.5301005,15.9923011 C18.4783005,15.3567011 18.0077005,14.8338011 17.3800505,14.7146011 L14.2900505,13.8662011 C14.2166505,13.8559011 14.1640305,13.7902011 14.1700505,13.7165011 C14.1685905,13.6442011 14.2190805,13.5812011 14.2900505,13.5668011 L18.0001005,12.5686011 Z" }, "vintage_candle_bulb": { "path": "M18.5,23.8893 L18.083,26.3753 C18.0662,26.5153 18.00588,26.647 17.91074,26.7565 L17.833,26.8343 L17.444,27.1733 L17.371,27.2463 L16.96,27.7133 C16.8275,27.8641 16.63806,27.9622 16.43102,27.9907 L16.305,27.9993 L15.695,27.9993 C15.4825,27.9993 15.27972,27.9264 15.1266,27.7973 L15.041,27.7133 L14.63,27.2463 L14.557,27.1733 L14.167,26.8343 C14.055,26.7367 13.97628,26.6135 13.93852,26.4785 L13.918,26.3753 L13.5,23.8893 C13.8255,23.9193 14.16309,23.9423 14.49369,23.9593 L15.1399,23.9856 L15.73352,23.9979 L16.26652,23.9979 L16.86036,23.9856 L17.50675,23.9593 C17.72717,23.9479 17.95064,23.9339 18.17146,23.917 L18.5,23.8893 Z M20.998,17.4684 L21,17.5994 C21,20.0734 20.239,21.8264 19.27,22.7874 C18.373,22.9144 17.279,22.9994 16,22.9994 C14.721,22.9994 13.628,22.9144 12.729,22.7874 C11.761,21.8264 11,20.0734 11,17.5994 L11.0019999,17.4684 C12.549,17.8664 14.621,17.9994 16,17.9994 C17.38,17.9994 19.451,17.8664 20.998,17.4684 Z M16.0003,4 C16.89225,4 17.98254,5.61708 18.91695,7.8761 L19.12188,8.38827 L19.32082,8.9192 C19.38604,9.09904 19.45011,9.2816 19.5129,9.4665 L19.69725,10.0278 C19.72729,10.1224 19.75696,10.2175 19.78626,10.313 L19.95741,10.8908 C19.98514,10.9879 20.01245,11.0852 20.03933,11.1829 L20.19533,11.7719 L20.34015,12.3655 C20.45594,12.8613 20.55918,13.3593 20.64762,13.8533 L20.74651,14.4438 C20.80751,14.8357 20.85847,15.2234 20.89822,15.6038 L20.94932,16.1685 C20.95639,16.2616 20.96272,16.3541 20.9683,16.446 C20.1963,16.662 19.0803,16.86 17.6443,16.949 C17.8113,16.751 17.9103,16.508 17.9103,16.246 C17.9103,15.7813 17.612,15.3736 17.14019,15.1772 L17.0073,15.129 L15.09997,14.5278 C15.0333,14.5029 15.0053,14.4793 15.0053,14.426 C15.0053,14.38 15.0333,14.3536 15.09997,14.3259 L15.2303,14.281 L17.0663,13.704 C17.6373,13.525 17.9933,13.103 17.9933,12.605 C17.9933,12.1476 17.69416,11.7549 17.20449,11.5555 L17.0663,11.506 L15.2903,10.947 C15.1513,10.904 15.0883,10.88 15.0883,10.783 C15.0883,10.7062 15.12862,10.6755 15.20568,10.6468 L15.2703,10.625 L17.6233,9.991 C17.8893,9.92 18.0483,9.645 17.9753,9.379 C17.91219,9.14167 17.68789,8.99046 17.45201,9.01035 L17.3633,9.026 L14.9913,9.666 C14.4423,9.838 14.0883,10.276 14.0883,10.783 C14.0883,11.2487 14.38576,11.6555 14.8582,11.8526 L14.9913,11.901 L16.7673,12.459 C16.9293,12.51 16.9933,12.53 16.9933,12.604 C16.9933,12.6687 16.96486,12.6893 16.89789,12.711 L16.7673,12.75 L14.9313,13.326 C14.3593,13.506 14.0053,13.926 14.0053,14.425 C14.0053,14.8824 14.30276,15.2743 14.79292,15.4743 L14.9313,15.524 L16.7083,16.083 C16.8463,16.126 16.9103,16.145 16.9103,16.246 C16.9103,16.334 16.86934,16.3586 16.79715,16.3829 L16.7373,16.402 L14.4903,16.957 C12.9903,16.872 11.828301,16.668 11.0313005,16.446 C11.0591952,15.9864 11.105942,15.5117 11.16929,15.0281 L11.253131,14.4438 L11.352045,13.8533 C11.458207,13.2605 11.585681,12.6619 11.730577,12.0683 L11.881138,11.4767 L12.04245,10.8908 C12.07018,10.7938 12.09833,10.6971 12.12687,10.6007 L12.30268,10.0278 C12.36277,9.83864 12.42428,9.65141 12.48709,9.4665 L12.67922,8.9192 C12.71183,8.82928 12.74474,8.74004 12.77791,8.65154 L12.98001,8.12969 C13.04835,7.95893 13.11761,7.7915 13.18767,7.62779 L13.40003,7.1482 C14.25772,5.27769 15.20746,4 16.0003,4 Z" }, "wall_lantern": { "path": "M21.7753,24.55 C20.4583,24.122 18.5423,24.122 17.2243,24.549 L16.1333,16.79 C18.2803,17.063 20.7192,17.063 22.8663,16.791 L21.7753,24.55 Z M25.5823,12.756 C24.0183,12.284 21.9843,12.043 19.9213,12.012 C19.4392,8.619 16.5232,6 13.00025,6 C11.45825,6 10.03525,6.508 8.87725,7.356 C8.79825,6.702 8.68525,6.089 8.53325,5.561 C8.27525,4.67 7.95625,4.165 7.62625,4.034 C7.57125,4.011 7.51225,4 7.45425,4 L5.54725,4 C5.48925,4 5.43425,4.011 5.37625,4.034 C5.03225,4.168 4.70225,4.715 4.44025,5.66 C3.85325,7.795 3.85325,11.212 4.44025,13.343 C4.70225,14.288 5.03225,14.832 5.37625,14.966 C5.43425,14.989 5.48925,15 5.54725,15 L7.45425,15 C7.51225,15 7.57125,14.989 7.62625,14.966 C7.95625,14.835 8.27525,14.33 8.53325,13.436 C8.82025,12.44 8.96825,11.148 8.99125,9.834 C9.93125,8.646 11.37025,7.866 13.00025,7.866 C15.5022,7.866 17.5852,9.669 18.0363,12.042 C16.3383,12.129 14.7122,12.363 13.41125,12.756 C10.11825,13.75 10.22425,15.332 13.56825,16.291 C13.72125,16.335 13.89825,16.366 14.0592,16.406 L15.5013,26.652 C15.6223,27.101 16.3352,27.647 17.9792,27.889 C18.4852,27.963 18.9942,28 19.5022,28 C20.0103,28 20.5182,27.963 21.0243,27.889 C22.6663,27.647 23.3433,27.098 23.4993,26.654 L24.9403,16.408 C25.1033,16.367 25.2832,16.335 25.4382,16.291 C28.7782,15.332 28.8792,13.75 25.5823,12.756 Z" }, "wall_shade": { "path": "M21.865,8.69425 C20.293,9.10125 17.711,9.10125 16.137,8.69425 C14.586,8.29325 14.634,7.65425 16.205,7.26725 C17.756,6.88525 20.239,6.88525 21.792,7.26725 C23.365,7.65425 23.415,8.29325 21.865,8.69425 Z M27.951,15.7522 L25.252,6.66325 L25.219,6.56925 C24.968,5.99825 23.743,5.45625 21.552,5.16525 C19.888,4.94525 18.197,4.94425 16.533,5.16625 C14.345,5.45625 13.123,5.99825 12.875,6.56925 L12.826,6.71625 L10.052,15.7483 C10.011,15.8763 9.987,16.0122 10.007,16.1453 C10.23,17.6193 12.903,18.8083 17.786,18.9773 C17.128,21.2952 14.997,23.0002 12.47,23.0002 C11.149,23.0002 9.935,22.5322 8.982,21.7563 C8.943,20.3243 8.799,18.9332 8.533,17.8442 C8.275,16.7922 7.956,16.1953 7.626,16.0413 C7.571,16.0122 7.512,16.0002 7.454,16.0002 L5.548,16.0002 C5.489,16.0002 5.434,16.0122 5.376,16.0413 C5.032,16.1993 4.702,16.8442 4.441,17.9622 C3.853,20.4852 3.853,24.5233 4.441,27.0422 C4.702,28.1593 5.032,28.8002 5.376,28.9592 C5.434,28.9882 5.489,29.0002 5.548,29.0002 L7.454,29.0002 C7.512,29.0002 7.571,28.9882 7.626,28.9592 C7.956,28.8042 8.275,28.2083 8.533,27.1513 C8.744,26.2882 8.877,25.2302 8.945,24.1192 C9.998,24.6792 11.197,25.0002 12.47,25.0002 C16.102,25.0002 19.142,22.4152 19.846,18.9882 C24.969,18.8672 27.77,17.6523 27.993,16.1403 C28.012,16.0103 27.988,15.8783 27.951,15.7522 Z" }, "wall_spot": { "path": "M23.3912,21.5163991 C21.4842,22.9073991 19.3302,23.1963991 18.5812,22.1623991 C17.8332,21.1273991 18.7732,19.1623991 20.6802,17.7714991 C22.5872,16.3804991 24.7412,16.0914991 25.4902,17.1244991 C26.2392,18.1604991 25.2992,20.1253991 23.3912,21.5163991 Z M27.6152,16.6014991 L18.8702,6.59460913 C17.9722,5.43562913 15.3402,6.02261913 12.99024,7.90558913 C10.63824,9.78756913 9.39525,12.5894991 10.29124,13.7484991 L11.16724,14.9994991 L8.97425,14.9994991 C8.92225,13.7894991 8.77725,12.6284991 8.53325,11.7024991 C8.27525,10.7315991 7.95525,10.1795991 7.62525,10.0375991 C7.57125,10.0115991 7.51225,9.99956913 7.45325,9.99956913 L5.54725,9.99956913 C5.48925,9.99956913 5.43425,10.0115991 5.37525,10.0375991 C5.03225,10.1835991 4.702249,10.7805991 4.44025,11.8114991 C3.85325,14.1394991 3.85325,17.8674991 4.44025,20.1923991 C4.702249,21.2233991 5.03225,21.8163991 5.37525,21.9623991 C5.43425,21.9883991 5.48925,21.9993991 5.54725,21.9993991 L7.45325,21.9993991 C7.51225,21.9993991 7.57125,21.9883991 7.62525,21.9623991 C7.95525,21.8203991 8.27525,21.2683991 8.53325,20.2933991 C8.77725,19.3683991 8.92125,18.2084991 8.97425,16.9994991 L12.56824,16.9994991 L17.5142,24.0623991 C18.6212,25.6123991 21.7802,25.1973991 24.5702,23.1373991 C27.3592,21.0773991 28.7222,18.1504991 27.6152,16.6014991 Z" }, "wall_washer": { "path": "M29.375,12.8675965 C29.901,12.7105965 30.008,12.2695965 29.61,11.8885965 L26.744,9.14459646 C26.347,8.76457646 25.59,8.57957646 25.062,8.73257646 L2.163,15.3775965 C1.635,15.5305965 1.518,15.9765965 1.903,16.3695965 L4.794,19.3095965 C5.179,19.7015965 5.926,19.8935965 6.452,19.7355965 L29.375,12.8675965 Z M0.002,15.4345965 C0.002,14.8855965 0.434,14.3095965 0.962,14.1565965 L25.479,7.05357646 C26.007,6.90057646 26.765,7.08657646 27.161,7.46757646 L31.273,11.4035965 C31.671,11.7845965 31.996,12.5455965 31.997,13.0955965 L31.9990017,15.8925965 C32,16.4425965 31.57,17.0265965 31.046,17.1905965 L6.449,24.8775965 C5.924,25.0415965 5.063,25.0445965 4.538,24.8845965 L0.957,23.7965965 C0.431,23.6365965 0,23.0555965 0,22.5055965 L0.002,15.4345965 Z" }, "plug1": { "path": "M14 0c7.732 0 14 6.268 14 14s-6.268 14-14 14S0 21.732 0 14 6.268 0 14 0ZM7 9.333a4.667 4.667 0 1 0 0 9.334 4.667 4.667 0 0 0 0-9.334Zm14 0a4.667 4.667 0 1 0 0 9.334 4.667 4.667 0 0 0 0-9.334 Z" }, "plug": { "path": "M6,15 L6,11 L5.5,11 C4.67157288,11 4,10.3284271 4,9.5 C4,8.67157288 4.67157288,8 5.5,8 L18.5,8 C19.3284271,8 20,8.67157288 20,9.5 C20,10.3284271 19.3284271,11 18.5,11 L18,11 L18,15 C18,17.7614237 15.7614237,20 13,20 L13,24 L11,24 L11,20 C8.23857625,20 6,17.7614237 6,15 Z M8,1 C8.55228475,1 9,1.44771525 9,2 L9,7 L9,7 L7,7 L7,2 C7,1.44771525 7.44771525,1 8,1 Z M16,1 C16.5522847,1 17,1.44771525 17,2 L17,7 L17,7 L15,7 L15,2 C15,1.44771525 15.4477153,1 16,1 Z" } };
var archetypes_default = archetypes;

// src/hue/icons/HueSVGIcons.js
var curPathName = new URL(import.meta.url).pathname;
var curDirname = path4.dirname(curPathName);
var iconPath = path4.join(curDirname, "../../assets", "icons");
function getArchetypePath(archetype) {
  if (!archetypes_default[archetype]) {
    console.warn("Archetype missing:", archetype, archetypes_default);
  }
  return archetypes_default[archetype]?.path || null;
}
function getArcheTypeMiniIcon(archetype = "unknown_archetype", color) {
  const archetypeSVGPath = getArchetypePath(archetype);
  if (archetypeSVGPath) {
    return `<path fill="${color}" d="${archetypeSVGPath}"/>`;
  } else {
    console.warn("***** ROOM PATH NOT FOUND ******", archetype, hueAction.device);
  }
  return "";
}

// src/utils/svg-transform.js
var import_svgson = __toESM(require_svgson_cjs(), 1);
import path5 from "path";
import fs6 from "fs";

// src/utils/Transformer.js
var camelize2 = (str) => str?.replace(/[_|-]./g, (m) => m[1].toUpperCase()) || str;
var none = "'none'";
var Transformer = class {
  targetId = "icon";
  processedIDs = /* @__PURE__ */ new Set();
  json = {};
  svg = "";
  curNodeId = null;
  dbg = () => {
  };
  //console.log.bind(console, '%c[Transformer] ', 'color:"#CCAA00";');
  constructor() {
  }
  get options() {
    return {
      transformNode: this.transformNode.bind(this),
      transformAttr: this.transformAttr.bind(this)
    };
  }
  isTargetNode(node) {
    return node?.attributes?.id == this.targetId;
  }
  isTargetNodeById(id) {
    return typeof id == "string" && id.startsWith(this.targetId);
  }
  transformNode(node) {
    this.curNodeId = camelize2(node.attributes?.id);
    if (this.isTargetNode(node)) {
      if (!node.attributes?.fill) {
        node.attributes.fill = "";
      }
    }
    this.dbg("--- node", this.curNodeId || "", node);
    return node;
  }
  transformAttr(key, value, escape, tagName) {
    this.dbg("transformAttr", this.curNodeId, tagName, key, value);
    if (this.curNodeId) {
      this.processedIDs.add(this.curNodeId);
      switch (key) {
        case "fill":
        case "stroke":
          let newValue = value;
          if (this.isTargetNodeById(this.curNodeId)) {
            newValue = "${" + this.targetId + " || this.iconColor}";
          } else {
            newValue = "${" + this.curNodeId + " || " + none + "}";
          }
          ;
          return `${key}="${newValue}"`;
      }
    }
    return `${key}="${escape(value)}"`;
  }
  transformAttrFix(key, value, escape, tagName) {
    this.dbg("transformAttr", this.targetId, this.curNodeId, tagName, key, value);
    if (this.curNodeId) {
      const camelizedNodeId = camelize2(this.curNodeId);
      const camelizedTargetId = camelize2(this.targetId);
      this.processedIDs.add(this.curNodeId);
      switch (key) {
        case "fill":
        case "stroke":
          let newValue = value;
          if (this.isTargetNodeById(this.curNodeId)) {
            newValue = "${" + camelizedTargetId + " || this.iconColor}";
          } else {
            newValue = "${" + camelizedNodeId + " || " + none + "}";
          }
          ;
          return `${key}="${newValue}"`;
      }
    }
    return `${key}="${escape(value)}"`;
  }
};

// src/utils/svg-transform.js
var createFunctionFromArray = (str, parms) => {
  try {
    return new Function(...parms, `return \`${str}\`;`);
  } catch (err) {
    console.error("createFunctionFromArray:error", { parms, str }, err);
  }
  return () => {
  };
};
var findInObj = (obj, findFn, exitOnFirstMatch = false, cb) => {
  let matches = [];
  if (findFn(obj)) {
    cb && cb(obj);
    matches.push(obj);
    if (exitOnFirstMatch) {
      return matches;
    }
  }
  for (let key in obj) {
    if (typeof obj[key] === "object") {
      matches = matches.concat(findInObj(obj[key], findFn, exitOnFirstMatch, cb));
    }
  }
  return matches;
};
var transformJSON = (json, transformer = new Transformer()) => {
  if (!json)
    return () => {
    };
  const foundIconsArray = findInObj(json, (obj) => obj?.attributes?.id == transformer.targetId, true);
  const processedIDs = foundIconsArray?.length ? foundIconsArray[0].processedIDs : [];
  transformer.svg = foundIconsArray?.length ? import_svgson.default.stringify(foundIconsArray[0], transformer.options) : "";
  transformer.json = json;
  try {
    const exec2 = createFunctionFromArray(transformer.svg, transformer.processedIDs);
    return {
      transformer,
      exec: exec2
    };
  } catch (error3) {
    console.log("svg-transform:error", typeof transformer.svg, typeof transformer.processedIDs, transformer.svg, transformer.processedIDs, transformer);
  }
  return { transformer, exec: () => {
  } };
};
var transformSVGSync = (svgFile) => {
  try {
    const filePath = path5.resolve(svgFile);
    const exists = fs6.existsSync(filePath);
    if (!exists) {
      console.error(`File ${filePath} does not exist`);
      return () => {
      };
    }
    const data2 = fs6.readFileSync(filePath, "utf8");
    return transformJSON(import_svgson.default.parseSync(data2));
  } catch (err) {
    console.error(`Unable to parse file ${svgFile}`, err);
  }
  return () => {
  };
};

// src/actions/actionIcons.js
var actionIcons = {
  AdjustBrightness: {
    icon_up: "actions/brightness-adjust/up.svg",
    icon_down: "actions/brightness-adjust/down.svg",
    keyimage: "actions/brightness-adjust/keyimage.svg"
  },
  AdjustTemperature: {
    icon_up: "actions/temperature-adjust/up.svg",
    icon_down: "actions/temperature-adjust/down.svg",
    keyimage: "actions/temperature-adjust/keyimage.svg"
  },
  CycleColor: {
    keyimage: "actions/color-cycle/keyimage.svg"
  },
  SetBrightness: {
    keyimage: "actions/brightness-set/key.svg"
  },
  SetColor: {
    keyimage: "actions/color-set/keyimage.svg"
  },
  SetScene: {
    keyimage: "actions/scene-set/keyimage.svg"
  },
  SetTemperature: {
    keyimage: "actions/temperature-set/key.svg"
  },
  ToggleAction: {
    on: "actions/onoff/on.svg",
    off: "actions/onoff/off.svg"
  },
  Device: {
    notconnected: "actions/common/deviceNotConnected.svg"
  }
};

// src/utils/DynamicIcon.js
var DynamicIcon = class {
  #iconsMap = null;
  constructor() {
    this.icons = {};
  }
  /**
   * Checks if the specified icon exists.
   * @param {string} key - The key of the icon.
   * @param {string} subkey - The subkey of the icon.
   * @returns {boolean} - Returns true if the icon exists, false otherwise.
   */
  checkIconExists(key, subkey) {
    return !!actionIcons[key] && !!actionIcons[key][subkey];
  }
  /**
   * Retrieves the icon based on the specified key and subkey.
   * @param {string} key - The key of the icon.
   * @param {string} subkey - The subkey of the icon.
   * @returns {Function} - Returns the icon function.
   */
  getIcon(key, subkey) {
    if (!this.checkIconExists(key, subkey)) {
      console.warn("Dynamic Icons: Invalid key or subkey", key, subkey);
      return () => {
      };
    }
    if (!this.icons[key]) {
      this.icons[key] = {};
    }
    if (!this.icons[key][subkey]) {
      this.icons[key][subkey] = transformSVGSync(actionIcons[key][subkey]).exec;
    }
    return this.icons[key][subkey];
  }
  /**
   * Returns the icon function for a dynamic icon or an empty function
   * if there was an error or the icon does not exist.
   * @property {string} AdjustBrightness.icon_up - The icon for increasing brightness.
   * @property {string} AdjustBrightness.icon_down - The icon for decreasing brightness.
   * @property {string} AdjustBrightness.keyimage - The key image for adjust brightness action.
   * @property {string} AdjustTemperature.icon_up - The icon for increasing temperature.
   * @property {string} AdjustTemperature.icon_down - The icon for decreasing temperature.
   * @property {string} AdjustTemperature.keyimage - The key image for adjust temperature action.
   * @property {string} CycleColor.keyimage - The key image for cycle color action.
   * @property {string} SetBrightness.keyimage - The key image for set brightness action.
   * @property {string} SetColor.keyimage - The key image for set color action.
   * @property {string} SetScene.keyimage - The key image for set scene action.
   * @property {string} SetTemperature.keyimage - The key image for set temperature action.
   * @property {string} ToggleAction.on - The icon for the "on" state of the toggle action.
   * @property {string} ToggleAction.off - The icon for the "off" state of the toggle action.
   */
  get(what) {
    if (typeof what !== "string" || what.length < 3 || what.indexOf(".") === -1) {
      console.error("Invalid argument type. Expected string.");
      return () => {
      };
    }
    const [key, subkey] = what.split(".");
    return this.getIcon(key, subkey);
  }
  /**
   * Retrieves all the icons as a map.
   * @returns {Map} - Returns a map of all the icons.
   */
  get all() {
    if (this.#iconsMap === null)
      this.makeAll();
    return this.#iconsMap;
  }
  get iconsMap() {
    if (this.#iconsMap === null)
      this.makeAll();
    return this.#iconsMap;
  }
  /**
   * Creates a map of all the icons.
   */
  makeAll() {
    this.#iconsMap = new Map(
      Object.entries(actionIcons).map(([key, value]) => {
        console.log("dynamicIcon:makeAll", key, value);
        return [key, Object.entries(value).reduce((acc, [k, v]) => {
          return Object.assign(acc, { [k]: transformSVGSync(v).exec });
        }, {})];
      })
    );
  }
};
var dynamicIcon = new DynamicIcon();

// src/constants.js
var notConnected = "actions/common/notConnected.svg";
var settingsTransferIcon = "actions/common/settingsTransfer.svg";
var settingsTransferIcon2 = "actions/common/settingsTransfer2.svg";
var settingsTranferIconDone = "actions/common/settingsTransferDone.svg";
var connectedIcon = "actions/common/connected.svg";
var notConnectedIcon = "actions/common/notConnected.svg";
var noBridge = "actions/common/nobridge.svg";
var ICONS = {
  notConnected,
  settingsTransferIcon,
  settingsTransferIcon2,
  settingsTranferIconDone,
  connectedIcon,
  notConnectedIcon,
  noBridge
};

// src/hue/icons/SVGIcon.js
var KEYICON = {
  actionOnColor: "#000",
  darkColor: "#888",
  lightColor: "#FFF"
};
var prefix = "data:image/svg+xml;,";
var notconnected = ` <g fill="none" fill-rule="nonzero">
<path fill="#230000" d="M0 0h144v144H0z"/>
<path fill="#FFF" d="M67.2 63.8a1.196 1.196 0 0 1 1.2 1.2c0 .307-.117.614-.352.848l-7.25 7.252 9.102 9.103 7.252-7.251a1.196 1.196 0 0 1 1.696 0 1.196 1.196 0 0 1 0 1.697l-7.25 7.251 2.75 2.752a1.196 1.196 0 0 1 0 1.697l-6.39 6.39a13.744 13.744 0 0 1-8.585 3.992 13.77 13.77 0 0 1-10.144-3.263l-8.18 8.18a1.196 1.196 0 0 1-1.698 0 1.196 1.196 0 0 1 0-1.696l8.181-8.181a13.77 13.77 0 0 1-3.263-10.144 13.744 13.744 0 0 1 3.992-8.585l6.39-6.39a1.196 1.196 0 0 1 1.698 0l2.751 2.75 7.251-7.25c.235-.235.542-.352.849-.352Zm-11.7 7.397-5.542 5.542a11.258 11.258 0 0 0-3.316 8.142c.037 2.913 1.19 5.853 3.497 8.161a11.365 11.365 0 0 0 8.061 3.339c2.918 0 5.835-1.113 8.061-3.339l5.542-5.542L55.5 71.197ZM102.8 39a1.196 1.196 0 0 1 1.2 1.2c0 .307-.117.614-.352.849l-8.18 8.18a13.77 13.77 0 0 1 3.263 10.144 13.744 13.744 0 0 1-3.992 8.585l-3.845 3.845a4.785 4.785 0 0 1-3.394 1.406 4.786 4.786 0 0 1-3.394-1.406l-12.91-12.909a4.785 4.785 0 0 1-1.405-3.394c0-1.229.469-2.457 1.406-3.394l3.845-3.845a13.743 13.743 0 0 1 8.585-3.992 13.77 13.77 0 0 1 10.144 3.263l8.18-8.18c.235-.235.542-.352.85-.352Zm-18 7.619a11.365 11.365 0 0 0-8.061 3.339l-3.845 3.845a2.393 2.393 0 0 0-.703 1.697c0 .614.234 1.228.703 1.697l12.909 12.909a2.391 2.391 0 0 0 1.697.703c.614 0 1.229-.235 1.697-.704l3.845-3.844a11.259 11.259 0 0 0 3.316-8.142c-.037-2.913-1.19-5.853-3.497-8.161a11.364 11.364 0 0 0-8.061-3.34Z"/>
</g>`;
var deviceNotConnectedIconFn = dynamicIcon.get("Device.notconnected");
var SVGIcon = class {
  rgbColorDark = "#000000";
  rgbColorLight = "#000066";
  #baseColor = "#FF0000";
  settingsTransferCount = 0;
  value = "";
  constructor(action) {
    this.action = action;
    this.titleParameters = {};
    const dbgname = `${this.constructor.name}`;
    this.dbg = dbgConsole(dbgname, "#FF9900");
    this.dbgerr = dbgConsole(`${dbgname}::ERROR`, "#FF9900", "error");
    this.sliderValue = -1;
    this.setOpacityForIcon = 1;
    this.baseColor = "#FFE082";
    this.iconColor = "#FFF";
    this.keyIcon = "";
    this.isTemperature = false;
    this.dontMoveIcon = ["CycleColorAction", "ToggleAction", "SetSceneAction", "SetColorAction"].includes(this.action.constructor.name);
    this.private = plugin_default.config.private || {};
    this.config = plugin_default.config.SVGIcon || {};
    this.textPosition = this.config.textPosition || 104;
    this.showDebugColors = this.config.showDebugColors || false;
    this.showSceneColorTags = this.config.showSceneColorTags || false;
    this.fontSize = this.config.fontSize || 36;
    this.fontWeight = this.config.fontWeight || "bold";
    this.miniIconPosition = typeof this.config.hueMiniIconPosition == "string" ? this.config.hueMiniIconPosition : `8 8`;
    this.sliderTop = this.config.sliderTop || 120;
    this.suffixForIcon = this.config.suffixForIcon?.length ? this.config.suffixForIcon : "";
    this.isTitleShown = false;
    if (this.config.hasOwnProperty("actionOnColor")) {
      KEYICON.actionOnColor = this.config.actionOnColor;
    }
    this.connected = true;
  }
  setValue(value, suffix) {
    this.value = (value > 0 ? "+" : "") + (value || "") + (suffix?.length || this.suffixForIcon || "");
  }
  set baseColor(color) {
    if (!color || color.length < 4)
      return;
    this.#baseColor = color;
    this.rgbColorDark = chroma_js_default(color).darken(0.3);
    this.rgbColorLight = chroma_js_default(color).brighten(0.3);
  }
  get baseColor() {
    return this.#baseColor;
  }
  get svg() {
    if (this.action.hue.settingsTransfer) {
      if (this.action.hue.settingsTransfer.done === true) {
        return ICONS.settingsTranferIconDone;
      } else {
        this.settingsTransferCount++;
        if (this.settingsTransferCount % 2 == 0) {
          return ICONS.settingsTransferIcon2;
        }
        return ICONS.settingsTransferIcon;
      }
    }
    this.connected = this.action.isBridgeConnected();
    if (!this.connected) {
      return ICONS.notConnected;
    }
    const colorBrightnessThreshold = 50;
    let archetypeMiniIcon = "";
    let miniIconOpacity = 0.7;
    let keyOpacity = 1;
    let iconOpacity = 1;
    const defaultOpacity = 0.7;
    let topColor = "#212020";
    let bottomColor = "#424040";
    let bri = getBrightnessFromHexColor(this.#baseColor);
    const settings = this.action.settings || {};
    const useColor = settings.useColor !== false;
    const type = settings.type;
    const actionColors = this.action.colors || [];
    let showColorTags = actionColors.length > 0 && this.action.showColorTags && settings.showColorTags !== false;
    if (settings.scene?.length > 0 && !this.showSceneColorTags) {
      showColorTags = false;
    }
    let isOn = this.action.device?.isOnState;
    if (!isOn) {
      this.iconColor = KEYICON.darkColor;
    } else {
      this.iconColor = bri > colorBrightnessThreshold ? isOn ? KEYICON.actionOnColor : KEYICON.darkColor : KEYICON.lightColor;
      topColor = this.rgbColorLight;
      bottomColor = this.rgbColorDark;
    }
    if (!useColor) {
      topColor = "#979797";
      bottomColor = "#363434";
      keyOpacity = isOn ? 1 : defaultOpacity;
    }
    if (this.setOpacityForIcon === true) {
      iconOpacity = isOn ? 1 : defaultOpacity;
    }
    let gradientType = "a";
    if (["room", "grouped_light", "group", "zone"].includes(type)) {
      gradientType = "group";
    }
    let clrs = "";
    let gradientColors = "";
    if (actionColors.length === 0) {
      gradientColors = `<stop stop-color="${topColor}" offset="0%"></stop><stop stop-color="${bottomColor}" offset="100%"></stop>`;
    }
    if (actionColors.length > 0) {
      const gradientOffset = actionColors.length > 1 ? Math.ceil(100 / (actionColors.length - 1)) : 100;
      const gradientOpacity = isOn ? 0.9 : 0.3;
      const tmpBrightnessesArr = [];
      actionColors.forEach((col, i) => {
        tmpBrightnessesArr.push(getBrightnessFromHexColor(col));
        gradientColors += `<stop stop-color="${col}" offset="${Math.min(i * gradientOffset, 100)}%" stop-opacity="${gradientOpacity}"></stop>
`;
      });
      const mid = Math.floor(tmpBrightnessesArr.length / 2);
      bri = tmpBrightnessesArr[mid];
      if (isOn) {
        if (tmpBrightnessesArr.length > 3) {
          const avg = tmpBrightnessesArr.reduce((a, b) => a + b, 0) / tmpBrightnessesArr.length;
          this.iconColor = bri > colorBrightnessThreshold && avg > colorBrightnessThreshold - 5 ? isOn ? KEYICON.actionOnColor : KEYICON.darkColor : KEYICON.lightColor;
        } else {
          this.iconColor = bri > colorBrightnessThreshold - 10 ? isOn ? KEYICON.actionOnColor : KEYICON.darkColor : KEYICON.lightColor;
        }
      }
    }
    let showArchetype = true;
    if (this.config.hasOwnProperty("showArchetype")) {
      showArchetype = this.config.showArchetype;
    } else {
      showArchetype = settings?.showArchetype !== false;
    }
    const showMiniSlider = settings?.showMiniSlider !== false;
    if (showArchetype) {
      archetypeMiniIcon = getArcheTypeMiniIcon(this.action?.device?._archetype, this.iconColor);
    }
    let deviceConnected = this.action?.device?.connected ? "" : deviceNotConnectedIconFn(this.iconColor);
    const isTitleShown = this.titleParameters?.showTitle === true && this.title.length > 0;
    const fontSize = isTitleShown ? Math.round(this.titleParameters.fontSize * 1.4) : 0;
    if (showColorTags) {
      if (actionColors.length > 0) {
        const createTile = (col, i) => {
          const tile = 24;
          const offs = 26;
          const o = Math.floor(offs / 2);
          const w = Math.floor(144 - tile / 2);
          const itemsPerLine = Math.floor(w / o);
          const left = i % itemsPerLine;
          const top = Math.floor(i / itemsPerLine) + 1;
          return ` <circle fill="black" cx="${left * o + 16}" cy="${146 - top * offs}" r="13" stroke="black" stroke-width="2"/>
                    <circle fill="${col}" cx="${left * o + 16}" cy="${144 - top * offs}" r="12" stroke="white" stroke-width="2"/>`;
        };
        let opacity = isOn ? 1 : 0.7;
        const tagsOffs = isTitleShown && this.titleParameters.titleAlignment === "bottom" ? -fontSize : 0;
        clrs = `<g transform="translate(0 ${tagsOffs})" opacity="${opacity}">` + this.action.colors.map(createTile).join("") + "</g>";
      }
    }
    let bottomOffs = 120;
    let topOffs = 0;
    let textOffs = this.textPosition;
    let miniIconPosition = this.miniIconPosition;
    let connectIconPosition = "112 8";
    if (isTitleShown) {
      bottomOffs = this.titleParameters.titleAlignment === "bottom" ? bottomOffs - fontSize + 1 : bottomOffs;
      switch (this.titleParameters.titleAlignment) {
        case "top":
          textOffs += Math.floor(fontSize / 3);
          topOffs += 8;
          break;
        case "middle":
          textOffs += Math.floor(fontSize / 2);
          break;
        case "bottom":
          textOffs -= 8;
          break;
      }
    }
    let slider = "";
    let textValue = "~";
    if (this.action?.device?.connected) {
      textValue = this.value;
      slider = showMiniSlider && fontSize < 21 && this.sliderValue > -1 ? `<g id="slider" transform="translate(22, ${isTitleShown ? bottomOffs : this.sliderTop})">
            <rect id="Rectangle" fill="url(#${this.isTemperature ? "temperatureGradient" : "sliderGradient"})" x="0" y="0" width="100" height="8" rx="4"></rect>
            <rect id="Rectangle" fill="${this.iconColor}" x="0" y="0" width="${this.sliderValue}" height="8" rx="4"></rect>
        </g>` : "";
    }
    const dbgSize = {
      left: 144 - 36,
      width: 30,
      height: 30,
      offsetHeight: 36
    };
    const showDebugColors = this.showDebugColors !== true ? "" : `
        <rect fill="white" x="${dbgSize.left - 4}" y="0" width="${dbgSize.width + 8}" height="144"></rect>
        <rect fill="${this.iconColor}" x="${dbgSize.left}" y="2" width="${dbgSize.width}" height="${dbgSize.height}" rx="4"></rect>
        <rect fill="${topColor}" x="${dbgSize.left}" y="${dbgSize.offsetHeight}" width="${dbgSize.width}" height="${dbgSize.height}" rx="4"></rect>
        <rect fill="${bottomColor}" x="${dbgSize.left}" y="${dbgSize.offsetHeight * 2}" width="${dbgSize.width}" height="${dbgSize.height}" rx="4"></rect>
        `;
    const iconBody = this.connected ? `<path fill="url(#${gradientType})" d="M0 0h144v144H0z"/>` : `<path fill="black" opacity=".5" d="M0 0h144v144H0z"/>`;
    const basesvg = `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144">
<defs>
<linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="a">
<stop stop-color="${topColor}" offset="0%"></stop>
<stop stop-color="${bottomColor}" offset="100%"></stop>
</linearGradient>
<linearGradient x1="0%" y1="50%" x2="100%" y2="50%" id="group">
${gradientColors}
</linearGradient>
 <linearGradient x1="0%" y1="50%" x2="100%" y2="50%" id="sliderGradient">
    <stop stop-color="#333333" offset="0%"></stop>
    <stop stop-color="#CCCCCC" offset="100%"></stop>
</linearGradient>
<linearGradient x1="0%" y1="50%" x2="100%" y2="50%" id="temperatureGradient">
    <stop stop-color="#476394" offset="0%"></stop>
    <stop stop-color="#ffe082" offset="100%"></stop>
</linearGradient>
</defs>
<g opacity="${keyOpacity}">
${iconBody}
<g opacity="${miniIconOpacity}"  transform="translate(${miniIconPosition})">
${archetypeMiniIcon}
</g>
<g transform="translate(0 ${topOffs})" opacity="${iconOpacity}">
${typeof this.keyIcon === "function" ? this.keyIcon(this.iconColor) : this.keyIcon}
</g>
${clrs}
${slider}
${this.textPosition > -1 ? `<text fill="${this.iconColor}"  text-anchor="middle" font-weight="${this.fontWeight}" font-size="${this.fontSize}" x="72" y="${textOffs}">${textValue}</text>` : ""}
<g>
${deviceConnected}
</g>
${this.connected ? "" : notconnected}
</g>
${showDebugColors}
</svg>`;
    this.unencodedSVG = basesvg;
    return prefix + encodeURIComponent(basesvg);
  }
};

// src/actions/StreamDeckAction.js
import { isDeepStrictEqual } from "node:util";
var StreamDeckAction = class extends EventEmitter11 {
  dbg = () => {
  };
  #sd = $SD;
  context;
  payload = {};
  defaults = {};
  settings = {};
  isEncoder = false;
  name = "";
  uuid = "";
  state = 0;
  initialized = false;
  icon = null;
  title = "";
  constructor(args) {
    const { context, payload, uuid, dbgColor, defaults: defaults8 } = args;
    super();
    this.setMaxListeners(100);
    this.name = this.constructor.name;
    QuickLogger.applyLogger(this, `${this.name} ${context}`, dbgColor || randomColor());
    this.context = context;
    this.payload = payload;
    this.defaults = defaults8 || {};
    this.uuid = uuid;
    this.isEncoder = payload?.controller === "Encoder";
    this.isInMultiAction = payload?.isInMultiAction;
    this.settings = { ...{}, ...defaults8, ...payload.settings };
    this.debounceSetImage = debounce((fn) => {
      if (typeof fn === "function") {
        fn();
      }
    }, 120, true, "debounceSetImage");
    if (!isDeepStrictEqual(this.settings, payload.settings)) {
      this.saveSettings();
    }
    if (defaults8?.noIcon !== true) {
      this.icon = new SVGIcon(this);
    }
    this.initialized = true;
  }
  get streamDeck() {
    return this.#sd;
  }
  setImage(imgUrlOrNull) {
    if (this.isEncoder)
      return;
    this.debounceSetImage(() => {
      this.#sd.setImage(this.context, imgUrlOrNull);
    });
  }
  exportIcon() {
    if (this.icon) {
      const content = this.icon.unencodedSVG;
      const folder = "com.elgato.philipshue.icons/";
      const fileName = `${folder}${this.name}-${this.context}-${Date.now()}.svg`;
      QuickLogger.writeFile(fileName, content, (response) => {
        if (response.ok) {
          setTimeout(() => {
            openFolder(response.path);
          }, 400);
        }
      });
    }
  }
  setDebouncedImage(imgUrlOrNull) {
    this.#sd.setImage(this.context, imgUrlOrNull);
  }
  setTitle(title = "") {
    this.#sd.setTitle(this.context, title);
  }
  setState(stateAsNumber = 0) {
    this.state = typeof stateAsNumber === "number" && !isNaN(stateAsNumber) ? stateAsNumber : 0;
    this.#sd.setState(this.context, stateAsNumber);
  }
  setFeedback(feedback = {}) {
    if (this.isEncoder) {
      this.#sd.setFeedback(this.context, feedback);
    }
  }
  setFeedbackLayout(feedbackLayout = {}) {
    if (this.isEncoder) {
      this.#sd.setFeedbackLayout(this.context, feedbackLayout);
    }
  }
  willDisappear() {
    this.dbg("willDisappear:", this.context);
  }
  keyDown({ context, payload }) {
  }
  // keyUp({ context, payload }) {
  //     this.dbg('keyUp:', this.context, { context, payload, settings: this.settings });
  // }
  // dialRotate({ context, payload }) {
  //     this.dbg('dialRotate:', this.context, { context, payload });
  // }
  // dialUp({ context, payload }) {
  //     this.dbg('dialUp:', this.context, { context, payload });
  // }
  // dialDown({ context, payload }) {
  //     this.dbg('dialDown:', this.context, { context, payload });
  // }
  touchTap({ context, payload }) {
    console.log("[TouchTap]", { context, payload });
    if (this.dialUp) {
      this.dialUp({ context, payload });
    }
  }
  didReceiveSettings({ context, payload }) {
    this.dbg(">> SDA::didReceiveSettings:", { context, payload });
    if (!payload?.settings)
      return;
    this.settings = payload?.settings || {};
  }
  titleParametersDidChange({ context, payload }) {
    this.payload.titleParameters = payload?.titleParameters || {};
    this.title = payload?.title;
    if (this.icon) {
      this.icon.title = payload?.title;
      this.icon.titleParameters = payload?.titleParameters || {};
    }
    return false;
  }
  // propertyInspectorDidAppear({ context, payload }) {
  //     this.dbg('propertyInspectorDidAppear:', this.context, { context, payload });
  // };
  // propertyInspectorDidDisappear({ context, payload }) {
  //     this.dbg('propertyInspectorDidDisappear:', this.context, payload);
  // }
  // sendToPlugin(context, payload) {
  //     this.dbg('sendToPlugin:', this.context, context, payload);
  // }
  sendToPropertyInspector(context, payload) {
    this.#sd.sendToPropertyInspector(context, payload);
  }
  showAlert() {
    this.#sd.showAlert(this.context);
  }
  saveSettings(immediateUpdate = false) {
    this.#sd.setSettings(this.context, this.settings);
  }
};

// src/actions/PhilipsHueAction.js
var noop = () => {
};
var PhilipsHueAction = class extends StreamDeckAction {
  property = "";
  bridge = null;
  _device = null;
  // lights = [];
  hue = $PhilipsHue;
  iconColor = "#FFF";
  listeners = [];
  updates = [];
  ICONS = ICONS;
  updateLock = false;
  // boundUpdate = this._onUpdated.bind(this);
  action_initialized = false;
  constructor(...args) {
    super(...args);
    this.hue.using(this).on(MESSAGES.cachesDidUpdate, this.cachesDidUpdate).on(MESSAGES.deviceStateDidChange, this.deviceStateDidChange).on(MESSAGES.deviceStateWillChange, this.deviceStateWillChange || noop).on(MESSAGES.bridgeConnectionDidChange, this.bridgeConnectionDidChange).on(MESSAGES.deviceConfigurationChanged, this.deviceConfigurationChanged);
    this.hue.registerKey(this);
    this.setupUpdateLock("light");
    setImmediate(() => {
      this.init(false);
      this.action_initialized = true;
    });
  }
  get device() {
    return this._device;
  }
  set device(device2) {
    if (!device2) {
      this.dbgerr("set device: no device", device2);
      return;
    }
    if (!(device2 instanceof PhilipsHueResource)) {
      this.dbgerr("set device: not a PhilipsHueResource", device2);
      return;
    }
    this._device = device2;
  }
  get id() {
    return this.settings.id;
  }
  get type() {
    if (!this.settings.type) {
      if (device) {
        this.settings.type = this.device?.type;
      } else if (this.settings.id) {
        const device2 = this.hue.find(this.settings.id);
        if (device2) {
          this.settings.type = device2.type;
        }
      }
    }
    return this.settings.type;
  }
  updateResource(data2) {
    this.hue.stats.updateResource++;
    console.log("updateResource:", this.hue.stats.updateResource, this.context, data2.id);
  }
  init() {
    this.convertSettings();
    this.verifyActionProperties(this.bridge, false);
  }
  willDisappear() {
    this.hue.removeListenersCreatedBy(this);
    this.hue.cache.removeListenersCreatedBy(this);
    this.removeListeners();
    this.hue.unregisterKey(this);
    this.dbg("willDisappear:registeredKeys.length:", this.hue.registeredKeys.length);
  }
  removeListeners() {
    this.listeners.forEach((listener) => {
      if (typeof listener == "function")
        listener();
    });
    this.listeners = [];
  }
  // _onUpdated() {
  //     this.dbg("BOUNDUPDATE: ", this.settings.id, this.device?.id, this.device);
  // }
  /**
   * setupUpdateLock
   * setting and re-setting the update lock helps to prevent multiple updates in a short time
   * 
   * and prevents flickering of the Stream Deck keys
   */
  setupUpdateLock(type) {
    const delay = type == "light" ? 1080 : 1800;
    this.resetUpdateLock = debounce((fn) => {
      this.updateLock = false;
      if (typeof fn === "function") {
        fn();
      }
    }, delay, false, "resetUpdateLock");
  }
  isBridgeConnected() {
    return this.bridge?.connected;
  }
  /**
   * Handles the case when the Philips Hue is not connected/paired.
   * in case when there is no paired bridge connected and the user
   * drags the action to the canvas, then show the not connected icon
   */
  notConnected() {
    if (this.icon && !this.isEncoder) {
      this.setImage(this.icon.svg);
    }
  }
  bridgeConnectionDidChange({ bridge, connected }) {
    this.hue.stats.bridgeConnectionDidChangeTotal++;
    if (!bridge)
      return;
    if (bridge.id !== this.settings.bridge)
      return;
    this.hue.stats.bridgeConnectionDidChange++;
    if (connected) {
      this.init();
    } else {
      this.notConnected();
    }
  }
  deviceStateWillChange(device2, changes) {
  }
  // deviceConfigurationChanged(params) {
  deviceStateDidChange({ bridge, type, id, state }) {
    this.dbg("deviceStateDidChange:-->> fallback", this.context, this.settings);
  }
  cachesDidUpdate(obj = {}) {
    if (!obj.bridge)
      return;
    if (this.settings.bridge !== obj.bridge.id) {
      return false;
    }
    this.hue.stats.cachesDidUpdate++;
    return this.verifyActionProperties(obj.bridge);
  }
  updateCache(obj) {
    const { bridge, connected, data: data2 } = obj;
    console.log("+++++++ updateCache:cachesDidUpdate:", this.settings.id, this.name);
  }
  ///TODO: +++andy verify and improve here - this needs an overhaul
  verifyActionProperties(bridge, preventUpdate = false) {
    this.hue.stats.verifyActionProperties++;
    if (!this.hue.hasBridges()) {
      if (this.action_initialized) {
        this.dbgerr("verifyActionProperties: hue has no bridges");
      }
      this.notConnected();
      return false;
    }
    ;
    const lastChanged = this.hue.getLastChanged();
    if (!bridge) {
      if (!this.settings.hasOwnProperty("bridge") && lastChanged?.bridge) {
        this.settings.bridge = lastChanged.bridge;
        console.log("prepare::verifyActionProperties: bridge from lastChanged", this.settings.bridge, lastChanged);
      }
      ;
      bridge = this.hue.getBridgeWithId(this.settings.bridge);
      if (!bridge) {
        this.notConnected();
        return false;
      }
      ;
    }
    ;
    if (this.settings.bridge !== bridge.id)
      return false;
    if (this.bridge !== bridge) {
      this.bridge = bridge;
    }
    ;
    if (!this.isBridgeConnected()) {
      if (this.icon) {
        this.icon.connected = false;
      }
      return;
    }
    if (!this.settings.hasOwnProperty("id") && lastChanged?.id) {
      this.settings.id = lastChanged.id;
      this.dbg("prepare::verifyActionProperties: id from lastChanged", this.settings.id, lastChanged);
    }
    ;
    const device2 = this.hue.find(this.settings.id);
    if (!device2) {
      this.dbg("verifyActionProperties : device not found", this.settings.id, this.settings.bridge);
      return false;
    } else if (device2 !== this.device) {
      this.device = device2;
    }
    ;
    if (preventUpdate !== true) {
      this.update && this.update();
    }
    return true;
  }
  /**
   * 
   * @param {*} param0 
   * @returns 
   * 
   * Perform various checks,  if the current action is affected by the change
   * 
   * incoming state/device is a light or group
   * 
   * This action's settings / device:
   * light:
   * check if ids match (and device is a light - should be implicit, if ids match)
   * 
   * group:
   * check if ids match
   * 
   * room or zone
   * check if the devices grouped_light matches with the incoming group's id
   * 
   * scene
   * check if the devices grouped_light matches with the incoming group's id
   */
  processInComingStateChange({ device: device2, id, log: log3 = false }) {
    if (!device2)
      return false;
    if (device2.id == this.settings.id) {
      if (log3)
        this.dbg("stateChange : settings id matches", this.title, device2.type, id);
      return true;
    }
    if (device2.type == "zigbee_connectivity" && device2._owner?.services?.find((s) => s.rid == this.settings.id)) {
      return true;
    }
    if (this.settings.type == "light") {
      return false;
    }
    if (device2.id == this.device?.target.id) {
      if (log3)
        this.dbg("stateChange : target id matches", this.title, id, device2.id);
      return true;
    }
    return false;
  }
  didReceiveSettings({ context, payload }) {
    super.didReceiveSettings({ context, payload });
    this.convertSettings();
    this.verifyActionProperties();
  }
  deviceConfigurationChanged({ property, value }) {
    this.verifyActionProperties();
  }
  handleAltKey(payload, privateProp, property, value) {
    const conf = plugin_default.config.set(privateProp, value);
    console.log("new conf", privateProp, conf, conf.get(privateProp));
    process.nextTick(() => {
      this.hue?.registeredKeys.forEach((k) => {
        k.settings[property] = payload?.value;
      });
      this.hue.emit(MESSAGES.deviceConfigurationChanged, { property, value });
    });
  }
  handleShiftKey(payload, privateProp, property, value) {
    const conf = plugin_default.config.removeProp(privateProp);
    console.log("new conf", privateProp, conf, conf.get(privateProp));
  }
  sendToPlugin({ context, payload }) {
    if (!payload)
      return console.log("PHA::sendToPlugin: missing payload", payload);
    const { property, value } = payload;
    const allow = ["restart", "exportIcon", "bridgeAdded", "globalSettingsChanged", "discoverBridges", "checkBridgeIP", "pairBridge", "toggleActivateSettingsTransfer", "activateSettingsTransfer", "deActivateSettings"].includes(payload?.piEvent);
    if (!allow) {
      if (!property || value == void 0) {
        if (value == void 0)
          console.log("PHA::sendToPlugin: missing value", payload);
        return console.log("PHA::sendToPlugin: missing property", payload);
      }
    }
    console.log("++++PHA::sendToPlugin:", payload.piEvent, property, value);
    const privateProp = `private.${payload.property}`;
    switch (payload.piEvent) {
      case "altKey":
        this.handleAltKey(payload, privateProp, property, value);
        break;
      case "shiftKey":
        this.handleShiftKey(payload, privateProp, property, value);
        break;
      case "discoverBridges":
        this.hue.discoverBridges();
        break;
      case "toggleActivateSettingsTransfer":
        this.hue.toggleActivateSettingsTransfer();
        break;
      case "activateSettingsTransfer":
        this.hue.activateSettingsTransfer();
        break;
      case "deActivateSettingsTransfer":
        this.hue.deActivateSettingsTransfer();
        break;
      case "globalSettingsChanged":
        this.streamDeck.getGlobalSettings();
        break;
      case "checkBridgeIP":
        // Check if bridge exists at IP using backend (bypasses SSL)
        Logger2.dbg('[BackendCheck] checkBridgeIP request received for IP:', payload.ip);
        (async () => {
          const checkIp = payload.ip;
          const checkId = payload.checkId;
          
          try {
            Logger2.dbg('[BackendCheck] Calling Discovery_default.getBridgeConfig...');
            const config = await Discovery_default.getBridgeConfig(checkIp);
            Logger2.dbg('[BackendCheck] getBridgeConfig returned:', JSON.stringify(config));
            
            if (config && config.bridgeid) {
              // Bridge found
              Logger2.dbg('[BackendCheck] ✓ Bridge found! ID:', config.bridgeid);
              this.sendToPropertyInspector(context, {
                event: 'bridgeCheckResult',
                checkId: checkId,
                success: true,
                data: config
              });
            } else {
              // Bridge not found
              Logger2.dbgerr('[BackendCheck] ✗ No valid config returned - empty object');
              this.sendToPropertyInspector(context, {
                event: 'bridgeCheckResult',
                checkId: checkId,
                success: false,
                error: 'Bridge not reachable'
              });
            }
          } catch (error) {
            Logger2.dbgerr('[BackendCheck] Exception:', error.message);
            this.sendToPropertyInspector(context, {
              event: 'bridgeCheckResult',
              checkId: checkId,
              success: false,
              error: error.message || 'Connection failed'
            });
          }
        })();
        break;
      case "pairBridge":
        // Pair with bridge using backend
        (async () => {
          const pairIp = payload.ip;
          const pairBridgeId = payload.bridgeId;
          const pairId = payload.pairId;
          const protocol = payload.protocol || 'https';
          
          try {
            const https = await import('https');
            const pairData = JSON.stringify({ devicetype: 'stream_deck' });
            
            const options = {
              hostname: pairIp,
              port: protocol === 'https' ? 443 : 80,
              path: '/api',
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(pairData)
              },
              rejectUnauthorized: false, // Still false for pairing (Phase 2), but we capture the cert
              timeout: 5000
            };
            
            const req = https.request(options, (res) => {
              let responseData = '';

              // Phase 2: Capture Certificate Fingerprint
              let certFingerprint = null;
              if (protocol === 'https') {
                  const cert = res.socket.getPeerCertificate();
                  if (cert) {
                      certFingerprint = getCertificateHash(cert);
                      console.log(`[SecurePairing] Captured Certificate Hash for ${pairIp}: ${certFingerprint}`);
                  }
              }
              
              res.on('data', (chunk) => {
                responseData += chunk;
              });
              
              res.on('end', () => {
                try {
                  const data = JSON.parse(responseData);
                  
                  if (Array.isArray(data) && data[0]) {
                    if (data[0].success) {
                      // Pairing successful
                      this.sendToPropertyInspector(context, {
                        event: 'pairBridgeResult',
                        pairId: pairId,
                        success: true,
                        username: data[0].success.username,
                        bridgeId: pairBridgeId,
                        ip: pairIp,
                        certificateFingerprint: certFingerprint // Send fingerprint back to PI (optional) or store later
                      });
                    } else if (data[0].error) {
                      // Error from bridge
                      const errorMsg = data[0].error.description || 'Unknown error';
                      this.sendToPropertyInspector(context, {
                        event: 'pairBridgeResult',
                        pairId: pairId,
                        success: false,
                        error: errorMsg,
                        needsButton: errorMsg.includes('link button')
                      });
                    }
                  }
                } catch (parseError) {
                  this.sendToPropertyInspector(context, {
                    event: 'pairBridgeResult',
                    pairId: pairId,
                    success: false,
                    error: 'Invalid response'
                  });
                }
              });
            });
            
            req.on('error', (error) => {
              this.sendToPropertyInspector(context, {
                event: 'pairBridgeResult',
                pairId: pairId,
                success: false,
                error: error.message || 'Connection failed'
              });
            });
            
            req.on('timeout', () => {
              req.destroy();
              this.sendToPropertyInspector(context, {
                event: 'pairBridgeResult',
                pairId: pairId,
                success: false,
                error: 'Request timeout'
              });
            });
            
            req.write(pairData);
            req.end();
          } catch (error) {
            this.sendToPropertyInspector(context, {
              event: 'pairBridgeResult',
              pairId: pairId,
              success: false,
              error: error.message || 'Failed to create request'
            });
          }
        })();
        break;
      case "bridgeAdded":
        if (!value)
          return;
        if (value.hasOwnProperty("ip") && value.hasOwnProperty("id") && value.hasOwnProperty("username")) {
          // Phase 2: Store Certificate Fingerprint
          if (value.certificateFingerprint) {
             value = storeCertificateFingerprint(value, value.certificateFingerprint);
             console.log(`[SecurePairing] Storing fingerprint for bridge ${value.id}: ${value.certificateFingerprint}`);
          }

          this.hue.addBridge(value);
          if (this.hue.globalSettings.hasOwnProperty("bridges") === false) {
            this.hue.globalSettings.bridges = {};
          }
          this.hue.globalSettings.bridges[value.id] = value;
          this.hue.updateBridgeConnections(true);
        } else {
          this.dbg("bridgeAdded: invalid bridge", value);
        }
        break;
      case "exportIcon":
        this.exportIcon();
        break;
      case "restart":
        this.hue.restart();
        break;
      default:
        break;
    }
  }
  propertyInspectorDidAppear({ context }) {
    this.hue._propertyInspectorContext = context;
    const payload = this.hue.sendToPropertyInspector();
    this.sendToPropertyInspector(context, payload);
    return;
  }
  propertyInspectorDidDisappear({ context }) {
    this.hue._propertyInspectorContext = null;
  }
  titleParametersDidChange({ context, payload }) {
    super.titleParametersDidChange({ context, payload });
    if (this.initialized === true && this.device && !this.isEncoder) {
      this.setImage(this.icon.svg);
    }
  }
  pushUpdate(time, when, state, id) {
    const delta = this.updates.length ? time - this.updates[this.updates.length - 1].time : 0;
    this.updates.push({ time, when, delta, state, id });
  }
  convertOldLightId() {
    return parseInt(this.settings.light?.split("-").pop());
  }
  convertOldLightType() {
    return this.settings.light?.charAt(0) === "g" ? "grouped_light" : "light";
  }
  setLightSettings(light) {
    if (light) {
      this.settings.id = light.id;
      this.settings.type = light.type;
      this.settings.name = light.metadata?.name || "";
    }
  }
  convertSettings() {
    let bridge = null;
    const hasValidId = () => {
      return this.settings.hasOwnProperty("id") && this.settings.id !== void 0 ? this.settings.id.length > 0 : false;
    };
    ["brightness", "temperature", "brightnessRel", "temperatureRel", "steps"].forEach((k) => {
      if (this.settings.hasOwnProperty(k)) {
        if (typeof this.settings[k] !== "number") {
          const value = this.settings[k];
          if (!isNaN(parseInt(value, 10))) {
            this.settings[k] = Number(value);
          } else if (this.defaults.hasOwnProperty[k]) {
            this.dbg(`convertSettings reset to default property ${k}, default value ${this.defaults[k]}`);
            this.settings[k] = this.defaults[k];
          }
        }
        if (k === "brightnessRel" || k === "temperatureRel") {
          this.settings.steps = this.settings[k];
        }
      }
    });
    const lastChanged = this.hue.getLastChanged();
    let dirty = false;
    if (!this.settings.hasOwnProperty("bridge") && lastChanged?.bridge) {
      this.settings.bridge = lastChanged.bridge;
      dirty = true;
      console.log("prepare::convertSettings: bridge from lastChanged", this.settings.bridge, lastChanged);
    }
    ;
    if (!this.settings.hasOwnProperty("id") && lastChanged?.id) {
      const id = lastChanged.id;
      let found = null;
      if (id?.length > 0) {
        found = this.hue.find(id);
      }
      const cache = this.hue.cache.getCache(this.settings.bridge);
      const ctor = this.constructor.name;
      this.settings.id = id;
      switch (ctor) {
        case "SetColorAction":
          break;
        case "SetBrightnessAction":
          break;
        case "SetTemperatureAction":
          break;
        case "SetSceneAction":
          const supportedTypes = ["room", "zone", "grouped_light"];
          if (supportedTypes.includes(found.type)) {
            this.settings.id = found.id;
          } else {
            const firstOfType = supportedTypes.map((t) => cache?.[t]).filter(Boolean)[0];
            if (firstOfType?.length) {
              this.settings.id = firstOfType[0].id;
            }
          }
          break;
        case "CycleColorAction":
          break;
        case "ToggleAction":
          break;
        default:
          break;
      }
      dirty = true;
      console.log("prepare::convertSettings: id from lastChanged", this.settings.id, lastChanged);
    }
    ;
    if (!this.settings.hasOwnProperty("bridge")) {
      if (this.hue?.bridges.length > 0) {
        bridge = this.hue.bridges.find((b) => b.connected === true);
        if (!bridge) {
          bridge = this.hue.bridges[0];
        }
        ;
        this.settings.bridge = bridge.id;
      }
    }
    if (hasValidId()) {
      if (dirty) {
        this.saveSettings();
      }
      return true;
    }
    ;
    this.dbg("convertSettings: there is no new id in settings, so settings were not converted", this.settings);
    if (!this.hue || this.hue.bridges.length === 0)
      return false;
    if (this.settings.hasOwnProperty("bridge")) {
      const bridge2 = this.hue.getBridgeWithId(this.settings.bridge);
      if (!bridge2)
        return false;
      this.bridge = bridge2;
      this.dbg("******  NEW ACTION:", this.property);
      const targetProperty = this.property || "light";
      console.log("targetProperty:", this.property, targetProperty, this.settings, this.action);
      if (targetProperty === "scene") {
        const grouped_light = this.hue.grouped_light.find((g) => g.owner?.rtype !== "bridge_home");
        if (grouped_light) {
          this.setLightSettings(grouped_light);
        }
      } else if (this.settings.light === void 0) {
        const lights_sorted = this.hue.light.sort((a, c) => a.metadata?.name.localeCompare(c.metadata.name)) || [];
        let acceptableLight;
        if (targetProperty === "color" || targetProperty === "colors") {
          acceptableLight = lights_sorted.find((l) => l.type === "light" && l.color?.xy);
        } else if (targetProperty.includes("temperature")) {
          acceptableLight = lights_sorted.find((l) => l.type === "light" && (l.color?.xy || l.color_temperature));
        } else {
          acceptableLight = lights_sorted?.[0];
        }
        this.setLightSettings(acceptableLight);
      } else {
        const id_v1 = this.convertOldLightId();
        const type = this.convertOldLightType();
        const light = bridge2.findResourceWithId_v1(id_v1, type);
        this.setLightSettings(light);
      }
    }
    this.dbg("convertSettings", this.settings);
    this.saveSettings();
    return true;
  }
};

// src/actions/ToggleAction.js
var icon_on = dynamicIcon.get("ToggleAction.on");
var icon_off = dynamicIcon.get("ToggleAction.off");
var ToggleAction = class extends PhilipsHueAction {
  property = "on.on";
  iconColor = "#0000FF";
  constructor(...args) {
    super(...args);
    if (this.icon) {
      this.icon.textPosition = -1;
      this.icon.keyIcon = icon_on;
    }
  }
  deviceStateWillChange({ device: device2, id }) {
    if (!this.processInComingStateChange({ device: device2, id })) {
      return;
    }
    this.updateLock = true;
    this.resetUpdateLock();
    this.update(device2);
  }
  deviceStateDidChange({ device: device2, id }) {
    if (!this.processInComingStateChange({ device: device2, id })) {
      return;
    }
    if (this.updateLock) {
      return;
    }
    ;
    this.dbg("deviceStateDidChange", device2.type, id, this.settings.id, this.title, this.device.name || "");
    this.update();
  }
  update(device2) {
    const bridgeConnected = this.device?.bridge?.connected;
    if (!bridgeConnected) {
      if (this.icon) {
        this.icon.connected = false;
        this.setImage(this.icon.svg);
      }
      return;
    }
    ;
    const resource = this.device?.target;
    if (!this.device) {
      console.warn("******update ToggleAction.update: no resource found", this);
    }
    if (!resource)
      return;
    const isOnState = ~~this.device.isOnState;
    if (isOnState !== this.state)
      this.setState(isOnState);
    if (this.icon) {
      const hexcolor = getHexColorFromDevice(resource);
      this.icon.baseColor = hexcolor;
      this.icon.keyIcon = isOnState ? icon_on : icon_off;
      this.icon.connected = true;
      this.setImage(this.icon.svg);
    }
  }
  execute(payload) {
    if (payload?.isInMultiAction) {
      return this.device?.switch(!!(1 - payload.userDesiredState));
    }
    return this.device?.toggle();
  }
  dialUp({ context, payload }) {
    this.setState(payload.state);
    this.execute(payload);
  }
  keyUp({ context, payload }) {
    this.setState(payload.state);
    this.execute(payload);
  }
};

// src/actions/ScrollAction.js
var MMININDEX = 0;
var ScrollAction = class extends PhilipsHueAction {
  currentIndex = 0;
  maxNumItems = 10;
  minIndex = MMININDEX;
  constructor(...args) {
    super(...args);
    this.currentIndex = 0;
    this.debouncedUpdate = debounce((fn) => {
      this._update();
    }, 80, false, "debouncedUpdate");
    this.update = this.debouncedUpdate;
  }
  initializeFeedbackLayout() {
    if (this.isEncoder) {
      const feedbackLayout = this.getFeedbackLayout();
      if (this.extendFeedbackLayout)
        this.extendFeedbackLayout(feedbackLayout);
      this.setFeedbackLayout(feedbackLayout);
    }
  }
  dialRotate({ context, payload }) {
    this.dbg("dialRotate:", this.currentIndex);
    this.currentIndex = minmax(this.currentIndex + payload.ticks, 0, this.maxNumItems - 1);
    this.update();
  }
  dialUp({ context, payload }) {
    this.dbg("dialUp:", { currentIndex: this.currentIndex, maxNumItems: this.maxNumItems });
    const currentIndex = minmax(this.currentIndex, this.minIndex, this.maxNumItems - 1);
  }
  saveSettings(immediateUpdate = false) {
    super.saveSettings(immediateUpdate);
    if (immediateUpdate)
      this.update();
  }
  createPayload(fromIndex, toIndex) {
    const payload = {};
    const numItems = toIndex - fromIndex + 1;
    for (let i = 0; i < numItems; i++) {
      payload[`customtext${i}`] = `${fromIndex} ${i} ${fromIndex + i}`;
    }
    return payload;
  }
  _update() {
    const currentIndex = minmax(this.currentIndex, this.minIndex, this.maxNumItems - 1);
    const fromIndex = currentIndex - 2;
    const toIndex = currentIndex + 2;
    const payload = this.createPayload(fromIndex, toIndex);
    this.setFeedback(payload);
  }
  titleParametersDidChange({ context, payload }) {
    this.title = payload?.title;
    this.settings.titleColor = payload.titleParameters?.titleColor || "#0088EE";
    this.initializeFeedbackLayout();
    this.update();
  }
  getFeedbackLayout() {
    const selectedItemColor = this.settings.titleColor || "#0088EE";
    const fontSize = 18;
    return {
      "id": "textroll",
      "items": [
        {
          "key": "customtext0",
          "type": "text",
          "font": { "size": fontSize - 4, "weight": 300 },
          "rect": [4, 4, 192, 16],
          "alignment": "left",
          "zOrder": 5
        },
        {
          "key": "customtext1",
          "type": "text",
          "rect": [4, 21, 192, 17],
          "font": { "size": fontSize - 3, "weight": 300 },
          "alignment": "left",
          "zOrder": 5
        },
        {
          "key": "customtext2",
          "type": "text",
          "rect": [4, 38, 192, 20],
          "font": { "size": fontSize, "weight": 600 },
          "color": selectedItemColor,
          "value": "Next line",
          "alignment": "left",
          "zOrder": 5
        },
        {
          "key": "customtext3",
          "type": "text",
          "rect": [4, 60, 192, 17],
          "font": { "size": fontSize - 3, "weight": 300 },
          "value": "Next line2",
          "alignment": "left",
          "zOrder": 5
        },
        {
          "key": "customtext4",
          "type": "text",
          "rect": [4, 79, 192, 16],
          "font": { "size": fontSize - 4, "weight": 300 },
          "value": "Next line 3",
          "alignment": "left",
          "zOrder": 5
        }
      ]
    };
  }
};

// src/actions/TextScrollerAction.js
var TextScrollerAction = class extends ScrollAction {
  #valuesArray = [];
  useHeadings = true;
  constructor(...args) {
    super(...args);
    this.maxNumItems = this.#valuesArray.length;
    process.nextTick(() => {
      this.updateValues();
    });
  }
  set valuesArray(valuesArray) {
    this.#valuesArray = valuesArray || [];
    this.maxNumItems = this.#valuesArray.length;
    this.updateIndex();
  }
  get valuesArray() {
    return this.#valuesArray;
  }
  hasCustomLights() {
    return Array.isArray(this.settings.lights) && this.settings.lights.length;
  }
  didReceiveSettings({ context, payload }) {
    super.didReceiveSettings({ context, payload });
    this.updateValues();
  }
  deviceStateDidChange({ id, state }) {
    if (state && (state.on?.hasOwnProperty("on") || state.hasOwnProperty("metadata"))) {
      if (this.valuesArray.indexOf(id) === -1)
        return;
      this.update();
    }
  }
  getDefaultValues() {
    if (!this.hue?.cache)
      return [];
    const cache = this.hue.cache;
    const sortit = (a, b) => a.metadata?.name.localeCompare(b.metadata?.name);
    return ["light", "room", "zone"].reduce((acc, type) => {
      return acc.concat(...cache.getResourcesOfType(type).toSorted(sortit).map((v) => v.id));
    }, []);
  }
  updateValues(bridge) {
    if (bridge) {
      if (this.settings.bridge !== bridge.id)
        return;
    }
    const newValues = this.hasCustomLights() ? this.settings.lights : this.getDefaultValues() || [];
    this.valuesArray = newValues;
    this.update();
    return true;
  }
  // overwrites the method in ScrollAction, because we are interested in updates from all bridges
  cachesDidUpdate({ bridge, connected }) {
    if (bridge) {
      if (this.settings.bridge !== bridge.id)
        return;
    }
    this.updateValues(bridge);
  }
  updateIndex() {
    const index = this.valuesArray.indexOf(this.settings.id);
    if (index > -1) {
      this.currentIndex = minmax(index, this.minIndex, this.maxNumItems - 1);
    }
    this.currentIndex = minmax(this.currentIndex, this.minIndex, this.valuesArray.length - 1);
  }
  dialRotate({ context, payload }) {
    if (!this.valuesArray.length) {
      console.warn("no values found");
      return;
    }
    ;
    this.currentIndex = minmax(this.currentIndex + payload.ticks, this.minIndex, this.valuesArray.length - 1);
    this.settings.id = this.valuesArray[this.currentIndex];
    this.update();
  }
  dialUp({ context, payload }) {
    this.hue.toggle(this.valuesArray[this.currentIndex]);
  }
  touchTap({ payload }) {
    if (payload.hold)
      return;
    this.hue.toggle(this.valuesArray[this.currentIndex]);
  }
  createPayload(fromIndex, toIndex) {
    const payload = {};
    const startIndex = this.useHeadings ? 1 : 0;
    const numItems = toIndex - fromIndex + 1;
    const selectedItemNum = 2;
    if (this.useHeadings) {
      const prefix2 = this.hasCustomLights() ? "*" : "";
      payload["customtext0"] = {
        value: "Device",
        font: { "weight": 600 }
      };
      payload["dt0"] = `${prefix2}  ${this.currentIndex + 1}/${this.valuesArray.length}`;
    }
    const values = this.valuesArray;
    if (values.length === 0)
      return payload;
    for (let i = startIndex; i < numItems; i++) {
      const deviceId = values[fromIndex + i];
      const device2 = deviceId ? this.hue.find(deviceId) : void 0;
      if (!device2) {
        payload[`customtext${i}`] = payload[`dt${i}`] = payload[`id${i}`] = "";
        payload[`icon${i}`] = null;
        continue;
      }
      let onOff = false;
      let icn = null;
      const { target, name = "", type = "" } = device2;
      if (target) {
        onOff = target.on?.on === true;
      } else {
        onOff = device2.on?.on === true;
      }
      if (this.useHeadings && i === selectedItemNum) {
        payload["customtext0"].value = capitalize(type || "") || "";
      }
      icn = getIconFromDevice(device2, "assets/icons/");
      payload[`customtext${i}`] = {
        value: name.truncateMiddle(20) || ""
        // was 17 with all columns visible
      };
      payload[`icon${i}`] = {
        value: icn,
        opacity: onOff ? 1 : 0.4
      };
    }
    payload.cover = {
      opacity: fromIndex > 2 ? 0 : 0.1
    };
    return payload;
  }
  getFeedbackLayout() {
    const panelWidth = 200;
    const panelLeft = 2;
    const rightColumnWidth = 12;
    const baseFontSize = 15;
    const baseWidth = panelWidth - rightColumnWidth;
    const iconWidth = 16;
    const ids = [];
    const dts = [];
    const icons = [];
    const firstLineTopOffset = this.useHeadings ? 1 : 4;
    const selectedItemColor = this.settings.titleColor || "#0088EE";
    const offsets = [4, 23, 41, 61, 79];
    const sze = [-1, -1, 0, 0, 0];
    const icnleft = panelWidth - iconWidth - 2;
    const rightHeadingLeft = parseInt(panelWidth / 2) - 3;
    dts.push({
      "key": `dt0`,
      "value": "",
      "type": "text",
      "font": { "size": baseFontSize + sze[0], "weight": 300 },
      "rect": [rightHeadingLeft, offsets[0] + sze[0], rightHeadingLeft, baseFontSize],
      "alignment": "right",
      "zOrder": 2
    });
    const makeLayoutItems = () => {
      for (let i = 0; i < 5; i++) {
        icons.push({
          "key": `icon${i}`,
          "type": "pixmap",
          "rect": [icnleft, offsets[i] + sze[i] + 1, iconWidth + sze[i], iconWidth + sze[i]],
          // "rect": [ icnleft, offsets[ i ] - 2 , 16, 16 ],
          "zOrder": 5
        });
      }
    };
    makeLayoutItems();
    return {
      "id": "textroll",
      "items": [
        {
          "key": "customtext0",
          "type": "text",
          "font": { "size": baseFontSize - 2, "weight": 300 },
          "rect": [panelLeft, firstLineTopOffset, baseWidth, 16],
          "alignment": "left"
        },
        {
          "key": "customtext1",
          "type": "text",
          "rect": [panelLeft, offsets[1], baseWidth, 17],
          "font": { "size": baseFontSize - 1, "weight": 300 },
          "alignment": "left"
        },
        {
          "key": "customtext2",
          "type": "text",
          "rect": [panelLeft, offsets[2] - 1, baseWidth, 20],
          "font": { "size": baseFontSize, "weight": 500 },
          "color": selectedItemColor,
          "value": "",
          "alignment": "left"
        },
        {
          "key": "customtext3",
          "type": "text",
          "rect": [panelLeft, offsets[3], baseWidth, 17],
          "font": { "size": baseFontSize - 1, "weight": 300 },
          "value": "",
          "alignment": "left"
        },
        {
          "key": "customtext4",
          "type": "text",
          "rect": [panelLeft, offsets[4], baseWidth, 16],
          "font": { "size": baseFontSize - 2, "weight": 300 },
          "value": "",
          "alignment": "left"
        },
        ...dts,
        ...ids,
        ...icons,
        {
          "key": "cover",
          "type": "pixmap",
          "value": "./actions/images/cover.svg",
          "rect": [0, 0, 200, 20],
          "zOrder": 6,
          "opacity": 0.5
        },
        {
          "key": "line",
          "type": "pixmap",
          "value": "./actions/images/line.svg",
          "rect": [0, 19, 200, 1],
          "zOrder": 7,
          "opacity": 0.6
        }
      ]
    };
  }
};

// src/actions/SetStateAction.js
var SetStateAction = class extends PhilipsHueAction {
  property = "prop";
  propertyType = "string";
  index = -1;
  constructor(args) {
    super({ ...args });
    const tmpFile = `actions/color-set/assets/keyimage.svg`;
  }
  deviceStateWillChange({ device: device2, id }) {
    if (!this.processInComingStateChange({ device: device2, id })) {
      return;
    }
    this.update();
  }
  deviceStateDidChange({ device: device2, id }) {
    if (!this.processInComingStateChange({ device: device2, id })) {
      return;
    }
    this.update();
  }
  update() {
    if (!this.device) {
      this.dbgerr("No device!", this.device);
      return;
    }
    this.colors = this.device.getColors();
    this.updateActionIcon();
  }
  updateActionIcon() {
    this.dbg("++++++++++++++ subclass needs updateActionIcon ++++++++++++++++");
  }
  keyUp() {
    this.execute();
  }
  execute() {
    this.dbg("execute:", this.index);
    if (!this.device)
      return;
    if (!this.settings.id)
      return this.dbgerr("No id in settings!", this.settings.id, this.settings);
    const value = this.getActionValue();
    if (value === void 0)
      return;
    if (this.setActionValue && this.setActionValue(value)) {
      return;
    }
    if (this.property === "scene") {
      this.device?.setScene(this.settings.scene);
    } else {
      this.device.setProperty(this.property, value);
    }
  }
};

// src/actions/SetSceneAction.js
var keyimage = dynamicIcon.get("SetScene.keyimage");
var defaults = {
  scene: ""
};
var SetSceneAction = class extends SetStateAction {
  property = "scene";
  propertyType = "string";
  colors = [];
  constructor(args) {
    super({ ...args, ...{ defaults } });
    if (this.icon) {
      this.icon.textPosition = -1;
      this.icon.keyIcon = keyimage;
    }
  }
  getActionValue() {
    return {
      recall: {
        action: "active"
      }
    };
  }
  setActionValue(value) {
    this.device?.setScene(this.settings.scene);
    return true;
  }
  updateActionIcon(value) {
    const colors = this.device?.getColorsFromSceneId(this.settings.scene);
    if (colors) {
      this.colors = colors;
    }
    if (this.icon) {
      this.icon.connected = this.device?.connected;
      this.setImage(this.icon.svg);
    }
  }
};

// src/actions/SetBrightnessAction.js
var keyimage2 = dynamicIcon.get("SetBrightness.keyimage");
var defaults2 = {
  brightness: 50
};
var SetBrightnessAction = class extends SetStateAction {
  property = "dimming.brightness";
  settingsProperty = "brightness";
  propertyType = "number";
  propertyDefaultValue = 100;
  constructor(args) {
    super({ ...args, ...{ defaults: defaults2 } });
    this.min = 1;
    this.max = 100;
    if (this.icon) {
      this.icon.keyIcon = keyimage2;
    }
  }
  getActionValue() {
    return minmax(parseInt(this.settings[this.settingsProperty]), this.min, this.max);
  }
  updateActionIcon(value) {
    const resource = this.device;
    if (resource) {
      this.icon.baseColor = getHexColorFromDevice(resource);
    }
    if (this.icon) {
      const deviceValue = getProp(resource, this.property, this.propertyDefaultValue);
      const brightness = minmax(parseInt(this.settings.brightness), this.min, this.max);
      this.icon.setValue(brightness);
      this.icon.sliderValue = deviceValue;
      this.icon.connected = this.device?.connected;
      this.setImage(this.icon.svg);
    }
  }
};

// src/actions/auto-repeat.js
var addAutoRepeat = (target, triggerFunction = "keyDown") => {
  if (!target.keyDown || !target.keyUp) {
    console.log("Error applying addAutoRepeat - needs keyDown/keyUp");
    return;
  }
  if (!target[triggerFunction]) {
    console.log("addAutoRepeat doesnt find triggerFunction:", triggerFunction);
    return;
  }
  const autoRepeat = {
    timer: null,
    actionTriggered: false,
    keyIsDown: false
  };
  const executeFn = target[triggerFunction].bind(target);
  const delay = 180;
  const clearTimer = () => {
    clearTimeout(autoRepeat.autoRepeatTimer);
    autoRepeat.autoRepeatTimer = null;
  };
  const keyDownFn = ({ context, payload }) => {
    autoRepeat.actionTriggered = false;
    clearTimer();
    autoRepeat.autoRepeatTimer = setTimeout(() => {
      autoRepeat.actionTriggered = true;
      executeFn({ context, payload });
      target.keyDown({ context, payload });
    }, delay);
    return true;
  };
  target.keyDown = keyDownFn;
  const keyUpFn = ({ context, payload }) => {
    console.log("keyUp:", target.context);
    clearTimer();
    if (!autoRepeat.actionTriggered) {
      executeFn({ context, payload });
    }
    return true;
  };
  target.keyUp = keyUpFn;
};

// src/actions/AdjustStateAction.js
var AdjustStateAction = class extends PhilipsHueAction {
  state = -1;
  currentIndex = 0;
  min = 1;
  max = 100;
  prefix = "";
  suffix = "%";
  propertyType = "number";
  lastValue = 0;
  updates = [];
  constructor(...args) {
    super(...args);
    this.debouncedRotate = debounce((fn) => {
      if (typeof fn === "function") {
        fn();
      }
    }, 50, true, "debouncedRotate");
    this.debouncer = debounce((fn) => {
      if (typeof fn === "function") {
        fn();
      }
    }, 120, true, "debouncer");
    addAutoRepeat(this, "keyUp");
  }
  deviceStateWillChange({ device: device2, id }) {
    if (!this.processInComingStateChange({ device: device2, id })) {
      return;
    }
    this.updateLock = true;
    this.update("bef", true);
    this.resetUpdateLock();
  }
  /**
   * deviceStateDidChange method
   * consumes the `deviceStateDidChange` event from the PhilipsHueAction super class
   * @param {object} params
   * @param {object} params.bridge
   * @param {object} params.device
   * @param {string} params.id
   * @param {number} params.time in ms
   * @returns {void} early return
   * 
   * At this point, device already has the merged state
   * so checking device.id or state.id is equivalent
   * Unfortunately sometimes it takes a couple of seconds until the state is updated by the stream,
   * so even if we lock updates here, the updates drip in in multiple steps after unlocking the lock,
   * which in turn then causes the actions to show an intermediate value until the final value is set.
   */
  deviceStateDidChange({ device: device2, id, state, time }) {
    if (this.updateLock) {
      return;
    }
    ;
    if (!this.processInComingStateChange({ device: device2, id })) {
      return;
    }
    this.update("did");
  }
  update(tmp = "ini", unblocked = false) {
    if (!unblocked) {
      this.debouncer(() => {
        this.update(tmp, true);
      });
      return;
    }
    const target = this.device?.target;
    if (!target) {
      if (this.icon)
        this.setImage(this.icon.svg);
      return this.dbgerr("update : action has no device", this.device);
    }
    let deviceName = " ";
    let connected = false;
    let isOnState = false;
    let deviceValue = getProp(target, this.property, null);
    let actionValue = 0;
    let indicatorValue = 0;
    if (this.device) {
      deviceName = this.device.name;
      connected = this.device.connected;
      isOnState = this.device.isOnState;
    }
    if (isOnState) {
      if (deviceValue === null) {
        deviceValue = getProp(this.settings, this.property, this.propertyDefaultValue);
      } else {
        setProp(this.settings, this.property, deviceValue);
        this.saveSettings();
      }
      actionValue = this.getActionValue(deviceValue);
      indicatorValue = minmax(actionValue, 0, 100);
    }
    const displayValue = connected ? actionValue : "--";
    const opacity = isOnState === true ? 1 : 0.5;
    const reachable = true;
    if (this.isEncoder) {
      const color = !isOnState ? "red" : "white";
      let payload = {
        title: {
          value: deviceName,
          // `${tmp}  ${this.wantState || ''}`,  //deviceName,
          color,
          opacity
        },
        value: {
          value: isOnState ? `${this.prefix}${displayValue} ${this.suffix}` : "",
          color,
          opacity
        },
        indicator: {
          value: indicatorValue,
          bar_fill_c: this.bar_fill_c || null,
          bar_bg_c: this.bar_bg_c || null,
          opacity
        }
      };
      if (!reachable) {
        payload.icon = {
          value: this.ICONS.notConnected,
          opacity
        };
      } else {
      }
      this.setFeedback(payload);
    } else {
      if (this.icon) {
        this.icon.connected = connected;
        if (connected) {
          this.updateActionIcon(actionValue);
        } else {
          this.setImage(this.icon.svg);
        }
      }
    }
  }
  dialUp({ context, payload }) {
    if (this.updateLock) {
      this.dbg("dialUp : updateLock is applied");
      return;
    }
    ;
    this.device?.toggle();
  }
  keyUp({ context, payload }) {
    const steps = parseInt(this.settings.steps || 0);
    return this.setActionValue(steps);
  }
  dialRotate({ context, payload }) {
    const steps = parseInt(this.settings.steps || 1);
    this.debouncedRotate(() => {
      this.setActionValue(payload.ticks * steps);
    });
  }
  // touchTap({ context, payload }) {
  //     /// TODO: implement 
  //     //REASON: if ths action is in a dial-stack, allow switching on/off via touch
  //     // console.log('TODO:TOUCHTAP then execute', this.settings);
  //     // this.device?.toggle().catch(err => {
  //     //     this.dbgerr("dialUp : error", err);
  //     //     this.showAlert();
  //     // });
  //     // return this.setActionValue(0);
  // }
  updateActionIcon(value) {
    const target = this.device?.target;
    if (target) {
      const hexcolor = getHexColorFromDevice(target);
      this.icon.baseColor = hexcolor;
      this.icon.opacity = target.dimming?.brightness / 100 || 1;
    }
    if (this.icon_down && this.icon_up) {
      if (this.settings.steps < 0) {
        this.icon.keyIcon = this.icon_down;
      } else {
        this.icon.keyIcon = this.icon_up;
      }
      ;
    }
    ;
    this.icon.sliderValue = value;
    this.colors = this.device.getColors();
    this.icon.setValue(this.settings.steps);
    this.setImage(this.icon.svg);
  }
};

// src/actions/AdjustBrightnessAction.js
var icon_up = dynamicIcon.get("AdjustBrightness.icon_up");
var icon_down = dynamicIcon.get("AdjustBrightness.icon_down");
var keyimage3 = dynamicIcon.get("AdjustBrightness.keyimage");
var defaults3 = {
  brightnessRel: MSTEPS_DEFAULT,
  steps: MSTEPS_DEFAULT
};
var AdjustBrightnessAction = class extends AdjustStateAction {
  property = "dimming.brightness";
  settingsProperty = "steps";
  propertyDefaultValue = MSTEPS_DEFAULT;
  propertyType = "number";
  prevColor = "";
  bar_bg_c = "0:#333333,1:#efefef";
  icon_up = icon_up;
  icon_down = icon_down;
  constructor(args) {
    super({ ...args, ...{ defaults: defaults3 } });
    this.min = 1;
    this.max = 100;
    this.updateIcons();
  }
  updateIcons() {
    if (this.icon) {
      this.iconColor = this.icon.iconColor;
      this.icon.keyIcon = keyimage3;
    }
    ;
  }
  getActionValue(value) {
    return Math.round(value);
  }
  setActionValue(args) {
    return this.changeBrightnessBy(args);
  }
  changeBrightnessBy(args) {
    return this.device?.changeBrightnessBy(args);
  }
};

// src/actions/SetTemperatureAction.js
var keyimage4 = dynamicIcon.get("SetTemperature.keyimage");
var defaults4 = {
  temperature: 50
};
var SetTemperatureAction = class extends SetStateAction {
  property = "color_temperature.mirek";
  settingsProperty = "temperature";
  propertyDefaultValue = MIRED_DEFAULT;
  propertyType = "number";
  constructor(args) {
    super({ ...args, ...{ defaults: defaults4 } });
    this.min = MIRED_MIN;
    this.max = MIRED_MAX;
    if (this.icon) {
      this.icon.isTemperature = true;
      this.icon.keyIcon = keyimage4;
    }
  }
  // getActionValue(value) {
  //     return Math.round(convertMiredToPercentage(value));
  // }
  getActionValue() {
    const temperature = parseInt(this.settings[this.settingsProperty]);
    const mirek = Math.round(convertTemperature(temperature));
    return mirek;
  }
  updateActionIcon() {
    if (this.device) {
      this.icon.baseColor = getHexColorFromDevice(this.device);
    }
    if (this.icon) {
      let deviceValue = getProp(this.device, this.property, null);
      if (deviceValue === null) {
        deviceValue = getProp(this.settings, this.property, this.propertyDefaultValue);
      } else {
        setProp(this.settings, this.property, deviceValue);
        this.saveSettings();
      }
      if (!isNaN(parseInt(deviceValue, 10))) {
        const value = Math.round(convertMiredToPercentage(deviceValue));
        this.icon.sliderValue = value;
      }
      const temperature = parseInt(this.settings.temperature);
      this.icon.setValue(temperature);
      this.icon.connected = this.device?.connected;
      this.setImage(this.icon.svg);
    }
  }
};

// src/actions/AdjustTemperatureAction.js
var icon_up2 = dynamicIcon.get("AdjustTemperature.icon_up");
var icon_down2 = dynamicIcon.get("AdjustTemperature.icon_down");
var keyimage5 = dynamicIcon.get("AdjustTemperature.keyimage");
var defaults5 = {
  temperatureRel: 10,
  steps: 10
};
var AdjustTemperatureAction = class extends AdjustStateAction {
  property = "color_temperature.mirek";
  settingsProperty = "steps";
  propertyDefaultValue = MIRED_DEFAULT;
  propertyType = "number";
  // bar_bg_c = '0:#1a160d,1:#ffe082';
  bar_bg_c = "0:#476394,1:#ffe082";
  icon_up = icon_up2;
  icon_down = icon_down2;
  constructor(args) {
    super({ ...args, ...{ defaults: defaults5 } });
    this.min = MIRED_MIN;
    this.max = MIRED_MAX;
    this.updateIcons();
  }
  updateIcons() {
    if (this.icon) {
      this.icon.isTemperature = true;
      this.iconColor = this.icon.iconColor;
      this.icon.keyIcon = keyimage5;
    }
    ;
  }
  getActionValue(value, raw = false) {
    return raw ? convertMiredToPercentage(value) : Math.ceil(convertMiredToPercentage(value));
  }
  setActionValue(args) {
    let deviceValue = getProp(this.device, this.property, null);
    if (deviceValue === null) {
      deviceValue = getProp(this.settings, this.property, this.propertyDefaultValue);
    }
    this.currentIndex = deviceValue;
    setProp(this.settings, this.property, deviceValue);
    return this.changeTemperatureBy(args, deviceValue);
  }
  changeTemperatureBy(value, deviceValue) {
    return this.device?.changeTemperatureBy(value, deviceValue);
  }
};

// src/actions/SetColorAction.js
var iconFn = dynamicIcon.get("SetColor.keyimage");
var defaults6 = {
  color: "#FF27DE"
};
var SetColorAction = class extends SetStateAction {
  property = "color";
  propertyType = "string";
  constructor(args) {
    super({ ...args, ...{ defaults: defaults6 } });
    if (this.icon) {
      this.icon.textPosition = -1;
      this.icon.keyIcon = (clr) => this.wrapIcon(clr);
    }
  }
  wrapIcon(clr) {
    const hexclr = this.settings[this.property];
    const fill = hexclr.length > 3 ? hexclr : "none";
    return iconFn(clr, fill);
  }
  updateActionIcon() {
    if (this.icon) {
      const hexclr = this.settings[this.property];
      const deviceColor = this.device ? getHexColorFromDevice(this.device) : "#FFFFFF";
      this.icon.baseColor = deviceColor;
      this.icon.connected = this.device?.connected;
      this.setImage(this.icon.svg);
    }
  }
  getActionValue() {
    const value = this.settings[this.property];
    const xy = hexToXy(value);
    delete xy.brightness;
    return xy;
  }
  setActionValue(value) {
    if (this.settings.type === "light") {
      const prop = "color_temperature";
      const canShowColor = this.device?.capabilities?.color === true;
      const altProp = getProp(this.settings, prop, void 0);
      if (!canShowColor && altProp !== void 0) {
        this.device?.setProperty("color_temperature.mirek", altProp);
        return true;
      }
      return !canShowColor;
    }
    return false;
  }
};

// src/actions/CycleColorAction.js
var keyimage6 = dynamicIcon.get("CycleColor.keyimage");
var defaults7 = {
  colors: ["#ff0000", "#00ff00", "#0000ff"],
  index: 0
};
var CycleColorAction = class extends SetStateAction {
  property = "color";
  settingsProperty = "colors";
  propertyType = "string";
  showColorTags = true;
  /**
   * Creates an instance of CycleColorAction.
   * @param {Object} args - The arguments for the CycleColorAction.
   */
  constructor(args) {
    super({ ...args, ...{ defaults: defaults7 } });
    this.colors = this.settings[this.settingsProperty];
    this.index = this.settings.index || -1;
    if (this.icon) {
      this.icon.textPosition = -1;
      this.icon.keyIcon = keyimage6;
    }
  }
  /**
   * Gets the current color from the settings.
   * @returns {string} The current color.
   */
  getColor() {
    if (!this.settings.hasOwnProperty(this.settingsProperty) || this.settings[this.settingsProperty] === void 0) {
      this.settings = { ...this.settings, ...defaults7 };
    }
    if (this.index === -1 && this.settings[this.settingsProperty].length > 0) {
      this.index = 0;
    }
    return this.settings[this.settingsProperty][this.index];
  }
  /**
   * Updates the action icon based on the current color.
   */
  updateActionIcon() {
    this.colors = this.settings[this.settingsProperty];
    if (this.index === -1 && this.colors.length > 0) {
      this.index = 0;
    }
    let value = this.getColor();
    if (value) {
      if (!isNaN(parseInt(value, 10))) {
        const kelvin = parseInt(value);
        value = colorTemperatureToHex(kelvin);
      }
      if (this.icon) {
        this.icon.baseColor = value;
        this.icon.connected = this.device?.connected;
        this.setImage(this.icon.svg);
      }
    }
  }
  /**
   * Gets the next color in the list and updates the action value.
   * @returns {Object|undefined} The updated action value or undefined if the color is a temperature value.
   */
  getActionValue() {
    this.index = cycle(this.index + 1, this.colors.length - 1);
    const value = this.getColor();
    if (!isNaN(parseInt(value, 10))) {
      const kelvin = parseInt(value);
      const mired = kelvinToMired(kelvin);
      this.device?.setProperty("color_temperature.mirek", 180);
      return void 0;
      return {
        color_temperature: { mirek: mired }
      };
    }
    const colorObj = hexToXy(value);
    delete colorObj.brightness;
    return colorObj;
  }
};

// src/utils/limited-array.js
var LimitedArray = class extends Array {
  constructor(...args) {
    super(...args);
    this.limit = 100;
  }
  clear() {
    super.length = 0;
  }
  /**
   * Verifies and limits the length of the provided arguments array.
   *
   * If the length of the arguments array exceeds the specified limit,
   * it slices the array to keep only the last `limit` elements.
   *
   * @param {Array} args - The array of arguments to verify.
   * @returns {Array} - The verified and possibly truncated array of arguments.
   */
  verifyArgs(args) {
    if (args.length > this.limit) {
      args = args.slice(-this.limit);
    }
    return args;
  }
  push(...args) {
    args = this.verifyArgs(args);
    const excess = this.length + args.length - this.limit;
    if (excess > 0) {
      this.splice(0, excess);
    }
    return super.push(...args);
  }
  unshift(...args) {
    args = this.verifyArgs(args);
    const excess = this.length + args.length - this.limit;
    if (excess > 0) {
      this.splice(-excess);
    }
    return super.unshift(...args);
  }
  test() {
    const newArray = Array.from({ length: 351 }, (_, index) => `${index}`);
    console.log("LimitedArray:test: fill", newArray);
    this.push(...newArray);
    console.log("LimitedArray:test: fill more");
    this.push(...newArray);
    console.log("LimitedArray:test unshift:");
    this.unshift(...newArray);
    console.log("LimitedArray:test end:", this);
  }
};

// src/actions/DebugAction.js
var icon_on2 = dynamicIcon.get("ToggleAction.on");
var icon_off2 = dynamicIcon.get("ToggleAction.off");
var DebugAction = class extends ScrollAction {
  property = "on.on";
  iconColor = "#0000FF";
  logs = {
    devices: [],
    messages: new LimitedArray(),
    bridges: [],
    discoveredBridges: []
  };
  defaultTopic = "messages";
  topicCountDivider = 1;
  constructor(...args) {
    super(...args);
    this.valuesArray = this.logs.messages;
    this.hue.__DEBUGACTIONS[this.context] = this;
    if (!this.settings.topic) {
      this.settings.topic = this.defaultTopic;
    }
    if (this.icon) {
      this.icon.textPosition = -1;
      this.icon.keyIcon = icon_on2;
    }
    console.log("DEBUG:DebugAction", this.settings, this);
    this.setTopic(this.settings.topic);
  }
  bridgeConnectionDidChange({ bridge, connected }) {
    console.log("DEBUG:bridgeConnectionDidChange", { bridge, connected });
    this.setTopic(this.settings.topic);
  }
  didReceiveSettings({ context, payload }) {
    console.log("DEBUG:didReceiveSettings", this.settings);
    this.settings = payload?.settings || {};
    this.setTopic(this.settings.topic);
  }
  sendToPlugin({ context, payload }) {
    console.log("DEBUG:sendToPlugin", { context, payload });
  }
  deviceStateWillChange({ device: device2, id }) {
  }
  updateTopic(topic) {
    this.topicCountDivider = 1;
    if (topic == "discoveredBridges") {
      this.topicCountDivider = 2;
      this.logs.discoveredBridges = [];
      const bridgeInfoInTowRows = [];
      this.hue.discoveredBridges.forEach((b) => {
        bridgeInfoInTowRows.push(b.id);
        bridgeInfoInTowRows.push(b.ip);
      });
      this.pushToTopic("discoveredBridges", bridgeInfoInTowRows);
    } else if (topic == "bridges") {
      this.topicCountDivider = 2;
      this.logs.bridges = [];
      const bridgeInfoInTowRows = [];
      this.hue.bridges.forEach((b) => {
        bridgeInfoInTowRows.push(b.id);
        bridgeInfoInTowRows.push(b.ip);
      });
      this.pushToTopic("bridges", bridgeInfoInTowRows);
    } else if (topic == "devices") {
      this.logs.devices = [];
      const devices = this.hue.resources?.device;
      if (!devices)
        return;
      const deviceArray = [];
      devices.forEach((d) => {
        deviceArray.push(d.name);
      });
      this.pushToTopic("devices", deviceArray);
    } else {
      this.maxNumItems = this.valuesArray.length;
      this.currentIndex = minmax(this.currentIndex, this.minIndex, this.valuesArray.length - 1);
      this.update();
    }
  }
  setTopic(topic) {
    if (!topic || !topic.length)
      return;
    const arr = this.getTopic(topic);
    if (!arr)
      return;
    this.valuesArray = arr;
    this.settings.topic = topic;
    this.updateTopic(topic);
  }
  getTopic(topic) {
    if (!topic || !topic.length)
      return;
    if (!(topic in this.logs)) {
      this.logs[topic] = new LimitedArray();
    }
    return this.logs[topic];
  }
  pushToTopic(topic, message) {
    if (!topic || !topic.length)
      return;
    const arr = this.getTopic(topic);
    const typeArr = typeof arr;
    const typeMessage = typeof message;
    const isMessageArray = Array.isArray(message);
    if (Array.isArray(message)) {
      arr.push(...message);
    } else {
      arr.push(message);
    }
    if (this.settings.topic == topic) {
      this.valuesArray = arr;
      this.maxNumItems = this.valuesArray.length;
      this.currentIndex = minmax(this.currentIndex, this.minIndex, this.valuesArray.length - 1);
      this.update();
    }
  }
  deviceStateDidChange({ device: device2, id }) {
    const settings = this.settings || {};
    console.log("DEBUG:deviceStateDidChange", { device: device2, id, settings, arr: this.valuesArray });
    this.pushToTopic("messages", `${device2.name} ${device2.messageType} ${device2.on?.on}`);
  }
  createPayload(fromIndex, toIndex) {
    const payload = {};
    const numItems = toIndex - fromIndex + 1;
    for (let i = 0; i < numItems; i++) {
      let idx = fromIndex + i;
      const v = this.valuesArray[idx];
      idx = idx % this.topicCountDivider === 0 ? idx : " _";
      payload[`customtext${i}`] = `${v ? idx : " "} ${v || ""}`;
    }
    payload["customtext0"] = {
      value: `${capitalize(this.settings.topic || "")}   (${this.valuesArray.length / (this.topicCountDivider || 1)})`,
      color: "#0088EE",
      font: { "weight": 600, "size": 16 }
    };
    return payload;
  }
  updateValues() {
    console.log("DEBUG:updateValues");
    this.valuesArray = this.vArr;
    this.update();
    return true;
  }
  execute() {
  }
  dialUp({ context, payload }) {
  }
  keyUp({ context, payload }) {
  }
};

// index.js
import { watch } from "node:fs";
var Logger2 = {};
QuickLogger.applyLogger(Logger2, `Plugin`);
var config_Debug = plugin_default.config.get("Debug");
var config_checkLegacyVersion = plugin_default.config.get("HUE.checkLegacyVersion", false);
var config_readLocalGlobalSettings = plugin_default.config.get("Debug.readLocalGlobalSettings", false);
var config_settingsTransferPort = plugin_default.config.get("Debug.settingsTransferPort", false);
var __globalSettings = null;
if (config_readLocalGlobalSettings) {
  if (isToday(config_readLocalGlobalSettings)) {
    readLocalGlobalSettings().then((s) => {
      if (s)
        __globalSettings = s;
    });
  }
}
$SD.onConnected((jsn) => {
  Logger2.dbg("SD Connected");
  $SD.getGlobalSettings();
  const version2 = $SD.appInfo.application.version;
  const [major, minor, build, patch] = version2.split(".").map((e) => parseInt(e, 10));
  plugin_default.app = {
    appInfo: $SD.appInfo,
    version: version2,
    major,
    minor,
    patch,
    build
  };
  Logger2.dbg("Node", process.versions.node);
  Logger2.dbg("Application", version2);
  Logger2.dbg("Plugin", $SD.appInfo.plugin.uuid, $SD.appInfo.plugin.version);
  Registration.registerAction("com.elgato.philipshue.power", ToggleAction);
  Registration.registerAction("com.elgato.philipshue.multi-state", TextScrollerAction);
  Registration.registerAction("com.elgato.philipshue.scene", SetSceneAction);
  Registration.registerAction("com.elgato.philipshue.brightness", SetBrightnessAction);
  Registration.registerAction("com.elgato.philipshue.brightness-rel", AdjustBrightnessAction);
  Registration.registerAction("com.elgato.philipshue.temperature", SetTemperatureAction);
  Registration.registerAction("com.elgato.philipshue.temperature-rel", AdjustTemperatureAction);
  Registration.registerAction("com.elgato.philipshue.color", SetColorAction);
  Registration.registerAction("com.elgato.philipshue.cycle", CycleColorAction);
  Registration.registerAction("com.elgato.philipshue.debug", DebugAction);
});
var removeIfExists = (settings, prop) => {
  if (settings?.hasOwnProperty(prop)) {
    delete settings[prop];
    return true;
  }
  return false;
};
var didReceiveGlobalSettings = (jsn) => {
  const settings = jsn?.payload?.settings || {};
  Logger2.dbg("didReceiveGlobalSettings", settings, config_Debug, __globalSettings);
  let hasChanges = false;
  if (config_Debug) {
    settings.debug = config_Debug;
    hasChanges = true;
  } else {
    if (removeIfExists(settings, "debug"))
      hasChanges = true;
  }
  if (config_checkLegacyVersion || +config_settingsTransferPort > 0) {
    if (config_settingsTransferPort > 0) {
      settings.hasLegacyVersion = true;
      settings.settingsTransferPort = config_settingsTransferPort;
    } else {
      isInstalled("./com.elgato.philips-hue.sdPlugin/updateUrl.txt").then((installed) => {
        console.log("hasLegacyVersion", installed, config_checkLegacyVersion);
        if (installed) {
          settings.hasLegacyVersion = true;
        } else {
          delete settings.hasLegacyVersion;
        }
        $SD.setGlobalSettings(settings);
      });
    }
  } else {
    if (removeIfExists(settings, "hasLegacyVersion"))
      hasChanges = true;
    if (removeIfExists(settings, "settingsTransferPort"))
      hasChanges = true;
  }
  if (hasChanges) {
    $SD.setGlobalSettings(settings);
  }
  $PhilipsHue.replaceGlobalSettings(settings);
};
$SD.onDidReceiveGlobalSettings(didReceiveGlobalSettings);
$SD.on("com.elgato.philipshue.debug.sendToPlugin", (jsn) => {
  Logger2.dbg("sendToPlugin", jsn);
  if (!jsn.payload) {
    console.log("no payload");
    return;
  }
  const returnToPi = () => {
    const rKey = $PhilipsHue.registeredKeys.find((key) => key.context == jsn.context);
    console.log("rKey", rKey);
    const p = $PhilipsHue.sendToPropertyInspector();
    rKey?.sendToPropertyInspector(jsn.context, p);
  };
  const { event, payload } = jsn.payload;
  switch (event) {
    case "bridgeRemoved":
      returnToPi();
      break;
    case "bridgeAdded":
      returnToPi();
      break;
    default:
      console.log("Unhandled event", event);
      break;
  }
});
QuickLogger.applyLogger(Discovery_default, `Discovery`, "#FF9966");
Discovery_default.on("addBridge", (bridge) => {
  Logger2.dbg("addBridge sent from discovery", bridge);
  $PhilipsHue.addBridge(bridge);
});
$SD.onSystemDidWakeUp((jsn) => {
  Logger2.dbg("onSystemDidWakeUp", jsn);
  $PhilipsHue.restart();
});
var startDiscovery = () => {
  if (Discovery_default?.discoveryInProgress) {
    Logger2.dbg("Discovery already in progress");
    return;
  }
  Logger2.dbg("Starting Discovery. Already in progress?", Discovery_default.discoveryInProgress);
  Discovery_default.start().then((bridges) => {
    const logBridge = (bridge, prefix2) => {
      if (!bridge) {
        Logger2.dbg(`${prefix2} bridge is null`);
        return;
      }
      ;
      Logger2.dbg(`${prefix2} ${bridge.id} with ip: ${bridge.ip} username: ${bridge.username}`);
    };
    const uniqueBridges = Discovery_default.getUniqueBridges(bridges);
    Logger2.dbg("Discovery stopped", `discovered ${bridges.length} bridges`, `unique: ${Object.keys(uniqueBridges).length} bridges`, uniqueBridges);
    Discovery_default.discoveredBridges.forEach((bridge) => {
      $PhilipsHue.addBridge(bridge);
    });
    $PhilipsHue.discoveredBridges.forEach((bridge) => {
      logBridge(bridge, "discovered bridge: ");
    });
  });
};
$PhilipsHue.on("discoverBridges", (data2) => {
  Logger2.dbg("discoverBridges event received");
  startDiscovery();
});
$PhilipsHue.on("globalSettingsChanged", (settings) => {
  Logger2.dbg("globalSettingsChanged", settings);
  console.log("globalSettingsChanged", settings);
  $SD.setGlobalSettings(settings);
});
var timeout2 = minmax(plugin_default.config.get("Discovery.startupDelay"), 1, 100);
var TIMEOUT_MS = timeout2 * 1e3;
wait(TIMEOUT_MS).then(() => {
  startDiscovery();
});
globalThis.startDiscovery = startDiscovery;
globalThis.$SD = $SD;
globalThis.$HUE = $PhilipsHue;
globalThis.PLUGIN = plugin_default;
globalThis.Discovery = Discovery_default;
globalThis.crash = crash;
globalThis.crashAsync = crashAsync;
var debugSession = true;
async function readLocalGlobalSettings() {
  return readJsonFile("./__globalSettings.json").then((settings) => {
    if ($PhilipsHue.verifyGlobalSettings(settings)) {
      console.log("found local globalSettings were OK", settings);
      return settings;
    } else {
      console.log("found local globalSettings were INVALID");
    }
    return null;
  }).catch((err) => {
    return null;
  });
}
if (debugSession) {
  let restart = function(data2) {
    Logger2.dbg("Restarting...");
    $PhilipsHue.restart();
  };
  watch(process.cwd(), (eventType, filename) => {
    const watchfile = "config.json";
    if (eventType === "change" && filename === watchfile) {
      restart();
    }
  });
  globalThis.restart = restart;
}
/*! Bundled license information:

is-buffer/index.js:
  (*!
   * Determine if an object is a Buffer
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

deep-rename-keys/index.js:
  (*!
   * deep-rename-keys <https://github.com/jonschlinkert/deep-rename-keys>
   *
   * Copyright (c) 2015 Jon Schlinkert, contributors.
   * Licensed under the MIT license.
   *)
*/
